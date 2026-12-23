import { EggBase, uid, positionFloating } from './base.js';

// Right-click Context Menu with keyboard navigation
class EggContextMenu extends EggBase {
  #menu = null;
  #items = [];

  init() {
    this.#menu = this.querySelector(':scope > [role="menu"]');
    if (!this.#menu) return;
    if (!this.#menu.id) this.#menu.id = uid('egg-ctx');
    if (!this.#menu.hasAttribute('popover')) this.#menu.setAttribute('popover', 'auto');
    this.#items = [...this.#menu.querySelectorAll('[role="menuitem"]')];
    this.#items.forEach((el) => (el.tabIndex = -1));

    this.addEventListener('contextmenu', this);
    this.#menu.addEventListener('click', this);
    this.#menu.addEventListener('keydown', this);
  }

  cleanup() {
    this.removeEventListener('contextmenu', this);
    this.#menu?.removeEventListener('click', this);
    this.#menu?.removeEventListener('keydown', this);
  }

  oncontextmenu(event) {
    if (event.target.closest('[role="menu"]')) return;
    event.preventDefault();
    if (!this.#menu.matches(':popover-open')) this.#menu.showPopover();
    const r = this.#menu.getBoundingClientRect();
    const x = Math.min(event.clientX, window.innerWidth - r.width - 8);
    const y = Math.min(event.clientY, window.innerHeight - r.height - 8);
    this.#menu.style.position = 'fixed';
    this.#menu.style.inset = 'auto';
    this.#menu.style.margin = '0';
    this.#menu.style.left = `${Math.max(8, x)}px`;
    this.#menu.style.top = `${Math.max(8, y)}px`;
    const first = this.#items.find((el) => !el.disabled && el.getAttribute('aria-disabled') !== 'true');
    first?.focus();
  }

  onclick(event) {
    const item = event.target.closest('[role="menuitem"]');
    if (!item || item.disabled || item.getAttribute('aria-disabled') === 'true') return;
    this.#menu.hidePopover();
    this.emit('egg:select', { value: item.dataset.value ?? item.textContent.trim(), item });
  }

  onkeydown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.#menu.hidePopover();
      return;
    }
    const idx = this.#items.indexOf(document.activeElement);
    const next = this.keyNav(event, idx, this.#items, 'ArrowUp', 'ArrowDown', true);
    if (next !== -1) this.#items[next].focus();
  }
}

// Rich Hover Card (safe timers, focus-within support, Escape dismiss)
class EggHoverCard extends EggBase {
  #trigger = null;
  #card = null;
  #openT = null;
  #closeT = null;

  init() {
    this.#trigger = this.querySelector(':scope > a, :scope > button, :scope > [data-trigger]');
    this.#card = this.querySelector(':scope > [popover]');
    if (!this.#trigger || !this.#card) return;
    if (!this.#card.hasAttribute('popover')) this.#card.setAttribute('popover', 'manual');

    this.addEventListener('pointerenter', this);
    this.addEventListener('pointerleave', this);
    this.addEventListener('focusin', this);
    this.addEventListener('focusout', this);
    this.addEventListener('keydown', this);
  }

  cleanup() {
    clearTimeout(this.#openT);
    clearTimeout(this.#closeT);
    this.removeEventListener('pointerenter', this);
    this.removeEventListener('pointerleave', this);
    this.removeEventListener('focusin', this);
    this.removeEventListener('focusout', this);
    this.removeEventListener('keydown', this);
  }

  #show() {
    clearTimeout(this.#closeT);
    clearTimeout(this.#openT);
    this.#openT = setTimeout(() => {
      if (!this.#card.matches(':popover-open')) this.#card.showPopover();
      positionFloating(this.#trigger, this.#card, { side: 'bottom', align: 'center', gap: 8 });
    }, 220);
  }

  #hide() {
    clearTimeout(this.#openT);
    clearTimeout(this.#closeT);
    this.#closeT = setTimeout(() => {
      if (this.#card.matches(':popover-open')) this.#card.hidePopover();
    }, 180);
  }

  onpointerenter(event) {
    if (event.pointerType === 'touch') return;
    this.#show();
  }

  onpointerleave() {
    this.#hide();
  }

  onfocusin() {
    this.#show();
  }

  onfocusout(event) {
    if (!this.contains(event.relatedTarget)) this.#hide();
  }

  onkeydown(event) {
    if (event.key === 'Escape' && this.#card.matches(':popover-open')) {
      clearTimeout(this.#openT);
      clearTimeout(this.#closeT);
      this.#card.hidePopover();
    }
  }
}

// Menubar & Navigation Menu (ArrowLeft/Right between sibling dropdown triggers)
class EggMenuStrip extends EggBase {
  #triggers = [];

  init() {
    this.#triggers = [...this.querySelectorAll(':scope > egg-dropdown > button')];
    this.addEventListener('keydown', this);
  }

  cleanup() {
    this.removeEventListener('keydown', this);
  }

  onkeydown(event) {
    const idx = this.#triggers.indexOf(document.activeElement);
    if (idx === -1) return;
    const next = this.keyNav(event, idx, this.#triggers, 'ArrowLeft', 'ArrowRight', true);
    if (next !== -1) this.#triggers[next].focus();
  }
}

class EggMenubar extends EggMenuStrip {}
class EggNavMenu extends EggMenuStrip {}

if (!customElements.get('egg-context-menu')) customElements.define('egg-context-menu', EggContextMenu);
if (!customElements.get('egg-hover-card')) customElements.define('egg-hover-card', EggHoverCard);
if (!customElements.get('egg-menubar')) customElements.define('egg-menubar', EggMenubar);
if (!customElements.get('egg-nav-menu')) customElements.define('egg-nav-menu', EggNavMenu);
