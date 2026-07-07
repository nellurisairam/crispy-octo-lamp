import { test, expect } from '@playwright/test';

test('Network mocking: fulfill a docs page', async ({ page }) => {
  await page.route('**/docs/intro', async route => {
    await route.fulfill({
      status: 200,
      contentType: 'text/html',
      body: `<!doctype html><html><body><h1>Mocked Docs Intro</h1><p>5 years experience demo</p></body></html>`
    });
  });

  await page.goto('/docs/intro');
  await expect(page.locator('h1')).toHaveText('Mocked Docs Intro');
});
