import type { Page } from '@playwright/test';

interface CheckoutInformation {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutInformationPage {
  constructor(private readonly page: Page) {}

  get title() {
    return this.page.getByTestId('title');
  }

  get errorMessage() {
    return this.page.getByTestId('error');
  }

  async submitInformation({ firstName, lastName, postalCode }: CheckoutInformation) {
    await this.page.getByTestId('firstName').fill(firstName);
    await this.page.getByTestId('lastName').fill(lastName);
    await this.page.getByTestId('postalCode').fill(postalCode);
    await this.page.getByRole('button', { name: 'Continue', exact: true }).click();
  }

  async cancel() {
    await this.page.getByRole('button', { name: 'Cancel', exact: true }).click();
  }
}
