// Google Fonts' Geist, the build the old site used through next/font, as variable fonts.
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '../css/app.css';
import { createInertiaApp, router } from '@inertiajs/react';

void createInertiaApp({
    serverHead: true,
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
