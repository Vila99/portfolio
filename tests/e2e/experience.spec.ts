import { test, expect } from '@playwright/test';

test('experience shows OKTICS and the formatted period', async ({ page }) => {
  await page.goto('/es');
  const section = page.locator('#experience');
  await expect(section.getByRole('heading', { level: 2 })).toHaveText('EXPERIENCIA.');
  await expect(section).toContainText('OKTICS');
  await expect(section).toContainText('FEB 2025 → ACTUALIDAD');
  await expect(section).toContainText('Col·legi Sant Miquel');
  await expect(section).not.toContainText('Trading');
});

test('certificates dialog opens and closes with Escape', async ({ page }) => {
  await page.goto('/es');
  const trigger = page.getByRole('button', { name: 'ver certificados ↗' });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Certificados' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('img')).toHaveCount(5);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
