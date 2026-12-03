import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vite-plus/test';

import { PostCards } from '@/components/post-card';
import type { Post } from '@/types/models';

const post: Post = {
    id: 1,
    slug: 'sharing-types',
    title: 'Sharing types with PHPStan',
    description: 'Statically analyzed PHP.',
    hero_image: null,
    hero_width: null,
    hero_height: null,
    reading_minutes: 4,
    // Midnight UTC is still the 12th west of UTC; the card must show the day the post was published.
    published_at: '2025-02-13T00:00:00Z',
    tags: [
        { id: 1, slug: 'php' },
        { id: 2, slug: 'phpstan' },
    ],
};

describe('PostCards', () => {
    it("links each post's title to its page and shows its UTC publish day", () => {
        render(<PostCards posts={[post]} />);

        expect(screen.getByRole('link', { name: 'Sharing types with PHPStan' }).getAttribute('href')).toBe(
            '/blog/sharing-types',
        );
        expect(screen.getByText('Feb 13, 2025')).toBeTruthy();
    });

    it('links only the first tag, to the blog filtered by it', () => {
        render(<PostCards posts={[post]} />);

        expect(screen.getByRole('link', { name: 'php' }).getAttribute('href')).toBe('/blog?tag=php');
        expect(screen.queryByText('phpstan')).toBeNull();
    });
});
