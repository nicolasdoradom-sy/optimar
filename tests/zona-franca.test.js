import { describe, expect, it, vi } from 'vitest';
import { copyTextToClipboard } from '../src/modules/enlaces/imageClipboard.js';
import { ZONA_FRANCA_TEMPLATE } from '../src/modules/zona-franca/message.js';

describe('plantilla sencilla de retiros de zona franca', () => {
  it('conserva literalmente el correo proporcionado', () => {
    expect(ZONA_FRANCA_TEMPLATE).toBe(`Buenos Día Sra. Claudia,

Por favor su ayuda con la aprobación de salida del pedido en asunto. Adjunto declaraciones para su trámite adicional su ayuda con el ingreso de:

  -NOMBRE: DAVID BARON
  -CEDULA: 79.741.626
  -PLACA: SPR-427
Adicional Por favor su colaboración con factura de bodegajes

CIF USD: 27,014.13 - VALOR ADUANAS
CIF COP: 105,365,410.00 - TRIBUTOS
TC: 3,900.38
Peso: 650
Bultos: 3

Muchas gracias, quedo atento.`);
  });

  it('copia el correo completo para pegarlo', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    await copyTextToClipboard(ZONA_FRANCA_TEMPLATE, { writeText });
    expect(writeText).toHaveBeenCalledOnce();
    expect(writeText).toHaveBeenCalledWith(ZONA_FRANCA_TEMPLATE);
  });
});
