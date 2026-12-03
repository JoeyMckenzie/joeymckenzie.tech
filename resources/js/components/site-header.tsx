import * as stylex from '@stylexjs/stylex';
import { Link, usePage } from '@inertiajs/react';

import { breakpoints, colors, fonts, text, tracking } from '@/tokens.stylex';
import { SocialLinks } from '@/components/social-links';
import { nav } from '@/site';

const styles = stylex.create({
    header: {
        borderBottomWidth: 1,
        borderBottomStyle: 'solid',
        borderBottomColor: colors.border,
        // Pinned during route transitions, so content changes under a still header.
        viewTransitionName: 'site-header',
    },
    nav: {
        marginInline: 'auto',
        display: 'flex',
        width: '100%',
        maxWidth: '48rem',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        paddingInline: 16,
    },
    list: { display: 'flex', alignItems: 'center' },
    item: { position: 'relative' },
    link: {
        display: 'block',
        paddingInline: 12,
        paddingBlock: 16,
        fontFamily: fonts.mono,
        fontSize: text.label,
        lineHeight: text.labelLineHeight,
        letterSpacing: tracking.label,
        transitionProperty: 'color',
        transitionDuration: '200ms',
    },
    linkActive: { color: colors.primary },
    linkIdle: {
        color: { default: colors.mutedForeground, ':hover': colors.foreground },
    },
    indicator: {
        position: 'absolute',
        insetInline: 12,
        bottom: -1,
        height: 1,
        backgroundColor: colors.primary,
        // Named apart from the pinned header so the underline slides to the new route's item.
        viewTransitionName: 'nav-active',
    },
    socials: { display: { default: 'flex', [breakpoints.belowSm]: 'none' } },
});

export function SiteHeader() {
    const pathname = usePage().url.split('?')[0];

    return (
        <header {...stylex.props(styles.header)}>
            <nav aria-label="Main" {...stylex.props(styles.nav)}>
                <ul {...stylex.props(styles.list)}>
                    {nav.map((item) => {
                        // `/` would prefix-match every route, so it is exact.
                        const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

                        return (
                            <li key={item.href} {...stylex.props(styles.item)}>
                                <Link
                                    href={item.href}
                                    aria-current={active ? 'page' : undefined}
                                    {...stylex.props(styles.link, active ? styles.linkActive : styles.linkIdle)}
                                >
                                    {item.label}
                                </Link>
                                {active && <span aria-hidden="true" {...stylex.props(styles.indicator)} />}
                            </li>
                        );
                    })}
                </ul>
                <SocialLinks size={16} style={styles.socials} />
            </nav>
        </header>
    );
}
