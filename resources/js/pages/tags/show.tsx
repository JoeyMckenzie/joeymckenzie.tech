import * as stylex from '@stylexjs/stylex';

import { Main } from '@/components/main';
import { PageHeader } from '@/components/page-header';
import { PostCards } from '@/components/post-card';
import { SiteLayout } from '@/layouts/site-layout';
import type { Post, Tag } from '@/types/models';

const styles = stylex.create({
    list: { marginTop: 56 },
});

const Show = ({ tag, posts }: { tag: Tag; posts: Post[] }) => (
    <SiteLayout>
        <Main>
            <PageHeader heading={tag.slug} intro={`Everything I've written tagged ${tag.slug}, newest first.`} />
            <div {...stylex.props(styles.list)}>
                <PostCards posts={posts} />
            </div>
        </Main>
    </SiteLayout>
);

export default Show;
