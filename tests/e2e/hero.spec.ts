import { test, expect } from '@playwright/test';

test('h1 exposes the name in server HTML', async ({ request }) => {
  const html = await (await request.get('/es')).text();
  expect(html).toMatch(/<h1[^>]*>.*Guillem Vila/s);
});

test('typewriter ends on the full name', async ({ page }) => {
  await page.goto('/es');
  await expect(page.getByTestId('typewriter')).toHaveText('Soy Guillem Vila.', { timeout: 8000 });
});

test('reduced motion keeps typing and caret blink but stops displacement', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/en');
  const tw = page.getByTestId('typewriter');
  await expect(tw).not.toHaveText("I'm Guillem Vila.", { timeout: 500 });
  await expect(tw).toHaveText("I'm Guillem Vila.", { timeout: 8000 });
  const caret = await tw.locator('.caret').evaluate((el) => getComputedStyle(el).animationName);
  expect(caret).toBe('blink');
  const bob = await page.locator('.bob').first().evaluate((el) => getComputedStyle(el).animationName);
  expect(bob).toBe('none');
  await ctx.close();
});

test.describe('mobile', () => {
  test.use({ viewport: { width: 375, height: 740 } });
  test('CV and projects buttons share one row', async ({ page }) => {
    await page.goto('/es');
    const cv = await page.getByRole('link', { name: 'CV' }).first().boundingBox();
    const projects = await page.getByRole('link', { name: 'Ver proyectos →' }).boundingBox();
    expect(Math.abs((cv?.y ?? 0) - (projects?.y ?? 100))).toBeLessThan(4);
  });
});
