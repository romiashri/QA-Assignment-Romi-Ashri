import { expect, test } from '../fixtures/test';

const productsAlphabetically = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

function sortPricesLowToHigh(pricesByProduct: Record<string, string>) {
  return Object.values(pricesByProduct).sort(
    (left, right) => Number(left.slice(1)) - Number(right.slice(1)),
  );
}

test.describe('Products', { tag: '@regression' }, () => {
  test.beforeEach(async ({ signInAsStandardUser, productsPage }) => {
    await signInAsStandardUser();
    await expect(productsPage.title).toHaveText('Products');
  });

  test('catalog displays all products', { tag: '@smoke' }, async ({ productsPage }) => {
    await expect(productsPage.productCards).toHaveCount(productsAlphabetically.length);
    await expect.soft(productsPage.productNames).toHaveText(productsAlphabetically);
    await expect.soft(productsPage.productPrices).toHaveText(
      productsAlphabetically.map(() => /^\$\d+\.\d{2}$/),
    );
  });
  
  test('product details match the catalog card', async ({
    page,
    productsPage,
    productDetailsPage,
  }) => {
    const productName = 'Sauce Labs Backpack';
    const { description, price } = await productsPage.readProductDetails(productName);

    await productsPage.openProduct(productName);

    await expect(page).toHaveURL(/\/inventory-item\.html\?id=\d+$/);
    await expect(productDetailsPage.backToProductsButton).toBeVisible();
    await expect.soft(productDetailsPage.name).toHaveText(productName);
    await expect.soft(productDetailsPage.description).toHaveText(description);
    await expect.soft(productDetailsPage.price).toHaveText(price);
  });

  test('sort names from A to Z', async ({ productsPage }) => {
    await productsPage.sortBy('Name (Z to A)');
    await expect(productsPage.productNames.first()).toHaveText('Test.allTheThings() T-Shirt (Red)');

    await productsPage.sortBy('Name (A to Z)');

    await expect(productsPage.productNames).toHaveText(productsAlphabetically);
  });

  test('sort names from Z to A', async ({ productsPage }) => {
    await productsPage.sortBy('Name (Z to A)');

    await expect(productsPage.productNames).toHaveText([...productsAlphabetically].reverse());
  });

  test('sort prices from low to high', async ({ productsPage }) => {
    await expect(productsPage.productCards).toHaveCount(productsAlphabetically.length);
    const originalPrices = await productsPage.readPricesByProduct();
    const expectedOrder = sortPricesLowToHigh(originalPrices);
    expect(expectedOrder).toHaveLength(productsAlphabetically.length);

    await productsPage.sortBy('Price (low to high)');

    await expect(productsPage.productPrices).toHaveText(expectedOrder);
    await expect.poll(() => productsPage.readPricesByProduct()).toEqual(originalPrices);
  });

  test('sort prices from high to low', async ({ productsPage }) => {
    await expect(productsPage.productCards).toHaveCount(productsAlphabetically.length);
    const originalPrices = await productsPage.readPricesByProduct();
    const expectedOrder = sortPricesLowToHigh(originalPrices).reverse();
    expect(expectedOrder).toHaveLength(productsAlphabetically.length);

    await productsPage.sortBy('Price (high to low)');

    await expect(productsPage.productPrices).toHaveText(expectedOrder);
    await expect.poll(() => productsPage.readPricesByProduct()).toEqual(originalPrices);
  });
});
