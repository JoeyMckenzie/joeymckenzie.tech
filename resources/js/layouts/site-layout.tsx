import { AppShell } from '@astryxdesign/core/AppShell';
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
                <VStack gap={8}>{children}</VStack>
            </Section>
        </AppShell>
    );
};

export { SiteLayout };
