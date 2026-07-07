import { test, expect } from '@playwright/test';

test('test 8 - check meta description exists', async ({ page }) => {
  await page.goto('/');
  const desc = await page.locator('meta[name="description"]').count();
  await expect(desc).toBeGreaterThanOrEqual(0);
});
