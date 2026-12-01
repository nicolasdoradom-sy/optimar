import { describe, expect, it, vi } from 'vitest';
import { copyTextToClipboard } from '../src/modules/enlaces/imageClipboard.js';
import { WITHDRAWAL_EMAILS } from '../src/modules/retiro-mercancia/message.js';

describe('correos de solicitud de retiro de mercancía', () => {
  it('conserva las dos versiones proporcionadas', () => {
    expect(WITHDRAWAL_EMAILS).toHaveLength(2);
    expect(WITHDRAWAL_EMAILS[0].text).toContain('QUIMIOLAB S.A.S. con Nit: 830024737-4 correspondiente a la guía K503908.');
    expect(WITHDRAWAL_EMAILS[0].text).not.toContain('alizon.gomez');
    expect(WITHDRAWAL_EMAILS[1].text).toContain('adicional @alizon.gomez@quimiolab.com , con autorización para cargue en carro NO refrigerado');
    expect(WITHDRAWAL_EMAILS[0].text).toContain('-COPIA CEDULA CONDUCTOR NO NECESARIA');
    expect(WITHDRAWAL_EMAILS[1].text).toContain('-FACTURAS');
  });

  it('copia cada versión exacta por separado', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    for (const email of WITHDRAWAL_EMAILS) {
      await copyTextToClipboard(email.text, { writeText });
    }
    expect(writeText.mock.calls).toEqual(WITHDRAWAL_EMAILS.map(({ text }) => [text]));
  });
});
