import { test, expect } from '@playwright/test';

test.describe('mobile', () => {
  test.use({ viewport: { width: 375, height: 740 } });

  test('menu opens, navigates and closes', async ({ page }) => {
    await page.goto('/es');
    await page.getByRole('button', { name: 'Abrir menú' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(page.getByRole('dialog', { name: 'Menú', exact: true })).toBeVisible();
    await dialog.getByRole('link', { name: 'Proyectos' }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#projects$/);
  });

  test('menu closes with Escape', async ({ page }) => {
    await page.goto('/es');
    await page.getByRole('button', { name: 'Abrir menú' }).click();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  });
});

test('language switch goes to /en and stores the cookie', async ({ page, context }) => {
  await page.goto('/es');
  await page.getByRole('group', { name: 'Idioma' }).getByRole('link', { name: 'EN' }).click();
  await expect(page).toHaveURL(/\/en$/);
  const cookies = await context.cookies();
  expect(cookies.find((c) => c.name === 'NEXT_LOCALE')?.value).toBe('en');
});

test('theme toggles and persists across reloads', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.getByRole('button', { name: 'Cambiar tema' }).click();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator('html')).not.toHaveClass(/dark/);
});

test('skip link is first focusable element', async ({ page }) => {
  await page.goto('/es');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused();
});
