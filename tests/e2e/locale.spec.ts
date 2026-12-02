import { test, expect } from '@playwright/test';

test('root redirects by Accept-Language', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'accept-language': 'en-US,en;q=0.9' } });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page).toHaveURL(/\/en$/);
  await ctx.close();
});

test('cookie wins over Accept-Language', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'accept-language': 'en-US' } });
  await ctx.addCookies([{ name: 'NEXT_LOCALE', value: 'es', url: 'http://localhost:3000' }]);
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page).toHaveURL(/\/es$/);
  await ctx.close();
});
