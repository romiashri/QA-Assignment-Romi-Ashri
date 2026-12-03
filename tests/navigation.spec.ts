import { expect, test } from '../fixtures/test';

test.describe('Logout & Navigation', { tag: '@regression' }, () => {
  test('open Cart while signed out redirects to login', async ({
    baseURL,
    page,
    cartPage,
    loginPage,
  }) => {
    if (!baseURL) {
      throw new Error('Set BASE_URL in .env using .env.example as a reference.');
    }

    await cartPage.openDirectly();

    await expect(page).toHaveURL('/');
    await expect.soft(loginPage.loginButton).toBeVisible();
    await expect.soft(loginPage.errorMessage).toHaveText(
      "Epic sadface: You can only access '/cart.html' when you are logged in.",
    );
  });

  test.describe('Signed in', () => {
    test.beforeEach(async ({ signInAsStandardUser, productsPage }) => {
      await signInAsStandardUser();
      await expect(productsPage.title).toHaveText('Products');
    });

    test('logout returns to the login page', { tag: '@smoke' }, async ({ page, productsPage, loginPage }) => {
      await productsPage.logOut();

      await expect(page).toHaveURL('/');
      await expect(loginPage.loginButton).toBeVisible();
    });

    test('reopen Products after logout', async ({ page, productsPage, loginPage }) => {
      await productsPage.logOut();
      await expect(loginPage.loginButton).toBeVisible();

      await productsPage.openDirectly();

      await expect(page).toHaveURL('/');
      await expect.soft(loginPage.loginButton).toBeVisible();
      await expect.soft(loginPage.errorMessage).toHaveText(
        "Epic sadface: You can only access '/inventory.html' when you are logged in.",
      );
    });

    test('Back to products returns to the catalog', async ({
      page,
      productsPage,
      productDetailsPage,
    }) => {
      const productName = 'Sauce Labs Backpack';
      await productsPage.openProduct(productName);
      await expect(productDetailsPage.backToProductsButton).toBeVisible();

      await productDetailsPage.backToProducts();

      await expect(page).toHaveURL('/inventory.html');
      await expect(productsPage.title).toHaveText('Products');
      await expect(productsPage.productNames.filter({ hasText: productName })).toHaveText(productName);
    });

    test('All Items in the menu returns from Cart to Products', async ({
      page,
      cartPage,
      productsPage,
    }) => {
      await cartPage.open();
      await expect(cartPage.title).toHaveText('Your Cart');

      await productsPage.openFromMenu();

      await expect(page).toHaveURL('/inventory.html');
      await expect(productsPage.title).toHaveText('Products');
    });

    test('browser Back after logout keeps Products protected', async ({
      page,
      productsPage,
      loginPage,
    }) => {
      await productsPage.logOut();
      await expect(page).toHaveURL('/');
      await expect(loginPage.loginButton).toBeVisible();

      await page.goBack();

      await expect(page).toHaveURL('/');
      await expect.soft(loginPage.loginButton).toBeVisible();
      await expect.soft(productsPage.productCards).toHaveCount(0);
    });
  });
});
