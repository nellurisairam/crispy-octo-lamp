import { test, expect } from '@playwright/test';

test('test 3 - homepage has header', async ({ page }) => {
  await page.goto('/');
  const header = page.locator('header');
  await expect(header).toHaveCount(1);
});
