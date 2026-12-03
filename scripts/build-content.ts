// Renders every post in content/blog/ to HTML, highlighting code with Shiki's Tokyo Night theme, and writes one
// manifest that `posts:import` loads into Postgres on deploy. Shiki runs here and only here, so pages serve
// pre-highlighted HTML from the database and the browser never downloads a highlighter.
import { access, mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import rehypeShiki from '@shikijs/rehype';
import type { Element, ElementContent, Root, RootContent } from 'hast';
import type { ShikiTransformer } from 'shiki';
import matter from 'gray-matter';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import sharp from 'sharp';
import { unified } from 'unified';

const POSTS_DIR = 'content/blog';
const IMAGES_DIR = 'content/images';
const MANIFEST = 'bootstrap/content/posts.json';
const WORDS_PER_MINUTE = 200;
// Smaller copies of each hero beside it as `<name>.<width>w.webp`: 128 for the 64px card thumbnails, 640 to 1536
// for the post page's srcset (its 736px column at 2x). resources/js/components/hero.ts builds the same names.
const HERO_WIDTHS = [128, 640, 1280, 1536];

interface Post {
    slug: string;
    title: string;
    description: string;
    published_on: string;
    hero_image: string | null;
    // The hero's pixel size, so the post page reserves its space before it loads.
    hero_width: number | null;
    hero_height: number | null;
    tags: string[];
    draft: boolean;
    reading_minutes: number;
    markdown: string;
    html: string;
}

const h = (tagName: string, properties: Element['properties'], children: string | ElementContent[]): Element => ({
    type: 'element',
    tagName,
    properties,
    children: typeof children === 'string' ? [{ type: 'text', value: children }] : children,
});

/** Wraps each block with the language label and copy button the old site showed; `components/prose.tsx` handles the click. */
const codeBlockControls: ShikiTransformer = {
    root(root) {
        const language = this.options.lang;
        const controls: ElementContent[] = [];
        if (language && !['text', 'plaintext', 'txt'].includes(language)) {
            controls.push(h('span', { className: ['code-language'] }, language));
        }
        controls.push(h('button', { type: 'button', className: ['code-copy'], ariaLabel: 'Copy code' }, 'copy'));
        root.children = [
            h('div', { className: ['code-block'] }, [
                ...(root.children as ElementContent[]),
                h('div', { className: ['code-controls'] }, controls),
            ]),
        ];
    },
};

/** Article images sit below the hero, so they load lazily instead of competing with it, the page's largest paint. */
const lazyImages = () => (tree: Root) => {
    const walk = (node: Root | RootContent) => {
        if (node.type === 'element' && node.tagName === 'img') {
            node.properties.loading = 'lazy';
            node.properties.decoding = 'async';
        }
        if ('children' in node) node.children.forEach(walk);
    };
    walk(tree);
};

const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, {
        behavior: 'append',
        // The `#` is hidden from assistive tech and the label carried on the link.
        content: h('span', { ariaHidden: 'true' }, '#'),
        properties: { className: ['heading-anchor'], ariaLabel: 'Link to this section' },
    })
    .use(rehypeShiki, { theme: 'tokyo-night', fallbackLanguage: 'text', transformers: [codeBlockControls] })
    .use(lazyImages)
    .use(rehypeStringify);

const renderPost = async (filename: string, source: string): Promise<Post> => {
    const { data, content } = matter(source);
    const slug = filename.replace(/\.md$/, '');

    for (const field of ['title', 'description', 'pubDate']) {
        if (!data[field]) throw new Error(`${filename} has no \`${field}\` in its frontmatter`);
    }

    return {
        slug,
        title: String(data.title),
        description: String(data.description),
        // gray-matter yields a Date for an unquoted YAML date and a string for a quoted one.
        published_on: data.pubDate instanceof Date ? data.pubDate.toISOString().slice(0, 10) : String(data.pubDate),
        hero_image: data.heroImage ? String(data.heroImage) : null,
        hero_width: null,
        hero_height: null,
        tags: (data.tags ?? []).map((tag: unknown) => String(tag).toLowerCase()),
        draft: data.draft === true,
        reading_minutes: Math.max(1, Math.ceil((content.match(/[A-Za-z'-]+/g)?.length ?? 0) / WORDS_PER_MINUTE)),
        // The whole file, frontmatter included: `/blog/<slug>/index.md` serves it as written.
        markdown: source,
        html: String(await processor.process(content)),
    };
};

const MEDIA = /\.(png|jpe?g|gif|webp|avif|svg|webm|mp4|mov|pdf)$/i;

/**
 * The files a post links or embeds that the site won't serve: an `/images/...` path with no file under
 * content/images (the importer uploads only those), or any other root-relative media path, which nothing serves.
 */
const missingFiles = async (post: Pick<Post, 'html' | 'hero_image'>, imagesDir = IMAGES_DIR): Promise<string[]> => {
    const paths = [...post.html.matchAll(/\b(?:src|href)="(\/[^"#?]*)"/g)].map((match) => match[1]);
    if (post.hero_image?.startsWith('/')) paths.push(post.hero_image);

    const missing = await Promise.all(
        [...new Set(paths)].map(async (path) => {
            if (!path.startsWith('/images/')) return MEDIA.test(path) ? path : null;
            const found = await access(join(imagesDir, path.slice('/images/'.length))).then(
                () => true,
                () => false,
            );
            return found ? null : path;
        }),
    );
    return missing.filter((path): path is string => path !== null);
};

/** The pixel size of an `/images/...` hero in content/images, or null for any other hero. */
const heroSize = async (heroImage: string | null, imagesDir = IMAGES_DIR) => {
    if (!heroImage?.startsWith('/images/')) return null;
    // `autoOrient` so a rotated photo reports the size it displays at.
    const { width, height } = (await sharp(join(imagesDir, heroImage.slice('/images/'.length))).metadata()).autoOrient;
    return { width, height };
};

/**
 * Writes the hero's smaller WebP copies (every HERO_WIDTHS entry narrower than the original) and returns their paths.
 * posts:import uploads them with the rest of content/images; they're build output, so git ignores them.
 */
const heroVariants = async (heroImage: string, width: number, imagesDir = IMAGES_DIR): Promise<string[]> => {
    const source = join(imagesDir, heroImage.slice('/images/'.length));
    const sourceModified = (await stat(source)).mtimeMs;
    return Promise.all(
        HERO_WIDTHS.filter((variant) => variant < width).map(async (variant) => {
            const target = source.replace(/\.[^./]+$/, `.${variant}w.webp`);
            const fresh = await stat(target).then(
                (existing) => existing.mtimeMs >= sourceModified,
                () => false,
            );
            if (!fresh)
                await sharp(source).autoOrient().resize({ width: variant }).webp({ quality: 80 }).toFile(target);
            return target;
        }),
    );
};

const buildContent = async (): Promise<Post[]> => {
    const filenames = (await readdir(POSTS_DIR)).filter((filename) => filename.endsWith('.md')).sort();
    const posts = await Promise.all(
        filenames.map(async (filename) => renderPost(filename, await readFile(join(POSTS_DIR, filename), 'utf8'))),
    );

    const broken = (
        await Promise.all(
            posts.map(async (post) => (await missingFiles(post)).map((path) => `${post.slug}.md links ${path}`)),
        )
    ).flat();
    if (broken.length > 0) throw new Error(`Posts link files the site doesn't serve:\n${broken.join('\n')}`);

    for (const post of posts) {
        const size = await heroSize(post.hero_image);
        post.hero_width = size?.width ?? null;
        post.hero_height = size?.height ?? null;
        if (post.hero_image && size) await heroVariants(post.hero_image, size.width);
    }

    await mkdir('bootstrap/content', { recursive: true });
    await writeFile(MANIFEST, JSON.stringify(posts));

    return posts;
};

if (import.meta.main) {
    const posts = await buildContent();
    console.log(`Rendered ${posts.length} posts to ${MANIFEST}`);
}

export { heroSize, heroVariants, missingFiles, renderPost };
export type { Post };
