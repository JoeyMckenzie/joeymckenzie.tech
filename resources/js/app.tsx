import '../css/app.css';
import { LinkProvider } from '@astryxdesign/core/Link';
import { Theme } from '@astryxdesign/core/theme';
import { createInertiaApp, Link, router } from '@inertiajs/react';

import { defaultThemeSlug, themes } from '../../astryx-themes';

void createInertiaApp({
    serverHead: true,
    progress: {
        color: '#7aa2f7',
    },
    withApp: (app) => (
        <Theme theme={themes[defaultThemeSlug]}>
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
