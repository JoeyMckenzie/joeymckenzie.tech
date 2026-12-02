import { test as base, expect, type APIRequestContext, type APIResponse } from '@playwright/test';

interface Post {
    id: number;
    slug: string;
    title: string;
}

/** Every test starts from an empty e2e database. */
const test = base.extend<{ resetDatabase: void }>({
    resetDatabase: [
        async ({ request }, use) => {
            await ok(request.post('/e2e/database'));
            await use();
        },
        { auto: true },
    ],
});

/**
 * Creates a post as `posts:import` would store it. `html` is the rendered body; leave out `publishedAt` for a
 * draft.
 */
const createPost = async (
    request: APIRequestContext,
    post: { slug: string; title: string; description?: string; html?: string; tags?: string[]; publishedAt?: string },
): Promise<Post> => {
    const { publishedAt, ...fields } = post;
    return ok<Post>(request.post('/e2e/posts', { data: { ...fields, published_at: publishedAt } }));
};

const ok = async <T>(pending: Promise<APIResponse>): Promise<T> => {
    const response = await pending;
    if (!response.ok()) {
        throw new Error(`${response.url()} answered ${response.status()}: ${await response.text()}`);
    }
    return (await response.json()) as T;
};

export { createPost, expect, test };
export type { Post };
