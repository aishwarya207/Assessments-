import {test,expect} from '@playwright/test';
test('Verify Business Insurance Page', async({page}) => {
    await page.goto("https://www.thehartford.com/");
    await page.waitForLoadState('domcontentloaded');
    await page.getByRole('link', {name:/Business Insurance/i}).click();
    await expect(page).toHaveURL(/business/i);
    await expect(page.locator("h1")).toBeVisible();
});