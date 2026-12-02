import * as stylex from '@stylexjs/stylex';

import { breakpoints, colors, fonts } from '@/tokens.stylex';

const styles = stylex.create({
    list: { display: 'flex', flexDirection: 'column', gap: 16 },
    row: {
        display: 'grid',
        gap: { default: 2, [breakpoints.sm]: 20 },
        gridTemplateColumns: { default: null, [breakpoints.sm]: '11rem 1fr' },
        fontSize: '0.875rem',
    },
    name: { color: colors.foreground, fontFamily: fonts.mono },
    note: { color: colors.mutedForeground },
});

interface Entry {
    name: string;
    note: string;
}

/** Name and note rows, mono name on the left, as on /uses and /colophon. */
const NameList = ({ entries }: { entries: Entry[] }) => (
    <ul {...stylex.props(styles.list)}>
        {entries.map((entry) => (
            <li key={entry.name} {...stylex.props(styles.row)}>
                <span {...stylex.props(styles.name)}>{entry.name}</span>
                <span {...stylex.props(styles.note)}>{entry.note}</span>
            </li>
        ))}
    </ul>
);

export { type Entry, NameList };
