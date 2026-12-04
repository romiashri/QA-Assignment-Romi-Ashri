import { expect, test } from '../fixtures/test';

test('login page matches the reference screenshot', async ({ baseURL, page, loginPage }) => {
  if (!baseURL) {
    throw new Error('Set BASE_URL in .env using .env.example as a reference.');
  }

  await loginPage.open();
  await expect(loginPage.loginButton).toBeVisible();
  await expect(page).toHaveScreenshot('login-page.png', { 
    animations: 'disabled',
    maxDiffPixels: 1200 });
});
