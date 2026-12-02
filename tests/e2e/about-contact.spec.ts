import { test, expect } from '@playwright/test';

test('about lists skills by group', async ({ page }) => {
  await page.goto('/en');
  const about = page.locator('#about');
  await expect(about.getByRole('heading', { level: 2 })).toHaveText('ABOUT ME.');
  await expect(about.locator('dt')).toHaveText(['FRONTEND', 'BACKEND', 'TOOLS']);
});

test('contact email is a real mailto link', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('#contact a[href="mailto:guillemvilapamies@gmail.com"]')).toBeVisible();
});
