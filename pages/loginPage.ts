import type { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  get loginButton() {
    return this.page.getByRole('button', { name: 'Login', exact: true });
  }

  get errorMessage() {
    return this.page.getByTestId('error');
  }

  async open() {
    await this.page.goto('/');
  }

  async signIn(username: string, password: string) {
    await this.page.getByTestId('username').fill(username);
    await this.page.getByTestId('password').fill(password);
    await this.loginButton.click();
  }
}
