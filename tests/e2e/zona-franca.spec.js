import { expect, test } from '@playwright/test';

test('muestra y copia el correo de retiros de zona franca', async ({ page }) => {
  await page.goto('/#zona-franca');
  await expect(page.getByRole('heading', { name: 'Retiros de zona franca' })).toBeVisible();
  await expect(page.locator('.inspection-template')).toContainText('DAVID BARON');
  await expect(page.locator('.inspection-template')).toContainText('CIF COP: 105,365,410.00 - TRIBUTOS');
  await expect(page.getByRole('button', { name: 'Copiar texto' })).toBeVisible();

  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copiar texto' }).click();
  await expect(page.getByRole('status')).toContainText('Ya puedes pegarlo en tu correo.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Buenos Día Sra. Claudia,');
});
