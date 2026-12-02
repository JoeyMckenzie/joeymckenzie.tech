import { HStack } from '@astryxdesign/core/HStack';
import { List, ListItem } from '@astryxdesign/core/List';
import { Text } from '@astryxdesign/core/Text';
import { Timestamp } from '@astryxdesign/core/Timestamp';
import { Token } from '@astryxdesign/core/Token';
import { VStack } from '@astryxdesign/core/VStack';
import * as stylex from '@stylexjs/stylex';

import type { Post, Tag } from '@/types/models';

// The old site gave each preview about 28px above and below; the spacious density alone is tighter.
const styles = stylex.create({
    top: { display: 'block', paddingTop: 20 },
    bottom: { paddingBottom: 20 },
});

/** Posts arrive newest first; group them by year and keep that order within each year. */
const byYear = (posts: Post[]): [string, Post[]][] => {
    const years = new Map<string, Post[]>();
    for (const post of posts) {
        const year = post.published_at.slice(0, 4);
        years.set(year, [...(years.get(year) ?? []), post]);
    }
    return [...years];
};

const PostDate = ({ post }: { post: Post }) => (
    // Posts are dated, not timed: they publish at midnight UTC, so render the day in UTC.
    <Timestamp value={post.published_at} format="date" timezoneID="UTC" hasTooltip={false} />
);

/** A post's tags. Linked tags go to the tag's page; inside a linked row they'd nest links, so rows pass `isLinked={false}`. */
const TagList = ({ tags, isLinked = true }: { tags: Tag[]; isLinked?: boolean }) =>
    tags.length > 0 && (
        <HStack gap={1} wrap="wrap">
            {tags.map((tag) => (
                <Token key={tag.id} size="sm" label={tag.slug} href={isLinked ? `/tags/${tag.slug}` : undefined} />
            ))}
        </HStack>
    );

const PostList = ({ posts }: { posts: Post[] }) => (
    <List hasDividers edge="flush" density="spacious">
        {posts.map((post) => (
            <ListItem
                key={post.id}
                href={`/blog/${post.slug}`}
                align="start"
                label={<span {...stylex.props(styles.top)}>{post.title}</span>}
                description={
                    <VStack gap={3} xstyle={styles.bottom}>
                        <Text type="supporting">{post.description}</Text>
                        <TagList tags={post.tags} isLinked={false} />
                    </VStack>
                }
                endContent={
                    <span {...stylex.props(styles.top)}>
                        <PostDate post={post} />
                    </span>
                }
            />
        ))}
    </List>
);

export { byYear, PostDate, PostList, TagList };
