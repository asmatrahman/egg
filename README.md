<p align="center">
  <img src="https://raw.githubusercontent.com/asmatrahman/egg/main/docs/static/assets/logo.svg" alt="Egg UI" width="220">
</p>

<p align="center">
  Zero-dependency semantic HTML, CSS, and JavaScript UI library with shadcn/ui aesthetics.<br>
  66 components · 50 themes · No build step required.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@asmatrahman/egg"><img src="https://img.shields.io/npm/v/@asmatrahman/egg.svg" alt="npm version"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License"></a>
  <a href="#installation"><img src="https://img.shields.io/badge/dependencies-0-brightgreen.svg" alt="Zero dependencies"></a>
  <a href="https://asmatrahman.github.io/egg/"><img src="https://img.shields.io/badge/docs-live-orange.svg" alt="Documentation"></a>
</p>

<p align="center">
  <a href="https://asmatrahman.github.io/egg/">Documentation</a> ·
  <a href="https://asmatrahman.github.io/egg/components/">Components</a> ·
  <a href="https://asmatrahman.github.io/egg/theme-maker/">Theme Maker</a> ·
  <a href="https://github.com/asmatrahman/egg/issues">Issues</a>
</p>

<p align="center">
  <a href="https://asmatrahman.github.io/egg/">
    <img src="https://raw.githubusercontent.com/asmatrahman/egg/main/docs/static/assets/eggui.png" alt="Egg UI documentation and component preview" width="100%">
  </a>
</p>

---

## Overview

Egg UI styles semantic HTML directly—`<button>`, `<article>`, `<table>`, `<dialog>`, `<details>`, `<fieldset>`, `<progress>`, `<meter>`, and `<nav>`—using crisp monochrome tokens, hairline borders, and minimal `data-*` attributes.

Where native HTML stops short, lightweight Light DOM Web Components fill the gap (`<egg-tabs>`, `<egg-dropdown>`, `<egg-select>`, `<egg-combobox>`, `<egg-command>`, `<egg-calendar>`, `<egg-data-table>`, `<egg-chart>`, and more).

| Bundle | Minified | Gzip (`-9`) | Notes |
| --- | ---: | ---: | --- |
| `dist/egg.min.css` | 60.2 KB | 10.4 KB | Core tokens, layout, and component styles |
| `dist/egg.min.js` | 45.3 KB | 11.8 KB | Web components, toast API, and enhancements |
| `dist/themes.min.js` | 11.5 KB | 4.5 KB | Optional 50-theme preset pack |

---

## Installation

### CDN

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@asmatrahman/egg@1/dist/egg.min.css">
<script src="https://cdn.jsdelivr.net/npm/@asmatrahman/egg@1/dist/egg.min.js" defer></script>
```

### Drop-in files

Download `dist/egg.min.css` and `dist/egg.min.js` and reference them directly (works over `http://`, `https://`, and `file://`):

```html
<link rel="stylesheet" href="./dist/egg.min.css">
<script src="./dist/egg.min.js" defer></script>
```

### npm

```bash
npm install @asmatrahman/egg
```

```js
import '@asmatrahman/egg/egg.min.css';
import '@asmatrahman/egg/egg.min.js';

// Optional: 50-theme preset pack
import { THEMES, applyThemeTokens } from '@asmatrahman/egg/themes';
```

To import individual source files without the bundle, use `@asmatrahman/egg/egg.css`, `@asmatrahman/egg/egg.js`, or paths under `@asmatrahman/egg/src/`. Native ES modules require serving over HTTP rather than `file://`.

---

## Quick Start

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>Egg UI App</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@asmatrahman/egg@1/dist/egg.min.css">
  <script src="https://cdn.jsdelivr.net/npm/@asmatrahman/egg@1/dist/egg.min.js" defer></script>
</head>
<body data-container="sm" style="padding-block: 3rem;">
  <article>
    <header>
      <h1>Workspace settings</h1>
      <p data-muted>Manage project defaults and preferences.</p>
    </header>
    <section data-field-group>
      <div data-field>
        <label for="project-name">Project name</label>
        <input id="project-name" type="text" placeholder="Acme Web">
      </div>
    </section>
    <footer>
      <button type="button" onclick="window.egg.toast.success('Changes saved')">Save</button>
    </footer>
  </article>
</body>
</html>
```

---

## Design Principles

- **Zero runtime dependencies** — No frameworks, external fonts, icon packs, or build pipelines required.
- **Standards-first HTML & CSS** — Built on `@layer`, CSS custom properties, `color-scheme: light dark`, `light-dark()`, and native `<dialog>` / `<details>`.
- **Familiar API** — Consistent `data-variant`, `data-size`, `aria-invalid`, and concentric `--radius` tokens inspired by shadcn/ui.
- **Restrained motion** — Subtle press feedback, ease-out transitions under `300ms`, zero animation on command palette open/close, fine-pointer hover gating, and `prefers-reduced-motion` support.
- **Accessible by default** — Semantic roles, keyboard navigation across menus/tabs/selects/tables, focus management, and proper ARIA attributes.

---

## Components (66)

| Category | Included |
| --- | --- |
| **Core & Layout** | Typography, Aspect Ratio, Card (`<article>`), Direction (LTR/RTL), Item, Kbd, Marker, Resizable, Scroll Area, Separator (`<hr>`), Sidebar |
| **Actions** | Button, Button Group, Toggle, Toggle Group |
| **Forms & Inputs** | Field, Label, Input, Input Group, Textarea, Checkbox, Radio Group, Switch, Slider, Native Select, Custom Select (`<egg-select>`), Combobox (`<egg-combobox>`), Input OTP (`<egg-otp>`), Calendar (`<egg-calendar>`), Date Picker (`<egg-date-picker>`), Attachment, Questionnaire |
| **Data & Display** | Avatar (`<egg-avatar>`), Badge, Carousel (`<egg-carousel>`), Chart (`<egg-chart>`), Code Block (`<egg-code-block>`), Data Table (`<egg-data-table>`), Empty, Table |
| **Navigation** | Breadcrumb, Menubar (`<egg-menubar>`), Navigation Menu (`<egg-nav-menu>`), Pagination, Tabs (`<egg-tabs>`) |
| **Overlays & Menus** | Alert Dialog, Command Palette (`<egg-command>`), Context Menu (`<egg-context-menu>`), Dialog (`<dialog>`), Drawer, Dropdown Menu (`<egg-dropdown>`), Hover Card (`<egg-hover-card>`), Popover, Sheet, Tooltip (`data-tooltip`) |
| **Feedback** | Alert, Progress, Meter, Skeleton, Spinner (`<egg-spinner>`), Toast (`window.egg.toast`) |
| **Disclosure** | Accordion (`<details name="...">`), Collapsible (`<details>`) |
| **AI & Chat** | Bubble, Message, Message Scroller, Trace |

Browse interactive examples and copy-ready markup at [asmatrahman.github.io/egg/components/](https://asmatrahman.github.io/egg/components/).

---

## Toast API

```js
window.egg.toast('Event created', {
  description: 'Wednesday at 8:30 PM',
  action: { label: 'Undo', onClick: () => restore() },
});

window.egg.toast.success('Changes saved');
window.egg.toast.info('Update available');
window.egg.toast.warning('Quota nearing limit');
window.egg.toast.error('Request failed');

window.egg.toast.setPosition('top-center');
// Positions: top-left | top-center | top-right | bottom-left | bottom-center | bottom-right

window.egg.toast.promise(saveTask(), {
  loading: 'Saving…',
  success: 'Saved',
  error: 'Failed to save',
});
```

---

## Theming

Dark mode follows the user's system preference automatically. Force a mode on `<html>` or any subtree with `data-theme="light"` or `data-theme="dark"`.

Override any design token in `:root` after loading `egg.min.css`:

```css
:root {
  color-scheme: light dark;
  --radius: 0.5rem; /* 0 to 2rem */
  --primary: light-dark(#7c4d2b, #d49a6a);
  --primary-foreground: light-dark(#fafafa, #141210);
}
```

Use the interactive [Theme Maker](https://asmatrahman.github.io/egg/theme-maker/) to preview and export CSS tokens across 50 built-in themes:

| Family | Themes |
| --- | --- |
| **Warm & Earthy** | Chai, Saffron, Terracotta, Sandstone, Caramel, Mocha, Cinnamon, Honey, Almond, Cocoa |
| **Botanical** | Matcha, Forest, Sage, Moss, Fern, Meadow, Olive, Clover, Willow, Basil |
| **Soft & Floral** | Rose, Lavender, Blush, Peony, Lilac, Peach, Sakura, Cotton, Vanilla, Petal |
| **Cool & Futuristic** | Ocean, Cobalt, Indigo, Electric, Aurora, Glacier, Turquoise, Neon, Cosmos, Horizon |
| **Neutral & Dark** | Midnight, Monochrome, Obsidian, Graphite, Platinum, Onyx, Pearl, Ivory, Titanium, Eclipse |

---

## AI Agent Skill

An agent instruction file ships at [`skills/egg-ui/SKILL.md`](./skills/egg-ui/SKILL.md) so AI coding tools produce idiomatic Egg UI markup and tokens instead of unrelated framework boilerplate.

---

## Development

Requirements: Node.js `20+`, `esbuild` (for `make dist`), and [Zola](https://www.getzola.org/) `v0.22+` (for local docs preview).

```bash
# Syntax-check all source and docs scripts
npm run check

# Build minified bundles into dist/ and sync them to docs/static/
make dist

# Run the Zola documentation site locally
cd docs && zola serve
```

Releases are published via GitHub Actions on semver tags (`v1.0.0`), or manually with:

```bash
npm run check && make publish
```

---

## License

MIT © [Asmat Rahman](https://asmatrahman.com) · [GitHub](https://github.com/asmatrahman) · [LinkedIn](https://www.linkedin.com/in/asmatrahman) · [hello@asmatrahman.com](mailto:hello@asmatrahman.com)
