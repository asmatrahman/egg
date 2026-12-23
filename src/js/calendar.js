import { EggBase, uid, positionFloating } from './base.js';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const DOW = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

class EggCalendar extends EggBase {
  #viewDate = new Date();
  #selected = null;

  init() {
    const val = this.getAttribute('value');
    if (val) {
      const parsed = new Date(`${val}T00:00:00`);
      if (!Number.isNaN(parsed.getTime())) {
        this.#selected = iso(parsed);
        this.#viewDate = new Date(parsed.getFullYear(), parsed.getMonth(), 1);
      }
    } else {
      this.#viewDate = new Date(this.#viewDate.getFullYear(), this.#viewDate.getMonth(), 1);
    }

    this.addEventListener('click', this);
    this.render();
  }

  cleanup() {
    this.removeEventListener('click', this);
  }

  get value() {
    return this.#selected;
  }

  render() {
    const y = this.#viewDate.getFullYear();
    const m = this.#viewDate.getMonth();
    const firstDow = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const prevDays = new Date(y, m, 0).getDate();
    const todayStr = iso(new Date());

    const cells = [];
    for (let i = firstDow - 1; i >= 0; i--) {
      const d = new Date(y, m - 1, prevDays - i);
      cells.push({ date: d, outside: true });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({ date: new Date(y, m, d), outside: false });
    }
    while (cells.length % 7 !== 0) {
      const next = cells.length - (firstDow + daysInMonth) + 1;
      cells.push({ date: new Date(y, m + 1, next), outside: true });
    }

    this.innerHTML = `
      <div data-cal-head>
        <button type="button" data-cal-prev data-variant="outline" data-size="icon-sm" aria-label="Previous month">&lsaquo;</button>
        <strong>${MONTHS[m]} ${y}</strong>
        <button type="button" data-cal-next data-variant="outline" data-size="icon-sm" aria-label="Next month">&rsaquo;</button>
      </div>
      <div data-cal-grid role="grid" aria-label="${MONTHS[m]} ${y}">
        ${DOW.map((d) => `<span data-cal-dow aria-hidden="true">${d}</span>`).join('')}
        ${cells
          .map(({ date, outside }) => {
            const id = iso(date);
            const selected = id === this.#selected;
            const today = id === todayStr;
            return `<button type="button" data-cal-day="${id}" ${outside ? 'data-outside' : ''} ${today ? 'data-today' : ''} aria-selected="${selected}" aria-label="${date.toDateString()}">${date.getDate()}</button>`;
          })
          .join('')}
      </div>
    `;
  }

  onclick(event) {
    if (event.target.closest('[data-cal-prev]')) {
      this.#viewDate = new Date(this.#viewDate.getFullYear(), this.#viewDate.getMonth() - 1, 1);
      this.render();
      this.querySelector('[data-cal-prev]')?.focus();
      return;
    }
    if (event.target.closest('[data-cal-next]')) {
      this.#viewDate = new Date(this.#viewDate.getFullYear(), this.#viewDate.getMonth() + 1, 1);
      this.render();
      this.querySelector('[data-cal-next]')?.focus();
      return;
    }
    const dayBtn = event.target.closest('[data-cal-day]');
    if (!dayBtn) return;
    this.#selected = dayBtn.dataset.calDay;
    const d = new Date(`${this.#selected}T00:00:00`);
    this.#viewDate = new Date(d.getFullYear(), d.getMonth(), 1);
    this.render();
    this.querySelector(`[data-cal-day="${this.#selected}"]`)?.focus();
    this.emit('egg:select', { value: this.#selected, date: d });
  }
}

class EggDatePicker extends EggBase {
  #trigger = null;
  #pop = null;
  #cal = null;
  #hidden = null;

  init() {
    this.#trigger = this.querySelector(':scope > button');
    this.#pop = this.querySelector(':scope > [popover]');
    this.#cal = this.querySelector('egg-calendar');
    if (!this.#trigger || !this.#pop) return;

    if (!this.#pop.id) this.#pop.id = uid('egg-dp');
    if (!this.#cal) {
      this.#cal = document.createElement('egg-calendar');
      this.#pop.appendChild(this.#cal);
    }

    const name = this.getAttribute('name');
    if (name) {
      this.#hidden = document.createElement('input');
      this.#hidden.type = 'hidden';
      this.#hidden.name = name;
      this.appendChild(this.#hidden);
    }

    this.#trigger.setAttribute('aria-haspopup', 'dialog');
    this.#trigger.setAttribute('aria-expanded', 'false');
    this.#trigger.addEventListener('click', this);
    this.#pop.addEventListener('toggle', this);
    this.#cal.addEventListener('egg:select', this);
  }

  cleanup() {
    this.#trigger?.removeEventListener('click', this);
    this.#pop?.removeEventListener('toggle', this);
    this.#cal?.removeEventListener('egg:select', this);
  }

  onclick(event) {
    if (event.currentTarget === this.#trigger) {
      event.preventDefault();
      this.#pop.togglePopover();
    }
  }

  ontoggle(event) {
    const open = event.newState === 'open';
    this.#trigger.setAttribute('aria-expanded', String(open));
    if (open) positionFloating(this.#trigger, this.#pop, { side: 'bottom', align: 'start', gap: 6 });
  }

  'onegg:select'(event) {
    const { value, date } = event.detail;
    const label = this.#trigger.querySelector('[data-value-label]') || this.#trigger;
    label.textContent = date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    if (this.#hidden) this.#hidden.value = value;
    this.#pop.hidePopover();
    this.#trigger.focus();
  }
}

if (!customElements.get('egg-calendar')) customElements.define('egg-calendar', EggCalendar);
if (!customElements.get('egg-date-picker')) customElements.define('egg-date-picker', EggDatePicker);
