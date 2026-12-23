import { EggBase } from './base.js';

const STORAGE_KEY = 'egg-theme';
const MODES = ['system', 'light', 'dark'];

export function getTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) || 'system';
  } catch {
    return 'system';
  }
}

export function setTheme(mode) {
  const valid = MODES.includes(mode) ? mode : 'system';
  if (valid === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = valid;

  try {
    if (valid === 'system') localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, valid);
  } catch {
    // Ignore storage errors (private mode, sandboxed iframes)
  }

  document.dispatchEvent(new CustomEvent('egg:theme', { detail: { theme: valid } }));
}

// Apply persisted theme immediately on module load
const initial = getTheme();
if (initial !== 'system') document.documentElement.dataset.theme = initial;

const ICONS = {
  light: '<svg data-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-17.07 7.07 1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
  dark: '<svg data-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
  system: '<svg data-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>',
};

class EggThemeToggle extends EggBase {
  #btn = null;

  init() {
    this.#btn = this.querySelector(':scope > button');
    if (!this.#btn) {
      this.#btn = document.createElement('button');
      this.#btn.type = 'button';
      this.#btn.setAttribute('data-variant', 'outline');
      this.#btn.setAttribute('data-size', 'icon');
      this.appendChild(this.#btn);
    }

    this.#sync();
    this.#btn.addEventListener('click', this);
    document.addEventListener('egg:theme', this);
  }

  cleanup() {
    this.#btn?.removeEventListener('click', this);
    document.removeEventListener('egg:theme', this);
  }

  #sync() {
    const mode = getTheme();
    const isDark =
      mode === 'dark' ||
      (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    const label = `Theme: ${mode} (click to switch)`;
    this.#btn.setAttribute('aria-label', label);
    this.#btn.setAttribute('data-tooltip', label);
    this.#btn.innerHTML = mode === 'system' ? ICONS.system : isDark ? ICONS.dark : ICONS.light;
  }

  onclick() {
    const mode = getTheme();
    const isDark =
      mode === 'dark' ||
      (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    setTheme(isDark ? 'light' : 'dark');
  }

  'onegg:theme'() {
    this.#sync();
  }
}

if (!customElements.get('egg-theme-toggle')) customElements.define('egg-theme-toggle', EggThemeToggle);
