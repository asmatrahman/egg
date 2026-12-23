import { EggBase } from './base.js';

class EggCommand extends EggBase {
  #dialog = null;
  #input = null;
  #items = [];
  #empty = null;
  #active = 0;

  init() {
    this.#dialog = this.querySelector('dialog');
    this.#input = this.querySelector('input[type="search"], input[type="text"]');
    this.#items = [...this.querySelectorAll('[data-command-item]')];
    this.#empty = this.querySelector('[data-command-empty]');

    if (!this.#dialog) return;

    this.#input?.addEventListener('input', this);
    this.#dialog.addEventListener('keydown', this);
    this.#dialog.addEventListener('click', this);
    if (this.hasAttribute('hotkey')) {
      document.addEventListener('keydown', this);
    }
    this.#filter();
  }

  cleanup() {
    this.#input?.removeEventListener('input', this);
    this.#dialog?.removeEventListener('keydown', this);
    this.#dialog?.removeEventListener('click', this);
    document.removeEventListener('keydown', this);
  }

  open() {
    if (!this.#dialog || this.#dialog.open) return;
    if (this.#input) this.#input.value = '';
    this.#filter();
    this.#dialog.showModal();
    this.#input?.focus();
  }

  #visibleItems() {
    return this.#items.filter((el) => !el.hidden);
  }

  #setActive(idx) {
    const visible = this.#visibleItems();
    if (!visible.length) return;
    this.#active = (idx + visible.length) % visible.length;
    this.#items.forEach((el) => el.removeAttribute('data-active'));
    const cur = visible[this.#active];
    cur.setAttribute('data-active', '');
    cur.scrollIntoView({ block: 'nearest' });
  }

  #filter() {
    const q = (this.#input?.value || '').trim().toLowerCase();
    let count = 0;
    this.#items.forEach((el) => {
      const show = !q || el.textContent.toLowerCase().includes(q) || (el.dataset.keywords || '').toLowerCase().includes(q);
      el.hidden = !show;
      if (show) count++;
    });
    if (this.#empty) this.#empty.hidden = count > 0;
    this.#setActive(0);
  }

  oninput() {
    this.#filter();
  }

  onclick(event) {
    const item = event.target.closest('[data-command-item]');
    if (!item) return;
    this.#dialog.close();
    this.emit('egg:select', { value: item.dataset.value ?? item.textContent.trim(), item });
  }

  onkeydown(event) {
    if (event.currentTarget === document) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        this.#dialog.open ? this.#dialog.close() : this.open();
      }
      return;
    }

    const visible = this.#visibleItems();
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.#setActive(this.#active + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.#setActive(this.#active - 1);
    } else if (event.key === 'Enter' && visible[this.#active]) {
      event.preventDefault();
      const item = visible[this.#active];
      this.#dialog.close();
      item.click();
    }
  }
}

if (!customElements.get('egg-command')) customElements.define('egg-command', EggCommand);
