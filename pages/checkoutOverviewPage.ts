import type { Page } from '@playwright/test';

export class CheckoutOverviewPage {
  constructor(private readonly page: Page) {}

  get title() {
    return this.page.getByTestId('title');
  }

  get productNames() {
    return this.page.getByTestId('inventory-item-name');
  }

  get subtotal() {
    return this.page.getByTestId('subtotal-label');
  }

  get tax() {
    return this.page.getByTestId('tax-label');
  }

  get total() {
    return this.page.getByTestId('total-label');
  }

  async finish() {
    await this.page.getByRole('button', { name: 'Finish', exact: true }).click();
  }
}
