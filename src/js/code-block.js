import { EggBase } from './base.js';

const COPY_SVG =
  '<svg data-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';
const CHECK_SVG =
  '<svg data-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M20 6 9 17l-5-5"/></svg>';

class EggCodeBlock extends EggBase {
  #btn = null;

  init() {
    const pre = this.querySelector('pre');
    if (!pre) return;

    const head = document.createElement('div');
    head.setAttribute('data-code-head', '');

    const label = document.createElement('span');
    label.textContent = this.getAttribute('filename') || this.getAttribute('lang') || 'code';

    this.#btn = document.createElement('button');
    this.#btn.type = 'button';
    this.#btn.setAttribute('data-variant', 'ghost');
    this.#btn.setAttribute('data-size', 'icon-sm');
    this.#btn.setAttribute('aria-label', 'Copy code');
    this.#btn.innerHTML = COPY_SVG;
    this.#btn.addEventListener('click', this);

    head.append(label, this.#btn);
    this.prepend(head);
  }

  cleanup() {
    this.#btn?.removeEventListener('click', this);
  }

  async onclick() {
    const text = this.querySelector('code')?.textContent ?? this.querySelector('pre')?.textContent ?? '';
    try {
      await navigator.clipboard.writeText(text.trim());
      this.#btn.innerHTML = CHECK_SVG;
      this.#btn.setAttribute('aria-label', 'Copied');
      setTimeout(() => {
        if (!this.#btn) return;
        this.#btn.innerHTML = COPY_SVG;
        this.#btn.setAttribute('aria-label', 'Copy code');
      }, 1400);
      this.emit('egg:copy', { text });
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  }
}

if (!customElements.get('egg-code-block')) customElements.define('egg-code-block', EggCodeBlock);
