import {test,expect} from '@playwright/test';
test('Verify Auto Insurance', async({page}) => {
    await page.goto("https://www.thehartford.com/");
    await page.waitForLoadState('domcontentloaded');
    await page.getByRole('link', {name: 'Auto Insurance'}).click();
    await expect(page).toHaveURL(/auto-insurance/i);
    await expect(page.locator("h1")).toBeVisible();

});