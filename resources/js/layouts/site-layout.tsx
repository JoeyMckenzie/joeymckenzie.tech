import * as stylex from '@stylexjs/stylex';
import type { ReactNode } from 'react';

import { Grain } from '@/components/grain';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { colors } from '@/tokens.stylex';

const styles = stylex.create({
    shell: {
        display: 'flex',
        minHeight: '100vh',
        flexDirection: 'column',
        backgroundColor: colors.background,
        color: colors.foreground,
        '--selection-bg': colors.primary,
        '--selection-fg': colors.primaryForeground,
    },
    // Route changes fade this out and the next page in, under the pinned header (see app.css).
    content: { flex: '1', viewTransitionName: 'page' },
});

/** Every page's chrome. Pages put their content in `<Main>`. */
const SiteLayout = ({ children }: { children: ReactNode }) => (
    <div {...stylex.props(styles.shell)}>
        <SiteHeader />
        <div {...stylex.props(styles.content)}>{children}</div>
        <SiteFooter />
        <Grain />
    </div>
);

export { SiteLayout };
