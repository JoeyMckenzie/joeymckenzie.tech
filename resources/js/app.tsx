// Google Fonts' Geist, the build the old site used through next/font, as variable fonts.
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '../css/app.css';
import { createInertiaApp, router } from '@inertiajs/react';

const reducedMotion = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

void createInertiaApp({
    serverHead: true,
    defaults: {
        // Every page change runs as a view transition (styled in app.css). Visits that keep the page, such as
        // /blog's filters, are left to that page's Motion list, and reduced motion swaps pages instantly.
        visitOptions: (_href, options) => ({ viewTransition: !options.preserveState && !reducedMotion() }),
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
