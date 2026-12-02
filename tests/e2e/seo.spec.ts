import { test, expect } from '@playwright/test';

test('metadata and hreflang per locale', async ({ page }) => {
  await page.goto('/en');
  await expect(page).toHaveTitle('Guillem Vila — Frontend Developer');
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute('href', /\/es$/);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
});

test('sitemap and robots exist', async ({ request }) => {
  expect((await request.get('/sitemap.xml')).status()).toBe(200);
  expect((await request.get('/robots.txt')).status()).toBe(200);
});

test('unknown path shows the terminal 404', async ({ page }) => {
  const res = await page.goto('/es/nope');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('No such file or directory')).toBeVisible();
  await expect(page.getByRole('link', { name: /cd ~/ })).toHaveAttribute('href', '/es');
});

test('english 404 is localized', async ({ page }) => {
  const res = await page.goto('/en/nope');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('No such file or directory')).toBeVisible();
  await expect(page.getByRole('link', { name: 'cd ~ (back home)' })).toHaveAttribute('href', '/en');
});
