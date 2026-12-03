import type { Page } from '@playwright/test';

type ProductSort = 'Name (A to Z)' | 'Name (Z to A)' | 'Price (low to high)' | 'Price (high to low)';

export class ProductsPage {
  constructor(private readonly page: Page) {}

  get title() {
    return this.page.getByTestId('title');
  }

  get productCards() {
    return this.page.getByTestId('inventory-item');
  }

  get productNames() {
    return this.productCards.getByTestId('inventory-item-name');
  }

  get productPrices() {
    return this.productCards.getByTestId('inventory-item-price');
  }

  async readPricesByProduct(): Promise<Record<string, string>> {
    return this.productCards.evaluateAll((cards) =>
      Object.fromEntries(cards.map((card) => {
        const name = card.querySelector('[data-test="inventory-item-name"]')?.textContent?.trim() ?? '';
        const price = card.querySelector('[data-test="inventory-item-price"]')?.textContent?.trim() ?? '';
        return [name, price] as const;
      })),
    );
  }

  private productCard(name: string) {
    return this.productCards.filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  async readProductDetails(name: string) {
    const card = this.productCard(name);
    return {
      description: await card.getByTestId('inventory-item-desc').innerText(),
      price: await card.getByTestId('inventory-item-price').innerText(),
    };
  }

  async sortBy(option: ProductSort) {
    await this.page.getByTestId('product-sort-container').selectOption({ label: option });
  }

  async openProduct(name: string) {
    await this.productCard(name).getByTestId('inventory-item-name').click();
  }

  async openDirectly() {
    await this.page.goto('/inventory.html');
  }

  private get menuButton() {
    return this.page.getByRole('button', { name: 'Open Menu', exact: true });
  }

  async openFromMenu() {
    await this.menuButton.click();
    await this.page.getByRole('button', { name: 'All Items', exact: true }).click();
  }

  async logOut() {
    await this.menuButton.click();
    await this.page.getByRole('button', { name: 'Logout', exact: true }).click();
  }

  async addToCart(name: string) {
    await this.productCard(name).getByRole('button', { name: 'Add to cart', exact: true }).click();
  }

  async removeFromCart(name: string) {
    await this.productCard(name).getByRole('button', { name: 'Remove', exact: true }).click();
  }
}
