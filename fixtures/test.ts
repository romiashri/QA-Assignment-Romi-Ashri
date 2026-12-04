import { test as base } from '@playwright/test';
import { CartPage } from '../pages/cartPage';
import { CheckoutCompletePage } from '../pages/checkoutCompletePage';
import { CheckoutInformationPage } from '../pages/checkoutInformationPage';
import { CheckoutOverviewPage } from '../pages/checkoutOverviewPage';
import { LoginPage } from '../pages/loginPage';
import { ProductDetailsPage } from '../pages/productDetailsPage';
import { ProductsPage } from '../pages/productsPage';
import { requireEnv } from './env';

export const test = base.extend<{
  cartPage: CartPage;
  checkoutCompletePage: CheckoutCompletePage;
  checkoutInformationPage: CheckoutInformationPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  loginPage: LoginPage;
  productsPage: ProductsPage;
  productDetailsPage: ProductDetailsPage;
  signInAsStandardUser: () => Promise<void>;
}>({
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutCompletePage: async ({ page }, use) => {
    await use(new CheckoutCompletePage(page));
  },
  checkoutInformationPage: async ({ page }, use) => {
    await use(new CheckoutInformationPage(page));
  },
  checkoutOverviewPage: async ({ page }, use) => {
    await use(new CheckoutOverviewPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  productDetailsPage: async ({ page }, use) => {
    await use(new ProductDetailsPage(page));
  },
  signInAsStandardUser: async ({ baseURL, loginPage }, use) => {
    await use(async () => {
      if (!baseURL) {
        throw new Error('Set BASE_URL in .env using .env.example as a reference.');
      }

      await loginPage.open();
      await loginPage.signIn(requireEnv('STANDARD_USERNAME'), requireEnv('SAUCE_PASSWORD'));
    });
  },
});

export { expect } from './matchers';
