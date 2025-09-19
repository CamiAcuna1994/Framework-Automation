import { test } from '@playwright/test';
import { PasswordResetPage } from '../pages/PasswordResetPage.js';

test('Restablecer contraseña en Your Store', async ({ page }) => {
  const resetPage = new PasswordResetPage(page);

  await resetPage.goto();
  await resetPage.resetPassword('mcamila18@hotmail.com');
});