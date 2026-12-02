import { readFile } from 'node:fs/promises';

import { renderPost } from '../scripts/build-content.ts';
import { createPost, expect, test } from './fixtures/index.ts';

test('home lists recent posts newest first and links to them', async ({ page, request }) => {
    await createPost(request, { slug: 'older', title: 'An older post', publishedAt: '2024-01-10T00:00:00Z' });
    await createPost(request, { slug: 'newer', title: 'A newer post', publishedAt: '2025-06-01T00:00:00Z' });
    await createPost(request, { slug: 'unfinished', title: 'A draft' });

    await page.goto('/');

    const titles = page.getByRole('link', { name: /^An? (newer|older) post/ });
    await expect(titles).toHaveText([/A newer post/, /An older post/]);
    await expect(page.getByText('A draft')).toHaveCount(0);

    await page.getByRole('link', { name: /A newer post/ }).click();
    await expect(page).toHaveURL('/blog/newer');
    await expect(page.getByRole('heading', { level: 1, name: 'A newer post' })).toBeVisible();
});

test('a post renders its Tokyo Night code block and sets its title and metadata', async ({
    page,
    request,
    context,
}) => {
    const source = await readFile('e2e/fixtures/highlighted.md', 'utf8');
    const rendered = await renderPost('highlighted.md', source);
    await createPost(request, {
        slug: rendered.slug,
        title: rendered.title,
        description: rendered.description,
        html: rendered.html,
        tags: rendered.tags,
        publishedAt: `${rendered.published_on}T00:00:00Z`,
    });

    // Crawlers read the server's HTML, so check the article metadata there rather than after hydration.
    const html = await (await request.get('/blog/highlighted')).text();
    expect(html).toContain('property="og:type" content="article"');
    expect(html).toMatch(/<script[^>]*type="application\/ld\+json"[^>]*>[^<]*"BlogPosting"/);

    await page.goto('/blog/highlighted');

    await expect(page).toHaveTitle('Highlighted code · joeymckenzie.tech');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', 'A post with Rust in it.');
    const code = page.locator('article pre.shiki');
    await expect(code).toHaveCSS('background-color', 'rgb(26, 27, 38)');
    await expect(code).toContainText('fn main()');
    await expect(page.getByRole('heading', { level: 2, name: /^Getting started/ })).toBeVisible();

    // The copy button is static HTML from the content build; the article's one click handler makes it work.
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.getByRole('button', { name: 'Copy code' }).click();
    await expect(page.getByRole('button', { name: 'Copy code' })).toHaveText('copied');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await code.locator('code').textContent());
});

test('the blog filters by tag and search on the server', async ({ page, request }) => {
    await createPost(request, {
        slug: 'rusty',
        title: 'A Rust post',
        tags: ['rust'],
        publishedAt: '2025-01-01T00:00:00Z',
    });
    await createPost(request, {
        slug: 'phpish',
        title: 'A PHP post',
        tags: ['php'],
        publishedAt: '2025-01-02T00:00:00Z',
    });

    // A post's tag leads to the blog filtered by it.
    await page.goto('/blog/rusty');
    await page.getByRole('link', { name: 'rust' }).click();
    await expect(page).toHaveURL('/blog?tag=rust');
    await expect(page.getByRole('link', { name: 'A Rust post' })).toBeVisible();
    await expect(page.getByText('A PHP post')).toHaveCount(0);

    // Clicking the applied chip again clears it; searching narrows the list and lands in the URL.
    await page.getByRole('navigation', { name: 'Tags' }).getByRole('link', { name: /^rust/ }).click();
    await expect(page).toHaveURL('/blog');
    await page.keyboard.press('/');
    await page.keyboard.type('php');
    await expect(page).toHaveURL('/blog?search=php');
    await expect(page.getByRole('link', { name: 'A PHP post' })).toBeVisible();
    await expect(page.getByText('A Rust post')).toHaveCount(0);

    // The old site's tag pages still work.
    await page.goto('/tags/rust/');
    await expect(page).toHaveURL('/blog?tag=rust');
});

test('drafts and unknown posts show the not found page', async ({ page, request }) => {
    await createPost(request, { slug: 'unfinished', title: 'A draft' });

    for (const path of ['/blog/unfinished', '/blog/never-written']) {
        const response = await page.goto(path);
        expect(response?.status()).toBe(404);
        await expect(page.getByRole('heading', { level: 1, name: 'You must be lost.' })).toBeVisible();
    }
});
