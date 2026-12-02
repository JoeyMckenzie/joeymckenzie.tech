import '@fontsource/geist-sans';
import '@fontsource/geist-mono';
import '../css/app.css';
import { LinkProvider } from '@astryxdesign/core/Link';
import { Theme } from '@astryxdesign/core/theme';
import { createInertiaApp, Link, router } from '@inertiajs/react';

import { defaultThemeSlug, themeModes, themes } from '../../astryx-themes';

void createInertiaApp({
    serverHead: true,
    progress: {
        color: '#f0b46a',
    },
    withApp: (app) => (
        <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? 'system'}>
            <LinkProvider component={Link}>{app}</LinkProvider>
        </Theme>
    ),
});

if (import.meta.env.DEV && typeof document !== 'undefined') {
    document.addEventListener('laravel:restarted', (event) => {
        event.preventDefault();
        router.reload();
    });
}
