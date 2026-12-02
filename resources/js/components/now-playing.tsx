import * as stylex from '@stylexjs/stylex';
import { useEffect, useState } from 'react';

import { colors, fonts, text, tracking } from '@/tokens.stylex';

export type Track = { title: string; artist: string; albumImage: string | null; href: string | null };

const POLL_MS = 30_000;

const styles = stylex.create({
    // Titles keep their own case, unlike the lowercase footer links around it.
    row: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        minWidth: 0,
        color: colors.mutedForeground,
        fontFamily: fonts.mono,
        fontSize: text.label,
        lineHeight: text.labelLineHeight,
        letterSpacing: tracking.label,
    },
    glyph: { color: colors.primary, flexShrink: 0 },
    track: {
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        color: { default: 'inherit', ':hover': colors.primary },
        transitionProperty: 'color',
        transitionDuration: '200ms',
    },
});

/** Polls `/now-playing`, which caches Spotify for 30 seconds, so a tab left open stays current. */
export function NowPlaying() {
    const [track, setTrack] = useState<Track | null>(null);

    useEffect(() => {
        let active = true;
        const load = async () => {
            try {
                const response = await fetch('/now-playing', { headers: { accept: 'application/json' } });
                const body = (await response.json()) as { nowPlaying: Track | null };
                if (active) setTrack(body.nowPlaying);
            } catch {
                if (active) setTrack(null);
            }
        };
        void load();
        const timer = setInterval(load, POLL_MS);
        return () => {
            active = false;
            clearInterval(timer);
        };
    }, []);

    if (!track) {
        return (
            <p {...stylex.props(styles.row)}>
                <span {...stylex.props(styles.glyph)} aria-hidden="true">
                    ♪
                </span>
                not listening
            </p>
        );
    }

    const label = `${track.title} — ${track.artist}`;
    return (
        <p {...stylex.props(styles.row)}>
            <span {...stylex.props(styles.glyph)} aria-hidden="true">
                ▶
            </span>
            {track.href ? (
                <a href={track.href} target="_blank" rel="noreferrer" title={label} {...stylex.props(styles.track)}>
                    {label}
                </a>
            ) : (
                <span title={label} {...stylex.props(styles.track)}>
                    {label}
                </span>
            )}
        </p>
    );
}
