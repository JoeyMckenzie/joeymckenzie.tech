import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { radiusVars } from '@astryxdesign/core/theme/tokens.stylex';
import * as stylex from '@stylexjs/stylex';

import { PostDate, TagList } from '@/components/post-list';
import { SiteLayout } from '@/layouts/site-layout';
import type { Post } from '@/types/models';

const styles = stylex.create({
    hero: { aspectRatio: '16 / 9', borderRadius: radiusVars['--radius-container'], objectFit: 'cover', width: '100%' },
});

interface Props {
    post: Post;
    /** The article as HTML, rendered and highlighted by `npm run content:build` and stored by `posts:import`. */
    body: string;
}

const Show = ({ post, body }: Props) => (
    <SiteLayout>
        <VStack gap={4}>
            <Heading level={1} textWrap="balance">
                {post.title}
            </Heading>
            <HStack gap={2} align="center">
                <PostDate post={post} />
                <Text type="supporting" color="secondary">
                    · {post.reading_minutes} min read
                </Text>
            </HStack>
            <TagList tags={post.tags} />
        </VStack>
        {post.hero_image && <img src={post.hero_image} alt="" {...stylex.props(styles.hero)} />}
        <article className="prose" dangerouslySetInnerHTML={{ __html: body }} />
    </SiteLayout>
);

export default Show;
