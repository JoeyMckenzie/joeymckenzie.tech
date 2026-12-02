import { expect, test } from './fixtures/index.ts';

test('the nav and footer reach every page', async ({ page }) => {
    await page.goto('/');

    for (const [link, heading] of [
        ['Now', 'Now'],
        ['Uses', 'Uses'],
        ['CV', 'Joey McKenzie'],
        ['Blog', 'Blog'],
    ]) {
        await page
            .getByRole('navigation', { name: 'Top navigation' })
            .getByRole('link', { name: link, exact: true })
            .click();
        await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    }

    for (const [link, heading] of [
        ['Archive', 'Archive'],
        ['Colophon', 'Colophon'],
    ]) {
        await page.getByRole('navigation', { name: 'Footer' }).getByRole('link', { name: link }).click();
        await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    }
});
