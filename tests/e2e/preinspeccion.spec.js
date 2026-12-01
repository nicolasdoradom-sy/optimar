import { expect, test } from '@playwright/test';

test('muestra el texto completo y permite copiarlo y copiar cada correo por separado', async ({ page }) => {
  await page.goto('/#preinspeccion');

  await expect(page.getByRole('heading', { name: 'Correo de preinspección DIAN' })).toBeVisible();
  await expect(page.locator('.inspection-template')).toContainText('Bogotá, 21/08/2026');
  await expect(page.locator('.inspection-template')).toContainText('LEIDY PAOLA ROA GUACHETA');
  await expect(page.locator('.inspection-template')).toContainText('hasta su finalización.');
  await expect(page.getByRole('button')).toHaveCount(3);
  await expect(page.getByRole('button', { name: 'Copiar texto' })).toBeVisible();

  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.getByRole('button', { name: 'Copiar texto' }).click();
  await expect(page.locator('.inspection-message-panel .inspection-copy-status')).toContainText('Ya puedes pegarlo en tu correo.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('N°014-24716941');

  for (const [label, address] of [
    ['Para DIAN', 'dsa_bog_insprevia@dian.gov.co'],
    ['CC Logitrading', 'aduanas@logitrading.com.co'],
  ]) {
    await page.getByRole('button', { name: `Copiar correo: ${label}` }).click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(address);
  }
});
