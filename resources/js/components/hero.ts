import type { Post } from '@/types/models';

// The widths `npm run content:build` writes beside each hero as `<name>.<width>w.webp` (scripts/build-content.ts).
const VARIANT_WIDTHS = [128, 640, 1280, 1536];

type Hero = Pick<Post, 'hero_image' | 'hero_width'>;

/** Only heroes in content/images have a measured width, and with it the variants narrower than the original. */
const variants = ({ hero_image, hero_width }: Hero) =>
    hero_image && hero_width
        ? VARIANT_WIDTHS.filter((width) => width < hero_width).map((width) => ({
              width,
              url: hero_image.replace(/\.[^./]+$/, `.${width}w.webp`),
          }))
        : [];

/** Every size of the hero for `srcset`, the original last at its own width. */
export function heroSrcSet(post: Hero): string | undefined {
    const sizes = variants(post).filter(({ width }) => width > 128);
    if (!post.hero_image || !post.hero_width || sizes.length === 0) return undefined;
    return [...sizes, { width: post.hero_width, url: post.hero_image }]
        .map(({ width, url }) => `${url} ${width}w`)
        .join(', ');
}

/** The smallest copy that still covers a `cssWidth`-pixel slot on a 2x screen, or the original. */
export function heroAtLeast(post: Hero, cssWidth: number): string | null {
    return variants(post).find(({ width }) => width >= cssWidth * 2)?.url ?? post.hero_image;
}
