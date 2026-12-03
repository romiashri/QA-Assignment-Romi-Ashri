import type { Page } from '@playwright/test';

export class CheckoutCompletePage {
  constructor(private readonly page: Page) {}

  get title() {
    return this.page.getByTestId('title');
  }

  get confirmation() {
    return this.page.getByTestId('complete-header');
  }

  async backHome() {
    await this.page.getByRole('button', { name: 'Back Home', exact: true }).click();
  }
}
