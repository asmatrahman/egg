// egg UI docs helpers — zero-build routing, Preview/Code toggle, copy, & tiny syntax highlighter
const toast = window.egg.toast;
const { get: getTheme, set: setTheme } = window.egg.theme;
import { THEMES, THEME_GROUPS, TOP_10_IDS, applyThemeTokens, clearThemeTokens } from './themes.js';

const VIEWS = ['home', 'usage', 'recipes', 'customizing'];
const hasViews = document.querySelectorAll('.docs-view').length > 0;

function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, '');
  if (!raw) return { view: 'home', anchor: null };
  const [view, anchor] = raw.split('/');
  if (VIEWS.includes(view)) return { view, anchor: anchor || null };
  return { view: 'home', anchor: null };
}

function showView() {
  if (!hasViews) return;
  const { view, anchor } = parseRoute();

  document.querySelectorAll('.docs-view').forEach((el) => {
    el.hidden = el.dataset.view !== view;
  });

  // Highlight active links in both topbar and sidebar
  document.querySelectorAll('[data-nav]').forEach((link) => {
    const target = link.dataset.nav;
    const active =
      anchor ? target === `${view}/${anchor}` || target === anchor : target === view;
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  if (anchor) {
    requestAnimationFrame(() => {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

if (hasViews) {
  window.addEventListener('hashchange', showView);
  showView();
}

// Scrollspy for dedicated components.html sidebar
const spyNav = document.querySelector('[data-scrollspy]');
if (spyNav && 'IntersectionObserver' in window) {
  const spyLinks = [...spyNav.querySelectorAll('a[href^="#"]')];
  const spyTargets = spyLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  const io = new IntersectionObserver(
    (entries) => {
      const top = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (!top) return;
      spyLinks.forEach((a) => {
        if (a.getAttribute('href') === `#${top.target.id}`) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
    },
    { rootMargin: '-12% 0px -72% 0px', threshold: 0 }
  );
  spyTargets.forEach((el) => io.observe(el));
}

// Close mobile sheet when navigating
const mobileNav = document.getElementById('mobile-nav');
mobileNav?.addEventListener('click', (e) => {
  if (e.target.closest('a[href^="#"]')) mobileNav.close();
});

// Home page: Top 10 Themes interactive showcase
const topThemesWrap = document.getElementById('home-top-themes');
if (topThemesWrap) {
  const customizeLink = document.getElementById('home-theme-customize');
  const resetBtn = document.getElementById('home-theme-reset');

  topThemesWrap.innerHTML = TOP_10_IDS.map((id) => {
    const th = THEMES[id];
    return `
      <button type="button" class="docs-theme-card" data-variant="outline" data-home-theme="${id}" aria-pressed="false">
        <span class="docs-theme-dots" aria-hidden="true">${th.swatch.map((c) => `<i style="background:${c}"></i>`).join('')}</span>
        <strong>${th.name}</strong>
        <small>${th.mood}</small>
      </button>
    `;
  }).join('');

  topThemesWrap.addEventListener('click', (e) => {
    const card = e.target.closest('[data-home-theme]');
    if (!card) return;
    const id = card.dataset.homeTheme;
    const th = THEMES[id];
    if (!th) return;
    applyThemeTokens(th);
    topThemesWrap.querySelectorAll('[data-home-theme]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === card));
    });
    if (customizeLink) {
      customizeLink.href = `${window.EGG_BASE || "/"}theme-maker/?theme=${id}`;
      customizeLink.textContent = `Customize ${th.name} →`;
    }
    toast.success(`Previewing ${th.name}`, { description: th.mood, duration: 2200 });
  });

  resetBtn?.addEventListener('click', () => {
    clearThemeTokens();
    topThemesWrap.querySelectorAll('[data-home-theme]').forEach((b) => {
      b.setAttribute('aria-pressed', 'false');
    });
    if (customizeLink) {
      customizeLink.href = (window.EGG_BASE || '/') + 'theme-maker/';
      customizeLink.textContent = 'Explore all 50 →';
    }
    toast('Reset to default theme', { duration: 1800 });
  });
}

// Preview / Code toggle buttons inside [data-demo]
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-demo-tab]');
  if (!btn) return;
  const block = btn.closest('[data-demo]');
  if (!block) return;
  const mode = btn.dataset.demoTab;

  block.querySelectorAll('[data-demo-tab]').forEach((b) => {
    b.setAttribute('aria-selected', String(b === btn));
  });
  const stage = block.querySelector('.docs-demo-stage');
  const code = block.querySelector('.docs-code-wrap');
  if (stage) stage.hidden = mode !== 'preview';
  if (code) code.hidden = mode !== 'code';
});

// Copy-to-clipboard with icon swap (copy -> check)
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-copy]');
  if (!btn) return;
  const explicit = btn.dataset.copy;
  const text = explicit || btn.parentElement?.querySelector('code')?.textContent?.trim();
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    const copyIcon = btn.querySelector('[data-icon-copy]');
    const checkIcon = btn.querySelector('[data-icon-check]');
    if (copyIcon && checkIcon) {
      copyIcon.hidden = true;
      checkIcon.hidden = false;
      setTimeout(() => {
        copyIcon.hidden = false;
        checkIcon.hidden = true;
      }, 1400);
    } else {
      const prev = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(() => (btn.textContent = prev), 1400);
    }
    toast('Copied to clipboard', { duration: 1600 });
  } catch {
    toast.error('Could not copy to clipboard');
  }
});

// Sidebar "Switch theme" button synced with egg:theme
const themeBtn = document.getElementById('sidebar-theme-btn');
const themeLabel = document.getElementById('sidebar-theme-label');
const THEME_MODES = ['system', 'light', 'dark'];

function syncThemeLabel() {
  const mode = getTheme();
  if (themeLabel) themeLabel.textContent = `Theme: ${mode[0].toUpperCase()}${mode.slice(1)}`;
}
syncThemeLabel();
document.addEventListener('egg:theme', syncThemeLabel);
themeBtn?.addEventListener('click', () => {
  const mode = getTheme();
  const isDark =
    mode === 'dark' ||
    (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  setTheme(isDark ? 'light' : 'dark');
});

// Upgrade ALL [data-preset-select] to egg's own searchable <egg-combobox>
// and ALL [data-radius-select] to egg's own <egg-select> (max 2rem)
const RADIUS_OPTIONS = [
  ['0px', '0 (Sharp)'],
  ['0.25rem', '0.25rem'],
  ['0.5rem', '0.5rem (Default)'],
  ['0.75rem', '0.75rem'],
  ['1rem', '1rem'],
  ['1.25rem', '1.25rem'],
  ['1.5rem', '1.5rem'],
  ['2rem', '2rem (Max)'],
];

const CHEVRON_SVG =
  '<svg data-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>';

document.querySelectorAll('[data-preset-select]').forEach((sel) => {
  const wrap = document.createElement('egg-combobox');
  wrap.dataset.presetPicker = '';
  wrap.style.width = '100%';
  wrap.style.minWidth = '10.5rem';
  wrap.innerHTML = `
    <button id="${sel.id}" type="button" data-variant="outline" data-size="sm">
      <span data-value-label>Default (Zinc)</span>
      ${CHEVRON_SVG}
    </button>
    <div role="listbox">
      <input type="search" placeholder="Search 50 themes…" style="margin-bottom: 4px; min-height: 2rem; font-size: var(--text-xs);">
      <div role="option" data-value="default" data-label="Default (Zinc)" aria-selected="true">
        <span><span data-dots><i style="background:#18181b"></i><i style="background:#f4f4f5"></i><i style="background:#ffffff"></i></span>Default (Zinc)</span>
      </div>
      ${THEME_GROUPS.map(
        (group) =>
          `<div data-select-group>${group}</div>` +
          Object.values(THEMES)
            .filter((th) => th.group === group)
            .map(
              (th) =>
                `<div role="option" data-value="${th.id}" data-label="${th.name}" data-keywords="${th.mood.toLowerCase()} ${th.group.toLowerCase()}">` +
                `<span><span data-dots>${th.swatch.map((c) => `<i style="background:${c}"></i>`).join('')}</span>${th.name}</span>` +
                `</div>`
            )
            .join('')
      ).join('')}
    </div>
  `;
  sel.replaceWith(wrap);
});

document.querySelectorAll('[data-radius-select]').forEach((sel) => {
  const wrap = document.createElement('egg-select');
  wrap.dataset.radiusPicker = '';
  wrap.style.width = '100%';
  wrap.style.minWidth = '9.5rem';
  wrap.innerHTML = `
    <button id="${sel.id}" type="button" data-variant="outline" data-size="sm">
      <span data-value-label>0.5rem (Default)</span>
      ${CHEVRON_SVG}
    </button>
    <div role="listbox">
      ${RADIUS_OPTIONS.map(
        ([val, label]) =>
          `<div role="option" data-value="${val}" data-label="${label}" aria-selected="${val === '0.5rem'}">${label}</div>`
      ).join('')}
    </div>
  `;
  sel.replaceWith(wrap);
});

// Preset & radius live switchers (synced across topbar, Customizing, & Home Top 10)
function applyPreset(val) {
  delete document.documentElement.dataset.preset;
  if (val === 'default' || !THEMES[val]) {
    clearThemeTokens();
    document.querySelectorAll('[data-radius-picker]').forEach((p) => p.setValue?.('0.5rem'));
  } else {
    applyThemeTokens(THEMES[val]);
    document.querySelectorAll('[data-radius-picker]').forEach((p) => p.setValue?.(`${THEMES[val].radius}rem`));
  }
  document.querySelectorAll('[data-preset-picker]').forEach((p) => p.setValue?.(THEMES[val] ? val : 'default'));
  document.querySelectorAll('[data-home-theme]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.homeTheme === val));
  });
}

function applyRadius(val) {
  const r = parseFloat(val) || 0;
  document.documentElement.style.setProperty('--radius', val);
  document.documentElement.style.setProperty('--radius-sm', `${(r * 0.6).toFixed(4)}rem`);
  document.documentElement.style.setProperty('--radius-md', `${(r * 0.8).toFixed(4)}rem`);
  document.documentElement.style.setProperty('--radius-lg', `${r}rem`);
  document.documentElement.style.setProperty('--radius-xl', `${(r * 1.4).toFixed(4)}rem`);
  document.querySelectorAll('[data-radius-picker]').forEach((p) => p.setValue?.(val));
}

document.addEventListener('egg:change', (e) => {
  if (e.target.matches('[data-preset-picker]')) applyPreset(e.detail.value);
  if (e.target.matches('[data-radius-picker]')) applyRadius(e.detail.value);
});

// Component demo event bindings
document.getElementById('toast-default')?.addEventListener('click', () => {
  toast('Event created', {
    description: 'Wednesday, Dec 23 at 8:30 PM',
    action: { label: 'Undo', onClick: () => toast('Event restored') },
  });
});
document.getElementById('toast-success')?.addEventListener('click', () => {
  toast.success('Successfully saved!', { description: 'Your changes are live.' });
});
document.getElementById('toast-warning')?.addEventListener('click', () => {
  toast.warning('Quota almost full', { description: '92% of storage used.' });
});
document.getElementById('toast-error')?.addEventListener('click', () => {
  toast.error('Delete failed', { description: 'Check permissions and try again.' });
});
document.getElementById('toast-icon')?.addEventListener('click', () => {
  toast('Hello there!', { icon: '👏', description: 'Custom emoji or SVG icons work.' });
});
document.getElementById('toast-promise')?.addEventListener('click', () => {
  const fake = new Promise((resolve) => setTimeout(resolve, 1400));
  toast.promise(fake, { loading: 'Saving changes…', success: 'Saved!', error: 'Failed to save' });
});

document.getElementById('toast-positions')?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-toast-pos]');
  if (!btn) return;
  const pos = btn.dataset.toastPos;
  toast.setPosition(pos);
  document.querySelectorAll('[data-toast-pos]').forEach((b) => {
    b.setAttribute('data-variant', b === btn ? 'default' : 'outline');
  });
  const readout = document.getElementById('toast-pos-readout');
  if (readout) readout.textContent = pos;
  const snippet = document.getElementById('toast-code-snippet');
  if (snippet) {
    snippet.innerHTML = highlightJS(
`window.egg.toast.setPosition('${pos}');
window.egg.toast.success('Changes saved');
window.egg.toast('Hello!', { icon: '👏' });
window.egg.toast.promise(saveTask(), {
  loading: 'Saving…',
  success: 'Saved!',
  error: 'Could not save',
});`
    );
  }
  toast.success(`Position: ${pos}`);
});

document.getElementById('tg-view')?.addEventListener('egg:change', (e) => {
  const out = document.getElementById('tg-readout');
  if (out) out.textContent = e.detail.value;
});

document.getElementById('demo-dropdown')?.addEventListener('egg:select', (e) => {
  toast(`Selected: ${e.detail.value}`, { duration: 1800 });
});

document.getElementById('split-dropdown')?.addEventListener('egg:select', (e) => {
  toast(`${e.detail.value} triggered`, { duration: 1800 });
});

document.getElementById('confirm-delete')?.addEventListener('click', () => {
  document.getElementById('alert-dialog')?.close();
  toast.error('Project deleted', {
    action: { label: 'Undo', onClick: () => toast.success('Project restored') },
  });
});

// Tiny zero-dependency syntax highlighter (HTML / CSS / JS)
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function highlightHTML(code) {
  return esc(code).replace(
    /(&lt;!--[\s\S]*?--&gt;)|(&lt;\/?)([\w-]+)([\s\S]*?)(\/?&gt;)/g,
    (_, com, open, tag, attrs, close) => {
      if (com) return `<span class="tok-com">${com}</span>`;
      const hiAttrs = attrs.replace(
        /([\w:-]+)(=)(&quot;[^&]*&quot;|"[^"]*"|'[^']*')/g,
        '<span class="tok-attr">$1</span>$2<span class="tok-str">$3</span>'
      );
      return `${open}<span class="tok-tag">${tag}</span>${hiAttrs}${close}`;
    }
  );
}

function highlightCSS(code) {
  return esc(code)
    .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="tok-com">$1</span>')
    .replace(/(--[\w-]+|[\w-]+)(\s*:)/g, '<span class="tok-prop">$1</span>$2')
    .replace(/(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|ms|%|s)\b)/g, '<span class="tok-num">$1</span>');
}

function highlightJS(code) {
  return esc(code).replace(
    /(\/\/[^\n]*)|('[^'\n]*'|"[^"\n]*"|`[^`]*`)|\b(import|export|from|const|let|async|await|function|return|if|else|new|document|window)\b/g,
    (m, com, str, kw) => {
      if (com) return `<span class="tok-com">${com}</span>`;
      if (str) return `<span class="tok-str">${str}</span>`;
      if (kw) return `<span class="tok-kw">${kw}</span>`;
      return m;
    }
  );
}

document.querySelectorAll('pre > code[data-lang]').forEach((el) => {
  const raw = el.textContent;
  const lang = el.dataset.lang;
  if (lang === 'html') el.innerHTML = highlightHTML(raw);
  else if (lang === 'css') el.innerHTML = highlightCSS(raw);
  else if (lang === 'js') el.innerHTML = highlightJS(raw);
});
