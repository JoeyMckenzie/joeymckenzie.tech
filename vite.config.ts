import inertia from '@inertiajs/vite';
import stylex from '@stylexjs/unplugin';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig, lazyPlugins } from 'vite-plus';

export default defineConfig({
    lint: {
        // Listing plugins replaces Oxlint's defaults, so keep them alongside react.
        plugins: ['eslint', 'typescript', 'unicorn', 'oxc', 'react'],
        // The react plugin's correctness rules cover exhaustive-deps and jsx-key, but not this one.
        rules: { 'react/rules-of-hooks': 'error' },
        ignorePatterns: [
            'public/**',
            'bootstrap/**',
            'storage/**',
            'target/**',
            'test-results/**',
            'playwright-report/**',
        ],
        options: { denyWarnings: true, typeAware: true, typeCheck: true },
    },
    fmt: {
        printWidth: 120,
        tabWidth: 4,
        singleQuote: true,
        ignorePatterns: ['**/*.md', 'resources/views/**', '.backlog/**', 'bootstrap/**'],
    },
    plugins: lazyPlugins(() => [
        // Vitest runs Vite's dev server to transform tests, which the Laravel plugin refuses to start under CI. The
        // tests don't need its hot file or manifest, so leave it out there (test.alias keeps its `@` alias).
        process.env.VITEST
            ? []
            : laravel({
                  input: 'resources/js/app.tsx',
                  refresh: ['resources/views/**'],
                  // The Rust server uses HTTP by default.
                  detectTls: false,
              }),
        inertia(),
        // Keep StyleX before react() for Fast Refresh.
        // StyleX resolves `@/tokens.stylex` itself to compile the tokens, so it needs the `@` alias too.
        stylex.vite({ useCSSLayers: true, aliases: { '@/*': [`${import.meta.dirname}/resources/js/*`] } }),
        react(),
    ]),
    test: {
        include: ['resources/js/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'],
        environment: 'jsdom',
        setupFiles: ['resources/js/test-setup.ts'],
        alias: { '@': '/resources/js' },
    },
    server: {
        host: 'localhost',
        // The app writes to storage/ and Cargo to target/: neither is a change to the frontend.
        watch: { ignored: ['**/storage/**', '**/target/**'] },
    },
});
