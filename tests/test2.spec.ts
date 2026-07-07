import { test, expect } from '@playwright/test';

test('test 2 - homepage title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Playwright/);
});
