import { test } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPages.js';

test('Completar registro en Your Store', async ({ page }) => {
  const registerPage = new RegisterPage(page);

  await registerPage.goto();
  await registerPage.register(
    'Camila',
    'QA',
    `camila_${Date.now()}@mail.com`,
    '3001234567',
    'Password123'
  );
});