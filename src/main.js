import './styles/main.css';
import { routeFromHash, routes } from './navigation/router.js';

const view = document.querySelector('#module-view');
const desktopLinks = [...document.querySelectorAll('[data-route]')];
const mobileNavigation = document.querySelector('#mobile-nav');
const logo = document.querySelector('#brand-logo');
const logoPlaceholder = document.querySelector('#logo-placeholder');

logo.src = `${import.meta.env.BASE_URL}assets/logo.png`;
logo.addEventListener('load', () => {
  logoPlaceholder.hidden = true;
});

let renderVersion = 0;

async function renderRoute() {
  const currentVersion = ++renderVersion;
  const route = routeFromHash(window.location.hash);
  if (route.id === 'extractor') {
    const { mountExtractor } = await import('./modules/extractor/extractorView.js');
    if (currentVersion !== renderVersion) return;
    mountExtractor(view);
  } else if (route.id === 'enlaces') {
    const { mountEnlaces } = await import('./modules/enlaces/enlacesView.js');
    if (currentVersion !== renderVersion) return;
    mountEnlaces(view);
  } else if (route.id === 'preinspeccion') {
    const { mountPreinspeccion } = await import('./modules/preinspeccion/preinspeccionView.js');
    if (currentVersion !== renderVersion) return;
    mountPreinspeccion(view);
  } else if (route.id === 'zona-franca') {
    const { mountZonaFranca } = await import('./modules/zona-franca/zonaFrancaView.js');
    if (currentVersion !== renderVersion) return;
    mountZonaFranca(view);
  } else if (route.id === 'retiro-mercancia') {
    const { mountRetiroMercancia } = await import('./modules/retiro-mercancia/retiroMercanciaView.js');
    if (currentVersion !== renderVersion) return;
    mountRetiroMercancia(view);
  } else {
    const heading = document.createElement('p');
    const title = document.createElement('h1');
    const message = document.createElement('p');
    const placeholder = document.createElement('section');
    const label = document.createElement('span');

    heading.className = 'section-eyebrow';
    heading.textContent = 'MÓDULO';
    title.textContent = route.title;
    placeholder.className = 'module-placeholder';
    label.className = 'module-placeholder-label';
    label.textContent = 'Próximamente';
    message.className = 'module-message';
    message.textContent = 'Este módulo se está construyendo';
    placeholder.append(label, message);
    view.replaceChildren(heading, title, placeholder);
  }

  for (const link of desktopLinks) {
    if (link.dataset.route === route.id) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  }
  mobileNavigation.value = route.id;
}

if (!window.location.hash || !routes.some((route) => `#${route.id}` === window.location.hash)) {
  window.history.replaceState(null, '', '#extractor');
}

mobileNavigation.addEventListener('change', () => {
  window.location.hash = mobileNavigation.value;
});
window.addEventListener('hashchange', renderRoute);
void renderRoute();