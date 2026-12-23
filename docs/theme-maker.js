// egg UI Theme Maker — zero-dependency visual token studio (docs-only)
import { toast } from "../egg.js";
import { THEMES, THEME_GROUPS } from "../themes.js";

const COLOR_GROUPS = [
  {
    id: "primary",
    label: "Primary",
    open: true,
    fields: [
      ["--primary", "Background"],
      ["--primary-foreground", "Foreground"],
    ],
  },
  {
    id: "secondary",
    label: "Secondary",
    open: true,
    fields: [
      ["--secondary", "Background"],
      ["--secondary-foreground", "Foreground"],
    ],
  },
  {
    id: "accent",
    label: "Accent",
    open: false,
    fields: [
      ["--accent", "Background"],
      ["--accent-foreground", "Foreground"],
    ],
  },
  {
    id: "base",
    label: "Base",
    open: false,
    fields: [
      ["--background", "Background"],
      ["--foreground", "Foreground"],
    ],
  },
  {
    id: "card",
    label: "Card",
    open: false,
    fields: [
      ["--card", "Background"],
      ["--card-foreground", "Foreground"],
    ],
  },
  {
    id: "popover",
    label: "Popover",
    open: false,
    fields: [
      ["--popover", "Background"],
      ["--popover-foreground", "Foreground"],
    ],
  },
  {
    id: "muted",
    label: "Muted",
    open: false,
    fields: [
      ["--muted", "Background"],
      ["--muted-foreground", "Foreground"],
    ],
  },
  {
    id: "destructive",
    label: "Destructive",
    open: false,
    fields: [
      ["--destructive", "Background"],
      ["--destructive-foreground", "Foreground"],
    ],
  },
  {
    id: "status",
    label: "Status",
    open: false,
    fields: [
      ["--success", "Success"],
      ["--success-foreground", "Success text"],
      ["--warning", "Warning"],
      ["--warning-foreground", "Warning text"],
    ],
  },
  {
    id: "border",
    label: "Border & Input",
    open: false,
    fields: [
      ["--border", "Border"],
      ["--input", "Input"],
      ["--ring", "Focus ring"],
    ],
  },
];

const FONTS = {
  sans: {
    label: "System Sans",
    value:
      'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  geometric: {
    label: "Humanist / Geometric",
    value: '"Segoe UI", "Helvetica Neue", Arial, system-ui, sans-serif',
  },
  serif: {
    label: "Editorial Serif",
    value: 'Georgia, "Iowan Old Style", "Times New Roman", serif',
  },
  mono: {
    label: "Monospace",
    value: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  },
};

const BASE_LIGHT = {
  "--background": "#ffffff",
  "--foreground": "#09090b",
  "--card": "#ffffff",
  "--card-foreground": "#09090b",
  "--popover": "#ffffff",
  "--popover-foreground": "#09090b",
  "--primary": "#18181b",
  "--primary-foreground": "#fafafa",
  "--secondary": "#f4f4f5",
  "--secondary-foreground": "#18181b",
  "--muted": "#f4f4f5",
  "--muted-foreground": "#71717a",
  "--accent": "#f4f4f5",
  "--accent-foreground": "#18181b",
  "--destructive": "#dc2626",
  "--destructive-foreground": "#fafafa",
  "--success": "#15803d",
  "--success-foreground": "#fafafa",
  "--warning": "#b45309",
  "--warning-foreground": "#fafafa",
  "--border": "#e4e4e7",
  "--input": "#e4e4e7",
  "--ring": "#a1a1aa",
};

const BASE_DARK = {
  "--background": "#09090b",
  "--foreground": "#fafafa",
  "--card": "#0c0c0f",
  "--card-foreground": "#fafafa",
  "--popover": "#111113",
  "--popover-foreground": "#fafafa",
  "--primary": "#fafafa",
  "--primary-foreground": "#18181b",
  "--secondary": "#27272a",
  "--secondary-foreground": "#fafafa",
  "--muted": "#27272a",
  "--muted-foreground": "#a1a1aa",
  "--accent": "#27272a",
  "--accent-foreground": "#fafafa",
  "--destructive": "#ef4444",
  "--destructive-foreground": "#fafafa",
  "--success": "#4ade80",
  "--success-foreground": "#052e16",
  "--warning": "#fbbf24",
  "--warning-foreground": "#451a03",
  "--border": "#27272a",
  "--input": "#27272a",
  "--ring": "#71717a",
};

const PRESETS = {
  tangerine: {
    label: "Tangerine",
    radius: 0.5,
    font: "sans",
    light: {
      ...BASE_LIGHT,
      "--primary": "#f95a1f",
      "--primary-foreground": "#ffffff",
      "--secondary": "#fff1eb",
      "--secondary-foreground": "#9a2f08",
      "--accent": "#fff1eb",
      "--accent-foreground": "#9a2f08",
      "--ring": "#f95a1f",
    },
    dark: {
      ...BASE_DARK,
      "--background": "#0a0a0a",
      "--card": "#101010",
      "--popover": "#141414",
      "--primary": "#ff5a1f",
      "--primary-foreground": "#ffffff",
      "--secondary": "#27150d",
      "--secondary-foreground": "#ffd2bf",
      "--muted": "#1c1c1c",
      "--accent": "#261710",
      "--accent-foreground": "#ffb799",
      "--border": "#262626",
      "--input": "#262626",
      "--ring": "#ff5a1f",
    },
  },
  zinc: {
    label: "Zinc",
    radius: 0.5,
    font: "sans",
    light: { ...BASE_LIGHT },
    dark: { ...BASE_DARK },
  },
  yolk: {
    label: "Amber Yolk",
    radius: 0.5,
    font: "sans",
    light: {
      ...BASE_LIGHT,
      "--primary": "#d97706",
      "--primary-foreground": "#ffffff",
      "--secondary": "#fef3c7",
      "--secondary-foreground": "#78350f",
      "--accent": "#fef3c7",
      "--accent-foreground": "#78350f",
      "--ring": "#f59e0b",
    },
    dark: {
      ...BASE_DARK,
      "--primary": "#f59e0b",
      "--primary-foreground": "#1c1917",
      "--secondary": "#2b200c",
      "--secondary-foreground": "#fde68a",
      "--accent": "#2b200c",
      "--accent-foreground": "#fde68a",
      "--ring": "#f59e0b",
    },
  },
  slate: {
    label: "Slate",
    radius: 0.375,
    font: "sans",
    light: {
      ...BASE_LIGHT,
      "--primary": "#0f172a",
      "--primary-foreground": "#f8fafc",
      "--secondary": "#f1f5f9",
      "--secondary-foreground": "#0f172a",
      "--muted": "#f1f5f9",
      "--muted-foreground": "#64748b",
      "--accent": "#f1f5f9",
      "--accent-foreground": "#0f172a",
      "--border": "#cbd5e1",
      "--input": "#cbd5e1",
      "--ring": "#64748b",
    },
    dark: {
      ...BASE_DARK,
      "--background": "#020617",
      "--card": "#0f172a",
      "--popover": "#0f172a",
      "--primary": "#f8fafc",
      "--primary-foreground": "#0f172a",
      "--secondary": "#1e293b",
      "--muted": "#1e293b",
      "--muted-foreground": "#94a3b8",
      "--accent": "#1e293b",
      "--border": "#1e293b",
      "--input": "#334155",
      "--ring": "#94a3b8",
    },
  },
  blue: {
    label: "Ocean Blue",
    radius: 0.5,
    font: "sans",
    light: {
      ...BASE_LIGHT,
      "--primary": "#2563eb",
      "--primary-foreground": "#ffffff",
      "--accent": "#eff6ff",
      "--accent-foreground": "#1e40af",
      "--ring": "#3b82f6",
    },
    dark: {
      ...BASE_DARK,
      "--primary": "#3b82f6",
      "--primary-foreground": "#ffffff",
      "--accent": "#172554",
      "--accent-foreground": "#bfdbfe",
      "--ring": "#60a5fa",
    },
  },
  rose: {
    label: "Rose",
    radius: 0.625,
    font: "sans",
    light: {
      ...BASE_LIGHT,
      "--primary": "#e11d48",
      "--primary-foreground": "#fff1f2",
      "--accent": "#fff1f2",
      "--accent-foreground": "#9f1239",
      "--ring": "#f43f5e",
    },
    dark: {
      ...BASE_DARK,
      "--primary": "#fb7185",
      "--primary-foreground": "#4c0519",
      "--accent": "#33121c",
      "--accent-foreground": "#fecdd3",
      "--ring": "#fb7185",
    },
  },
  emerald: {
    label: "Emerald",
    radius: 0.5,
    font: "sans",
    light: {
      ...BASE_LIGHT,
      "--primary": "#059669",
      "--primary-foreground": "#ffffff",
      "--accent": "#ecfdf5",
      "--accent-foreground": "#065f46",
      "--ring": "#10b981",
    },
    dark: {
      ...BASE_DARK,
      "--primary": "#10b981",
      "--primary-foreground": "#022c22",
      "--accent": "#062c22",
      "--accent-foreground": "#a7f3d0",
      "--ring": "#34d399",
    },
  },
  violet: {
    label: "Violet",
    radius: 0.75,
    font: "sans",
    light: {
      ...BASE_LIGHT,
      "--primary": "#7c3aed",
      "--primary-foreground": "#ffffff",
      "--accent": "#f5f3ff",
      "--accent-foreground": "#5b21b6",
      "--ring": "#8b5cf6",
    },
    dark: {
      ...BASE_DARK,
      "--primary": "#a78bfa",
      "--primary-foreground": "#2e1065",
      "--accent": "#1e1633",
      "--accent-foreground": "#ddd6fe",
      "--ring": "#a78bfa",
    },
  },
};

const CHART_SETS = {
  "3m": {
    labels: ["Apr 2", "Apr 16", "May 1", "May 15", "Jun 1", "Jun 15", "Jun 30"],
    a: [38, 62, 44, 78, 52, 86, 68, 92, 60, 80, 56, 74, 88],
    b: [22, 34, 28, 48, 30, 52, 40, 58, 36, 46, 32, 44, 54],
  },
  "30d": {
    labels: [
      "Jun 1",
      "Jun 6",
      "Jun 11",
      "Jun 16",
      "Jun 21",
      "Jun 26",
      "Jun 30",
    ],
    a: [24, 68, 42, 84, 55, 76, 36, 90, 48, 72, 62, 94, 58],
    b: [16, 42, 26, 54, 34, 48, 22, 56, 30, 44, 38, 60, 36],
  },
  "7d": {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    a: [46, 72, 60, 88, 76, 52, 68],
    b: [28, 46, 38, 54, 48, 30, 42],
  },
};

const clone = (o) => JSON.parse(JSON.stringify(o));

// Convert HSL -> #rrggbb
function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) =>
    l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = (x) =>
    Math.round(x * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

function readableOn(hex) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.56 ? "#09090b" : "#ffffff";
}

function buildCurvePath(values, w, h, padTop = 10, padBottom = 6) {
  const step = w / (values.length - 1);
  const pts = values.map((v, i) => [
    i * step,
    h - padBottom - (v / 100) * (h - padTop - padBottom),
  ]);
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const cx = ((pts[i - 1][0] + pts[i][0]) / 2).toFixed(1);
    d += ` C ${cx} ${pts[i - 1][1].toFixed(1)}, ${cx} ${pts[i][1].toFixed(1)}, ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`;
  }
  return { line: d, area: `${d} L ${w} ${h} L 0 ${h} Z` };
}

function normalizeHex(raw) {
  const s = raw.trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/.test(s)) return s;
  if (/^#[0-9a-f]{3}$/.test(s)) {
    return `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`;
  }
  return null;
}

export function initThemeMaker() {
  const root = document.getElementById("tm-root");
  if (!root || root.dataset.mounted) return;
  root.dataset.mounted = "true";

  const params = new URLSearchParams(location.search);
  const requested = params.get("theme");
  const initialKey = requested && THEMES[requested] ? requested : "chai";
  const initialTheme = THEMES[initialKey] || PRESETS.tangerine;

  const state = {
    preset: initialKey,
    mode: document.documentElement.dataset.theme === "light" ? "light" : "dark",
    radius: initialTheme.radius,
    font: initialTheme.font || "sans",
    applyGlobal: false,
    chartRange: "30d",
    light: clone(initialTheme.light),
    dark: clone(initialTheme.dark),
  };

  const getPreset = (key) => THEMES[key] || PRESETS[key];

  const history = [];
  const pushHistory = () => {
    history.push(
      clone({
        preset: state.preset,
        radius: state.radius,
        font: state.font,
        light: state.light,
        dark: state.dark,
      }),
    );
    if (history.length > 30) history.shift();
    updateUndoBtn();
  };

  const allVars = COLOR_GROUPS.flatMap((g) => g.fields.map((f) => f[0]));

  root.innerHTML = `
    <div class="tm-shell">
      <!-- Left editor pane -->
      <aside class="tm-editor" aria-label="Theme editor">
        <div class="tm-editor-top">
          <div class="tm-preset-row">
            <span class="tm-preset-dots" id="tm-preset-dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <egg-combobox id="tm-preset" style="flex: 1; min-width: 0;">
              <button type="button" data-variant="outline" data-size="sm" aria-label="Choose theme preset" style="width: 100%; justify-content: space-between; min-height: 2rem;">
                <span data-value-label>${initialTheme.name || initialTheme.label || "Chai"}</span>
                <svg data-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div role="listbox">
                <input type="search" placeholder="Search 50 themes…" style="margin-bottom: 4px; min-height: 2rem; font-size: var(--text-xs);">
                ${THEME_GROUPS.map(
                  (group) =>
                    `<div data-select-group>${group}</div>` +
                    Object.values(THEMES)
                      .filter((th) => th.group === group)
                      .map(
                        (th) =>
                          `<div role="option" data-value="${th.id}" data-label="${th.name}" data-keywords="${th.mood.toLowerCase()} ${th.group.toLowerCase()}" aria-selected="${th.id === state.preset}">` +
                          `<span><span data-dots>${th.swatch.map((c) => `<i style="background:${c}"></i>`).join("")}</span>${th.name}</span>` +
                          `</div>`,
                      )
                      .join(""),
                ).join("")}
                <div data-select-group>Studio</div>
                <div role="option" data-value="tangerine" data-label="Tangerine" aria-selected="${state.preset === "tangerine"}">
                  <span><span data-dots><i style="background:#f95a1f"></i><i style="background:#fff1eb"></i><i style="background:#0a0a0a"></i></span>Tangerine</span>
                </div>
                <div role="option" data-value="custom" data-label="Custom" aria-selected="${state.preset === "custom"}">Custom</div>
              </div>
            </egg-combobox>
            <button type="button" id="tm-gallery-open" data-variant="outline" data-size="sm" command="show-modal" commandfor="tm-gallery-dialog" data-tooltip="Browse all 50 themes">50</button>
            <button type="button" id="tm-random" data-variant="outline" data-size="sm" data-tooltip="Generate random palette">Gen</button>
          </div>

          <div class="tm-editor-tabs" role="tablist" aria-label="Editor sections">
            <button type="button" role="tab" data-tm-tab="colors" aria-selected="true">Colors</button>
            <button type="button" role="tab" data-tm-tab="type" aria-selected="false">Typography</button>
            <button type="button" role="tab" data-tm-tab="shape" aria-selected="false">Shape</button>
          </div>
        </div>

        <div class="tm-editor-body">
          <!-- Colors panel -->
          <div class="tm-editor-panel" data-tm-panel="colors" data-stack style="--gap: var(--space-2);">
            <input id="tm-search" type="search" placeholder="Search colors…" style="min-height: 2rem; font-size: var(--text-xs);">
            <div id="tm-groups" data-stack style="--gap: var(--space-2);">
              ${COLOR_GROUPS.map(
                (g) => `
                <details class="tm-group" data-group="${g.id}" ${g.open ? "open" : ""}>
                  <summary>${g.label}</summary>
                  <div class="tm-group-fields">
                    ${g.fields
                      .map(
                        ([key, label]) => `
                      <div class="tm-color-field" data-color-key="${key}" data-search="${(g.label + " " + label + " " + key).toLowerCase()}">
                        <label for="tm-hex-${key.slice(2)}"><span>${label}</span><code>${key}</code></label>
                        <div class="tm-color-row">
                          <input type="color" data-color-picker="${key}" aria-label="${g.label} ${label} picker">
                          <input id="tm-hex-${key.slice(2)}" type="text" data-color-hex="${key}" spellcheck="false" autocomplete="off">
                        </div>
                      </div>
                    `,
                      )
                      .join("")}
                  </div>
                </details>
              `,
              ).join("")}
            </div>
          </div>

          <!-- Typography panel -->
          <div class="tm-editor-panel" data-tm-panel="type" hidden data-stack style="--gap: var(--space-4);">
            <div data-field>
              <label for="tm-font-btn">Font family</label>
              <egg-select id="tm-font" style="width: 100%;">
                <button id="tm-font-btn" type="button" data-variant="outline" style="width: 100%; justify-content: space-between;">
                  <span data-value-label>${FONTS[state.font].label}</span>
                  <svg data-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>
                </button>
                <div role="listbox">
                  ${Object.entries(FONTS)
                    .map(
                      ([k, v]) =>
                        `<div role="option" data-value="${k}" data-label="${v.label}" aria-selected="${k === state.font}">${v.label}</div>`,
                    )
                    .join("")}
                </div>
              </egg-select>
            </div>
            <div data-field>
              <label for="tm-fontsize" style="justify-content: space-between;"><span>Preview scale</span><code id="tm-fontsize-out">16px</code></label>
              <input id="tm-fontsize" type="range" min="13" max="18" step="1" value="16">
            </div>
          </div>

          <!-- Shape panel -->
          <div class="tm-editor-panel" data-tm-panel="shape" hidden data-stack style="--gap: var(--space-4);">
            <div data-field>
              <label for="tm-radius" style="justify-content: space-between;"><span>Corner radius</span><code id="tm-radius-out">0.5rem</code></label>
              <input id="tm-radius" type="range" min="0" max="2" step="0.0625" value="0.5">
            </div>
            <div data-row style="--gap: var(--space-1);">
              ${[0, 0.5, 1, 1.5, 2].map((r) => `<button type="button" data-variant="outline" data-size="sm" data-quick-radius="${r}">${r === 0 ? "0" : r + "rem"}</button>`).join("")}
            </div>
            <hr style="margin-block: var(--space-2);">
            <div data-field data-orientation="horizontal">
              <label for="tm-global" style="font-size: var(--text-xs);">Apply to page header</label>
              <input id="tm-global" type="checkbox" role="switch">
            </div>
          </div>
        </div>

      </aside>

      <!-- Right live preview pane -->
      <section class="tm-stage" aria-label="Live theme preview">
        <div class="tm-toolbar">
          <div data-row style="--gap: var(--space-3);">
            <div class="tm-view-tabs" role="tablist" aria-label="Preview view">
              <button type="button" role="tab" data-tm-view="dashboard" aria-selected="true">Dashboard</button>
              <button type="button" role="tab" data-tm-view="cards" aria-selected="false">Cards</button>
              <button type="button" role="tab" data-tm-view="forms" aria-selected="false">Forms</button>
            </div>
            <egg-toggle-group id="tm-mode-group" aria-label="Editing mode">
              <button type="button" data-value="light" aria-pressed="${state.mode === "light"}" aria-label="Light mode">
                <svg data-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-17.07 7.07 1.41-1.41m11.32-11.32 1.41-1.41"/></svg>
                Light
              </button>
              <button type="button" data-value="dark" aria-pressed="${state.mode === "dark"}" aria-label="Dark mode">
                <svg data-icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                Dark
              </button>
            </egg-toggle-group>
          </div>
          <div data-row style="--gap: var(--space-1);">
            <button type="button" id="tm-undo" data-variant="ghost" data-size="sm" disabled>Undo</button>
            <button type="button" id="tm-reset" data-variant="ghost" data-size="sm">Reset</button>
            <button type="button" id="tm-import-open" data-variant="outline" data-size="sm" command="show-modal" commandfor="tm-import-dialog">Import</button>
            <button type="button" id="tm-export-open" data-size="sm" command="show-modal" commandfor="tm-export-dialog">Export CSS</button>
          </div>
        </div>

        <div class="tm-canvas" id="tm-canvas" data-theme="${state.mode}">
          <!-- Dashboard preview -->
          <div class="tm-preview-panel" data-tm-pv="dashboard">
            <div class="tm-dash">
              <aside data-sidebar class="tm-dash-nav" aria-label="Sample app sidebar">
                <div data-row style="--gap: var(--space-2); padding-inline: var(--space-2); margin-bottom: var(--space-2);">
                  <span style="width: 1rem; height: 1rem; border-radius: var(--radius-full); background: var(--primary); display: inline-block;"></span>
                  <strong style="font-size: var(--text-sm);">Egg UI.</strong>
                </div>
                <button type="button" data-size="sm" style="width: 100%; justify-content: flex-start; margin-bottom: var(--space-2);">+ Quick Create</button>
                <a href="javascript:void(0)" aria-current="page">Dashboard</a>
                <a href="javascript:void(0)">Analytics</a>
                <a href="javascript:void(0)">Projects</a>
                <a href="javascript:void(0)">Team</a>
                <small style="padding: var(--space-3) var(--space-2) 0;">Documents</small>
                <a href="javascript:void(0)">Data Library</a>
                <a href="javascript:void(0)">Reports</a>
              <div style="margin-top: auto; padding-top: var(--space-3); border-top: 1px solid var(--border);">
                <div data-item style="padding: 0;">
                  <egg-avatar data-size="sm">AL</egg-avatar>
                  <div data-item-body><strong>Ada</strong><small>ada@acme.io</small></div>
                </div>
              </div>
              </aside>

              <div class="tm-dash-main">
                <div class="tm-kpi-grid">
                  <article data-size="sm" class="tm-kpi-card">
                    <div data-row style="justify-content: space-between;"><small>Total Revenue</small><mark data-badge="outline">+12.5%</mark></div>
                    <p class="tm-kpi-val">$1,250.00</p>
                    <small>Trending up this month</small>
                  </article>
                  <article data-size="sm" class="tm-kpi-card">
                    <div data-row style="justify-content: space-between;"><small>New Customers</small><mark data-badge data-variant="destructive">-20%</mark></div>
                    <p class="tm-kpi-val">1,234</p>
                    <small>Acquisition needs attention</small>
                  </article>
                  <article data-size="sm" class="tm-kpi-card">
                    <div data-row style="justify-content: space-between;"><small>Active Accounts</small><mark data-badge data-variant="success">+12.5%</mark></div>
                    <p class="tm-kpi-val">45,678</p>
                    <small>Strong user retention</small>
                  </article>
                  <article data-size="sm" class="tm-kpi-card">
                    <div data-row style="justify-content: space-between;"><small>Growth Rate</small><mark data-badge="secondary">+4.5%</mark></div>
                    <p class="tm-kpi-val">4.5%</p>
                    <small>Steady performance</small>
                  </article>
                </div>

                <article data-size="sm">
                  <div data-row style="justify-content: space-between;">
                    <div>
                      <h3 style="font-size: var(--text-base); margin: 0;">Total Visitors</h3>
                      <small>Pure SVG chart colored by your theme tokens</small>
                    </div>
                    <egg-toggle-group id="tm-chart-range" aria-label="Chart range">
                      <button type="button" data-value="3m">3 months</button>
                      <button type="button" data-value="30d" aria-pressed="true">30 days</button>
                      <button type="button" data-value="7d">7 days</button>
                    </egg-toggle-group>
                  </div>
                  <div class="tm-chart-wrap">
                    <egg-chart id="tm-chart-el" type="area" style="--chart-height: 11.5rem;"></egg-chart>
                  </div>
                </article>

                <figure data-table>
                  <table>
                    <thead>
                      <tr><th>Header</th><th>Section Type</th><th data-align="end">Target</th><th>Status</th><th>Reviewer</th></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>Cover page</strong></td><td><mark data-badge="outline">Cover page</mark></td><td data-align="end">18</td><td><mark data-badge data-variant="success">Done</mark></td><td>Eddie Lake</td></tr>
                      <tr><td><strong>Executive summary</strong></td><td><mark data-badge="outline">Narrative</mark></td><td data-align="end">10</td><td><mark data-badge data-variant="warning">Review</mark></td><td>Jamik Tashpulatov</td></tr>
                      <tr><td><strong>Technical approach</strong></td><td><mark data-badge="outline">Narrative</mark></td><td data-align="end">27</td><td><mark data-badge="secondary">Draft</mark></td><td>Ada Lovelace</td></tr>
                      <tr><td><strong>Capabilities</strong></td><td><mark data-badge="outline">Narrative</mark></td><td data-align="end">20</td><td><mark data-badge data-variant="destructive">Blocked</mark></td><td>Grace Hopper</td></tr>
                    </tbody>
                  </table>
                </figure>
              </div>
            </div>
          </div>

          <!-- Cards preview -->
          <div class="tm-preview-panel tm-cards-pad" data-tm-pv="cards" hidden>
            <div data-grid style="--col-min: 16rem;">
              <article>
                <header><h3>Create workspace</h3><p>Invite your team and launch faster.</p></header>
                <div data-field><label for="tmp-ws">Workspace name</label><input id="tmp-ws" type="text" placeholder="Acme Labs"></div>
                <footer data-align="between">
                  <button type="button" data-variant="outline" data-size="sm">Cancel</button>
                  <button type="button" data-size="sm" id="tm-test-toast">Create</button>
                </footer>
              </article>
              <article>
                <header><h3>Alerts &amp; badges</h3><p>Preview status colors in this theme.</p></header>
                <div data-stack style="--gap: var(--space-2);">
                  <div role="alert" data-variant="success"><strong>Success</strong><p>All checks passed.</p></div>
                  <div role="alert" data-variant="warning"><strong>Warning</strong><p>Storage at 82%.</p></div>
                  <div role="alert" data-variant="destructive"><strong>Error</strong><p>Action required.</p></div>
                </div>
              </article>
            </div>
            <div data-row>
              <button type="button">Primary</button>
              <button type="button" data-variant="secondary">Secondary</button>
              <button type="button" data-variant="outline">Outline</button>
              <button type="button" data-variant="ghost">Ghost</button>
              <button type="button" data-variant="destructive">Destructive</button>
            </div>
          </div>

          <!-- Forms preview -->
          <div class="tm-preview-panel tm-cards-pad" data-tm-pv="forms" hidden>
            <article style="max-width: 34rem;">
              <header><h3>Profile settings</h3><p>Test focus rings, borders, switches, and validation.</p></header>
              <form data-field-group onsubmit="event.preventDefault();">
                <div data-field><label for="tmp-n">Name</label><input id="tmp-n" type="text" value="Grace Hopper"></div>
                <div data-field data-invalid><label for="tmp-e">Email</label><input id="tmp-e" type="email" value="bad-email" aria-invalid="true"><small>Enter a valid email address.</small></div>
                <div data-field><label for="tmp-v">Intensity</label><input id="tmp-v" type="range" min="0" max="100" value="70"></div>
                <div data-field data-orientation="horizontal"><label for="tmp-sw">Marketing emails</label><input id="tmp-sw" type="checkbox" role="switch" checked></div>
                <div data-row><label><input type="checkbox" checked> Digest</label><label><input type="radio" name="tmr" checked> Pro</label><label><input type="radio" name="tmr"> Team</label></div>
              </form>
            </article>
          </div>
        </div>
      </section>
    </div>

    <!-- Export CSS Dialog -->
    <dialog id="tm-export-dialog" closedby="any" aria-labelledby="tm-exp-title" style="width: min(calc(100% - 2rem), 40rem);">
      <header>
        <h2 id="tm-exp-title">Export theme CSS</h2>
        <p>Drop this right after <code>egg.css</code>. Includes both Light &amp; Dark values via <code>light-dark()</code>.</p>
      </header>
      <section>
        <egg-code-block filename="egg-theme.css" lang="css">
          <pre class="tm-code-pre"><code id="tm-export-code"></code></pre>
        </egg-code-block>
      </section>
      <footer>
        <button type="button" data-variant="outline" command="close" commandfor="tm-export-dialog">Close</button>
        <button type="button" id="tm-download-css" data-variant="outline">Download .css</button>
        <button type="button" id="tm-copy-css">Copy CSS</button>
      </footer>
    </dialog>

    <!-- All 50 Themes Gallery Dialog -->
    <dialog id="tm-gallery-dialog" closedby="any" aria-labelledby="tm-gal-title" style="width: min(calc(100% - 2rem), 56rem); max-height: 85dvh;">
      <header>
        <div data-row style="justify-content: space-between;">
          <div>
            <h2 id="tm-gal-title">All 50 Themes</h2>
            <p>Click any theme to load both its light and dark palettes.</p>
          </div>
          <button type="button" data-variant="ghost" data-size="icon-sm" command="close" commandfor="tm-gallery-dialog" aria-label="Close">×</button>
        </div>
        <input id="tm-gal-search" type="search" placeholder="Search themes by name or mood (e.g. matcha, warm, dark)…" style="margin-top: var(--space-3); min-height: 2.25rem;">
      </header>
      <section data-stack style="--gap: var(--space-5);">
        ${THEME_GROUPS.map(
          (group) => `
          <div class="tm-gal-group" data-gal-group="${group}">
            <small style="display: block; font-weight: var(--font-semibold); margin-bottom: var(--space-2); color: var(--foreground);">${group}</small>
            <div class="tm-gal-grid">
              ${Object.values(THEMES)
                .filter((th) => th.group === group)
                .map(
                  (th) => `
                <button type="button" class="tm-gal-card" data-pick-theme="${th.id}" data-search="${(th.name + " " + th.mood + " " + th.group).toLowerCase()}" data-variant="outline">
                  <span class="tm-preset-dots" aria-hidden="true">${th.swatch.map((c) => `<i style="background:${c}"></i>`).join("")}</span>
                  <span class="tm-gal-meta"><strong>${th.name}</strong><small>${th.mood}</small></span>
                </button>`,
                )
                .join("")}
            </div>
          </div>`,
        ).join("")}
      </section>
    </dialog>

    <!-- Import CSS Dialog -->
    <dialog id="tm-import-dialog" closedby="any" aria-labelledby="tm-imp-title" style="width: min(calc(100% - 2rem), 36rem);">
      <header>
        <h2 id="tm-imp-title">Import theme CSS</h2>
        <p>Paste <code>:root { --primary: ...; }</code> (supports <code>light-dark(#a, #b)</code> or plain hex).</p>
      </header>
      <section>
        <textarea id="tm-import-text" rows="8" placeholder=":root {&#10;  --radius: 0.5rem;&#10;  --primary: light-dark(#ff5a1f, #ff5a1f);&#10;}"></textarea>
      </section>
      <footer>
        <button type="button" data-variant="outline" command="close" commandfor="tm-import-dialog">Cancel</button>
        <button type="button" id="tm-import-apply">Import tokens</button>
      </footer>
    </dialog>
  `;

  const canvas = document.getElementById("tm-canvas");
  const presetSelect = document.getElementById("tm-preset");
  const dotsWrap = document.getElementById("tm-preset-dots");
  const undoBtn = document.getElementById("tm-undo");
  const radiusInput = document.getElementById("tm-radius");
  const radiusOut = document.getElementById("tm-radius-out");
  const fontSelect = document.getElementById("tm-font");
  const fontSizeInput = document.getElementById("tm-fontsize");
  const fontSizeOut = document.getElementById("tm-fontsize-out");
  const modeGroup = document.getElementById("tm-mode-group");
  const globalSwitch = document.getElementById("tm-global");

  const updateUndoBtn = () => {
    if (undoBtn) undoBtn.disabled = history.length === 0;
  };

  function generateCSS() {
    const lines = [
      ":root {",
      "  color-scheme: light dark;",
      `  --radius: ${state.radius}rem;`,
      `  --font-sans: ${FONTS[state.font].value};`,
      "",
    ];
    for (const key of allVars) {
      lines.push(
        `  ${key}: light-dark(${state.light[key]}, ${state.dark[key]});`,
      );
    }
    lines.push("}");
    return lines.join("\n");
  }

  function renderChart() {
    const chart = document.getElementById("tm-chart-el");
    if (!chart) return;
    const set = CHART_SETS[state.chartRange] || CHART_SETS["30d"];
    chart.setAttribute("values", set.a.join(","));
    chart.setAttribute("values2", set.b.join(","));
    chart.setAttribute("labels", set.labels.join(","));
  }

  function syncControls() {
    const active = state[state.mode];
    allVars.forEach((key) => {
      const picker = root.querySelector(`[data-color-picker="${key}"]`);
      const hex = root.querySelector(`[data-color-hex="${key}"]`);
      if (picker) picker.value = active[key] || "#000000";
      if (hex && document.activeElement !== hex)
        hex.value = active[key] || "#000000";
    });

    const dots = dotsWrap.querySelectorAll("i");
    dots[0].style.background = active["--primary"];
    dots[1].style.background = active["--secondary"];
    dots[2].style.background = active["--background"];

    radiusInput.value = String(state.radius);
    radiusInput.style.setProperty("--_p", `${(state.radius / 2) * 100}%`);
    radiusOut.textContent = `${state.radius}rem`;
    fontSelect.setValue?.(state.font);

    modeGroup?.querySelectorAll("button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.value === state.mode));
    });
    presetSelect.setValue?.(getPreset(state.preset) ? state.preset : "custom");
  }

  function applyTheme() {
    const active = state[state.mode];
    canvas.dataset.theme = state.mode;
    for (const key of allVars) {
      canvas.style.setProperty(key, active[key]);
      if (state.applyGlobal) {
        document.documentElement.style.setProperty(
          key,
          `light-dark(${state.light[key]}, ${state.dark[key]})`,
        );
      } else {
        document.documentElement.style.removeProperty(key);
      }
    }
    const r = state.radius;
    const radii = {
      "--radius": `${r}rem`,
      "--radius-sm": `${(r * 0.6).toFixed(4)}rem`,
      "--radius-md": `${(r * 0.8).toFixed(4)}rem`,
      "--radius-lg": `${r}rem`,
      "--radius-xl": `${(r * 1.4).toFixed(4)}rem`,
    };
    for (const [k, v] of Object.entries(radii)) {
      canvas.style.setProperty(k, v);
      if (state.applyGlobal) document.documentElement.style.setProperty(k, v);
      else document.documentElement.style.removeProperty(k);
    }
    canvas.style.setProperty("--font-sans", FONTS[state.font].value);
    if (state.applyGlobal) {
      document.documentElement.style.setProperty(
        "--font-sans",
        FONTS[state.font].value,
      );
    } else {
      document.documentElement.style.removeProperty("--font-sans");
    }
    syncControls();
    renderChart();
  }

  // Preset picker (<egg-combobox>)
  presetSelect.addEventListener("egg:change", (e) => {
    const key = e.detail.value;
    const p = getPreset(key);
    if (!p) return;
    pushHistory();
    state.preset = key;
    state.radius = p.radius;
    state.font = p.font || "sans";
    state.light = clone(p.light);
    state.dark = clone(p.dark);
    applyTheme();
  });

  // 50-theme gallery search & pick
  document.getElementById("tm-gal-search")?.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    root.querySelectorAll(".tm-gal-group").forEach((grp) => {
      let vis = 0;
      grp.querySelectorAll("[data-pick-theme]").forEach((card) => {
        const show = !q || card.dataset.search.includes(q);
        card.hidden = !show;
        if (show) vis++;
      });
      grp.hidden = vis === 0;
    });
  });

  document.getElementById("tm-gallery-dialog")?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-pick-theme]");
    if (!card) return;
    const key = card.dataset.pickTheme;
    const p = getPreset(key);
    if (!p) return;
    pushHistory();
    state.preset = key;
    state.radius = p.radius;
    state.font = p.font || "sans";
    state.light = clone(p.light);
    state.dark = clone(p.dark);
    applyTheme();
    document.getElementById("tm-gallery-dialog")?.close();
    toast.success(`Loaded ${p.name}`, { description: p.mood });
  });

  // Randomize harmonious palette
  document.getElementById("tm-random").addEventListener("click", () => {
    pushHistory();
    const hue = Math.floor(Math.random() * 360);
    const lPrimary = hslToHex(hue, 82, 48);
    const dPrimary = hslToHex(hue, 86, 60);
    state.preset = "custom";
    state.light = {
      ...clone(BASE_LIGHT),
      "--primary": lPrimary,
      "--primary-foreground": readableOn(lPrimary),
      "--secondary": hslToHex(hue, 45, 94),
      "--secondary-foreground": hslToHex(hue, 65, 22),
      "--accent": hslToHex(hue, 45, 94),
      "--accent-foreground": hslToHex(hue, 65, 22),
      "--ring": lPrimary,
    };
    state.dark = {
      ...clone(BASE_DARK),
      "--background": hslToHex(hue, 18, 5),
      "--card": hslToHex(hue, 16, 7),
      "--popover": hslToHex(hue, 16, 9),
      "--primary": dPrimary,
      "--primary-foreground": readableOn(dPrimary),
      "--secondary": hslToHex(hue, 28, 15),
      "--secondary-foreground": hslToHex(hue, 60, 88),
      "--muted": hslToHex(hue, 14, 13),
      "--accent": hslToHex(hue, 28, 16),
      "--accent-foreground": hslToHex(hue, 60, 86),
      "--border": hslToHex(hue, 12, 18),
      "--input": hslToHex(hue, 12, 18),
      "--ring": dPrimary,
    };
    applyTheme();
    toast.success("Generated new palette");
  });

  // Editor tabs
  root.querySelectorAll("[data-tm-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tmTab;
      root
        .querySelectorAll("[data-tm-tab]")
        .forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      root
        .querySelectorAll("[data-tm-panel]")
        .forEach((p) => (p.hidden = p.dataset.tmPanel !== target));
    });
  });

  // Preview view tabs
  root.querySelectorAll("[data-tm-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tmView;
      root
        .querySelectorAll("[data-tm-view]")
        .forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      root
        .querySelectorAll("[data-tm-pv]")
        .forEach((p) => (p.hidden = p.dataset.tmPv !== target));
    });
  });

  // Search filter
  document.getElementById("tm-search").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    root.querySelectorAll(".tm-group").forEach((group) => {
      let visible = 0;
      group.querySelectorAll(".tm-color-field").forEach((field) => {
        const show = !q || field.dataset.search.includes(q);
        field.hidden = !show;
        if (show) visible++;
      });
      group.hidden = visible === 0;
      if (q && visible > 0) group.open = true;
    });
  });

  // Color picker & hex input syncing
  let historyTick = false;
  root.addEventListener("pointerdown", (e) => {
    if (e.target.matches("[data-color-picker]")) historyTick = true;
  });

  root.addEventListener("input", (e) => {
    if (e.target.matches("[data-color-picker]")) {
      if (historyTick) {
        pushHistory();
        historyTick = false;
      }
      const key = e.target.dataset.colorPicker;
      state.preset = "custom";
      state[state.mode][key] = e.target.value.toLowerCase();
      applyTheme();
      return;
    }
    if (e.target.matches("[data-color-hex]")) {
      const key = e.target.dataset.colorHex;
      const hex = normalizeHex(e.target.value);
      if (!hex) return;
      state.preset = "custom";
      state[state.mode][key] = hex;
      applyTheme();
    }
  });

  // Typography & Shape controls
  fontSelect.addEventListener("egg:change", (e) => {
    pushHistory();
    state.font = e.detail.value;
    applyTheme();
  });

  fontSizeInput.addEventListener("input", () => {
    fontSizeOut.textContent = `${fontSizeInput.value}px`;
    canvas.style.fontSize = `${fontSizeInput.value}px`;
  });

  radiusInput.addEventListener("input", () => {
    state.radius = Number(radiusInput.value);
    applyTheme();
  });

  root.querySelectorAll("[data-quick-radius]").forEach((btn) => {
    btn.addEventListener("click", () => {
      pushHistory();
      state.radius = Number(btn.dataset.quickRadius);
      applyTheme();
    });
  });

  globalSwitch.addEventListener("change", () => {
    state.applyGlobal = globalSwitch.checked;
    applyTheme();
    toast(
      state.applyGlobal
        ? "Applied theme to page header"
        : "Scoped back to preview",
    );
  });

  // Mode toggle (Light <-> Dark)
  modeGroup?.addEventListener("egg:change", (e) => {
    state.mode = e.detail.value === "light" ? "light" : "dark";
    applyTheme();
  });

  // Undo & Reset
  undoBtn.addEventListener("click", () => {
    const prev = history.pop();
    if (!prev) return;
    Object.assign(state, prev);
    updateUndoBtn();
    applyTheme();
  });

  document.getElementById("tm-reset").addEventListener("click", () => {
    pushHistory();
    const p = THEMES.monochrome;
    state.preset = "monochrome";
    state.radius = p.radius;
    state.font = p.font;
    state.light = clone(p.light);
    state.dark = clone(p.dark);
    state.applyGlobal = false;
    globalSwitch.checked = false;
    applyTheme();
    toast("Reset to Monochrome");
  });

  // Chart range toggle group
  document
    .getElementById("tm-chart-range")
    ?.addEventListener("egg:change", (e) => {
      state.chartRange = e.detail.value;
      renderChart();
    });

  // Export CSS dialog
  document.getElementById("tm-export-open").addEventListener("click", () => {
    document.getElementById("tm-export-code").textContent = generateCSS();
  });

  document.getElementById("tm-copy-css").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(generateCSS());
      toast.success("Theme CSS copied");
    } catch {
      toast.error("Could not copy automatically");
    }
  });

  document.getElementById("tm-download-css").addEventListener("click", () => {
    const blob = new Blob([generateCSS()], { type: "text/css" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `egg-theme-${state.preset}.css`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded theme CSS");
  });

  // Import CSS dialog
  document.getElementById("tm-import-apply").addEventListener("click", () => {
    const text = document.getElementById("tm-import-text").value;
    let count = 0;
    pushHistory();

    const rMatch = text.match(/--radius\s*:\s*([0-9.]+)\s*rem/i);
    if (rMatch) {
      state.radius = Math.max(0, Math.min(2, parseFloat(rMatch[1])));
      count++;
    }

    const varRegex =
      /(--[\w-]+)\s*:\s*(?:light-dark\(\s*(#[0-9a-fA-F]{3,6})\s*,\s*(#[0-9a-fA-F]{3,6})\s*\)|(#[0-9a-fA-F]{3,6}))/g;
    let m;
    while ((m = varRegex.exec(text)) !== null) {
      const key = m[1];
      if (!allVars.includes(key)) continue;
      if (m[2] && m[3]) {
        state.light[key] = normalizeHex(m[2]);
        state.dark[key] = normalizeHex(m[3]);
      } else if (m[4]) {
        state[state.mode][key] = normalizeHex(m[4]);
      }
      count++;
    }

    document.getElementById("tm-import-dialog").close();
    if (count > 0) {
      state.preset = "custom";
      applyTheme();
      toast.success(`Imported ${count} tokens`);
    } else {
      history.pop();
      updateUndoBtn();
      toast.warning("No matching CSS tokens found");
    }
  });

  document.getElementById("tm-test-toast")?.addEventListener("click", () => {
    toast.success("Workspace created", {
      description: "Styled with your egg theme!",
    });
  });

  // Sync initial filled tracks for sliders injected lazily into #tm-root
  root.querySelectorAll('input[type="range"]').forEach((el) => {
    const min = Number(el.min || 0);
    const max = Number(el.max || 100);
    const pct =
      max > min ? ((Number(el.value || 0) - min) / (max - min)) * 100 : 0;
    el.style.setProperty("--_p", `${pct}%`);
  });

  // Initial render
  applyTheme();
}
