import { copyTextToClipboard } from '../enlaces/imageClipboard.js';
import { PREINSPECCION_EMAILS } from './config.js';
import { PREINSPECCION_TEMPLATE } from './message.js';

function element(tag, className = '', text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function mountPreinspeccion(container) {
  const root = element('section', 'inspection-simple links-basic');
  const title = element('h1', '', 'Correo de preinspección DIAN');
  const message = element('pre', 'inspection-template', PREINSPECCION_TEMPLATE);
  const copy = element('button', 'button button-primary inspection-copy-button', 'Copiar texto');
  copy.type = 'button';
  const messageStatus = element('p', 'inspection-copy-status');
  messageStatus.setAttribute('role', 'status');
  messageStatus.setAttribute('aria-live', 'polite');
  const messagePanel = element('div', 'inspection-message-panel');
  messagePanel.append(message, copy, messageStatus);

  const emailPanel = element('aside', 'inspection-email-panel');
  emailPanel.setAttribute('aria-label', 'Correos para copiar');
  for (const { label, address } of PREINSPECCION_EMAILS) {
    const item = element('section', 'inspection-email-item');
    const heading = element('h2', '', label);
    const email = element('p', 'inspection-email-address', address);
    const emailCopy = element('button', 'button button-secondary', 'Copiar correo');
    emailCopy.type = 'button';
    emailCopy.setAttribute('aria-label', `Copiar correo: ${label}`);
    const status = element('p', 'inspection-copy-status');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    emailCopy.addEventListener('click', async () => {
      try {
        await copyTextToClipboard(address);
        status.textContent = 'Correo copiado. Ya puedes pegarlo.';
      } catch (error) {
        status.textContent = `No se pudo copiar el correo: ${error.message}`;
      }
    });
    item.append(heading, email, emailCopy, status);
    emailPanel.append(item);
  }

  const layout = element('div', 'inspection-layout');
  layout.append(messagePanel, emailPanel);
  copy.addEventListener('click', async () => {
    try {
      await copyTextToClipboard(PREINSPECCION_TEMPLATE);
      messageStatus.textContent = 'Texto copiado. Ya puedes pegarlo en tu correo.';
    } catch (error) {
      messageStatus.textContent = `No se pudo copiar el texto: ${error.message}`;
    }
  });

  root.append(title, layout);
  container.replaceChildren(root);
  return root;
}
