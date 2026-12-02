import { AppShell } from '@astryxdesign/core/AppShell';
import { Section } from '@astryxdesign/core/Section';
import { colorVars, typographyVars } from '@astryxdesign/core/theme/tokens.stylex';
import { TopNav, TopNavItem } from '@astryxdesign/core/TopNav';
import { VStack } from '@astryxdesign/core/VStack';
import { Link, usePage } from '@inertiajs/react';
import * as stylex from '@stylexjs/stylex';
import { Fragment, type ReactNode } from 'react';

import { SocialLinks } from '@/components/social-links';

const nav = [
    { href: '/', label: 'Home' },
    { href: '/blog', label: 'Blog' },
    { href: '/now', label: 'Now' },
    { href: '/uses', label: 'Uses' },
    { href: '/cv', label: 'CV' },
];

const footerLinks = [
    { href: '/rss.xml', label: 'rss', isInertia: false },
    { href: '/archive', label: 'archive', isInertia: true },
    { href: '/colophon', label: 'colophon', isInertia: true },
];

const styles = stylex.create({
    centered: { marginInlineStart: 'auto', marginInlineEnd: 'auto' },
    header: { borderBottomWidth: 1, borderBottomStyle: 'solid', borderBottomColor: colorVars['--color-border'] },
    footer: {
        borderTopWidth: 1,
        borderTopStyle: 'solid',
        borderTopColor: colorVars['--color-border'],
    },
    footerInner: {
        marginInline: 'auto',
        display: 'flex',
        maxWidth: 760,
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        paddingInline: 16,
        paddingBlock: 40,
    },
    line: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        rowGap: 12,
        color: colorVars['--color-text-secondary'],
        fontFamily: typographyVars['--font-family-code'],
        fontSize: '0.6875rem',
        lineHeight: 1,
        letterSpacing: '0.18em',
        textTransform: 'lowercase',
    },
    slash: { paddingInline: 4, color: colorVars['--color-text-accent'], opacity: 0.6 },
    link: {
        color: { default: 'inherit', ':hover': colorVars['--color-text-accent'] },
        textDecoration: 'none',
        transitionProperty: 'color',
        transitionDuration: '200ms',
    },
});

const year = new Date().getFullYear();

const Slash = () => (
    <span aria-hidden {...stylex.props(styles.slash)}>
        /
    </span>
);

const SiteFooter = () => (
    <footer {...stylex.props(styles.footer)}>
        <div {...stylex.props(styles.footerInner)}>
            <nav aria-label="Footer" {...stylex.props(styles.line)}>
                <span>&copy; {year} Joey McKenzie</span>
                {footerLinks.map(({ href, label, isInertia }) => (
                    <Fragment key={href}>
                        <Slash />
                        {isInertia ? (
                            <Link href={href} {...stylex.props(styles.link)}>
                                {label}
                            </Link>
                        ) : (
                            <a href={href} {...stylex.props(styles.link)}>
                                {label}
                            </a>
                        )}
                    </Fragment>
                ))}
            </nav>
            <SocialLinks />
        </div>
    </footer>
);

interface Props {
    children: ReactNode;
}

const SiteLayout = ({ children }: Props) => {
    const path = usePage().url.split('?')[0];

    return (
        <AppShell
            height="auto"
            variant="surface"
            topNav={
                <TopNav endContent={<SocialLinks />} xstyle={styles.header}>
                    {nav.map((item) => (
                        <TopNavItem
                            key={item.href}
                            label={item.label}
                            href={item.href}
                            isSelected={item.href === '/' ? path === '/' : path.startsWith(item.href)}
                        />
                    ))}
                </TopNav>
            }
        >
            <Section variant="transparent" maxWidth={760} paddingBlock={8} xstyle={styles.centered}>
                <VStack gap={8}>{children}</VStack>
            </Section>
            <SiteFooter />
        </AppShell>
    );
};

export { SiteLayout };
