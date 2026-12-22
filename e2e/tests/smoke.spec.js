import { test, expect } from '@playwright/test';

// Every key page should load (HTTP 200) with the right <title>
const pages = [
  ['/en', /ARK/i],
  ['/en/properties', /Properties/i],
  ['/en/rent', /Properties for rent/i],
  ['/en/properties/man-opus', /MAN Opus/i],
  ['/en/mortgage-calculator', /Mortgage calculator/i],
  ['/en/contact', /Contact/i],
];

test.describe('Key pages load', () => {
  for (const [path, title] of pages) {
    test(`${path} returns 200 with correct title`, async ({ page }) => {
      const res = await page.goto(path);
      expect(res.status()).toBe(200);
      await expect(page).toHaveTitle(title);
    });
  }
});

test('the English site uses Indian English', async ({ page }) => {
  await page.goto('/en');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-IN');
});

test.describe('Error handling', () => {
  test('unknown routes return 404', async ({ page }) => {
    const res = await page.goto('/en/this-page-does-not-exist');
    expect(res.status()).toBe(404);
  });
});
