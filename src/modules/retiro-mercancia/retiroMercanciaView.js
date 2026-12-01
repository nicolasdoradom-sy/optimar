import { copyTextToClipboard } from '../enlaces/imageClipboard.js';
import { WITHDRAWAL_EMAILS } from './message.js';

function element(tag, className = '', text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function mountRetiroMercancia(container) {
  const root = element('section', 'links-basic withdrawal-module');
  const title = element('h1', '', 'Solicitud de retiro de mercancía');
  const intro = element('p', 'withdrawal-intro', 'Elige la versión del correo que necesitas y copia su texto.');
  const variants = element('div', 'withdrawal-variants');

  for (const [index, email] of WITHDRAWAL_EMAILS.entries()) {
    const card = element('article', 'withdrawal-card');
    const heading = element('h2', '', email.label);
    const message = element('pre', 'inspection-template withdrawal-email-text', email.text);
    const copy = element('button', 'button button-primary', `Copiar ${email.label.toLowerCase()}`);
    copy.type = 'button';
    const status = element('p', 'inspection-copy-status');
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    copy.setAttribute('aria-label', `Copiar correo, ${email.label}`);
    copy.addEventListener('click', async () => {
      try {
        await copyTextToClipboard(email.text);
        status.textContent = 'Texto copiado. Ya puedes pegarlo en tu correo.';
      } catch (error) {
        status.textContent = `No se pudo copiar el texto: ${error.message}`;
      }
    });

    card.append(heading, message, copy, status);
    variants.append(card);
  }

  root.append(title, intro, variants);
  container.replaceChildren(root);
  return root;
}
