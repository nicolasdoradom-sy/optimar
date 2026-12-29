import { describe, expect, it, vi } from 'vitest';
import { copyTextToClipboard } from '../src/modules/enlaces/imageClipboard.js';
import { PREINSPECCION_EMAILS } from '../src/modules/preinspeccion/config.js';
import { PREINSPECCION_TEMPLATE } from '../src/modules/preinspeccion/message.js';

describe('plantilla sencilla de preinspección', () => {
  it('conserva literalmente el texto proporcionado', () => {
    expect(PREINSPECCION_TEMPLATE).toBe(`Bogotá, 21/08/2026

Cordial saludo Señores DIAN.

De manera respetuosa nos permitimos dar aviso de la realización de la inspección previa de la mercancía identificada con Documento de Transporte N°014-24716941 fecha 2026-08-12, ubicada en el DEPOSITO ALMACENADORA INTERAMERICANA DE CARGA S A diligência que se adelantará el día 21 DE AGOSTO DEL AÑO 2026 en la hora 14:30 PM hasta su finalización.

Lo anterior para su conocimiento y demás fines que estime pertinentes,

DANIEL HUMBERTO GALLEGO VALENCIA

CEDULA: N° 1.002.643.224

REPRESENTANTE ADUANERO

INTERLACE AGENCIA DE ADUANAS NIVEL 2

NIT.901.076.655-9

COD.578.`);
  });

  it('copia el texto completo para que se pueda pegar en el correo', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    await copyTextToClipboard(PREINSPECCION_TEMPLATE, { writeText });
    expect(writeText).toHaveBeenCalledOnce();
    expect(writeText).toHaveBeenCalledWith(PREINSPECCION_TEMPLATE);
  });

  it('define las dos direcciones y permite copiar cada una por separado', async () => {
    expect(PREINSPECCION_EMAILS.map(({ address }) => address)).toEqual([
      'dsa_bog_insprevia@dian.gov.co',
      'aduanas@logitrading.com.co',
    ]);
    const writeText = vi.fn().mockResolvedValue(undefined);
    for (const { address } of PREINSPECCION_EMAILS) {
      await copyTextToClipboard(address, { writeText });
    }
    expect(writeText.mock.calls).toEqual([
      ['dsa_bog_insprevia@dian.gov.co'],
      ['aduanas@logitrading.com.co'],
    ]);
  });
});
