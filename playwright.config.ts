import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env.E2E_PORT ?? 8100);
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
    testDir: 'e2e',
    // Every test resets the one e2e database, so tests run one at a time.
    workers: 1,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
    use: {
        baseURL,
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
    },
    projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
    webServer: {
        command: 'cargo run --quiet -- migrate --force && cargo run --quiet',
        url: `${baseURL}/up`,
        reuseExistingServer: !process.env.CI,
        timeout: 600_000,
        stdout: 'pipe',
        // Overrides `.env` so the suite gets its own database and never touches imported posts.
        env: {
            APP_ENV: 'e2e',
            APP_NAME: 'joeymckenzie.tech',
            APP_URL: baseURL,
            SERVER_PORT: String(port),
            DATABASE_URL: process.env.E2E_DATABASE_URL ?? 'postgres://postgres@127.0.0.1/laravel_e2e',
            CACHE_STORE: 'memory',
            SESSION_DRIVER: 'memory',
            QUEUE_CONNECTION: 'sync',
        },
    },
});
