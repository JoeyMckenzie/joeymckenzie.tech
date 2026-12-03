import { Link } from '@inertiajs/react';
import * as stylex from '@stylexjs/stylex';

import { FormattedDate } from '@/components/formatted-date';
import { Main } from '@/components/main';
import { PageHeader } from '@/components/page-header';
import { reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { SiteLayout } from '@/layouts/site-layout';
import { colors, fonts, text, tracking } from '@/tokens.stylex';
import type { Post } from '@/types/models';

const label = {
    color: colors.mutedForeground,
    fontFamily: fonts.mono,
    fontSize: text.label,
    lineHeight: text.labelLineHeight,
    letterSpacing: tracking.label,
    textTransform: 'lowercase',
} as const;

const styles = stylex.create({
    years: { marginTop: 56 },
    yearSpaced: { marginTop: 56 },
    count: { ...label, whiteSpace: 'nowrap' },
    list: { marginTop: 4 },
    row: { display: 'flex', alignItems: 'baseline', gap: 16, paddingBlock: 12 },
    divided: { borderTopWidth: 1, borderTopStyle: 'solid', borderTopColor: colors.border },
    date: { ...label, flexShrink: 0, width: '6.5rem' },
    title: {
        flex: '1',
        color: { default: colors.foreground, [stylex.when.ancestor(':hover')]: colors.primary },
        fontSize: '0.9375rem',
        lineHeight: 1.45,
        transitionProperty: 'color',
        transitionDuration: '200ms',
    },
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

const Archive = ({ posts }: { posts: Post[] }) => (
    <SiteLayout>
        <Main>
            <PageHeader heading="Archive" intro="Every post, newest first, one line each." />
            <div {...stylex.props(styles.years)}>
                {byYear(posts).map(([year, entries], index) => (
                    <section key={year} {...stylex.props(index > 0 && styles.yearSpaced, reveal(index))}>
                        <SectionLabel action={<span {...stylex.props(styles.count)}>{entries.length}</span>}>
                            {year}
                        </SectionLabel>
                        <div {...stylex.props(styles.list)}>
                            {entries.map((post, row) => (
                                <Link
                                    key={post.id}
                                    href={`/blog/${post.slug}`}
                                    {...stylex.props(styles.row, row > 0 && styles.divided, stylex.defaultMarker())}
                                >
                                    <FormattedDate date={post.published_at} style={styles.date} />
                                    <span {...stylex.props(styles.title)}>{post.title}</span>
                                </Link>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </Main>
    </SiteLayout>
);

export default Archive;
