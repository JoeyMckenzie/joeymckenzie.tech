import { List, ListItem } from '@astryxdesign/core/List';

import { PageHeader, PageSection } from '@/components/page-header';
import { byYear, PostDate } from '@/components/post-list';
import { SiteLayout } from '@/layouts/site-layout';
import type { Post } from '@/types/models';

const Archive = ({ posts }: { posts: Post[] }) => (
    <SiteLayout>
        <PageHeader heading="Archive" intro="Every post, newest first, one line each." />
        {byYear(posts).map(([year, entries]) => (
            <PageSection key={year} title={year}>
                <List edge="flush" density="compact" hasDividers>
                    {entries.map((post) => (
                        <ListItem
                            key={post.id}
                            href={`/blog/${post.slug}`}
                            label={post.title}
                            endContent={<PostDate post={post} />}
                        />
                    ))}
                </List>
            </PageSection>
        ))}
    </SiteLayout>
);

export default Archive;
