import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test('Validar login en Your Store', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('mcamila18@hotmail.com', 'Camila123');
  await page.waitForURL('**/index.php?route=account/account');
  
});