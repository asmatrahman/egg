---
name: egg-ui
description: Use when building or styling web UIs with egg (@asmatrahman/egg) — the zero-dependency, no-build, semantic HTML/CSS/JS UI library with a shadcn/ui aesthetic, 66 components, and 50 curated themes.
---

# egg UI Agent Skill

Build clean, fast, accessible interfaces using **egg** (`@asmatrahman/egg`) — semantic HTML styled out of the box with CSS `@layer` tokens and lightweight Light DOM Web Components. Zero dependencies, zero build step.

## Setup

```html
<link rel="stylesheet" href="./egg.css">
<script type="module" src="./egg.js"></script>
```

Or via npm:

```js
import '@asmatrahman/egg/egg.css';
import '@asmatrahman/egg';
import { THEMES, applyThemeTokens } from '@asmatrahman/egg/themes'; // optional
```

## Core Rules

1. **Semantic HTML first.** Use `<button>`, `<article>`, `<table>`, `<dialog>`, `<details>`, `<fieldset>`, `<legend>`, `<progress>`, `<meter>`, `<nav>`, `<hr>`, and `<kbd>` directly — do NOT wrap static elements in custom divs or utility classes.
2. **Use `data-*` attributes, not class soup.**
   - Variants: `data-variant="default | secondary | outline | ghost | destructive | link | success | warning | info"`
   - Sizes: `data-size="sm | md | lg | icon | icon-sm"`
   - Layout helpers: `data-container="sm|md|lg|xl"`, `data-stack`, `data-row`, `data-grid`, `data-muted`, `data-numeric`, `data-truncate`
   - Validation: `data-invalid` on `[data-field]` wrapper **and** `aria-invalid="true"` on the control
   - Disabled: `data-disabled` on `[data-field]` **and** `disabled` on the control
   - Icons inside buttons/alerts: `<svg data-icon ...>` (auto-sized to `1em`)
3. **Never fight CSS specificity.** Base selectors in `egg` use `:where(...)`. Keep overrides inside `@layer utilities` or plain selectors without `!important`.
4. **Always pair `[hidden]` safely.** `egg` enforces `[hidden] { display: none !important; }` in `@layer base`.
5. **Motion discipline.** Never use `transition: all`, never animate `scale(0)` (use `scale(0.95)` + `opacity: 0`), keep UI transitions `< 300ms`, gate `:hover` behind `@media (hover: hover) and (pointer: fine)`, and never animate `⌘K` Command Palette open/close.
6. **Accessible dialogs & forms.**
   - Always give `<dialog>` an `aria-labelledby` pointing to its heading.
   - Use `closedby="any"` for dismissible dialogs/sheets and `closedby="none"` for destructive AlertDialogs.
   - Use `command="show-modal" | "close"` + `commandfor="<id>"` on `<button type="button">` (never mix `popovertarget` and `commandfor` on the same button).
   - Inside `<form>`, always set explicit `type="button"` on non-submit buttons.
7. **Always use `egg`'s own controls.** Prefer `<egg-select>` / `<egg-combobox>` over native `<select>` when custom styling or search is desired, `<egg-code-block>` for copyable code blocks, `<egg-chart>` for simple SVG charts, and `<egg-toggle-group>` for 2–7 option sets.
8. **Color & Dark Mode.** Use semantic tokens (`--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--success`, `--warning`, `--info`, `--border`, `--input`, `--ring`, `--radius`). Never hardcode light/dark colors; use `light-dark(light, dark)`.

## Component Cheat Sheet

### Buttons & Toggle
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

### Cards, Alerts, Badges, Empty, Item, Marker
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
<div data-empty><div data-empty-icon>📁</div><h4>No items</h4><p>Create one to start.</p><button type="button" data-size="sm">Create</button></div>
<div data-item data-variant="outline"><span data-marker data-variant="pulse"></span><div data-item-body><strong>API</strong><small>Healthy</small></div></div>
```

### Dialog, AlertDialog & Sheet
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

### Tabs, Toggle Group, Accordion, Tooltip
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

### Dropdown, Select, Combobox, Date Picker, Command
```html
<egg-dropdown align="end">
  <button type="button" data-variant="outline">Actions</button>
  <div role="menu">
    <button type="button" role="menuitem" data-value="edit">Edit</button>
    <div role="separator"></div>
    <button type="button" role="menuitem" data-variant="destructive" data-value="del">Delete</button>
  </div>
</egg-dropdown>

<egg-combobox name="theme">
  <button type="button" data-variant="outline"><span data-value-label>Pick theme</span></button>
  <div role="listbox">
    <input type="search" placeholder="Search…">
    <div data-select-group>Warm</div>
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

### Data Table, Chart, Code Block, Resizable, Carousel, Chat, Trace
```html
<figure data-table><table><thead><tr><th>Name</th><th data-align="end">Amount</th></tr></thead><tbody><tr><td>Acme</td><td data-align="end">$250</td></tr></tbody></table></figure>
<egg-chart type="area" values="12,48,36,72,64" values2="8,24,18,40,32" labels="Mon,Tue,Wed,Thu,Fri"></egg-chart>
<egg-code-block filename="app.js" lang="js"><pre><code>console.log('hi');</code></pre></egg-code-block>
<egg-resizable split="40"><div data-pane>Left</div><div data-pane>Right</div></egg-resizable>
<egg-carousel><div data-carousel-track><div>Slide 1</div><div>Slide 2</div></div></egg-carousel>
<div data-message-scroller><div data-message><egg-avatar data-size="sm">AI</egg-avatar><div data-message-body><div data-bubble>Hello!</div></div></div></div>
<div data-trace><div data-trace-step data-status="done"><details><summary>Step 1</summary><p>OK</p></details></div></div>
```

### Toast API
```js
window.egg.toast('Title', { description: 'Details', action: { label: 'Undo', onClick() {} } });
window.egg.toast.success('Saved!');
window.egg.toast.info('Heads up');       // Blue info icon & border tint
window.egg.toast.warning('Low space');
window.egg.toast.error('Failed');
window.egg.toast('Hi!', { icon: '👏' }); // Custom emoji or inline <svg>
window.egg.toast.setPosition('top-center'); // top-left | top-center | top-right | bottom-left | bottom-center | bottom-right
window.egg.toast.promise(fetch('/api'), { loading: 'Saving…', success: 'Done!', error: 'Error' });
```

### Theming
Override tokens in `:root` after `egg.css` (`--radius` supports `0` to `2rem`; when applying `--radius` to a scoped container rather than `:root`, also set `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`).

```css
:root {
  color-scheme: light dark;
  --radius: 0.75rem;
  --primary: light-dark(#7c4d2b, #d49a6a);
  --primary-foreground: light-dark(#fafafa, #141210);
}
```

## Links
- GitHub: https://github.com/asmatrahman/egg
- Author: Asmat Rahman — https://asmatrahman.com
