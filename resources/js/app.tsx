// Google Fonts' Geist, the build the old site used through next/font, as variable fonts.
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '../css/app.css';
import { createInertiaApp, router } from '@inertiajs/react';

const reducedMotion = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Every iOS browser runs WebKit, which places view transition snapshots without the browser's toolbar insets or the
// scroll position (WebKit bugs 285400 and 330927): pages jump on tap and snap back when the transition ends. iPadOS
// reports itself as a Mac, so touch support tells it apart.
const iosWebKit = () =>
    typeof navigator !== 'undefined' &&
    (/iPhone|iPad|iPod/.test(navigator.userAgent) ||
        (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1));

void createInertiaApp({
    serverHead: true,
    defaults: {
        // Every page change runs as a view transition (styled in app.css). Visits that keep the page, such as
        // /blog's filters, are left to that page's Motion list. Reduced motion and iOS swap pages instantly.
        visitOptions: (_href, options) => ({
            viewTransition: !options.preserveState && !reducedMotion() && !iosWebKit(),
        }),
    },
    progress: {
        color: '#f0b46a',
    },
});

// Under the dev server, StyleX serves its rules at Vite's /virtual:stylex.css and links that only from HTML Vite
// serves, but resources/views/app.html renders ours. Building the URL from import.meta.url's origin, not with
// `new URL(path, import.meta.url)`, keeps Vite from rewriting it as an asset import.
if (import.meta.hot && typeof document !== 'undefined') {
    const href = `${new URL(import.meta.url).origin}/virtual:stylex.css`;
    let sheet = Object.assign(document.createElement('link'), { rel: 'stylesheet', href });
    document.head.append(sheet);
    import.meta.hot.on('stylex:css-update', () => {
        // Swap sheets once the new one loads, so the page never paints without styles.
        const next = Object.assign(document.createElement('link'), {
            rel: 'stylesheet',
            href: `${href}?t=${Date.now()}`,
        });
        next.addEventListener(
            'load',
            () => {
                sheet.remove();
                sheet = next;
            },
            { once: true },
        );
        sheet.after(next);
    });
}

if (import.meta.env.DEV && typeof document !== 'undefined') {
    document.addEventListener('laravel:restarted', (event) => {
        event.preventDefault();
        router.reload();
    });
}
