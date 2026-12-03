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

if (import.meta.env.DEV && typeof document !== 'undefined') {
    document.addEventListener('laravel:restarted', (event) => {
        event.preventDefault();
        router.reload();
    });
}
