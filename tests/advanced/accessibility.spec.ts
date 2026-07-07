import { test, expect } from '@playwright/test';

test('Accessibility: page has a main landmark or landmark role', async ({ page }) => {
  await page.goto('/');
  // Some environments may not expose the accessibility snapshot API consistently
  // so assert presence of a main landmark via DOM as a reliable check.
  const hasMain = await page.locator('main').count();
  const hasRoleMain = await page.locator('[role="main"]').count();
  expect(hasMain + hasRoleMain).toBeGreaterThan(0);
});
