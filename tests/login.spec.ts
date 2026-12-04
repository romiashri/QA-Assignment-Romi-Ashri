import { requireEnv } from '../fixtures/env';
import { expect, test } from '../fixtures/test';

test.describe('Login', { tag: '@regression' }, () => {
  test.beforeEach(async ({ baseURL, loginPage }) => {
    if (!baseURL) {
      throw new Error('Set BASE_URL in .env using .env.example as a reference.');
    }
    await loginPage.open();
  });

  test('login with standard user', { tag: '@smoke' }, async ({ page, loginPage, productsPage }) => {
    await loginPage.signIn(requireEnv('STANDARD_USERNAME'), requireEnv('SAUCE_PASSWORD'));

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(productsPage.title).toHaveText('Products');
  });

  test('login with locked account', async ({ page, loginPage }) => {
    await loginPage.signIn(requireEnv('LOCKED_OUT_USERNAME'), requireEnv('SAUCE_PASSWORD'));

    await expect.soft(page).toHaveURL('/');
    await expect.soft(loginPage.errorMessage).toBeVisible();
    await expect.soft(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
  });

  test('login with performance glitch user', async ({ page, loginPage, productsPage }) => {
    await loginPage.signIn(requireEnv('PERFORMANCE_GLITCH_USERNAME'), requireEnv('SAUCE_PASSWORD'));

    await expect(page).toHaveURL(/\/inventory\.html$/, { timeout: 10_000 });
    await expect(productsPage.title).toHaveText('Products', { timeout: 10_000 });
  });

  test('login with wrong password', async ({ page, loginPage }) => {
    await loginPage.signIn(requireEnv('STANDARD_USERNAME'), 'intentionally-invalid-password');

    await expect.soft(page).toHaveURL('/');
    await expect.soft(loginPage.errorMessage).toBeVisible();
    await expect.soft(loginPage.errorMessage).toHaveText(
      'Epic sadface: Username and password do not match any user in this service',
    );
  });

  test('login without username', async ({ page, loginPage }) => {
    await loginPage.signIn('', requireEnv('SAUCE_PASSWORD'));

    await expect.soft(page).toHaveURL('/');
    await expect.soft(loginPage.errorMessage).toBeVisible();
    await expect.soft(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');
  });

  test('login without password', async ({ page, loginPage }) => {
    await loginPage.signIn(requireEnv('STANDARD_USERNAME'), '');

    await expect.soft(page).toHaveURL('/');
    await expect.soft(loginPage.errorMessage).toBeVisible();
    await expect.soft(loginPage.errorMessage).toHaveText('Epic sadface: Password is required');
  });
});
