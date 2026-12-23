import { EggBase } from './base.js';

class EggOtp extends EggBase {
  #inputs = [];
  #hidden = null;

  init() {
    const len = Math.max(2, Math.min(12, Number(this.getAttribute('length')) || 6));
    const sepAt = Number(this.getAttribute('separator') || 0);
    const name = this.getAttribute('name');

    if (!this.querySelector('input[type="text"]')) {
      for (let i = 0; i < len; i++) {
        if (sepAt && i === sepAt) {
          const sep = document.createElement('span');
          sep.setAttribute('data-otp-sep', '');
          sep.setAttribute('aria-hidden', 'true');
          sep.textContent = '–';
          this.appendChild(sep);
        }
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.inputMode = 'numeric';
        inp.maxLength = 1;
        inp.autocomplete = i === 0 ? 'one-time-code' : 'off';
        inp.setAttribute('aria-label', `Digit ${i + 1} of ${len}`);
        this.appendChild(inp);
      }
    }

    if (name) {
      this.#hidden = document.createElement('input');
      this.#hidden.type = 'hidden';
      this.#hidden.name = name;
      this.appendChild(this.#hidden);
    }

    this.#inputs = [...this.querySelectorAll('input[type="text"]')];
    this.addEventListener('input', this);
    this.addEventListener('keydown', this);
    this.addEventListener('paste', this);
  }

  cleanup() {
    this.removeEventListener('input', this);
    this.removeEventListener('keydown', this);
    this.removeEventListener('paste', this);
  }

  get value() {
    return this.#inputs.map((i) => i.value).join('');
  }

  #sync() {
    const val = this.value;
    if (this.#hidden) this.#hidden.value = val;
    this.emit('egg:change', { value: val });
    if (val.length === this.#inputs.length) this.emit('egg:complete', { value: val });
  }

  oninput(event) {
    const inp = event.target;
    const idx = this.#inputs.indexOf(inp);
    if (idx === -1) return;
    inp.value = inp.value.replace(/\D/g, '').slice(-1);
    if (inp.value && idx < this.#inputs.length - 1) this.#inputs[idx + 1].focus();
    this.#sync();
  }

  onkeydown(event) {
    const idx = this.#inputs.indexOf(event.target);
    if (idx === -1) return;
    if (event.key === 'Backspace' && !event.target.value && idx > 0) {
      this.#inputs[idx - 1].value = '';
      this.#inputs[idx - 1].focus();
      this.#sync();
    } else if (event.key === 'ArrowLeft' && idx > 0) {
      event.preventDefault();
      this.#inputs[idx - 1].focus();
    } else if (event.key === 'ArrowRight' && idx < this.#inputs.length - 1) {
      event.preventDefault();
      this.#inputs[idx + 1].focus();
    }
  }

  onpaste(event) {
    const data = (event.clipboardData?.getData('text') || '').replace(/\D/g, '');
    if (!data) return;
    event.preventDefault();
    this.#inputs.forEach((inp, i) => (inp.value = data[i] || ''));
    const next = Math.min(data.length, this.#inputs.length - 1);
    this.#inputs[next]?.focus();
    this.#sync();
  }
}

if (!customElements.get('egg-otp')) customElements.define('egg-otp', EggOtp);
