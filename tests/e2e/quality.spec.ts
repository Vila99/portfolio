import { test, expect } from '@playwright/test';

for (const width of [375, 768, 1280]) {
  for (const locale of ['es', 'en']) {
    test(`no horizontal overflow and no console errors at ${width}px (${locale})`, async ({ page }) => {
      const errors: string[] = [];
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(e.message));
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/${locale}`);
      await page.waitForLoadState('networkidle');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }
}

test('one main and one h1', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('main')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveCount(1);
});

test('section headings are not hidden under the sticky header', async ({ page }) => {
  await page.goto('/es#projects');
  const header = await page.locator('header').boundingBox();
  const heading = await page.locator('#projects h2').boundingBox();
  expect((heading?.y ?? 0)).toBeGreaterThanOrEqual((header?.y ?? 0) + (header?.height ?? 0));
});
