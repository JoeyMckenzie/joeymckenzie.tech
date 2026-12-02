import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vite-plus/test';

import { PostList, TagList } from '@/components/post-list';
import type { Post } from '@/types/models';

const post: Post = {
    id: 1,
    slug: 'sharing-types',
    title: 'Sharing types with PHPStan',
    description: 'Statically analyzed PHP.',
    hero_image: null,
    reading_minutes: 4,
    // Midnight UTC is still the 12th west of UTC; the list must show the day the post was published.
    published_at: '2025-02-13T00:00:00Z',
    tags: [{ id: 1, slug: 'php' }],
};

describe('PostList', () => {
    it('links each post to its page and shows its UTC publish day', () => {
        render(<PostList posts={[post]} />);

        const row = screen.getByRole('link', { name: /Sharing types with PHPStan/ });
        expect(row.getAttribute('href')).toBe('/blog/sharing-types');
        expect(screen.getByText(/Feb(ruary)? 13, 2025/)).toBeTruthy();
    });

    it('does not nest tag links inside the post link', () => {
        render(<PostList posts={[post]} />);

        expect(screen.getAllByRole('link')).toHaveLength(1);
        expect(screen.getByText('php')).toBeTruthy();
    });
});

describe('TagList', () => {
    it('links each tag to its page', () => {
        const { container } = render(<TagList tags={post.tags} />);

        expect(within(container).getByRole('link', { name: 'php' }).getAttribute('href')).toBe('/tags/php');
    });
});
