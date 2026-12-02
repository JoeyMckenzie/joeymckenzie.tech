import * as stylex from '@stylexjs/stylex';

import { Main } from '@/components/main';
import { PageHeader } from '@/components/page-header';
import { PostCards } from '@/components/post-card';
import { SiteLayout } from '@/layouts/site-layout';
import type { Post } from '@/types/models';

const styles = stylex.create({
    list: { marginTop: 56 },
});

const Index = ({ posts }: { posts: Post[] }) => (
    <SiteLayout>
        <Main>
            <PageHeader
                heading="Writing"
                intro="Laravel, Rust, .NET, and whatever tooling rabbit hole has me this month. Mostly code, occasionally opinions."
            />
            <div {...stylex.props(styles.list)}>
                <PostCards posts={posts} />
            </div>
        </Main>
    </SiteLayout>
);

export default Index;
