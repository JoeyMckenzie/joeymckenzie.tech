import { Heading } from '@astryxdesign/core/Heading';

import { PostList } from '@/components/post-list';
import { SiteLayout } from '@/layouts/site-layout';
import type { Post, Tag } from '@/types/models';

const Show = ({ tag, posts }: { tag: Tag; posts: Post[] }) => (
    <SiteLayout>
        <Heading level={1}>Posts tagged “{tag.slug}”</Heading>
        <PostList posts={posts} />
    </SiteLayout>
);

export default Show;
