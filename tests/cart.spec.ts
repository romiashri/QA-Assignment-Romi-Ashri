import { expect, test } from '../fixtures/test';

const backpack = 'Sauce Labs Backpack';
const bikeLight = 'Sauce Labs Bike Light';

test.describe('Cart', { tag: '@regression' }, () => {
  test.beforeEach(async ({ signInAsStandardUser, productsPage }) => {
    await signInAsStandardUser();
    await expect(productsPage.title).toHaveText('Products');
  });

  test('cart starts empty', async ({ cartPage }) => {
    await cartPage.open();

    await expect(cartPage.title).toHaveText('Your Cart');
    await expect.soft(cartPage.items).toHaveCount(0);
    await expect.soft(cartPage.badge).toHaveCartBadgeCount(0);
  });

  test('add one product', { tag: '@smoke' }, async ({ productsPage, cartPage }) => {
    const { price } = await productsPage.readProductDetails(backpack);

    await productsPage.addToCart(backpack);
    await cartPage.open();

    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.productNames).toHaveText([backpack]);
    await expect.soft(cartPage.quantityFor(backpack)).toHaveText('1');
    await expect.soft(cartPage.priceFor(backpack)).toHaveText(price);
    await expect.soft(cartPage.badge).toHaveCartBadgeCount(1);
  });

  test('add product from its details page', async ({ productsPage, productDetailsPage, cartPage }) => {
    await productsPage.openProduct(bikeLight);
    await expect(productDetailsPage.backToProductsButton).toBeVisible();
    await productDetailsPage.addToCart();
    await cartPage.open();

    await expect(cartPage.title).toHaveText('Your Cart');
    await expect.soft(cartPage.productNames).toHaveText([bikeLight]);
    await expect.soft(cartPage.badge).toHaveCartBadgeCount(1);
  });

  test('remove last item from Products', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart(backpack);
    await expect(cartPage.badge).toHaveCartBadgeCount(1);

    await productsPage.removeFromCart(backpack);

    await expect.soft(cartPage.badge).toHaveCartBadgeCount(0);
    await cartPage.open();
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.items).toHaveCount(0);
  });

  test('remove one of two items from cart', async ({ productsPage, cartPage }) => {
    await productsPage.addToCart(backpack);
    await productsPage.addToCart(bikeLight);
    await cartPage.open();
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.items).toHaveCount(2);
    await expect(cartPage.productNames.filter({ hasText: backpack })).toHaveCount(1);
    await expect(cartPage.productNames.filter({ hasText: bikeLight })).toHaveCount(1);
    await expect.soft(cartPage.badge).toHaveCartBadgeCount(2);

    await cartPage.removeProduct(backpack);

    await expect.soft(cartPage.productNames).toHaveText([bikeLight]);
    await expect.soft(cartPage.badge).toHaveCartBadgeCount(1);
  });

  test('continuing shopping preserves cart contents', async ({
    productsPage,
    cartPage,
  }) => {
    await productsPage.addToCart(backpack);
    await cartPage.open();
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.productNames).toHaveText([backpack]);

    await cartPage.continueShopping();

    await expect(productsPage.title).toHaveText('Products');
    await expect.soft(cartPage.badge).toHaveCartBadgeCount(1);
    await cartPage.open();
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.productNames).toHaveText([backpack]);
  });
});
