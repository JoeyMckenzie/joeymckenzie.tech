import { Heading } from '@astryxdesign/core/Heading';
import { VStack } from '@astryxdesign/core/VStack';

import { PostList } from '@/components/post-list';
import { SiteLayout } from '@/layouts/site-layout';
import type { Post } from '@/types/models';

/** Posts arrive newest first; group them by year and keep that order within each year. */
const byYear = (posts: Post[]): [string, Post[]][] => {
    const years = new Map<string, Post[]>();
    for (const post of posts) {
        const year = post.published_at.slice(0, 4);
        years.set(year, [...(years.get(year) ?? []), post]);
    }
    return [...years];
};

const Index = ({ posts }: { posts: Post[] }) => (
    <SiteLayout>
        <Heading level={1}>Blog</Heading>
        {byYear(posts).map(([year, entries]) => (
            <VStack key={year} gap={2}>
                <Heading level={2}>{year}</Heading>
                <PostList posts={entries} />
            </VStack>
        ))}
    </SiteLayout>
);

export { byYear };
export default Index;
