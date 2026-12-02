// Renders every post in content/blog/ to HTML, highlighting code with Shiki's Tokyo Night theme, and writes one
// manifest that `posts:import` loads into Postgres on deploy. Shiki runs here and only here, so pages serve
// pre-highlighted HTML from the database and the browser never downloads a highlighter.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import rehypeShiki from '@shikijs/rehype';
import matter from 'gray-matter';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';

const POSTS_DIR = 'content/blog';
const MANIFEST = 'bootstrap/content/posts.json';
const WORDS_PER_MINUTE = 200;

interface Post {
    slug: string;
    title: string;
    description: string;
    published_on: string;
    hero_image: string | null;
    tags: string[];
    draft: boolean;
    reading_minutes: number;
    markdown: string;
    html: string;
}

const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, { behavior: 'wrap' })
    .use(rehypeShiki, { theme: 'tokyo-night', fallbackLanguage: 'text' })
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
        tags: (data.tags ?? []).map((tag: unknown) => String(tag).toLowerCase()),
        draft: data.draft === true,
        reading_minutes: Math.max(1, Math.ceil((content.match(/[A-Za-z'-]+/g)?.length ?? 0) / WORDS_PER_MINUTE)),
        // The whole file, frontmatter included: `/blog/<slug>/index.md` serves it as written.
        markdown: source,
        html: String(await processor.process(content)),
    };
};

const buildContent = async (): Promise<Post[]> => {
    const filenames = (await readdir(POSTS_DIR)).filter((filename) => filename.endsWith('.md')).sort();
    const posts = await Promise.all(
        filenames.map(async (filename) => renderPost(filename, await readFile(join(POSTS_DIR, filename), 'utf8'))),
    );

    await mkdir('bootstrap/content', { recursive: true });
    await writeFile(MANIFEST, JSON.stringify(posts));

    return posts;
};

if (import.meta.main) {
    const posts = await buildContent();
    console.log(`Rendered ${posts.length} posts to ${MANIFEST}`);
}

export { renderPost };
export type { Post };
