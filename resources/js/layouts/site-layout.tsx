import { AppShell } from '@astryxdesign/core/AppShell';
import { Divider } from '@astryxdesign/core/Divider';
import { HStack } from '@astryxdesign/core/HStack';
import { Link } from '@astryxdesign/core/Link';
import { Section } from '@astryxdesign/core/Section';
import { TopNav, TopNavHeading, TopNavItem } from '@astryxdesign/core/TopNav';
import { VStack } from '@astryxdesign/core/VStack';
import { usePage } from '@inertiajs/react';
import * as stylex from '@stylexjs/stylex';
import type { ReactNode } from 'react';

const styles = stylex.create({
    centered: { marginInlineStart: 'auto', marginInlineEnd: 'auto' },
});

const nav = [
    { href: '/', label: 'Home' },
    { href: '/blog', label: 'Blog' },
    { href: '/now', label: 'Now' },
    { href: '/uses', label: 'Uses' },
    { href: '/cv', label: 'CV' },
];

const footerLinks = [
    { href: '/archive', label: 'Archive' },
    { href: '/colophon', label: 'Colophon' },
];

const socials = [
    { href: 'https://github.com/joeymckenzie', label: 'GitHub' },
    { href: 'https://x.com/_joeyMcKenzie', label: 'X' },
    { href: 'https://linkedin.com/in/joeymckenzie', label: 'LinkedIn' },
];

interface Props {
    children: ReactNode;
}

const SiteLayout = ({ children }: Props) => {
    const { url, props } = usePage<{ name: string }>();
    const path = url.split('?')[0];

    return (
        <AppShell
            height="auto"
            variant="surface"
            topNav={
                <TopNav heading={<TopNavHeading heading={props.name} headingHref="/" />}>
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
                <VStack gap={8}>
                    <VStack gap={8}>{children}</VStack>
                    <VStack gap={6}>
                        <Divider />
                        <nav aria-label="Footer">
                            <HStack gap={4} wrap="wrap">
                                {footerLinks.map((link) => (
                                    <Link key={link.href} href={link.href} color="secondary" isStandalone>
                                        {link.label}
                                    </Link>
                                ))}
                                {socials.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        color="secondary"
                                        isStandalone
                                        isExternalLink
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </HStack>
                        </nav>
                    </VStack>
                </VStack>
            </Section>
        </AppShell>
    );
};

export { SiteLayout };
