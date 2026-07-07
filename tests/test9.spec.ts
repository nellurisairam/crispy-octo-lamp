import { test, expect } from '@playwright/test';

test('test 9 - can take screenshot', async ({ page }) => {
  await page.goto('/');
  const buffer = await page.screenshot();
  expect(buffer).toBeInstanceOf(Buffer);
});
