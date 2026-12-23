import { EggBase } from './base.js';

class EggAvatar extends EggBase {
  #img = null;

  init() {
    this.#img = this.querySelector(':scope > img');
    if (!this.#img) return;

    this.#img.addEventListener('error', this);
    this.#img.addEventListener('load', this);

    if (this.#img.complete) {
      if (this.#img.naturalWidth === 0) this.#img.hidden = true;
    }
  }

  cleanup() {
    this.#img?.removeEventListener('error', this);
    this.#img?.removeEventListener('load', this);
  }

  onerror() {
    if (this.#img) this.#img.hidden = true;
  }

  onload() {
    if (this.#img) this.#img.hidden = false;
  }
}

if (!customElements.get('egg-avatar')) customElements.define('egg-avatar', EggAvatar);
