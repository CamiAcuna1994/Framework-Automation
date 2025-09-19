import { test, expect } from '@playwright/test';

test('Flujo de compra completo en Your Store con Sony VAIO y iPod Classic', async ({ page }) => {

await page.goto('https://opencart.abstracta.us/index.php?route=account/login');
await page.fill('#input-email', 'mcamila18@hotmail.com');
await page.fill('#input-password', 'Camila123');
await page.click('input[value="Login"]');
await expect(page).toHaveURL(/.*route=account\/account/);
await page.fill('input[name="search"]', 'Sony VAIO');
await page.click('button.btn.btn-default.btn-lg');
await page.click('a:has-text("Sony VAIO")');
await page.click('#button-cart');
await page.waitForTimeout(2000);
await page.fill('input[name="search"]', 'iPod Classic');
await page.click('button.btn.btn-default.btn-lg');
await page.click('a:has-text("iPod Classic")');
await page.click('#button-cart');
await page.waitForTimeout(2000);
await page.click('a:has-text("Shopping Cart")');
await page.waitForURL(/route=checkout\/cart/);
await page.waitForTimeout(1500);

const cartTable = page.locator('#content form table');
const rowIpod = cartTable.locator('tr', {has: page.getByRole('link', { name: 'iPod Classic', exact: true }),
});

await expect(rowIpod).toHaveCount(1, { timeout: 10000 });
await rowIpod.locator('.btn-danger').click();
await expect(rowIpod).toHaveCount(0, { timeout: 10000 });
await page.waitForTimeout(2000); 

const rowSony = cartTable.locator('tr', {has: page.getByRole('link', { name: 'Sony VAIO', exact: true }),
});

await expect(rowSony).toHaveCount(1, { timeout: 10000 });
await rowSony.locator('input[name*="quantity"]').fill('2');
await rowSony.locator('(//button[@type="submit"])[1]').click();
await page.waitForTimeout(2000);
await page.locator("(//a[@class='btn btn-primary'])[1]").click();
await page.waitForTimeout(2000);
await page.locator('(//input[@id="button-payment-address"])[1]').click();
await page.waitForTimeout(2000);
await page.locator('(//input[@id="button-shipping-address"])[1]').click();
await page.waitForTimeout(2000);
await page.locator('(//input[@id="button-shipping-method"])[1]').click();
await page.waitForTimeout(2000);
await page.locator('(//input[@name="agree"])[1]').click();
await page.locator('(//input[@id="button-payment-method"])[1]').click();
await page.waitForTimeout(2000);
await page.locator('(//input[@id="button-confirm"])[1]').click();
await page.waitForTimeout(2000);

});