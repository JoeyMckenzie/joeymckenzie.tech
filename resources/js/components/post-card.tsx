import * as stylex from '@stylexjs/stylex';
import { Link } from '@inertiajs/react';

import { breakpoints, colors, fonts, text, tracking } from '@/tokens.stylex';
import { Badge, badgeStyles } from '@/components/badge';
import { FormattedDate } from '@/components/formatted-date';
import { heroAtLeast } from '@/components/hero';
import { reveal } from '@/components/reveal';
import type { Post } from '@/types/models';

const styles = stylex.create({
    // Positioned ancestor for the stretched link in `titleLink`.
    article: { position: 'relative', paddingBlock: 28 },
    row: { display: 'flex', alignItems: 'flex-start', gap: 20 },
    image: {
        width: 64,
        height: 64,
        flexShrink: 0,
        borderRadius: 'calc(0.625rem * 0.8)',
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: `color-mix(in oklab, ${colors.border} 70%, transparent)`,
        objectFit: 'cover',
        opacity: { default: 0.85, [stylex.when.ancestor(':hover')]: 1 },
        filter: {
            default: 'grayscale(0.55)',
            [stylex.when.ancestor(':hover')]: 'grayscale(0)',
        },
        transitionProperty: 'opacity, filter',
        transitionDuration: '500ms',
        display: { default: 'block', [breakpoints.belowSm]: 'none' },
    },
    body: { minWidth: 0, flex: '1' },
    meta: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        color: colors.mutedForeground,
        fontFamily: fonts.mono,
        fontSize: text.label,
        lineHeight: text.labelLineHeight,
        letterSpacing: tracking.label,
        textTransform: 'lowercase',
    },
    title: {
        marginTop: 10,
        fontSize: text.title,
        lineHeight: text.titleLineHeight,
        fontWeight: 500,
        letterSpacing: '-0.015em',
    },
    titleLink: {
        color: {
            default: 'inherit',
            [stylex.when.ancestor(':hover')]: colors.primary,
        },
        textDecoration: 'none',
        transitionProperty: 'color',
        transitionDuration: '200ms',
        // Stretches the link over the whole row.
        '::after': { position: 'absolute', inset: 0, content: '' },
    },
    description: {
        marginTop: 6,
        color: colors.mutedForeground,
        fontSize: '0.875rem',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
    },
    // Keeps the tag above the stretched `::after` so it stays clickable.
    postTag: { position: 'relative', marginTop: 14 },
    // Shares its name with the post page's hero, so opening a post morphs the thumbnail into it.
    morph: (name: string) => ({ viewTransitionName: name, viewTransitionClass: 'morph' }),
    divided: { borderTopWidth: 1, borderTopStyle: 'solid', borderTopColor: colors.border },
});

/** Post cards separated by hairlines, as on the blog and tag pages. */
export function PostCards({ posts }: { posts: Post[] }) {
    return (
        <div>
            {posts.map((post, index) => (
                <div key={post.id} {...stylex.props(index > 0 && styles.divided, reveal(index))}>
                    <PostCard post={post} />
                </div>
            ))}
        </div>
    );
}

export function PostCard({ post }: { post: Post }) {
    const tag = post.tags[0];

    return (
        <article {...stylex.props(styles.article, stylex.defaultMarker())}>
            <div {...stylex.props(styles.row)}>
                {post.hero_image && (
                    <img
                        src={heroAtLeast(post, 64) ?? undefined}
                        alt=""
                        loading="lazy"
                        {...stylex.props(styles.image, styles.morph(`hero-${post.slug}`))}
                    />
                )}
                <div {...stylex.props(styles.body)}>
                    <div {...stylex.props(styles.meta)}>
                        <FormattedDate date={post.published_at} />
                        <span aria-hidden="true">&middot;</span>
                        <span>{post.reading_minutes} min</span>
                    </div>
                    <h3 {...stylex.props(styles.title)}>
                        <Link
                            href={`/blog/${post.slug}`}
                            // The handle the blog's `j` / `k` keys move between.
                            data-post-link
                            {...stylex.props(styles.titleLink)}
                        >
                            {post.title}
                        </Link>
                    </h3>
                    <p {...stylex.props(styles.description)}>{post.description}</p>
                    {tag && (
                        <Badge href={`/blog?tag=${tag.slug}`} style={[badgeStyles.tag, styles.postTag]}>
                            {tag.slug}
                        </Badge>
                    )}
                </div>
            </div>
        </article>
    );
}
