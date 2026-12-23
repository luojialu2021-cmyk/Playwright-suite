import { expect, test } from '@playwright/test';
import testCases from '../data/test-cases.json';
import { BoardPage } from '../pages/board-page';
import { LoginPage } from '../pages/login-page';

const username = process.env.DEMO_USERNAME ?? 'admin';
const password = process.env.DEMO_PASSWORD ?? 'password123';

test.beforeEach(async ({ page }) => {
  await new LoginPage(page).login(username, password);
});

for (const { id, project, task, column, tags } of testCases) {
  test(`${id}: "${task}" is in "${column}" of ${project}`, async ({ page }) => {
    const board = new BoardPage(page);
    await board.openProject(project);

    const card = board.card(column, task);
    await expect(card).toBeVisible();

    await expect(board.tags(card)).toHaveText(tags);
  });
}
