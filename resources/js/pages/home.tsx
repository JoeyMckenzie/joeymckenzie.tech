import { Heading } from '@astryxdesign/core/Heading';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';

import { PostList } from '@/components/post-list';
import { SiteLayout } from '@/layouts/site-layout';
import type { Post } from '@/types/models';

const Home = ({ posts }: { posts: Post[] }) => (
    <SiteLayout>
        <VStack gap={3}>
            <Heading level={1}>Hi, I'm Joey.</Heading>
            <Text color="secondary">I write software, and every so often I write about writing software.</Text>
        </VStack>
        <VStack gap={4}>
            <Heading level={2}>Recent writing</Heading>
            <PostList posts={posts} />
            <Link href="/blog" isStandalone>
                All posts
            </Link>
        </VStack>
    </SiteLayout>
);

export default Home;
