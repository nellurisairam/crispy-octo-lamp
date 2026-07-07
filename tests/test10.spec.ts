import { test, expect } from '@playwright/test';

test('test 10 - navigation to /docs', async ({ page }) => {
  await page.goto('/docs/intro');
  await expect(page).toHaveURL(/\/docs\/intro/);
});
