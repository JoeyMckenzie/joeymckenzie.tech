import { Heading } from '@astryxdesign/core/Heading';
import { VStack } from '@astryxdesign/core/VStack';

import { byYear, PostList } from '@/components/post-list';
import { SiteLayout } from '@/layouts/site-layout';
import type { Post } from '@/types/models';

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

export default Index;
