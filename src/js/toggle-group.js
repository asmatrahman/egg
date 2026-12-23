import { EggBase } from './base.js';

class EggToggleGroup extends EggBase {
  #buttons = [];

  init() {
    this.setAttribute('role', 'group');
    this.#buttons = [...this.querySelectorAll(':scope > button')];
    const isMulti = this.hasAttribute('multiple');

    let hasPressed = false;
    this.#buttons.forEach((btn) => {
      if (!btn.hasAttribute('type')) btn.type = 'button';
      const pressed = btn.getAttribute('aria-pressed') === 'true';
      if (pressed && !isMulti && hasPressed) btn.setAttribute('aria-pressed', 'false');
      if (pressed) hasPressed = true;
      if (!btn.hasAttribute('aria-pressed')) btn.setAttribute('aria-pressed', 'false');
    });

    this.addEventListener('click', this);
    this.addEventListener('keydown', this);
  }

  cleanup() {
    this.removeEventListener('click', this);
    this.removeEventListener('keydown', this);
  }

  get value() {
    const selected = this.#buttons
      .filter((b) => b.getAttribute('aria-pressed') === 'true')
      .map((b) => b.dataset.value ?? b.textContent.trim());
    return this.hasAttribute('multiple') ? selected : selected[0] ?? null;
  }

  onclick(event) {
    const btn = event.target.closest('button');
    if (!btn || btn.disabled || !this.#buttons.includes(btn)) return;

    const isMulti = this.hasAttribute('multiple');
    const currently = btn.getAttribute('aria-pressed') === 'true';

    if (isMulti) {
      btn.setAttribute('aria-pressed', String(!currently));
    } else {
      this.#buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    }

    this.emit('egg:change', { value: this.value, button: btn });
  }

  onkeydown(event) {
    const idx = this.#buttons.indexOf(document.activeElement);
    if (idx === -1) return;
    const next = this.keyNav(event, idx, this.#buttons, 'ArrowLeft', 'ArrowRight', true);
    if (next !== -1) this.#buttons[next].focus();
  }
}

if (!customElements.get('egg-toggle-group')) customElements.define('egg-toggle-group', EggToggleGroup);
