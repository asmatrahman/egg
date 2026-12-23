import { EggBase, uid, positionFloating } from './base.js';

class EggDropdown extends EggBase {
  #trigger = null;
  #menu = null;
  #items = [];

  init() {
    this.#trigger = this.querySelector(':scope > button, :scope > a[data-button]');
    this.#menu = this.querySelector(':scope > [role="menu"]');
    if (!this.#trigger || !this.#menu) return;

    if (!this.#menu.id) this.#menu.id = uid('egg-menu');
    if (!this.#menu.hasAttribute('popover')) this.#menu.setAttribute('popover', 'auto');

    this.#trigger.setAttribute('aria-haspopup', 'menu');
    this.#trigger.setAttribute('aria-expanded', 'false');
    this.#trigger.setAttribute('aria-controls', this.#menu.id);

    this.#items = [...this.#menu.querySelectorAll('[role="menuitem"]')];
    this.#items.forEach((item) => (item.tabIndex = -1));

    this.#trigger.addEventListener('click', this);
    this.#trigger.addEventListener('keydown', this);
    this.#menu.addEventListener('toggle', this);
    this.#menu.addEventListener('keydown', this);
    this.#menu.addEventListener('click', this);
  }

  cleanup() {
    this.#trigger?.removeEventListener('click', this);
    this.#trigger?.removeEventListener('keydown', this);
    this.#menu?.removeEventListener('toggle', this);
    this.#menu?.removeEventListener('keydown', this);
    this.#menu?.removeEventListener('click', this);
    window.removeEventListener('resize', this);
    window.removeEventListener('scroll', this, true);
  }

  #isOpen() {
    return this.#menu?.matches(':popover-open') ?? false;
  }

  #reposition() {
    if (!this.#isOpen()) return;
    const align = this.getAttribute('align') || 'start';
    const side = this.getAttribute('side') || 'bottom';
    positionFloating(this.#trigger, this.#menu, { side, align, gap: 6 });
  }

  onclick(event) {
    if (event.currentTarget === this.#trigger) {
      event.preventDefault();
      this.#menu.togglePopover();
      return;
    }

    const item = event.target.closest('[role="menuitem"]');
    if (item && !item.disabled) {
      this.#menu.hidePopover();
      this.emit('egg:select', { item, value: item.dataset.value ?? item.textContent.trim() });
    }
  }

  ontoggle(event) {
    const open = event.newState === 'open';
    this.#trigger.setAttribute('aria-expanded', String(open));
    if (open) {
      this.#reposition();
      window.addEventListener('resize', this);
      window.addEventListener('scroll', this, true);
    } else {
      window.removeEventListener('resize', this);
      window.removeEventListener('scroll', this, true);
    }
  }

  onresize() {
    this.#reposition();
  }

  onscroll() {
    this.#reposition();
  }

  onkeydown(event) {
    const { key } = event;

    if (event.currentTarget === this.#trigger) {
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault();
        if (!this.#isOpen()) this.#menu.showPopover();
        const target = key === 'ArrowDown' ? 0 : this.#items.length - 1;
        this.#items[target]?.focus();
      }
      return;
    }

    if (key === 'Escape') {
      this.#menu.hidePopover();
      this.#trigger.focus();
      return;
    }

    const idx = this.#items.indexOf(document.activeElement);
    const next = this.keyNav(event, idx, this.#items, 'ArrowUp', 'ArrowDown', true);
    if (next !== -1) {
      this.#items[next].focus();
      return;
    }

    // Simple typeahead
    if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const ch = key.toLowerCase();
      const match = this.#items.find(
        (el, i) => i > idx && !el.disabled && el.textContent.trim().toLowerCase().startsWith(ch)
      ) || this.#items.find((el) => !el.disabled && el.textContent.trim().toLowerCase().startsWith(ch));
      match?.focus();
    }
  }
}

if (!customElements.get('egg-dropdown')) customElements.define('egg-dropdown', EggDropdown);
