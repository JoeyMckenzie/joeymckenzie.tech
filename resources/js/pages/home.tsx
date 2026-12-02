import { Heading } from '@astryxdesign/core/Heading';
import { Link } from '@astryxdesign/core/Link';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import * as stylex from '@stylexjs/stylex';

import { PostList } from '@/components/post-list';
import { SiteLayout } from '@/layouts/site-layout';
import type { Post } from '@/types/models';

const styles = stylex.create({
    recent: { marginTop: 48 },
});

const Home = ({ posts }: { posts: Post[] }) => (
    <SiteLayout>
        <VStack gap={3}>
            <Heading level={1}>Hi, I'm Joey.</Heading>
            <Text color="secondary">
                Software guy. Professional sidequester. Cheap beer enjoyer. I build stuff with Laravel, PHP, and
                whatever has my attention this month. Mostly code, occasionally opinions, perpetually down a
                rabbit-hole.
            </Text>
        </VStack>
        <VStack gap={4} xstyle={styles.recent}>
            <Heading level={2}>Recent writing</Heading>
            <PostList posts={posts} />
            <Link href="/blog" isStandalone>
                All posts
            </Link>
        </VStack>
    </SiteLayout>
);

export default Home;
