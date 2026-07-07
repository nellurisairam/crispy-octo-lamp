import { test, expect } from '@playwright/test';

test('test 4 - homepage loads', async ({ page }) => {
  const response = await page.goto('/');
  await expect(response).not.toBeNull();
  await expect(response!.ok()).toBeTruthy();
});
