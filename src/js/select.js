import { EggBase, uid, positionFloating } from './base.js';

class EggSelectBase extends EggBase {
  #trigger = null;
  #list = null;
  #label = null;
  #options = [];
  #hidden = null;
  #search = null;
  #active = 0;

  init() {
    this.#trigger = this.querySelector(':scope > button');
    this.#list = this.querySelector(':scope > [role="listbox"]');
    if (!this.#trigger || !this.#list) return;

    if (!this.#list.id) this.#list.id = uid('egg-lb');
    if (!this.#list.hasAttribute('popover')) this.#list.setAttribute('popover', 'auto');
    if (!this.#list.hasAttribute('tabindex')) this.#list.tabIndex = -1;

    this.#trigger.setAttribute('aria-haspopup', 'listbox');
    this.#trigger.setAttribute('aria-expanded', 'false');
    this.#trigger.setAttribute('aria-controls', this.#list.id);

    this.#label = this.#trigger.querySelector('[data-value-label]');
    this.#options = [...this.#list.querySelectorAll('[role="option"]')];
    this.#options.forEach((o) => {
      if (!o.id) o.id = uid('egg-opt');
    });
    this.#search = this.#list.querySelector('input[type="search"], input[type="text"]');

    const name = this.getAttribute('name');
    if (name) {
      this.#hidden = document.createElement('input');
      this.#hidden.type = 'hidden';
      this.#hidden.name = name;
      this.appendChild(this.#hidden);
    }

    const pre = this.#options.find((o) => o.getAttribute('aria-selected') === 'true');
    if (pre) this.#apply(pre, false);

    this.#trigger.addEventListener('click', this);
    this.#trigger.addEventListener('keydown', this);
    this.#list.addEventListener('click', this);
    this.#list.addEventListener('keydown', this);
    this.#list.addEventListener('toggle', this);
    this.#search?.addEventListener('input', this);
  }

  cleanup() {
    this.#trigger?.removeEventListener('click', this);
    this.#trigger?.removeEventListener('keydown', this);
    this.#list?.removeEventListener('click', this);
    this.#list?.removeEventListener('keydown', this);
    this.#list?.removeEventListener('toggle', this);
    this.#search?.removeEventListener('input', this);
    window.removeEventListener('resize', this);
    window.removeEventListener('scroll', this, true);
  }

  get value() {
    return this.#hidden?.value ?? this.dataset.value ?? '';
  }

  #isDisabled(opt) {
    return opt.hasAttribute('disabled') || opt.getAttribute('aria-disabled') === 'true';
  }

  #visible() {
    return this.#options.filter((o) => !o.hidden && !this.#isDisabled(o));
  }

  #apply(opt, emit = true) {
    if (this.#isDisabled(opt)) return;
    this.#options.forEach((o) => o.setAttribute('aria-selected', String(o === opt)));
    const val = opt.dataset.value ?? opt.textContent.trim();
    const text = opt.dataset.label ?? opt.textContent.trim();
    this.dataset.value = val;
    if (this.#hidden) this.#hidden.value = val;

    if (this.#label) {
      this.#label.textContent = text;
    } else {
      const span = this.#trigger.querySelector('span');
      if (span) span.textContent = text;
      else this.#trigger.textContent = text;
    }
    if (emit) this.emit('egg:change', { value: val, label: text });
  }

  #highlight(idx) {
    this.#options.forEach((o) => o.removeAttribute('data-active'));
    const vis = this.#visible();
    if (!vis.length) {
      this.#active = -1;
      this.#list.removeAttribute('aria-activedescendant');
      return;
    }
    this.#active = (idx + vis.length) % vis.length;
    const cur = vis[this.#active];
    cur.setAttribute('data-active', '');
    this.#list.setAttribute('aria-activedescendant', cur.id);
    cur.scrollIntoView({ block: 'nearest' });
  }

  setValue(val, emit = false) {
    const opt = this.#options.find((o) => (o.dataset.value ?? o.textContent.trim()) === String(val));
    if (opt) this.#apply(opt, emit);
  }

  #reposition() {
    if (!this.#list.matches(':popover-open')) return;
    this.#list.style.minWidth = `${Math.max(180, this.#trigger.getBoundingClientRect().width)}px`;
    positionFloating(this.#trigger, this.#list, { side: 'bottom', align: 'start', gap: 6 });
  }

  oninput() {
    const q = (this.#search?.value || '').trim().toLowerCase();
    this.#options.forEach((o) => {
      const hay = `${o.textContent} ${o.dataset.keywords || ''}`.toLowerCase();
      o.hidden = !!q && !hay.includes(q);
    });
    this.#list.querySelectorAll('[data-select-group]').forEach((hdr) => {
      let sib = hdr.nextElementSibling;
      let any = false;
      while (sib && !sib.hasAttribute('data-select-group')) {
        if (sib.getAttribute('role') === 'option' && !sib.hidden) any = true;
        sib = sib.nextElementSibling;
      }
      hdr.hidden = !any;
    });
    this.#highlight(0);
  }

  onclick(event) {
    if (event.currentTarget === this.#trigger) {
      event.preventDefault();
      this.#list.togglePopover();
      return;
    }
    const opt = event.target.closest('[role="option"]');
    if (!opt || this.#isDisabled(opt)) return;
    this.#apply(opt, true);
    this.#list.hidePopover();
    this.#trigger.focus();
  }

  ontoggle(event) {
    const open = event.newState === 'open';
    this.#trigger.setAttribute('aria-expanded', String(open));
    if (open) {
      this.#reposition();
      if (this.#search) {
        this.#search.value = '';
        this.oninput();
        this.#search.focus();
      } else {
        const idx = this.#visible().findIndex((o) => o.getAttribute('aria-selected') === 'true');
        this.#highlight(idx >= 0 ? idx : 0);
        this.#list.focus();
      }
      window.addEventListener('resize', this);
      window.addEventListener('scroll', this, true);
    } else {
      this.#list.removeAttribute('aria-activedescendant');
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
    const isOpen = this.#list.matches(':popover-open');
    if (event.currentTarget === this.#trigger) {
      if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
        event.preventDefault();
        this.#list.showPopover();
      }
      return;
    }

    const vis = this.#visible();
    if (event.key === 'Escape') {
      event.preventDefault();
      this.#list.hidePopover();
      this.#trigger.focus();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.#highlight(this.#active + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.#highlight(this.#active - 1);
    } else if (event.key === 'Home' && !this.#search) {
      event.preventDefault();
      this.#highlight(0);
    } else if (event.key === 'End' && !this.#search) {
      event.preventDefault();
      this.#highlight(vis.length - 1);
    } else if (event.key === 'Enter' && vis[this.#active]) {
      event.preventDefault();
      this.#apply(vis[this.#active], true);
      this.#list.hidePopover();
      this.#trigger.focus();
    }
  }
}

class EggSelect extends EggSelectBase {}
class EggCombobox extends EggSelectBase {}

if (!customElements.get('egg-select')) customElements.define('egg-select', EggSelect);
if (!customElements.get('egg-combobox')) customElements.define('egg-combobox', EggCombobox);
