import {test, expect} from '@playwright/test';
test('Verify Home Page', async({page}) => {
    await page.goto("https://www.thehartford.com/");
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/thehartford/);
    await expect(page).toHaveTitle(/Hartford/i);
    
});