import { test, expect } from '@playwright/test';

test('test 7 - title includes Playwright', async ({ page }) => {
  await page.goto('/');
  await expect(page.title()).resolves.toMatch(/Playwright/);
});
