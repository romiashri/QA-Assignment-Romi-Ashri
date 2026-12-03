import type { Page } from '@playwright/test';

export class ProductDetailsPage {
  constructor(private readonly page: Page) {}

  get backToProductsButton() {
    return this.page.getByRole('button', { name: 'Back to products' });
  }

  get name() {
    return this.page.getByTestId('inventory-item-name');
  }

  get description() {
    return this.page.getByTestId('inventory-item-desc');
  }

  get price() {
    return this.page.getByTestId('inventory-item-price');
  }

  async addToCart() {
    await this.page.getByRole('button', { name: 'Add to cart', exact: true }).click();
  }

  async backToProducts() {
    await this.backToProductsButton.click();
  }
}
