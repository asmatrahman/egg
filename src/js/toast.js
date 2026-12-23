// egg: Sonner and react-hot-toast inspired notifications with zero dependencies

const POSITIONS = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
];

const VARIANT_ICONS = {
  success:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--success)"/><path d="m8.2 12.3 2.5 2.6 5.2-5.4" fill="none" stroke="var(--success-foreground)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  destructive:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--destructive)"/><path d="m9 9 6 6m0-6-6 6" fill="none" stroke="var(--destructive-foreground)" stroke-width="2.3" stroke-linecap="round"/></svg>',
  warning:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--warning)"/><path d="M12 7.5v5.2m0 3.3h.01" fill="none" stroke="var(--warning-foreground)" stroke-width="2.4" stroke-linecap="round"/></svg>',
  info:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--info)"/><path d="M12 11v5m0-8h.01" fill="none" stroke="var(--info-foreground)" stroke-width="2.3" stroke-linecap="round"/></svg>',
  loading: '<egg-spinner aria-hidden="true"></egg-spinner>',
};

let toaster = null;
let defaultPosition = 'bottom-right';
const timers = new Map();

function ensureToaster(position) {
  if (!toaster || !toaster.isConnected) {
    toaster = document.querySelector('egg-toaster');
  }
  if (!toaster) {
    toaster = document.createElement('egg-toaster');
    toaster.setAttribute('aria-live', 'polite');
    toaster.setAttribute('aria-label', 'Notifications');
    toaster.dataset.position = defaultPosition;
    document.body.appendChild(toaster);
  }
  if (position && POSITIONS.includes(position)) {
    toaster.dataset.position = position;
  } else if (!toaster.dataset.position) {
    toaster.dataset.position = defaultPosition;
  }
  return toaster;
}

export function setPosition(position) {
  if (!POSITIONS.includes(position)) return;
  defaultPosition = position;
  ensureToaster(position);
}

function dismissToast(el) {
  const state = timers.get(el);
  if (state) {
    clearTimeout(state.timer);
    timers.delete(el);
  }
  if (!el || el.hasAttribute('data-leaving')) return;
  el.setAttribute('data-leaving', '');

  const done = () => {
    clearTimeout(fallback);
    el.removeEventListener('transitionend', onEnd);
    el.remove();
  };
  const onEnd = (e) => {
    if (e.target === el) done();
  };
  const fallback = setTimeout(done, 350);
  el.addEventListener('transitionend', onEnd);
}

function startTimer(el, duration) {
  if (!duration || duration <= 0) return;
  if (!el.isConnected || el.hasAttribute('data-leaving')) return;
  const existing = timers.get(el);
  if (existing) clearTimeout(existing.timer);
  const entry = {
    remaining: duration,
    started: Date.now(),
    paused: false,
    hovered: false,
    timer: setTimeout(() => dismissToast(el), duration),
  };
  timers.set(el, entry);
}

function pauseTimer(el, isHover = false) {
  const entry = timers.get(el);
  if (!entry) return;
  if (isHover) entry.hovered = true;
  if (entry.paused) return;
  clearTimeout(entry.timer);
  entry.remaining = Math.max(0, entry.remaining - (Date.now() - entry.started));
  entry.paused = true;
}

function resumeTimer(el, isHover = false) {
  const entry = timers.get(el);
  if (!entry) return;
  if (isHover) entry.hovered = false;
  if (!entry.paused || entry.hovered || document.hidden) return;
  entry.paused = false;
  entry.started = Date.now();
  entry.timer = setTimeout(() => dismissToast(el), entry.remaining);
}

document.addEventListener('visibilitychange', () => {
  for (const el of timers.keys()) {
    if (document.hidden) pauseTimer(el);
    else resumeTimer(el);
  }
});

// Safe icon rendering (no untrusted innerHTML / XSS vectors)
function renderIcon(el, variant, icon) {
  if (icon === null || icon === false) {
    el.remove();
    return;
  }
  if (icon instanceof Node) {
    el.replaceChildren(icon);
    return;
  }
  if (typeof icon === 'string' && icon.length) {
    if (Object.hasOwn(VARIANT_ICONS, icon)) {
      el.innerHTML = VARIANT_ICONS[icon];
    } else {
      el.textContent = icon;
    }
    return;
  }
  el.innerHTML = VARIANT_ICONS[variant] || VARIANT_ICONS.info;
}

function updateToast(el, { title, description, variant = '', icon }) {
  el.setAttribute('role', variant === 'destructive' ? 'alert' : 'status');
  if (variant) el.setAttribute('data-variant', variant);
  else el.removeAttribute('data-variant');

  let iconEl = el.querySelector('[data-toast-icon]');
  if (!iconEl && icon !== null && icon !== false) {
    iconEl = document.createElement('span');
    iconEl.setAttribute('data-toast-icon', '');
    el.prepend(iconEl);
  }
  if (iconEl) renderIcon(iconEl, variant, icon);

  const titleEl = el.querySelector('[data-toast-title]');
  if (titleEl && title !== undefined) titleEl.textContent = title;

  const body = el.querySelector('[data-toast-body]');
  let descEl = el.querySelector('[data-toast-desc]');
  if (description) {
    if (!descEl) {
      descEl = document.createElement('div');
      descEl.setAttribute('data-toast-desc', '');
      body.appendChild(descEl);
    }
    descEl.textContent = description;
  } else if (descEl && description === '') {
    descEl.remove();
  }
}

export function toast(title, { description = '', variant = '', duration = 4000, action = null, icon, position } = {}) {
  const host = ensureToaster(position);
  const el = document.createElement('div');
  el.setAttribute('data-toast', '');

  const iconEl = document.createElement('span');
  iconEl.setAttribute('data-toast-icon', '');

  const body = document.createElement('div');
  body.setAttribute('data-toast-body', '');
  const titleEl = document.createElement('div');
  titleEl.setAttribute('data-toast-title', '');
  body.appendChild(titleEl);

  const actions = document.createElement('div');
  actions.setAttribute('data-toast-actions', '');

  if (action && action.label) {
    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.setAttribute('data-variant', 'outline');
    actionBtn.setAttribute('data-size', 'sm');
    actionBtn.textContent = action.label;
    actionBtn.addEventListener('click', () => {
      action.onClick?.();
      dismissToast(el);
    });
    actions.appendChild(actionBtn);
  }

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.setAttribute('data-variant', 'ghost');
  closeBtn.setAttribute('data-size', 'icon-sm');
  closeBtn.setAttribute('aria-label', 'Dismiss notification');
  closeBtn.innerHTML =
    '<svg data-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  closeBtn.addEventListener('click', () => dismissToast(el));
  actions.appendChild(closeBtn);

  el.append(iconEl, body, actions);
  updateToast(el, { title, description, variant, icon });

  el.addEventListener('pointerenter', () => pauseTimer(el, true));
  el.addEventListener('pointerleave', () => resumeTimer(el, true));

  host.appendChild(el);
  startTimer(el, duration);

  return {
    dismiss: () => dismissToast(el),
    update: (opts) => updateToast(el, opts),
    element: el,
  };
}

export function toastPromise(promise, { loading = 'Loading…', success = 'Done!', error = 'Something went wrong' } = {}) {
  const handle = toast(loading, { variant: 'loading', duration: 0 });
  Promise.resolve(promise)
    .then((data) => {
      if (!handle.element.isConnected || handle.element.hasAttribute('data-leaving')) return;
      const msg = typeof success === 'function' ? success(data) : success;
      handle.update({ title: msg, variant: 'success' });
      startTimer(handle.element, 4000);
    })
    .catch((err) => {
      if (!handle.element.isConnected || handle.element.hasAttribute('data-leaving')) return;
      const msg = typeof error === 'function' ? error(err) : error;
      handle.update({ title: msg, variant: 'destructive' });
      startTimer(handle.element, 4500);
    });
  return promise;
}

export function clearToasts() {
  if (!toaster) return;
  [...toaster.querySelectorAll('[data-toast]')].forEach(dismissToast);
}
