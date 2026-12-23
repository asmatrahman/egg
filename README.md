<p align="center">
  <img src="./assets/logo.svg" alt="Egg UI" width="240">
</p>

# egg UI

> Tiny, zero-dependency, semantic HTML/CSS/JS UI library with a **shadcn/ui** aesthetic, **66 components**, **50 curated themes**, and **no build setup required**.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](#philosophy)
[![npm](https://img.shields.io/npm/v/@asmatrahman/egg.svg)](https://www.npmjs.com/package/@asmatrahman/egg)

**Repository:** https://github.com/asmatrahman/egg

---

## Quick Start

### 1. Drop-in minified (single files — works even from `file://`)

```html
<link rel="stylesheet" href="./dist/egg.min.css">
<script src="./dist/egg.min.js" defer></script>
```

### 2. CDN

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@asmatrahman/egg@1/dist/egg.min.css">
<script src="https://cdn.jsdelivr.net/npm/@asmatrahman/egg@1/dist/egg.min.js" defer></script>
```

### 3. npm

```bash
npm install @asmatrahman/egg
```

```js
import '@asmatrahman/egg/egg.min.css';
import '@asmatrahman/egg/egg.min.js';
// Or modular unminified source:
// import '@asmatrahman/egg/egg.css';
// import '@asmatrahman/egg';
// Optional: curated 50-theme pack
import { THEMES, applyThemeTokens } from '@asmatrahman/egg/themes';
```

> **Note:** Modular source (`egg.css` + `egg.js` + `src/`) uses ES modules and requires HTTP (`http://localhost:...`). The bundled `dist/egg.min.{css,js}` files work everywhere, including `file://`.

---

## Philosophy

- **Zero dependencies** — No npm runtime tree, no frameworks, no external font/icon/polyfill CDNs.
- **No build step** — Plain modular CSS (`@layer` + `@import`) and native ES modules.
- **Semantic first** — Style native `<button>`, `<article>`, `<table>`, `<dialog>`, `<details>`, `<fieldset>`, `<progress>`, `<meter>`, `<nav>`, and `<hr>` directly with minimal `data-*` attributes.
- **Light DOM Web Components** — Used only where HTML lacks the primitive (`<egg-tabs>`, `<egg-dropdown>`, `<egg-combobox>`, `<egg-command>`, `<egg-calendar>`, `<egg-data-table>`, `<egg-chart>`, etc.).
- **shadcn/ui aesthetic & composition** — Crisp hairline borders, neutral monochrome tokens, `data-variant` / `data-size` conventions, `data-invalid` + `aria-invalid`, and concentric corner radii up to `2rem`.
- **Automatic Dark Mode** — Uses `color-scheme: light dark` and `light-dark()`. Force either mode with `data-theme="light"` or `data-theme="dark"`.
- **Restrained motion** — `scale(0.97)` press feedback, custom ease-out curves under `300ms`, origin-aware popovers, centered modals, zero animation on `⌘K` Command Palette, hover gated to fine pointers, and `prefers-reduced-motion` support.

---

## Components (66)

- **Core & Layout:** Typography, Aspect Ratio, Card (`<article>`), Direction (LTR/RTL), Item, Kbd, Marker, Resizable, Scroll Area, Separator (`<hr>`), Sidebar.
- **Buttons & Actions:** Button, Button Group, Toggle, Toggle Group.
- **Forms & Inputs:** Field (`data-field-group` / `data-field`), Label, Input, Input Group, Textarea, Checkbox, Radio Group, Switch, Slider (`input[type="range"]`), Native Select, Custom Select (`<egg-select>`), Combobox (`<egg-combobox>`), Input OTP (`<egg-otp>`), Calendar (`<egg-calendar>`), Date Picker (`<egg-date-picker>`), Attachment, Questionnaire.
- **Data & Display:** Avatar (`<egg-avatar>`), Badge, Carousel (`<egg-carousel>`), Chart (`<egg-chart>`), Code Block (`<egg-code-block>`), Data Table (`<egg-data-table>`), Empty, Table.
- **Navigation:** Breadcrumb, Menubar (`<egg-menubar>`), Navigation Menu (`<egg-nav-menu>`), Pagination, Tabs (`<egg-tabs>`).
- **Overlays & Menus:** Alert Dialog, Command Palette (`<egg-command>`), Context Menu (`<egg-context-menu>`), Dialog (`<dialog>`), Drawer, Dropdown Menu (`<egg-dropdown>`), Hover Card (`<egg-hover-card>`), Popover, Sheet, Tooltip (`data-tooltip`).
- **Feedback:** Alert, Progress, Meter, Skeleton, Spinner (`<egg-spinner>`), Toast (`window.egg.toast`).
- **Disclosure:** Accordion (`<details name="...">`), Collapsible (`<details>`).
- **AI / Chat:** Bubble, Message, Message Scroller, Trace.

---

## Toast API

```js
window.egg.toast('Event created', {
  description: 'Wednesday at 8:30 PM',
  action: { label: 'Undo', onClick: () => restore() },
});

window.egg.toast.success('Saved!');
window.egg.toast.info('Update available');
window.egg.toast.warning('Quota nearing limit');
window.egg.toast.error('Delete failed');
window.egg.toast('Hello!', { icon: '👏' });
window.egg.toast.setPosition('top-center'); // top-left | top-center | top-right | bottom-left | bottom-center | bottom-right

window.egg.toast.promise(saveTask(), {
  loading: 'Saving…',
  success: 'Saved!',
  error: 'Could not save',
});
```

---

## Theming (50 Curated Themes)

Override any token in `:root` after `egg.css`:

```css
:root {
  color-scheme: light dark;
  --radius: 0.5rem; /* 0 to 2rem */
  --primary: light-dark(#7c4d2b, #d49a6a);
  --primary-foreground: light-dark(#fafafa, #141210);
}
```

Or open the included **Theme Maker** (`theme-maker.html`) to visually customize colors, typography, and radius (up to `2rem`) across **50 built-in themes** grouped into 5 families:
- **Warm & Earthy:** Chai, Saffron, Terracotta, Sandstone, Caramel, Mocha, Cinnamon, Honey, Almond, Cocoa
- **Botanical:** Matcha, Forest, Sage, Moss, Fern, Meadow, Olive, Clover, Willow, Basil
- **Soft & Floral:** Rose, Lavender, Blush, Peony, Lilac, Peach, Sakura, Cotton, Vanilla, Petal
- **Cool & Futuristic:** Ocean, Cobalt, Indigo, Electric, Aurora, Glacier, Turquoise, Neon, Cosmos, Horizon
- **Neutral & Dark:** Midnight, Monochrome, Obsidian, Graphite, Platinum, Onyx, Pearl, Ivory, Titanium, Eclipse

---

## Local Docs Preview

```bash
python -m http.server 8765
```

- `http://localhost:8765/docs/index.html` — Home, Top 10 Themes, Usage, Recipes, Customizing
- `http://localhost:8765/docs/components.html` — All 66 Components
- `http://localhost:8765/docs/theme-maker.html` — Interactive Theme Maker

---

## AI Coding Agent Skill

An agent skill is bundled at [`skills/egg-ui/SKILL.md`](./skills/egg-ui/SKILL.md) so AI assistants write idiomatic, zero-dependency `egg` markup and tokens instead of Tailwind or React boilerplate.

---

## Publishing to npm

```bash
npm login
npm run check
npm publish --access public
```

---

## Author

**Asmat Rahman** — Software Engineer (Full-Stack & Mobile Applications)  
B.Tech in Computer Science & Engineering (2023, Brainware University)

- Website: [asmatrahman.com](https://asmatrahman.com)
- Projects: [asmatrahman.com/projects](https://asmatrahman.com/projects)
- Articles: [asmatrahman.com/blog](https://asmatrahman.com/blog)
- Tools: [asmatrahman.com/tools](https://asmatrahman.com/tools)
- Email: [hello@asmatrahman.com](mailto:hello@asmatrahman.com)
- GitHub: [@asmatrahman](https://github.com/asmatrahman)
- LinkedIn: [in/asmatrahman](https://www.linkedin.com/in/asmatrahman)
- X / Twitter: [@asmatrahman_](https://x.com/asmatrahman_)
- Instagram: [@asmatrahman_](https://www.instagram.com/asmatrahman_)

## License

MIT © [Asmat Rahman](https://asmatrahman.com)
