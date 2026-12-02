import { Link } from '@inertiajs/react';
import * as stylex from '@stylexjs/stylex';
import type { StyleXStyles } from '@stylexjs/stylex';
import type { ReactNode } from 'react';

import { colors, fonts, radius, text, tracking } from '@/tokens.stylex';

const styles = stylex.create({
    base: {
        display: 'inline-flex',
        height: 20,
        width: 'fit-content',
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        borderRadius: radius.xl4,
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: 'transparent',
        paddingInline: 8,
        paddingBlock: 2,
        fontSize: '0.75rem',
        fontWeight: 500,
        whiteSpace: 'nowrap',
        textDecoration: 'none',
        transitionProperty: 'background-color, color, border-color',
        transitionDuration: '150ms',
    },
    solid: {
        backgroundColor: colors.primary,
        color: colors.primaryForeground,
    },
    outline: {
        borderColor: colors.border,
        color: colors.foreground,
    },
    solidInteractive: {
        cursor: 'pointer',
        backgroundColor: {
            default: colors.primary,
            ':hover': `color-mix(in oklab, ${colors.primary} 80%, transparent)`,
        },
    },
    outlineInteractive: {
        cursor: 'pointer',
        backgroundColor: { default: null, ':hover': colors.muted },
        color: { default: colors.foreground, ':hover': colors.mutedForeground },
    },
});

export const badgeStyles = stylex.create({
    tag: {
        fontFamily: fonts.mono,
        fontSize: text.label,
        lineHeight: text.labelLineHeight,
        letterSpacing: tracking.label,
        textTransform: 'uppercase',
    },
});

/** A tag chip. With `href` it's a link; without, a plain label. */
export function Badge({
    variant = 'outline',
    href,
    isCurrent = false,
    isFilter = false,
    style,
    children,
}: {
    variant?: 'solid' | 'outline';
    href?: string;
    /** Marks a link as the filter currently applied, for the blog's tag chips. */
    isCurrent?: boolean;
    /** A filter chip: the visit keeps scroll position and page state, such as the search text. */
    isFilter?: boolean;
    style?: StyleXStyles;
    children: ReactNode;
}) {
    const props = stylex.props(
        styles.base,
        variant === 'solid' ? styles.solid : styles.outline,
        href != null && (variant === 'solid' ? styles.solidInteractive : styles.outlineInteractive),
        style,
    );

    return href != null ? (
        <Link
            href={href}
            aria-current={isCurrent || undefined}
            preserveScroll={isFilter}
            preserveState={isFilter}
            {...props}
        >
            {children}
        </Link>
    ) : (
        <span {...props}>{children}</span>
    );
}
