// egg UI — zero-dependency, progressive-enhancement entry point
import './src/js/polyfills.js';
import './src/js/tabs.js';
import './src/js/dropdown.js';
import './src/js/toggle-group.js';
import './src/js/tooltip.js';
import './src/js/avatar.js';
import { getTheme, setTheme } from './src/js/theme.js';
import './src/js/code-block.js';
import './src/js/otp.js';
import './src/js/command.js';
import './src/js/select.js';
import './src/js/calendar.js';
import './src/js/overlays-extra.js';
import './src/js/widgets.js';
import { toast, toastPromise, setPosition, clearToasts } from './src/js/toast.js';

const api = window.egg || (window.egg = {});
api.theme = { get: getTheme, set: setTheme };
api.toast = toast;
api.toast.success = (title, opts = {}) => toast(title, { ...opts, variant: 'success' });
api.toast.info = (title, opts = {}) => toast(title, { ...opts, variant: 'info' });
api.toast.warning = (title, opts = {}) => toast(title, { ...opts, variant: 'warning' });
api.toast.error = (title, opts = {}) => toast(title, { ...opts, variant: 'destructive' });
api.toast.promise = toastPromise;
api.toast.setPosition = setPosition;
api.toast.clear = clearToasts;

export { toast, toastPromise, setPosition, clearToasts, getTheme, setTheme };

// Progressive enhancement: fill native <input type="range"> track in WebKit/Chromium
function syncRange(el) {
  const min = Number(el.min || 0);
  const max = Number(el.max || 100);
  const val = Number(el.value || 0);
  const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
  el.style.setProperty('--_p', `${pct}%`);
}

document.querySelectorAll('input[type="range"]').forEach(syncRange);
document.addEventListener('input', (e) => {
  if (e.target instanceof HTMLInputElement && e.target.type === 'range') syncRange(e.target);
});
document.addEventListener('reset', (e) => {
  requestAnimationFrame(() => e.target.querySelectorAll?.('input[type="range"]').forEach(syncRange));
});
