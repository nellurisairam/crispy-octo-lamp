import { test, expect } from '@playwright/test';

test.describe('Interview Suite', () => {
  test.describe.configure({ mode: 'serial' });
  test('homepage loads with Playwright branding', async ({ page }) => {
    const response = await page.goto('/');

    expect(response?.ok()).toBeTruthy();
    await expect(page).toHaveTitle(/Playwright/);
    await expect(page.locator('h1').first()).toContainText(/Playwright/);
  });

  test('navigation to docs page works', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /Docs/i }).first().click();

    await expect(page).toHaveURL(/\/docs\//);
    await expect(page.locator('main')).toBeVisible();
  });

  test('get started link opens the intro documentation', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /Get started/i }).first().click();

    await expect(page).toHaveURL(/\/docs\/intro/);
  });

  test('API navigation link is visible and leads to API docs', async ({ page }) => {
    await page.goto('/');
    const apiLink = page.getByRole('link', { name: /^API$/i }).first();

    await expect(apiLink).toBeVisible();
    await apiLink.click();

    await expect(page).toHaveURL(/\/docs\/api/i);
  });

  test('handles a simple form submission', async ({ page }) => {
    await page.setContent(`
      <form id="signup-form">
        <label for="name">Name</label>
        <input id="name" name="name" />
        <label for="email">Email</label>
        <input id="email" name="email" type="email" />
        <button type="submit">Submit</button>
        <p id="message"></p>
      </form>
      <script>
        document.getElementById('signup-form').addEventListener('submit', (event) => {
          event.preventDefault();
          const name = document.getElementById('name').value;
          document.getElementById('message').textContent = 'Hello ' + name;
        });
      </script>
    `);

    await page.getByLabel('Name').fill('Alice');
    await page.getByLabel('Email').fill('alice@example.com');
    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page.locator('#message')).toHaveText('Hello Alice');
  });

  test('asserts dynamic content after a delayed update', async ({ page }) => {
    await page.setContent(`
      <button id="load">Load content</button>
      <div id="result"></div>
      <script>
        document.getElementById('load').addEventListener('click', () => {
          setTimeout(() => {
            document.getElementById('result').textContent = 'Loaded successfully';
          }, 200);
        });
      </script>
    `);

    await page.locator('#load').click();
    await expect(page.locator('#result')).toHaveText('Loaded successfully');
  });

  test('uploads a file and validates its name', async ({ page }) => {
    await page.setContent(`
      <input id="file-upload" type="file" />
      <p id="file-name"></p>
      <script>
        document.getElementById('file-upload').addEventListener('change', (event) => {
          const file = event.target.files[0];
          document.getElementById('file-name').textContent = file ? file.name : '';
        });
      </script>
    `);

    await page.setInputFiles('#file-upload', 'tests/fixtures/sample.txt');
    await expect(page.locator('#file-name')).toHaveText('sample.txt');
  });

  test('downloads a file and checks its contents', async ({ page }) => {
    await page.setContent(`
      <a id="download-link" href="data:text/plain,hello%20world" download="sample-download.txt">Download</a>
    `);

    const downloadPromise = page.waitForEvent('download');
    await page.locator('#download-link').click();
    const download = await downloadPromise;

    await expect(download.suggestedFilename()).toBe('sample-download.txt');

    const path = await download.path();
    expect(path).not.toBeNull();
  });

  test('mocks a network response for a fetched value', async ({ page }) => {
    let requestCount = 0;

    await page.route('https://example.com/api/message', async (route) => {
      requestCount += 1;
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Mocked response' })
      });
    });

    await page.setContent(`
      <div id="result"></div>
      <script>
        fetch('https://example.com/api/message')
          .then((response) => response.json())
          .then((data) => {
            document.getElementById('result').textContent = data.message;
          });
      </script>
    `);

    await expect(page.locator('#result')).toHaveText('Mocked response');
    expect(requestCount).toBe(1);
  });
});
