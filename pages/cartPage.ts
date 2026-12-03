import type { Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  get title() {
    return this.page.getByTestId('title');
  }

  get badge() {
    return this.page.getByTestId('shopping-cart-badge');
  }

  get items() {
    return this.page.getByTestId('inventory-item');
  }

  get productNames() {
    return this.items.getByTestId('inventory-item-name');
  }

  private item(name: string) {
    return this.items.filter({ has: this.page.getByText(name, { exact: true }) });
  }

  quantityFor(name: string) {
    return this.item(name).getByTestId('item-quantity');
  }

  priceFor(name: string) {
    return this.item(name).getByTestId('inventory-item-price');
  }

  async open() {
    await this.page.getByTestId('shopping-cart-link').click();
  }

  async openDirectly() {
    await this.page.goto('/cart.html');
  }

  async removeProduct(name: string) {
    await this.item(name).getByRole('button', { name: 'Remove', exact: true }).click();
  }

  async continueShopping() {
    await this.page.getByRole('button', { name: 'Continue Shopping', exact: true }).click();
  }

  async checkout() {
    await this.page.getByRole('button', { name: 'Checkout', exact: true }).click();
  }
}
