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
  const applyTheme = () => updateTheme();
  if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const rect = themeToggle.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(applyTheme);
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
        { duration: 500, easing: 'cubic-bezier(.22, 1, .36, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    });
  } else {
    document.documentElement.classList.add('theme-transition');
    applyTheme();
    window.setTimeout(() => document.documentElement.classList.remove('theme-transition'), 500);
  }
});

if (window.matchMedia('(pointer: fine) and (hover: hover)').matches) {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  const cursorImg = document.createElement('img');
  cursorImg.src = '/cursor-circuit.png';
  cursorImg.alt = '';
  cursor.appendChild(cursorImg);
  document.body.appendChild(cursor);
  document.documentElement.classList.add('has-custom-cursor');

  document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate3d(${e.clientX - 3}px, ${e.clientY - 2}px, 0)`;
    cursor.classList.add('is-visible');
    const target = e.target instanceof Element ? e.target : null;
    const isInteractive = Boolean(target?.closest('a, button, summary'));
    const isNavLink = Boolean(target?.closest('.site-nav a'));
    cursorImg.src = isInteractive ? '/cursor-circuit-link.png' : '/cursor-circuit.png';
    cursor.classList.toggle('is-nav-hover', isNavLink);
  });

  document.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));
}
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
