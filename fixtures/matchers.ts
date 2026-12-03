import { expect as baseExpect, type Locator } from '@playwright/test';

export const expect = baseExpect.extend({
  async toHaveCartBadgeCount(badge: Locator, count: number) {
    const assertion = this.isNot ? baseExpect(badge).not : baseExpect(badge);
    let pass: boolean;
    let details = '';

    try {
      if (count === 0) {
        await assertion.toBeHidden();
      } else {
        await assertion.toHaveText(String(count));
      }
      pass = !this.isNot;
    } catch (error) {
      pass = this.isNot;
      details = error instanceof Error ? `\n${error.message}` : '';
    }

    return {
      name: 'toHaveCartBadgeCount',
      expected: count,
      pass,
      message: () =>
        `Expected the cart badge ${this.isNot ? 'not ' : ''}to show a count of ${count}${details}`,
    };
  },
});
