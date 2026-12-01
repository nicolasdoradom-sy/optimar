import { copyTextToClipboard } from '../enlaces/imageClipboard.js';
import { ZONA_FRANCA_TEMPLATE } from './message.js';

function element(tag, className = '', text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function mountZonaFranca(container) {
  const root = element('section', 'inspection-simple links-basic');
  const title = element('h1', '', 'Retiros de zona franca');
  const message = element('pre', 'inspection-template', ZONA_FRANCA_TEMPLATE);
  const copy = element('button', 'button button-primary inspection-copy-button', 'Copiar texto');
  copy.type = 'button';
  const status = element('p', 'inspection-copy-status');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  copy.addEventListener('click', async () => {
    try {
      await copyTextToClipboard(ZONA_FRANCA_TEMPLATE);
      status.textContent = 'Texto copiado. Ya puedes pegarlo en tu correo.';
    } catch (error) {
      status.textContent = `No se pudo copiar el texto: ${error.message}`;
    }
  });

  root.append(title, message, copy, status);
  container.replaceChildren(root);
  return root;
}
