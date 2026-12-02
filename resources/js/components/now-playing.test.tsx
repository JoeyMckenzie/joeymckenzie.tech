import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vite-plus/test';

import { NowPlaying, type Track } from '@/components/now-playing';

function respondWith(nowPlaying: Track | null) {
    vi.stubGlobal(
        'fetch',
        vi.fn(async () => new Response(JSON.stringify({ nowPlaying }))),
    );
}

afterEach(() => {
    vi.unstubAllGlobals();
});

describe('NowPlaying', () => {
    it('links the current track to Spotify', async () => {
        respondWith({
            title: 'Paranoid Android',
            artist: 'Radiohead',
            albumImage: null,
            href: 'https://open.spotify.com/track/1',
        });
        render(<NowPlaying />);

        const link = await screen.findByRole('link', { name: 'Paranoid Android — Radiohead' });
        expect(link.getAttribute('href')).toBe('https://open.spotify.com/track/1');
        expect(fetch).toHaveBeenCalledWith('/now-playing', expect.anything());
    });

    it('says so when nothing is playing', async () => {
        respondWith(null);
        render(<NowPlaying />);

        expect(await screen.findByText('not listening')).toBeTruthy();
        expect(screen.queryByRole('link')).toBeNull();
    });
});
