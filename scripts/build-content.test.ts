// @vitest-environment node
import { describe, expect, it } from 'vite-plus/test';

import { mkdtemp, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import sharp from 'sharp';

import { heroSize, heroVariants, missingFiles, renderPost } from './build-content.ts';

const post = (frontmatter: string, body = 'Hello.') => `---\n${frontmatter}\n---\n\n${body}\n`;
const frontmatter = 'title: "Hello"\ndescription: "A post."\npubDate: 2025-02-13\ntags: [Rust, laravel]';

// The first render loads Shiki's grammars and WASM engine, which can outlast the default 5s on a cold cache.
describe('renderPost', { timeout: 30_000 }, () => {
    it('highlights fenced code with Shiki in Tokyo Night', async () => {
        const rendered = await renderPost('code.md', post(frontmatter, '```rust\nfn main() {}\n```'));

        expect(rendered.html).toContain('<div class="code-block"><pre class="shiki tokyo-night"');
        expect(rendered.html).toContain(
            '<div class="code-controls"><span class="code-language">rust</span><button type="button" class="code-copy" aria-label="Copy code">copy</button></div>',
        );
        // Tokyo Night colors `fn` as a keyword; an unknown theme or missing language would leave it plain.
        expect(rendered.html).toMatch(/<span style="color:#[0-9A-Fa-f]{6}[^"]*">fn<\/span>/);
    });

    it('falls back to plain text for a language Shiki does not know', async () => {
        const rendered = await renderPost('unknown.md', post(frontmatter, '```notalanguage\nstill renders\n```'));

        expect(rendered.html).toContain('still renders');
        expect(rendered.html).not.toContain('code-language');
    });

    it('reads the slug, the date as a day, and lowercased tags', async () => {
        const source = post(frontmatter);
        const rendered = await renderPost('sharing-types.md', source);

        expect(rendered).toMatchObject({
            slug: 'sharing-types',
            title: 'Hello',
            published_on: '2025-02-13',
            hero_image: null,
            tags: ['rust', 'laravel'],
            draft: false,
            // `/blog/<slug>/index.md` serves this, so it keeps the frontmatter.
            markdown: source,
        });
    });

    it('keeps a quoted date as written and marks drafts', async () => {
        const rendered = await renderPost(
            'draft.md',
            post('title: "Hello"\ndescription: "A post."\npubDate: "2024-12-01"\ndraft: true'),
        );

        expect(rendered.published_on).toBe('2024-12-01');
        expect(rendered.draft).toBe(true);
        expect(rendered.tags).toEqual([]);
    });

    it('links headings by their slug and renders GitHub-flavored tables', async () => {
        const rendered = await renderPost(
            'gfm.md',
            post(frontmatter, '## Getting started\n\n| a | b |\n| - | - |\n| 1 | 2 |'),
        );

        expect(rendered.html).toContain(
            '<h2 id="getting-started">Getting started<a class="heading-anchor" aria-label="Link to this section" href="#getting-started"><span aria-hidden="true">#</span></a></h2>',
        );
        expect(rendered.html).toContain('<table>');
    });

    it('lazy-loads article images so they do not compete with the hero', async () => {
        const { html } = await renderPost('pics.md', post(frontmatter, '![Diagram](/images/blog/diagram.png)'));
        expect(html).toContain('<img src="/images/blog/diagram.png" alt="Diagram" loading="lazy" decoding="async">');
    });

    it('estimates reading time at 200 words a minute, rounding up', async () => {
        expect((await renderPost('short.md', post(frontmatter, 'word '.repeat(10)))).reading_minutes).toBe(1);
        expect((await renderPost('long.md', post(frontmatter, 'word '.repeat(401)))).reading_minutes).toBe(3);
    });

    it('refuses a post without a title', async () => {
        await expect(renderPost('untitled.md', post('description: "A post."\npubDate: 2025-02-13'))).rejects.toThrow(
            'untitled.md has no `title`',
        );
    });
});

describe('missingFiles', () => {
    it('flags /images paths with no file in content/images, and media under any other root path', async () => {
        const html = [
            '<img src="/images/blog/who-is-json.webp">',
            '<a href="/images/blog/rust-htmx-askama/full_demo.mp4">demo</a>',
            '<a href="/images/blog/gone.webm">gone</a>',
            '<a href="/assets/blog/old.webm">old</a>',
            '<a href="/blog/another-post">a route</a>',
            '<a href="/rss.xml">feed</a>',
        ].join('');

        expect(await missingFiles({ html, hero_image: '/images/nope.jpg' })).toEqual([
            '/images/blog/gone.webm',
            '/assets/blog/old.webm',
            '/images/nope.jpg',
        ]);
    });
});

describe('heroSize', () => {
    it('reads the pixel size of a hero in content/images, and skips heroes hosted elsewhere', async () => {
        expect(await heroSize('/images/blog/who-is-json.webp')).toEqual({ width: 960, height: 657 });
        expect(await heroSize('/images/blog/ziggin-around.jpg')).toEqual({ width: 1161, height: 1169 });
        expect(await heroSize('https://images.example.com/hero.webp')).toBeNull();
        expect(await heroSize(null)).toBeNull();
    });
});

describe('heroVariants', () => {
    it('writes a WebP copy at each width narrower than the original, named for hero.ts', async () => {
        const dir = await mkdtemp(join(tmpdir(), 'heroes-'));
        await mkdir(join(dir, 'blog'));
        await sharp({ create: { width: 1000, height: 500, channels: 3, background: '#f0b46a' } })
            .png()
            .toFile(join(dir, 'blog/wide.png'));

        const written = await heroVariants('/images/blog/wide.png', 1000, dir);

        expect(written.map((path) => path.slice(dir.length))).toEqual(['/blog/wide.128w.webp', '/blog/wide.640w.webp']);
        const sizes = await Promise.all(written.map(async (path) => sharp(path).metadata()));
        expect(sizes.map(({ format, width, height }) => [format, width, height])).toEqual([
            ['webp', 128, 64],
            ['webp', 640, 320],
        ]);
    });
});
