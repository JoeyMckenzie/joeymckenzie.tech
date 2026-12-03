import * as stylex from '@stylexjs/stylex';
import type { ReactNode } from 'react';

import { colors, fonts, text, tracking } from '@/tokens.stylex';

const styles = stylex.create({
    row: { display: 'flex', alignItems: 'center', gap: 16 },
    label: {
        color: colors.mutedForeground,
        fontFamily: fonts.mono,
        fontSize: text.label,
        lineHeight: text.labelLineHeight,
        letterSpacing: tracking.label,
        textTransform: 'lowercase',
        whiteSpace: 'nowrap',
    },
    rule: { flex: '1', height: 1, backgroundColor: colors.border },
    period: { color: colors.primary },
    sections: { marginTop: 48, display: 'flex', flexDirection: 'column', gap: 40 },
    section: (gap: number) => ({ display: 'flex', flexDirection: 'column', gap }),
});

/** The column of labelled sections under a page header, as on /now, /uses, and /colophon. */
export function Sections({ children }: { children: ReactNode }) {
    return <div {...stylex.props(styles.sections)}>{children}</div>;
}

/** `gap` is the space under the label: the old site used 16 on /now and 20 elsewhere. */
export function Section({ title, gap = 20, children }: { title: string; gap?: number; children: ReactNode }) {
    return (
        <section {...stylex.props(styles.section(gap))}>
            <SectionLabel>{title}</SectionLabel>
            {children}
        </section>
    );
}

export function SectionLabel({ children, action }: { children: ReactNode; action?: ReactNode }) {
    return (
        <div {...stylex.props(styles.row)}>
            <h2 {...stylex.props(styles.label)}>
                {children}
                <span {...stylex.props(styles.period)}>.</span>
            </h2>
            <span {...stylex.props(styles.rule)} aria-hidden="true" />
            {action}
        </div>
    );
}
