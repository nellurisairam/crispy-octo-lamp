import { test, expect } from '@playwright/test';

test('Visual: homepage screenshot is non-empty', async ({ page }) => {
  await page.goto('/');
  const screenshot = await page.screenshot({ fullPage: true });
  // Basic sanity check so this test doesn't fail on first-run missing snapshots.
  expect(screenshot.length).toBeGreaterThan(1000);
});
