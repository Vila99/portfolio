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
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/es#projects');
  const h2 = page.locator('#projects h2');
  await expect(h2).toBeInViewport();
  await expect
    .poll(async () => {
      const header = await page.locator('header').boundingBox();
      const heading = await h2.boundingBox();
      if (!header || !heading) return -Infinity;
      return heading.y - (header.y + header.height);
    })
    .toBeGreaterThanOrEqual(0);
});

for (const width of [375, 1280]) {
  test(`h2 aligns with its // label at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/es');
    const h2 = await page.locator('#experience h2').boundingBox();
    const label = await page.locator('#experience p', { hasText: '// 01' }).boundingBox();
    expect(h2).not.toBeNull();
    expect(label).not.toBeNull();
    expect(Math.abs(h2!.x - label!.x)).toBeLessThanOrEqual(1);
  });

  test(`interactive targets are at least 44px tall at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/es');
    const els = page.locator('header :is(a, button), main :is(a, button), footer :is(a, button)');
    const count = await els.count();
    expect(count).toBeGreaterThan(5);
    const small: string[] = [];
    for (let i = 0; i < count; i++) {
      const el = els.nth(i);
      if (await el.evaluate((n) => !!n.closest('dialog:not([open])') || n.closest('.sr-only') !== null && !n.matches(':focus'))) continue;
      const box = await el.boundingBox();
      if (!box || box.width === 0) continue;
      if (box.height < 43.5) small.push(`${(await el.textContent())?.trim() || (await el.getAttribute('aria-label'))} (${box.height})`);
    }
    expect(small).toEqual([]);
  });
}

test('mobile menu closes when the viewport grows to desktop', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('/es');
  await page.getByRole('button', { name: 'Abrir menú' }).first().click();
  await expect(page.locator('dialog[open]')).toHaveCount(1);
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(page.locator('dialog[open]')).toHaveCount(0);
});
