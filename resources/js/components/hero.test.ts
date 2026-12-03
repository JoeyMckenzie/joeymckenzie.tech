import { describe, expect, it } from 'vite-plus/test';

import { heroAtLeast, heroSrcSet } from '@/components/hero';

const hero = (hero_width: number | null) => ({
    hero_image: 'https://cdn.example.com/images/blog/v1.2/meme.jpg',
    hero_width,
});

describe('heroSrcSet', () => {
    it('lists only the variants narrower than the original, then the original at its own width', () => {
        expect(heroSrcSet(hero(960))).toBe(
            'https://cdn.example.com/images/blog/v1.2/meme.640w.webp 640w, https://cdn.example.com/images/blog/v1.2/meme.jpg 960w',
        );
        expect(heroSrcSet(hero(4000))).toContain(
            'meme.1280w.webp 1280w, https://cdn.example.com/images/blog/v1.2/meme.1536w.webp 1536w, https://cdn.example.com/images/blog/v1.2/meme.jpg 4000w',
        );
    });

    it('leaves heroes without a measured width to their plain src', () => {
        expect(heroSrcSet(hero(null))).toBeUndefined();
    });
});

describe('heroAtLeast', () => {
    it('picks the smallest variant that covers the slot at 2x, else the original', () => {
        expect(heroAtLeast(hero(960), 64)).toBe('https://cdn.example.com/images/blog/v1.2/meme.128w.webp');
        expect(heroAtLeast(hero(960), 500)).toBe('https://cdn.example.com/images/blog/v1.2/meme.jpg');
        expect(heroAtLeast(hero(null), 64)).toBe('https://cdn.example.com/images/blog/v1.2/meme.jpg');
    });
});
