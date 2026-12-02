import * as stylex from '@stylexjs/stylex';
import type { MouseEvent, ReactNode } from 'react';

import { colors, fonts, radius } from '@/tokens.stylex';

const styles = stylex.create({
    prose: {
        '--prose-body': colors.foreground,
        '--prose-headings': '#fff',
        '--prose-muted': colors.mutedForeground,
        '--prose-links': colors.primary,
        '--prose-rule': colors.border,
        '--prose-code-bg': colors.secondary,
        '--prose-mono': fonts.mono,
        '--prose-radius': radius.lg,
    },
});

const RESET_MS = 1600;

// The content build wraps each code block with a `.code-copy` button (see scripts/build-content.ts); one
// delegated handler copies whichever block was clicked.
const copyCode = async (event: MouseEvent<HTMLDivElement>) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('.code-copy');
    const code = button?.closest('.code-block')?.querySelector('code')?.textContent;
    if (!button || code == null) return;

    try {
        await navigator.clipboard.writeText(code);
    } catch {
        // Denied permission or an insecure origin. Nothing useful to say.
        return;
    }

    button.textContent = 'copied';
    button.dataset.copied = '';
    setTimeout(() => {
        button.textContent = 'copy';
        delete button.dataset.copied;
    }, RESET_MS);
};

/** Long-form text styled by resources/css/prose.css: an article's `html` from the content build, or `children`. */
export function Prose({ html, children }: { html?: string; children?: ReactNode }) {
    return html != null ? (
        <div
            data-prose
            onClick={(event) => void copyCode(event)}
            dangerouslySetInnerHTML={{ __html: html }}
            {...stylex.props(styles.prose)}
        />
    ) : (
        <div data-prose {...stylex.props(styles.prose)}>
            {children}
        </div>
    );
}
