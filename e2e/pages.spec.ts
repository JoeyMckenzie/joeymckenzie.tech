import { expect, test } from './fixtures/index.ts';

test('the nav and footer reach every page', async ({ page }) => {
    await page.goto('/');

    for (const [link, heading] of [
        ['now', 'Now.'],
        ['uses', 'Uses.'],
        ['cv', 'Joey McKenzie.'],
        ['blog', 'Writing.'],
    ]) {
        await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: link, exact: true }).click();
        await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    }

    for (const [link, heading] of [
        ['archive', 'Archive.'],
        ['colophon', 'Colophon.'],
    ]) {
        await page.getByRole('navigation', { name: 'Footer' }).getByRole('link', { name: link }).click();
        await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    }
});
