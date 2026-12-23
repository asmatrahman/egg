import { EggBase } from './base.js';

// Standalone Toggle button click support: <button data-toggle aria-pressed="false">
document.addEventListener('click', (event) => {
  const btn = event.target.closest('button[data-toggle]');
  if (!btn || btn.disabled) return;
  const next = btn.getAttribute('aria-pressed') !== 'true';
  btn.setAttribute('aria-pressed', String(next));
  btn.dispatchEvent(new CustomEvent('egg:change', { bubbles: true, detail: { pressed: next } }));
});

// Direction switcher (LTR / RTL)
class EggDirection extends EggBase {
  #btn = null;

  init() {
    this.#btn = this.querySelector('button');
    if (!this.#btn) {
      this.#btn = document.createElement('button');
      this.#btn.type = 'button';
      this.#btn.setAttribute('data-variant', 'outline');
      this.#btn.setAttribute('data-size', 'sm');
      this.appendChild(this.#btn);
    }
    this.#sync();
    this.#btn.addEventListener('click', this);
  }

  cleanup() {
    this.#btn?.removeEventListener('click', this);
  }

  #target() {
    const sel = this.getAttribute('target');
    return sel ? document.querySelector(sel) : document.documentElement;
  }

  #sync() {
    const dir = (this.#target()?.getAttribute('dir') || 'ltr').toLowerCase();
    this.#btn.textContent = `Direction: ${dir.toUpperCase()}`;
  }

  onclick() {
    const el = this.#target();
    if (!el) return;
    const next = el.getAttribute('dir') === 'rtl' ? 'ltr' : 'rtl';
    el.setAttribute('dir', next);
    this.#sync();
    this.emit('egg:change', { dir: next });
  }
}

// Carousel (CSS scroll-snap + prev/next + dots)
class EggCarousel extends EggBase {
  #track = null;
  #slides = [];
  #dots = [];
  #index = 0;

  init() {
    this.#track = this.querySelector('[data-carousel-track]');
    if (!this.#track) return;
    this.#slides = [...this.#track.children];

    const controls = document.createElement('div');
    controls.setAttribute('data-carousel-controls', '');

    const prev = document.createElement('button');
    prev.type = 'button';
    prev.setAttribute('data-variant', 'outline');
    prev.setAttribute('data-size', 'icon-sm');
    prev.setAttribute('data-carousel-prev', '');
    prev.setAttribute('aria-label', 'Previous slide');
    prev.textContent = '‹';

    const next = document.createElement('button');
    next.type = 'button';
    next.setAttribute('data-variant', 'outline');
    next.setAttribute('data-size', 'icon-sm');
    next.setAttribute('data-carousel-next', '');
    next.setAttribute('aria-label', 'Next slide');
    next.textContent = '›';

    const dotsWrap = document.createElement('div');
    dotsWrap.setAttribute('data-carousel-dots', '');
    this.#dots = this.#slides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.carouselDot = String(i);
      b.setAttribute('aria-label', `Go to slide ${i + 1}`);
      if (i === 0) b.setAttribute('aria-current', 'true');
      dotsWrap.appendChild(b);
      return b;
    });

    controls.append(prev, dotsWrap, next);
    this.appendChild(controls);

    this.addEventListener('click', this);
    this.#track.addEventListener('scroll', this, { passive: true });
  }

  cleanup() {
    this.removeEventListener('click', this);
    this.#track?.removeEventListener('scroll', this);
  }

  go(i) {
    this.#index = (i + this.#slides.length) % this.#slides.length;
    this.#track.scrollTo({ left: this.#slides[this.#index].offsetLeft - this.#track.offsetLeft, behavior: 'smooth' });
    this.#syncDots();
  }

  #syncDots() {
    this.#dots.forEach((d, i) => {
      if (i === this.#index) d.setAttribute('aria-current', 'true');
      else d.removeAttribute('aria-current');
    });
  }

  onclick(event) {
    if (event.target.closest('[data-carousel-prev]')) this.go(this.#index - 1);
    else if (event.target.closest('[data-carousel-next]')) this.go(this.#index + 1);
    else {
      const dot = event.target.closest('[data-carousel-dot]');
      if (dot) this.go(Number(dot.dataset.carouselDot));
    }
  }

  onscroll() {
    const w = this.#track.clientWidth || 1;
    this.#index = Math.round(this.#track.scrollLeft / w);
    this.#syncDots();
  }
}

// Resizable split pane
class EggResizable extends EggBase {
  #handle = null;
  #dragging = false;

  init() {
    this.#handle = this.querySelector(':scope > [role="separator"]');
    if (!this.#handle) {
      const panes = [...this.querySelectorAll(':scope > [data-pane]')];
      if (panes.length < 2) return;
      this.#handle = document.createElement('div');
      this.#handle.setAttribute('role', 'separator');
      this.#handle.setAttribute('aria-orientation', 'vertical');
      this.#handle.tabIndex = 0;
      this.#handle.setAttribute('aria-label', 'Resize panes');
      panes[0].after(this.#handle);
    }

    const start = Number(this.getAttribute('split')) || 45;
    this.style.setProperty('--_split', `${start}%`);
    this.#handle.addEventListener('pointerdown', this);
    this.#handle.addEventListener('keydown', this);
  }

  cleanup() {
    this.#handle?.removeEventListener('pointerdown', this);
    this.#handle?.removeEventListener('keydown', this);
    window.removeEventListener('pointermove', this);
    window.removeEventListener('pointerup', this);
  }

  #setPct(pct) {
    const clamped = Math.max(15, Math.min(85, pct));
    this.style.setProperty('--_split', `${clamped.toFixed(1)}%`);
    this.#handle.setAttribute('aria-valuenow', String(Math.round(clamped)));
  }

  onpointerdown(event) {
    this.#dragging = true;
    this.#handle.setPointerCapture?.(event.pointerId);
    window.addEventListener('pointermove', this);
    window.addEventListener('pointerup', this);
  }

  onpointermove(event) {
    if (!this.#dragging) return;
    const r = this.getBoundingClientRect();
    this.#setPct(((event.clientX - r.left) / r.width) * 100);
  }

  onpointerup() {
    this.#dragging = false;
    window.removeEventListener('pointermove', this);
    window.removeEventListener('pointerup', this);
  }

  onkeydown(event) {
    const cur = parseFloat(this.style.getPropertyValue('--_split')) || 45;
    if (event.key === 'ArrowLeft') this.#setPct(cur - 4);
    else if (event.key === 'ArrowRight') this.#setPct(cur + 4);
  }
}

// Data Table (client-side search, sort, select-all, pagination)
class EggDataTable extends EggBase {
  #tbody = null;
  #rows = [];
  #search = null;
  #info = null;
  #page = 0;
  #pageSize = 5;
  #sortCol = -1;
  #sortDir = 'asc';

  init() {
    const table = this.querySelector('table');
    this.#tbody = table?.querySelector('tbody');
    if (!table || !this.#tbody) return;

    this.#pageSize = Number(this.getAttribute('page-size')) || 5;
    this.#rows = [...this.#tbody.querySelectorAll('tr')];
    this.#search = this.querySelector('[data-dt-search]');
    this.#info = this.querySelector('[data-dt-info]');

    table.querySelectorAll('thead th[data-sort]').forEach((th) => {
      th.tabIndex = 0;
      th.setAttribute('aria-sort', 'none');
      th.addEventListener('click', () => this.#sort(th, th.cellIndex));
      th.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.#sort(th, th.cellIndex);
        }
      });
    });

    this.#search?.addEventListener('input', () => {
      this.#page = 0;
      this.#render();
    });

    this.querySelector('[data-dt-prev]')?.addEventListener('click', () => {
      this.#page = Math.max(0, this.#page - 1);
      this.#render();
    });
    this.querySelector('[data-dt-next]')?.addEventListener('click', () => {
      this.#page++;
      this.#render();
    });

    const master = table.querySelector('thead input[type="checkbox"]');
    master?.addEventListener('change', () => {
      this.#tbody.querySelectorAll('tr:not([hidden]) input[type="checkbox"]').forEach((cb) => {
        cb.checked = master.checked;
      });
    });

    this.#render();
  }

  #filtered() {
    const q = (this.#search?.value || '').trim().toLowerCase();
    return q ? this.#rows.filter((r) => r.textContent.toLowerCase().includes(q)) : this.#rows;
  }

  #sort(th, colIdx) {
    this.#sortDir = this.#sortCol === colIdx && this.#sortDir === 'asc' ? 'desc' : 'asc';
    this.#sortCol = colIdx;
    this.querySelectorAll('thead th[data-sort]').forEach((h) => {
      h.dataset.sort = '';
      h.setAttribute('aria-sort', 'none');
    });
    th.dataset.sort = this.#sortDir;
    th.setAttribute('aria-sort', this.#sortDir === 'asc' ? 'ascending' : 'descending');

    const numRe = /^[$€£¥+\-\s]*\d{1,3}(?:,\d{3})*(?:\.\d+)?%?$/;
    const toNum = (s) => parseFloat(s.replace(/[$€£¥,\s%]/g, ''));

    this.#rows.sort((a, b) => {
      const av = a.children[colIdx]?.textContent.trim() || '';
      const bv = b.children[colIdx]?.textContent.trim() || '';
      const cmp =
        numRe.test(av) && numRe.test(bv)
          ? toNum(av) - toNum(bv)
          : av.localeCompare(bv, undefined, { numeric: true, sensitivity: 'base' });
      return this.#sortDir === 'asc' ? cmp : -cmp;
    });
    this.#rows.forEach((r) => this.#tbody.appendChild(r));
    this.#page = 0;
    this.#render();
  }

  #render() {
    const list = this.#filtered();
    const pages = Math.max(1, Math.ceil(list.length / this.#pageSize));
    this.#page = Math.min(this.#page, pages - 1);
    const start = this.#page * this.#pageSize;
    const end = start + this.#pageSize;

    const visible = new Set(list.slice(start, end));
    this.#rows.forEach((r) => (r.hidden = !visible.has(r)));

    if (this.#info) {
      this.#info.textContent = list.length
        ? `Showing ${start + 1}–${Math.min(end, list.length)} of ${list.length} · Page ${this.#page + 1}/${pages}`
        : 'No matching rows';
    }
    const prev = this.querySelector('[data-dt-prev]');
    const next = this.querySelector('[data-dt-next]');
    if (prev) prev.disabled = this.#page === 0;
    if (next) next.disabled = this.#page >= pages - 1;
  }
}

// Reusable zero-dep SVG Chart (<egg-chart type="area|bar|line" values="12,45,32" values2="8,20,16" labels="Mon,Tue,Wed">)
class EggChart extends EggBase {
  static observedAttributes = ['values', 'values2', 'labels', 'type'];
  #ready = false;

  init() {
    this.#ready = true;
    this.render();
  }

  attributeChangedCallback() {
    if (this.#ready && this.isConnected) this.render();
  }

  #parse(attr) {
    return (this.getAttribute(attr) || '')
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n));
  }

  #curve(vals, max, w, h, pad) {
    const step = vals.length > 1 ? w / (vals.length - 1) : w;
    const pts = vals.map((v, i) => [i * step, h - pad - (v / max) * (h - pad * 2)]);
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const cx = ((pts[i - 1][0] + pts[i][0]) / 2).toFixed(1);
      d += ` C ${cx} ${pts[i - 1][1].toFixed(1)}, ${cx} ${pts[i][1].toFixed(1)}, ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`;
    }
    return { line: d, area: `${d} L ${w} ${h} L 0 ${h} Z` };
  }

  render() {
    const vals = this.#parse('values');
    if (!vals.length) return;
    const vals2 = this.#parse('values2');

    const labels = (this.getAttribute('labels') || '').split(',').map((s) => s.trim()).filter(Boolean);
    const type = this.getAttribute('type') || 'area';
    const max = Math.max(...vals, ...vals2, 1);
    const w = 600;
    const h = 180;
    const pad = 12;
    const gid = `egg-cg-${Math.random().toString(36).slice(2, 8)}`;

    let body = '';
    if (type === 'bar') {
      const gap = 10;
      const bw = (w - gap * (vals.length + 1)) / vals.length;
      body = vals
        .map((v, i) => {
          const safe = Math.max(0, v);
          const bh = (safe / max) * (h - pad * 2);
          const x = gap + i * (bw + gap);
          const y = h - pad - bh;
          return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(1, bw).toFixed(1)}" height="${bh.toFixed(1)}" rx="5" fill="var(--primary)"/>`;
        })
        .join('');
    } else {
      const c1 = this.#curve(vals, max, w, h, pad);
      if (type === 'area') {
        body += `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--primary)" stop-opacity="0.5"/><stop offset="100%" stop-color="var(--primary)" stop-opacity="0.02"/></linearGradient></defs>`;
        body += `<path d="${c1.area}" fill="url(#${gid})"/>`;
      }
      body += `<path d="${c1.line}" fill="none" stroke="var(--primary)" stroke-width="2.2" vector-effect="non-scaling-stroke"/>`;

      if (vals2.length) {
        const c2 = this.#curve(vals2, max, w, h, pad);
        if (type === 'area') {
          body += `<defs><linearGradient id="${gid}-2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--warning)" stop-opacity="0.42"/><stop offset="100%" stop-color="var(--warning)" stop-opacity="0.02"/></linearGradient></defs>`;
          body += `<path d="${c2.area}" fill="url(#${gid}-2)"/>`;
        }
        body += `<path d="${c2.line}" fill="none" stroke="var(--warning)" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
      }
    }

    const allowedType = ['area', 'bar', 'line'].includes(type) ? type : 'area';
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', `${allowedType} chart`);
    svg.innerHTML = body;

    const nodes = [svg];
    if (labels.length) {
      const row = document.createElement('div');
      row.setAttribute('data-chart-labels', '');
      labels.forEach((l) => {
        const sp = document.createElement('span');
        sp.textContent = l;
        row.appendChild(sp);
      });
      nodes.push(row);
    }
    this.replaceChildren(...nodes);
  }
}

if (!customElements.get('egg-direction')) customElements.define('egg-direction', EggDirection);
if (!customElements.get('egg-carousel')) customElements.define('egg-carousel', EggCarousel);
if (!customElements.get('egg-resizable')) customElements.define('egg-resizable', EggResizable);
if (!customElements.get('egg-data-table')) customElements.define('egg-data-table', EggDataTable);
if (!customElements.get('egg-chart')) customElements.define('egg-chart', EggChart);
