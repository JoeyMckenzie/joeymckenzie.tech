import * as stylex from '@stylexjs/stylex';
import { LuFileText } from 'react-icons/lu';

import { Badge, badgeStyles } from '@/components/badge';
import { FormattedDate } from '@/components/formatted-date';
import { Main } from '@/components/main';
import { PostFooter } from '@/components/post-footer';
import { Prose } from '@/components/prose';
import { ReadingProgress } from '@/components/reading-progress';
import { heroSrcSet } from '@/components/hero';
import { reveal } from '@/components/reveal';
import { SiteLayout } from '@/layouts/site-layout';
import { breakpoints, colors, fonts, radius, text, tracking } from '@/tokens.stylex';
import type { Post } from '@/types/models';

const label = {
    fontFamily: fonts.mono,
    fontSize: text.label,
    lineHeight: text.labelLineHeight,
    letterSpacing: tracking.label,
    textTransform: 'lowercase',
} as const;

const styles = stylex.create({
    header: { marginBottom: 48 },
    topRow: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
    markdown: {
        ...label,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        height: 22,
        paddingInline: 8,
        borderRadius: `min(${radius.md}, 12px)`,
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: { default: colors.input, ':hover': colors.ring },
        backgroundColor: `color-mix(in oklab, ${colors.input} 30%, transparent)`,
        color: { default: colors.mutedForeground, ':hover': colors.primary },
        whiteSpace: 'nowrap',
        transitionProperty: 'border-color, color',
        transitionDuration: '150ms',
    },
    meta: { ...label, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, color: colors.mutedForeground },
    title: {
        marginTop: 16,
        fontSize: { default: '2.25rem', [breakpoints.sm]: '3rem' },
        lineHeight: 1.1,
        fontWeight: 600,
        letterSpacing: '-0.015em',
        textWrap: 'balance',
    },
    description: {
        marginTop: 20,
        maxWidth: '42rem',
        color: colors.mutedForeground,
        fontSize: '1.125rem',
        lineHeight: 1.625,
    },
    tags: { marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 8 },
    hero: {
        marginBottom: 48,
        width: '100%',
        // With the width and height attributes, the browser reserves the hero's aspect ratio before it loads.
        height: 'auto',
        borderRadius: radius.lg,
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: colors.border,
    },
    draft: { color: colors.primary },
    // The blog card's thumbnail morphs into this (post-card.tsx).
    morph: (name: string) => ({ viewTransitionName: name, viewTransitionClass: 'morph' }),
});

interface Props {
    /** Only a local preview of a draft has no publish date (`posts::show`). */
    post: Omit<Post, 'published_at'> & { published_at: string | null };
    /** The article as HTML, rendered and highlighted by `npm run content:build` and stored by `posts:import`. */
    body: string;
    older: Post | null;
    newer: Post | null;
}

const Show = ({ post, body, older, newer }: Props) => (
    <SiteLayout>
        <Main>
            <ReadingProgress />
            <article>
                <header {...stylex.props(styles.header)}>
                    <div {...stylex.props(styles.topRow, reveal(0))}>
                        <div {...stylex.props(styles.meta)}>
                            {post.published_at ? (
                                <FormattedDate date={post.published_at} />
                            ) : (
                                <span {...stylex.props(styles.draft)}>draft</span>
                            )}
                            <span aria-hidden>&middot;</span>
                            <span>{post.reading_minutes} min read</span>
                        </div>
                        <a href={`/blog/${post.slug}/index.md`} {...stylex.props(styles.markdown)}>
                            <LuFileText size={11} aria-hidden />
                            Markdown
                        </a>
                    </div>
                    <h1 {...stylex.props(styles.title, reveal(1))}>{post.title}</h1>
                    {post.description && <p {...stylex.props(styles.description, reveal(2))}>{post.description}</p>}
                    {post.tags.length > 0 && (
                        <div {...stylex.props(styles.tags, reveal(3))}>
                            {post.tags.map((tag) => (
                                <Badge key={tag.id} href={`/blog?tag=${tag.slug}`} style={badgeStyles.tag}>
                                    {tag.slug}
                                </Badge>
                            ))}
                        </div>
                    )}
                </header>
                {post.hero_image && (
                    <img
                        src={post.hero_image}
                        srcSet={heroSrcSet(post)}
                        // The content column is 48rem less 16px of padding a side, and the full viewport below that.
                        sizes="(min-width: 48rem) calc(48rem - 32px), calc(100vw - 32px)"
                        alt=""
                        // The page's largest paint: fetch it ahead of the scripts and fonts requested alongside it.
                        fetchPriority="high"
                        width={post.hero_width ?? undefined}
                        height={post.hero_height ?? undefined}
                        {...stylex.props(styles.hero, styles.morph(`hero-${post.slug}`))}
                    />
                )}
                <Prose html={body} />
                <PostFooter slug={post.slug} older={older ?? undefined} newer={newer ?? undefined} />
            </article>
        </Main>
    </SiteLayout>
);

export default Show;
