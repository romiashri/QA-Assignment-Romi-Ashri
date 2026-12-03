import { expect, test } from '../fixtures/test';

const backpack = 'Sauce Labs Backpack';
const bikeLight = 'Sauce Labs Bike Light';
const customer = { firstName: 'Alex', lastName: 'Taylor', postalCode: '10001' };

test.describe('Checkout', { tag: '@regression' }, () => {
  test.beforeEach(async ({ signInAsStandardUser, productsPage }) => {
    await signInAsStandardUser();
    await expect(productsPage.title).toHaveText('Products');
  });

  test('complete an order and return to Products', { tag: '@smoke' }, async ({
    productsPage,
    cartPage,
    checkoutInformationPage,
    checkoutOverviewPage,
    checkoutCompletePage,
  }) => {
    await productsPage.addToCart(backpack);
    await cartPage.open();
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.productNames).toHaveText([backpack]);

    await cartPage.checkout();
    await expect(checkoutInformationPage.title).toHaveText('Checkout: Your Information');
    await checkoutInformationPage.submitInformation(customer);

    await expect(checkoutOverviewPage.title).toHaveText('Checkout: Overview');
    await expect(checkoutOverviewPage.productNames).toHaveText([backpack]);
    await checkoutOverviewPage.finish();

    await expect(checkoutCompletePage.title).toHaveText('Checkout: Complete!');
    await expect(checkoutCompletePage.confirmation).toHaveText('Thank you for your order!');

    await checkoutCompletePage.backHome();
    await expect(productsPage.title).toHaveText('Products');
    await expect.soft(cartPage.badge).toHaveCartBadgeCount(0);
    await cartPage.open();
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.items).toHaveCount(0);
  });

  test('overview shows the correct subtotal, tax, and total', async ({
    productsPage,
    cartPage,
    checkoutInformationPage,
    checkoutOverviewPage,
  }) => {
    await productsPage.addToCart(backpack);
    await productsPage.addToCart(bikeLight);
    await cartPage.open();
    await cartPage.checkout();
    await checkoutInformationPage.submitInformation(customer);

    await expect(checkoutOverviewPage.title).toHaveText('Checkout: Overview');
    await expect(checkoutOverviewPage.productNames).toHaveCount(2);
    await expect.soft(checkoutOverviewPage.productNames).toContainText([backpack]);
    await expect.soft(checkoutOverviewPage.productNames).toContainText([bikeLight]);
    await expect.soft(checkoutOverviewPage.subtotal).toHaveText('Item total: $39.98');
    await expect.soft(checkoutOverviewPage.tax).toHaveText('Tax: $3.20');
    await expect.soft(checkoutOverviewPage.total).toHaveText('Total: $43.18');
  });

  test('first name is required', async ({
    productsPage,
    cartPage,
    checkoutInformationPage,
  }) => {
    await productsPage.addToCart(backpack);
    await cartPage.open();
    await cartPage.checkout();
    await checkoutInformationPage.submitInformation({ ...customer, firstName: '' });

    await expect.soft(checkoutInformationPage.title).toHaveText('Checkout: Your Information');
    await expect.soft(checkoutInformationPage.errorMessage).toHaveText('Error: First Name is required');
  });

  test('last name is required', async ({
    productsPage,
    cartPage,
    checkoutInformationPage,
  }) => {
    await productsPage.addToCart(backpack);
    await cartPage.open();
    await cartPage.checkout();
    await checkoutInformationPage.submitInformation({ ...customer, lastName: '' });

    await expect.soft(checkoutInformationPage.title).toHaveText('Checkout: Your Information');
    await expect.soft(checkoutInformationPage.errorMessage).toHaveText('Error: Last Name is required');
  });

  test('postal code is required', async ({
    productsPage,
    cartPage,
    checkoutInformationPage,
  }) => {
    await productsPage.addToCart(backpack);
    await cartPage.open();
    await cartPage.checkout();
    await checkoutInformationPage.submitInformation({ ...customer, postalCode: '' });

    await expect.soft(checkoutInformationPage.title).toHaveText('Checkout: Your Information');
    await expect.soft(checkoutInformationPage.errorMessage).toHaveText('Error: Postal Code is required');
  });

  test('canceling checkout returns to the cart with the item', async ({
    productsPage,
    cartPage,
    checkoutInformationPage,
  }) => {
    await productsPage.addToCart(backpack);
    await cartPage.open();
    await cartPage.checkout();
    await expect(checkoutInformationPage.title).toHaveText('Checkout: Your Information');

    await checkoutInformationPage.cancel();

    await expect(cartPage.title).toHaveText('Your Cart');
    await expect.soft(cartPage.productNames).toHaveText([backpack]);
    await expect.soft(cartPage.badge).toHaveCartBadgeCount(1);
  });
});
