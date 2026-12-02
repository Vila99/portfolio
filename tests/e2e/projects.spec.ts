import { test, expect } from '@playwright/test';

test('projects render in order with stack labels', async ({ page }) => {
  await page.goto('/es');
  const section = page.locator('#projects');
  await expect(section.getByRole('heading', { level: 3 })).toHaveText([
    'Espai Lila',
    'TAINA',
    'MTG Analyzer',
    'PESCII ><(((°>',
  ]);
  await expect(section).toContainText('EN DESARROLLO');
  await expect(section.getByRole('list', { name: 'Stack' }).first()).toContainText('HTML');
});

test('external project links open safely', async ({ page }) => {
  await page.goto('/es');
  const links = page.locator('#projects a[target="_blank"]');
  const count = await links.count();
  expect(count).toBeGreaterThanOrEqual(6);
  for (let i = 0; i < count; i++) {
    await expect(links.nth(i)).toHaveAttribute('rel', 'noopener noreferrer');
  }
});
