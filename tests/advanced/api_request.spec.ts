import { test, expect } from '@playwright/test';

test('API test: GitHub repo metadata', async ({ request }) => {
  const response = await request.get('https://api.github.com/repos/microsoft/playwright', {
    headers: { 'Accept': 'application/vnd.github.v3+json' }
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('full_name');
  expect(body.full_name).toContain('playwright');
});
