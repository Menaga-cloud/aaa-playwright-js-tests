const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { LoginPage } = require('../pageObjects/loginPage');
const { InventoryPage } = require('../pageObjects/inventoryPage');
const { getCredentials } = require('../utilities/credentialsHelper');

test.describe('SauceDemo UI smoke', () => {
  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      const name = testInfo.title.replace(/\W+/g, '_');
      await page.screenshot({ path: `artifacts/${name}.png`, fullPage: true }).catch(()=>{});
      const html = await page.content();
      fs.writeFileSync(path.join('artifacts', `${name}.html`), html);
    }
  });

  test('login and add to cart smoke', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const creds = getCredentials('standard_user');
    
    await login.goto();
    await login.login(creds.username, creds.password);
    expect(await inventory.isInventoryListVisible()).toBeTruthy();
    await inventory.addToCart('Sauce Labs Backpack');
    expect(await inventory.getCartBadgeText()).toBe('1');
  });
});
