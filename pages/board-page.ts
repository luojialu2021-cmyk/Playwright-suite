import { expect, type Locator, type Page } from '@playwright/test';

export class BoardPage {
  constructor(private readonly page: Page) {}

  async openProject(name: string) {
    await this.page.getByRole('navigation').getByRole('button', { name }).click();
    await expect(
      this.page.getByRole('banner').getByRole('heading', { name, exact: true }),
    ).toBeVisible();
  }

  column(name: string): Locator {
    return this.page
      .getByRole('main')
      .getByRole('heading', { level: 2 })
      .filter({ hasText: new RegExp(`^${name}\\s*\\(\\d+\\)$`) })
      .locator('..');
  }

  card(column: string, task: string): Locator {
    return this.column(column)
      .getByRole('heading', { level: 3, name: task, exact: true })
      .locator('..');
  }

  tags(card: Locator): Locator {
    return card.locator('span.rounded-full');
  }
}
