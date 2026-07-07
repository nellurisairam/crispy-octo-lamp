import { test, expect } from '@playwright/test';

test('test 6 - main element exists', async ({ page }) => {
  await page.goto('/');
  const main = page.locator('main');
  await expect(main).toHaveCount(1);
});
