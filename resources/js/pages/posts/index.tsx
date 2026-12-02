import { Link, router } from '@inertiajs/react';
import * as stylex from '@stylexjs/stylex';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { Badge, badgeStyles } from '@/components/badge';
import { Main } from '@/components/main';
import { PageHeader } from '@/components/page-header';
import { PostCard } from '@/components/post-card';
import { reveal } from '@/components/reveal';
import { SearchInput } from '@/components/search-input';
import { SiteLayout } from '@/layouts/site-layout';
import { colors, fonts, radius, text, tracking } from '@/tokens.stylex';
import type { Post, Tag } from '@/types/models';

const styles = stylex.create({
    filters: { marginTop: 56, display: 'flex', flexDirection: 'column', gap: 32 },
    tagRow: { display: 'flex', flexWrap: 'wrap', gap: 8 },
    count: { opacity: 0.6 },
    // Every row carries its own hairline, so a row leaving mid-list takes its line with it.
    fold: { overflow: 'hidden' },
    row: { borderTopWidth: 1, borderTopStyle: 'solid', borderTopColor: colors.border },
    empty: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
        borderRadius: radius.xl,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: colors.border,
        padding: 24,
        textAlign: 'center',
        textWrap: 'balance',
    },
    emptyTitle: { fontSize: '0.875rem', fontWeight: 500, letterSpacing: '-0.015em' },
    emptyDescription: { marginTop: 8, color: colors.mutedForeground, fontSize: '0.875rem', lineHeight: 1.625 },
    clear: {
        fontFamily: fonts.mono,
        fontSize: text.label,
        lineHeight: text.labelLineHeight,
        letterSpacing: tracking.label,
        textTransform: 'uppercase',
        color: { default: colors.mutedForeground, ':hover': colors.primary },
        transitionProperty: 'color',
        transitionDuration: '200ms',
    },
});

interface Filters {
    tag: string | null;
    search: string;
}

interface Props {
    posts: Post[];
    tags: (Tag & { posts_count: number })[];
    filters: Filters;
}

/** `/blog` with only the filters that are set, so an unfiltered blog is just `/blog`. */
const blogUrl = ({ tag, search }: Filters) => {
    const params = new URLSearchParams();
    if (tag) params.set('tag', tag);
    if (search.trim()) params.set('search', search.trim());
    const query = params.toString();
    return query ? `/blog?${query}` : '/blog';
};

const SEARCH_DEBOUNCE_MS = 300;

const Index = ({ posts, tags, filters }: Props) => {
    const [search, setSearch] = useState(filters.search);
    const searchRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();

    // The server filters, so each settled search is a visit that swaps in the matching posts.
    useEffect(() => {
        if (search.trim() === filters.search.trim()) return;
        const timer = setTimeout(() => {
            router.visit(blogUrl({ tag: filters.tag, search }), {
                only: ['posts', 'filters'],
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        }, SEARCH_DEBOUNCE_MS);
        return () => clearTimeout(timer);
    }, [search, filters.tag, filters.search]);

    // `/` jumps to the search box; `j` and `k` move between posts, as on the old site.
    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.metaKey || event.ctrlKey || event.altKey) return;
            const target = event.target as HTMLElement | null;
            if (target?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName ?? '')) return;

            if (event.key === '/') {
                event.preventDefault();
                searchRef.current?.focus();
                return;
            }
            if (event.key !== 'j' && event.key !== 'k') return;

            const links = [...(listRef.current?.querySelectorAll<HTMLAnchorElement>('[data-post-link]') ?? [])];
            if (links.length === 0) return;
            const current = links.indexOf(document.activeElement as HTMLAnchorElement);
            const next =
                current === -1 && event.key === 'k'
                    ? links.length - 1
                    : Math.min(Math.max(current + (event.key === 'j' ? 1 : -1), 0), links.length - 1);
            event.preventDefault();
            links[next].focus({ preventScroll: true });
            links[next].scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [reduceMotion]);

    // Filter visits preserve this page's state, so posts that survive a filter change keep their nodes while the
    // rest fold away. Rows animate their height rather than popping out of the flow, so the posts below them and
    // the footer slide instead of jumping.
    const transition = reduceMotion ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const };

    return (
        <SiteLayout>
            <Main>
                <PageHeader
                    heading="Writing"
                    intro="Laravel, Rust, .NET, and whatever tooling rabbit hole has me this month. Mostly code, occasionally opinions."
                />
                <div {...stylex.props(styles.filters)}>
                    <div {...stylex.props(reveal(0))}>
                        <SearchInput
                            ref={searchRef}
                            type="search"
                            placeholder="Search posts…"
                            aria-label="Search posts"
                            autoComplete="off"
                            spellCheck={false}
                            hint="/"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </div>
                    <nav aria-label="Tags" {...stylex.props(styles.tagRow, reveal(1))}>
                        <Badge
                            href={blogUrl({ tag: null, search })}
                            variant={filters.tag ? 'outline' : 'solid'}
                            isCurrent={!filters.tag}
                            isFilter
                            style={badgeStyles.tag}
                        >
                            all
                        </Badge>
                        {tags.map((tag) => (
                            <Badge
                                key={tag.id}
                                // A second click on the applied tag clears it.
                                href={blogUrl({ tag: filters.tag === tag.slug ? null : tag.slug, search })}
                                variant={filters.tag === tag.slug ? 'solid' : 'outline'}
                                isCurrent={filters.tag === tag.slug}
                                isFilter
                                style={badgeStyles.tag}
                            >
                                {tag.slug}
                                <span {...stylex.props(styles.count)}>{tag.posts_count}</span>
                            </Badge>
                        ))}
                    </nav>
                    {posts.length > 0 ? (
                        <div ref={listRef}>
                            <AnimatePresence initial={false}>
                                {posts.map((post, index) => (
                                    <motion.div
                                        key={post.id}
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={transition}
                                        {...stylex.props(styles.fold)}
                                    >
                                        {/* The first visit's staggered reveal; Motion's own animation is on the wrapper. */}
                                        <div {...stylex.props(styles.row, reveal(index))}>
                                            <PostCard post={post} />
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <div {...stylex.props(styles.empty)}>
                            <div>
                                <p {...stylex.props(styles.emptyTitle)}>No matches</p>
                                <p {...stylex.props(styles.emptyDescription)}>
                                    {filters.tag
                                        ? `Nothing fits that filter in ${filters.tag}.`
                                        : 'Nothing fits that filter.'}
                                </p>
                            </div>
                            <Link href="/blog" {...stylex.props(styles.clear)}>
                                clear filters
                            </Link>
                        </div>
                    )}
                </div>
            </Main>
        </SiteLayout>
    );
};

export default Index;
