import { mountAvatars } from './avatar.js';
import { mountSignal } from './signal.js';
import { mountContrast } from './contrast.js';
import './search.js';

const themePreference = window.matchMedia('(prefers-color-scheme: dark)');
const themeToggle = document.querySelector('#theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');
let chosenTheme = document.documentElement.dataset.themeOverride;

function updateTheme() {
  const theme = chosenTheme || (themePreference.matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
  const action = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`;
  themeToggle.setAttribute('aria-label', action);
  themeToggle.title = action;
  themeColor.content = theme === 'dark' ? '#161616' : '#f7f7f7';
}

themeToggle.addEventListener('click', () => {
  chosenTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('arpitronics-theme', chosenTheme);
  } catch {
    // Theme selection remains active for this page.
  }
  updateTheme();
});
themePreference.addEventListener('change', updateTheme);
updateTheme();

const navigation = Array.from(document.querySelectorAll('.site-nav a'), (link) => ({
  link,
  section: document.querySelector(link.hash),
}));
const mobile = window.matchMedia('(max-width: 730px)');
let pendingFrame = 0;

function updateNavigation() {
  pendingFrame = 0;
  const threshold = mobile.matches ? 125 : 100;
  const reachedBottom = window.scrollY > 0
    && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const visibleDestination = reachedBottom && navigation.find(({ link, section }) => {
    const top = section.getBoundingClientRect().top;
    return link.hash === window.location.hash && top >= 0 && top < window.innerHeight;
  });
  const active = reachedBottom
    ? visibleDestination || navigation.at(-1)
    : navigation.findLast(({ section }) => section.getBoundingClientRect().top <= threshold) || navigation[0];

  for (const item of navigation) {
    if (item === active) item.link.setAttribute('aria-current', 'location');
    else item.link.removeAttribute('aria-current');
  }
}

function queueNavigationUpdate() {
  if (!pendingFrame) pendingFrame = requestAnimationFrame(updateNavigation);
}

window.addEventListener('scroll', queueNavigationUpdate, { passive: true });
window.addEventListener('resize', queueNavigationUpdate);
window.addEventListener('hashchange', queueNavigationUpdate);
window.addEventListener('load', queueNavigationUpdate);
updateNavigation();

const dialog = document.querySelector('#project-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogContent = document.querySelector('#dialog-content');
let activeTrigger = null;

for (const trigger of document.querySelectorAll('[data-panel]')) {
  trigger.addEventListener('click', () => {
    const panel = trigger.dataset.panel;
    const template = document.querySelector(`#${panel}-template`);
    activeTrigger = trigger;
    dialogTitle.textContent = (trigger.querySelector('strong') || trigger).textContent.trim();
    dialogContent.replaceChildren(template.content.cloneNode(true));
    dialog.showModal();

    if (panel === 'signal') mountSignal(dialogContent);
    if (panel === 'avatars') mountAvatars(dialogContent);
    if (panel === 'contrast') mountContrast(dialogContent);
  });
}

dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  dialogContent.replaceChildren();
  activeTrigger?.focus({ preventScroll: true });
  activeTrigger = null;
});

document.querySelector('#copyright-year').textContent = new Date().getFullYear();

document.querySelector('#print-profile').addEventListener('click', () => window.print());
