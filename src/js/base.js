// egg — Base Light DOM Custom Element helper
// Progressive enhancement: zero Shadow DOM, single-run init, automatic handleEvent cleanup.

export class EggBase extends HTMLElement {
  #initialized = false;

  connectedCallback() {
    if (this.#initialized) return;
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.#setup(), { once: true });
    } else {
      this.#setup();
    }
  }

  #setup() {
    if (this.#initialized || !this.isConnected) return;
    this.#initialized = true;
    this.init();
  }

  disconnectedCallback() {
    if (this.#initialized) this.cleanup();
  }

  init() {}
  cleanup() {}

  // Use el.addEventListener('click', this) and implement onclick(event)
  handleEvent(event) {
    const fn = this[`on${event.type}`];
    if (typeof fn === 'function') fn.call(this, event);
  }

  // Roving keyboard navigation helper (returns next enabled index or -1)
  keyNav(event, index, items, prevKey, nextKey, homeEnd = true) {
    const { key } = event;
    const len = items.length;
    if (!len) return -1;

    let step = 0;
    let start = index;

    if (key === nextKey) step = 1;
    else if (key === prevKey) step = -1;
    else if (homeEnd && key === 'Home') [start, step] = [-1, 1];
    else if (homeEnd && key === 'End') [start, step] = [len, -1];
    if (!step) return -1;

    event.preventDefault();
    for (let i = 1; i <= len; i++) {
      const next = (start + i * step + len) % len;
      if (!items[next].disabled && items[next].getAttribute('aria-disabled') !== 'true') {
        return next;
      }
    }
    return -1;
  }

  emit(name, detail = null) {
    return this.dispatchEvent(new CustomEvent(name, {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail,
    }));
  }
}

let uidCounter = 0;
export function uid(prefix = 'egg') {
  return `${prefix}-${++uidCounter}`;
}

// Viewport-clamped fallback positioning when CSS Anchor Positioning isn't supported.
export const supportsAnchor =
  typeof CSS !== 'undefined' &&
  typeof CSS.supports === 'function' &&
  CSS.supports('position-area', 'block-end');

export function positionFloating(trigger, panel, { side = 'bottom', align = 'start', gap = 6 } = {}) {
  const t = trigger.getBoundingClientRect();
  const p = panel.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const margin = 8;

  let resolvedSide = side;
  let top = 0;
  let left = 0;

  if (side === 'bottom') {
    if (t.bottom + gap + p.height > vh - margin && t.top - gap - p.height >= margin) {
      resolvedSide = 'top';
      top = t.top - gap - p.height;
    } else {
      top = t.bottom + gap;
    }
  } else if (side === 'top') {
    if (t.top - gap - p.height < margin && t.bottom + gap + p.height <= vh - margin) {
      resolvedSide = 'bottom';
      top = t.bottom + gap;
    } else {
      top = t.top - gap - p.height;
    }
  }

  if (align === 'center') left = t.left + t.width / 2 - p.width / 2;
  else if (align === 'end') left = t.right - p.width;
  else left = t.left;

  left = Math.min(Math.max(margin, left), vw - p.width - margin);
  top = Math.min(Math.max(margin, top), vh - p.height - margin);

  panel.dataset.side = resolvedSide;
  panel.style.position = 'fixed';
  panel.style.inset = 'auto';
  panel.style.margin = '0';
  panel.style.top = `${Math.round(top)}px`;
  panel.style.left = `${Math.round(left)}px`;
}
