import { expect, test } from '@playwright/test';

test('muestra las dos versiones y copia cada correo de retiro por separado', async ({ page }) => {
  await page.goto('/#retiro-mercancia');
  await expect(page.getByRole('heading', { name: 'Solicitud de retiro de mercancía' })).toBeVisible();
  await expect(page.locator('.withdrawal-card')).toHaveCount(2);
  await expect(page.locator('.withdrawal-email-text').nth(1)).toContainText('NO refrigerado');

  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  for (const [index, label] of ['Versión 1', 'Versión 2'].entries()) {
    await page.getByRole('button', { name: `Copiar correo, ${label}` }).click();
    await expect(page.locator('.withdrawal-card').nth(index).getByRole('status')).toContainText('Ya puedes pegarlo en tu correo.');
    const copiedText = await page.evaluate(() => navigator.clipboard.readText());
    if (index === 0) expect(copiedText).not.toContain('alizon.gomez');
    else expect(copiedText).toContain('alizon.gomez@quimiolab.com');
  }
});
