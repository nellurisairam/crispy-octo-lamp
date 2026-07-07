import { test, expect } from '@playwright/test';

test('test 5 - has links on page', async ({ page }) => {
  await page.goto('/');
  const links = await page.locator('a').count();
  await expect(links).toBeGreaterThan(0);
});
