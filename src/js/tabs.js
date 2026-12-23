import { EggBase, uid } from './base.js';

class EggTabs extends EggBase {
  #tabs = [];
  #panels = [];
  #active = 0;

  init() {
    const list = this.querySelector(':scope > [role="tablist"]');
    if (!list) return;

    this.#tabs = [...list.querySelectorAll(':scope > [role="tab"]')];
    this.#panels = [...this.querySelectorAll(':scope > [role="tabpanel"]')];

    // Wire accessible tab <-> panel IDs and initial selection
    let initial = 0;
    this.#tabs.forEach((tab, i) => {
      const panel = this.#panels[i];
      if (!tab.id) tab.id = uid('egg-tab');
      if (panel) {
        if (!panel.id) panel.id = uid('egg-panel');
        tab.setAttribute('aria-controls', panel.id);
        panel.setAttribute('aria-labelledby', tab.id);
        panel.tabIndex = 0;
      }
      if (tab.getAttribute('aria-selected') === 'true') initial = i;
    });

    this.select(initial, { emit: false });
    list.addEventListener('click', this);
    list.addEventListener('keydown', this);
  }

  cleanup() {
    const list = this.querySelector(':scope > [role="tablist"]');
    list?.removeEventListener('click', this);
    list?.removeEventListener('keydown', this);
  }

  get activeIndex() {
    return this.#active;
  }

  select(index, { focus = false, emit = true } = {}) {
    if (index < 0 || index >= this.#tabs.length) return;
    if (this.#tabs[index].disabled) return;

    this.#active = index;
    this.#tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (this.#panels[i]) this.#panels[i].hidden = !selected;
    });

    if (focus) this.#tabs[index].focus();
    if (emit) this.emit('egg:change', { index, tab: this.#tabs[index], panel: this.#panels[index] ?? null });
  }

  onclick(event) {
    const tab = event.target.closest('[role="tab"]');
    if (!tab || !this.#tabs.includes(tab)) return;
    this.select(this.#tabs.indexOf(tab));
  }

  onkeydown(event) {
    const current = this.#tabs.indexOf(document.activeElement);
    if (current === -1) return;
    const next = this.keyNav(event, current, this.#tabs, 'ArrowLeft', 'ArrowRight', true);
    if (next !== -1) this.select(next, { focus: true });
  }
}

if (!customElements.get('egg-tabs')) customElements.define('egg-tabs', EggTabs);
