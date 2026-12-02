import { test, expect } from '@playwright/test';

test('es and en pages render', async ({ page }) => {
  for (const locale of ['es', 'en']) {
    await page.goto(`/${locale}`);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Guillem Vila');
  }
});
