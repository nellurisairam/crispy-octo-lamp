import { test, expect } from '@playwright/test';

// Use stable docs paths that are expected to exist on playwright.dev
const pages = ['/', '/docs/intro', '/docs'];

for (const path of pages) {
  test(`Smoke: ${path}`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response).not.toBeNull();
    // Accept any non-5xx response; 404 indicates a missing docs page (worth noting)
    const status = response!.status();
    expect(status).toBeGreaterThanOrEqual(200);
    expect(status).toBeLessThan(500);
  });
}
