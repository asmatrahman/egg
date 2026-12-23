---
name: egg-ui
description: Use when building or styling web UIs with Egg UI (@asmatrahman/egg) — the zero-dependency, no-build semantic HTML/CSS/JS UI library with shadcn/ui aesthetics, 66 components, and 50 curated themes.
---

# Egg UI Agent Skill

Build clean, fast, accessible interfaces using **Egg UI** (`@asmatrahman/egg`) — semantic HTML styled out of the box with CSS `@layer` tokens and lightweight Light DOM Web Components. Zero runtime dependencies, no build step required.

## Setup

### CDN / Drop-in (IIFE bundle — works over HTTP, HTTPS, and `file://`)

```html
<meta name="color-scheme" content="light dark">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@asmatrahman/egg@1/dist/egg.min.css">
<script src="https://cdn.jsdelivr.net/npm/@asmatrahman/egg@1/dist/egg.min.js" defer></script>
```

For local single-file usage, replace the URLs with `./dist/egg.min.css` and `./dist/egg.min.js`. The minified JS bundle is an IIFE that attaches `window.egg` (`toast`, `theme`).

### npm / ESM (requires HTTP server or bundler)

```js
import '@asmatrahman/egg/egg.min.css';
import '@asmatrahman/egg/egg.min.js';

// Or modular unminified source:
// import '@asmatrahman/egg/egg.css';
// import { toast, getTheme, setTheme } from '@asmatrahman/egg';

// Optional 50-theme preset pack:
import { THEMES, THEME_GROUPS, TOP_10_IDS, applyThemeTokens, clearThemeTokens } from '@asmatrahman/egg/themes';
```

## Core Rules

1. **Semantic HTML first.** Style `<button>`, `<article>`, `<table>`, `<dialog>`, `<details>`, `<fieldset>`, `<legend>`, `<progress>`, `<meter>`, `<nav>`, `<hr>`, and `<kbd>` directly. Avoid unnecessary wrapper `<div>`s or utility class soup.
2. **Use `data-*` attributes accurately.**
   - **Button variants** (`button`, `a[data-button]`): `default | secondary | outline | ghost | destructive` (alias: `danger`) `| link` *(do NOT use `success`, `warning`, or `info` on buttons — those are for badges, alerts, and toasts)*
   - **Feedback variants** (`[data-badge]`, `[role="alert"]`, `[data-toast]`): `secondary` / `outline` *(badges)*, `success | warning | info | destructive` (aliases: `danger`, `error`)
   - **Sizes:** buttons `sm | md (default) | lg | icon | icon-sm`; avatars `sm | md (default) | lg | xl`; cards `article[data-size="sm"]` or `[data-card="sm"]`
   - **Layout helpers:** `data-container="sm|md|lg|xl"`, `data-stack`, `data-row`, `data-grid`, `data-muted`, `data-numeric`, `data-truncate`
   - **Validation & state:** `data-invalid` on `[data-field]` **and** `aria-invalid="true"` on the control; `data-disabled` on `[data-field]` **and** `disabled` on the control
   - **Icons:** `<svg data-icon ...>` inside buttons/alerts/menus auto-sizes to `1em`
3. **Never fight CSS specificity.** Base selectors in Egg UI use `:where(...)`. Place overrides in `@layer utilities` or plain selectors after `egg.min.css` without `!important`.
4. **Rely on `[hidden]`.** Egg UI enforces `[hidden] { display: none !important; }` in `@layer base`.
5. **Motion discipline.** Never use `transition: all`, never animate from `scale(0)` (use `scale(0.95)` + `opacity: 0`), keep UI transitions `< 300ms`, gate `:hover` behind `@media (hover: hover) and (pointer: fine)`, respect `prefers-reduced-motion`, and never animate the `⌘K` Command Palette open/close.
6. **Accessible dialogs & forms.**
   - Give every `<dialog>` an `aria-labelledby` pointing to its heading.
   - Use `closedby="any"` for dismissible dialogs/sheets and `closedby="none"` for destructive alert dialogs.
   - Use `command="show-modal" | "close"` + `commandfor="<id>"` on `<button type="button">` (do not combine `popovertarget` and `commandfor` on the same element).
   - Always set `type="button"` on non-submit buttons inside `<form>`.
7. **Prefer Egg UI controls.** Use `<egg-select>` / `<egg-combobox>` for styled/searchable selects, `<egg-code-block>` for copyable code, `<egg-chart>` for simple SVG charts, `<egg-data-table>` for sortable/searchable tables, and `<egg-toggle-group>` for 2–7 option sets.
8. **Tokens & dark mode.** Use semantic tokens (`--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--success`, `--warning`, `--info`, `--border`, `--input`, `--ring`, `--radius`). Never hardcode single-mode colors; use `light-dark(light, dark)`.

## Registered Elements

- **Custom elements (JS):** `<egg-avatar>`, `<egg-calendar>`, `<egg-carousel>`, `<egg-chart>`, `<egg-code-block>`, `<egg-combobox>`, `<egg-command>`, `<egg-context-menu>`, `<egg-data-table>`, `<egg-date-picker>`, `<egg-direction>`, `<egg-dropdown>`, `<egg-hover-card>`, `<egg-menubar>`, `<egg-nav-menu>`, `<egg-otp>`, `<egg-resizable>`, `<egg-select>`, `<egg-tabs>`, `<egg-theme-toggle>`, `<egg-toggle-group>`
- **CSS-only custom element:** `<egg-spinner>` (no JS class required)
- **Runtime API (`window.egg`):** `window.egg.toast` and `window.egg.theme`

## Component Patterns

### Buttons, Spinner & Toggle
```html
<button type="button">Primary</button>
<button type="button" data-variant="secondary">Secondary</button>
<button type="button" data-variant="outline">Outline</button>
<button type="button" data-variant="ghost">Ghost</button>
<button type="button" data-variant="destructive">Delete</button>
<button type="button" data-variant="link">Link</button>
<button type="button" disabled><egg-spinner></egg-spinner> Saving…</button>
<button type="button" data-toggle aria-pressed="false">Pin</button>

<div role="group" data-attached>
  <button type="button" data-variant="outline" data-size="sm">Day</button>
  <button type="button" data-variant="outline" data-size="sm">Week</button>
</div>
```

### Forms & Fields
```html
<form data-field-group>
  <div data-field>
    <label for="name">Name</label>
    <input id="name" type="text" placeholder="Ada Lovelace">
    <small>Displayed publicly.</small>
  </div>
  <div data-field data-invalid>
    <label for="email">Email</label>
    <input id="email" type="email" aria-invalid="true">
    <small>Enter a valid email.</small>
  </div>
  <div data-field>
    <label for="url">URL</label>
    <div data-input-group>
      <span>https://</span>
      <input id="url" type="text" placeholder="example.com">
      <button type="button" data-variant="secondary">Check</button>
    </div>
  </div>
  <div data-field data-orientation="horizontal">
    <label for="alerts">Email alerts</label>
    <input id="alerts" type="checkbox" role="switch" checked>
  </div>
  <egg-otp length="6" separator="3" name="otp"></egg-otp>
</form>
```

### Cards, Alerts, Badges, Empty, Item & Marker
```html
<article>
  <header><h3>Title</h3><p>Subtitle</p></header>
  <p>Body content.</p>
  <footer data-align="between">
    <button type="button" data-variant="outline" data-size="sm">Cancel</button>
    <button type="button" data-size="sm">Save</button>
  </footer>
</article>

<div role="alert" data-variant="warning"><strong>Warning</strong><p>Check quota.</p></div>
<mark data-badge data-variant="success">Paid</mark>
<mark data-badge data-variant="info">Beta</mark>
<div data-empty><div data-empty-icon>—</div><h4>No items</h4><p>Create one to start.</p><button type="button" data-size="sm">Create</button></div>
<div data-item data-variant="outline"><span data-marker data-variant="pulse"></span><div data-item-body><strong>API</strong><small>Healthy</small></div></div>
```

### Dialog, Alert Dialog & Sheet
```html
<button type="button" command="show-modal" commandfor="dlg">Open</button>
<dialog id="dlg" closedby="any" aria-labelledby="dlg-t">
  <header><h2 id="dlg-t">Edit</h2><p>Description.</p></header>
  <section><input type="text" value="Hello"></section>
  <footer>
    <button type="button" data-variant="outline" command="close" commandfor="dlg">Cancel</button>
    <button type="button" command="close" commandfor="dlg">Save</button>
  </footer>
</dialog>
<!-- Sheet / Drawer: add data-sheet="right | left | top | bottom" -->
```

### Tabs, Toggle Group, Accordion & Tooltip
```html
<egg-tabs data-variant="line">
  <div role="tablist"><button type="button" role="tab" aria-selected="true">One</button><button type="button" role="tab">Two</button></div>
  <div role="tabpanel">Panel 1</div>
  <div role="tabpanel">Panel 2</div>
</egg-tabs>

<egg-toggle-group aria-label="View">
  <button type="button" data-value="list" aria-pressed="true">List</button>
  <button type="button" data-value="grid">Grid</button>
</egg-toggle-group>

<details name="faq" open><summary>Question?</summary><p>Answer.</p></details>
<button type="button" data-tooltip="Save changes (⌘S)">Save</button>
```

### Dropdown, Select, Combobox, Date Picker & Command
```html
<egg-dropdown align="end">
  <button type="button" data-variant="outline">Actions</button>
  <div role="menu">
    <button type="button" role="menuitem" data-value="edit">Edit</button>
    <div role="separator"></div>
    <button type="button" role="menuitem" data-variant="destructive" data-value="del">Delete</button>
  </div>
</egg-dropdown>

<egg-select name="framework">
  <button type="button" data-variant="outline"><span data-value-label>Choose framework</span></button>
  <div role="listbox">
    <div data-select-group>Web</div>
    <div role="option" data-value="html" data-label="Plain HTML">Plain HTML</div>
  </div>
</egg-select>

<egg-combobox name="theme">
  <button type="button" data-variant="outline"><span data-value-label>Pick theme</span></button>
  <div role="listbox">
    <input type="search" placeholder="Search…">
    <div data-select-group>Warm &amp; Earthy</div>
    <div role="option" data-value="chai" data-label="Chai">Chai</div>
  </div>
</egg-combobox>

<egg-date-picker name="date">
  <button type="button" data-variant="outline"><span data-value-label>Pick date</span></button>
  <div popover></div>
</egg-date-picker>

<egg-command hotkey>
  <dialog id="cmd" data-command closedby="any" aria-label="Command palette">
    <div data-command-input><input type="search" placeholder="Search…"></div>
    <div data-command-list>
      <button type="button" data-command-item data-value="home">Home</button>
      <div data-command-empty hidden>No results.</div>
    </div>
  </dialog>
</egg-command>
```

### Data Table, Chart, Code Block, Resizable, Carousel, Chat & Trace
```html
<egg-data-table>
  <input type="search" placeholder="Filter rows…">
  <figure data-table>
    <table>
      <thead><tr><th data-sort>Name</th><th data-sort data-align="end">Amount</th></tr></thead>
      <tbody><tr><td>Acme</td><td data-align="end">$250</td></tr></tbody>
    </table>
  </figure>
  <div data-row>
    <small data-dt-info></small>
    <div data-row>
      <button type="button" data-dt-prev data-variant="outline" data-size="sm">Prev</button>
      <button type="button" data-dt-next data-variant="outline" data-size="sm">Next</button>
    </div>
  </div>
</egg-data-table>

<egg-chart type="area" values="12,48,36,72,64" values2="8,24,18,40,32" labels="Mon,Tue,Wed,Thu,Fri"></egg-chart>
<egg-code-block filename="app.js" lang="js"><pre><code>console.log('hi');</code></pre></egg-code-block>
<egg-resizable split="40"><div data-pane>Left</div><div data-pane>Right</div></egg-resizable>
<egg-carousel><div data-carousel-track><div>Slide 1</div><div>Slide 2</div></div></egg-carousel>
<div data-message-scroller><div data-message><egg-avatar data-size="sm">AI</egg-avatar><div data-message-body><div data-bubble>Hello!</div></div></div></div>
<div data-trace><div data-trace-step data-status="done"><details><summary>Step 1</summary><p>OK</p></details></div></div>
```

## Runtime JS API

### Toast
```js
window.egg.toast('Title', { description: 'Details', action: { label: 'Undo', onClick() {} } });
window.egg.toast.success('Saved');
window.egg.toast.info('Update available');
window.egg.toast.warning('Low space');
window.egg.toast.error('Failed');
window.egg.toast.setPosition('top-center'); // top-left | top-center | top-right | bottom-left | bottom-center | bottom-right
window.egg.toast.promise(fetch('/api'), { loading: 'Saving…', success: 'Done', error: 'Error' });
window.egg.toast.clear();
```

Custom `icon` values starting with `<svg` render as SVG markup; plain strings (e.g. emoji) render safely via `textContent`.

### Theme
```html
<egg-theme-toggle></egg-theme-toggle>
```

```js
window.egg.theme.get();        // 'system' | 'light' | 'dark'
window.egg.theme.set('dark');  // persists to localStorage and dispatches 'egg:theme'
```

## Theming

Override tokens in `:root` after `egg.min.css`. `--radius` supports `0` to `2rem`. When applying `--radius` to a scoped container instead of `:root`, also override `--radius-sm`, `--radius-md`, `--radius-lg`, and `--radius-xl`.

```css
:root {
  color-scheme: light dark;
  --radius: 0.75rem;
  --primary: light-dark(#7c4d2b, #d49a6a);
  --primary-foreground: light-dark(#fafafa, #141210);
}
```

## Links
- Docs: https://asmatrahman.github.io/egg/
- Components: https://asmatrahman.github.io/egg/components/
- Theme Maker: https://asmatrahman.github.io/egg/theme-maker/
- GitHub: https://github.com/asmatrahman/egg
- Author: Asmat Rahman — https://asmatrahman.com
