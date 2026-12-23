+++
title = "Customizing & Theming"
description = "Customize Egg UI colors, dark mode, corner radius, typography, and motion curves with CSS custom properties inside @layer tokens. No build step needed."
+++

## Interactive playground

<div class="docs-demo-stage" data-row>
  <div data-field style="min-width: 11rem;">
    <label for="cust-preset">Preset palette</label>
    <select id="cust-preset" data-preset-select><option value="default">Default (Zinc)</option></select>
  </div>
  <div data-field style="min-width: 10rem;">
    <label for="cust-radius">Corner radius</label>
    <select id="cust-radius" data-radius-select><option value="0.5rem">0.5rem</option></select>
  </div>
  <div data-field>
    <label>Color scheme</label>
    <egg-theme-toggle></egg-theme-toggle>
  </div>
</div>

## Semantic tokens

<div class="docs-swatches" style="margin-bottom: var(--space-4);">
  <div class="docs-swatch"><i style="background: var(--background)"></i>--background</div>
  <div class="docs-swatch"><i style="background: var(--foreground)"></i>--foreground</div>
  <div class="docs-swatch"><i style="background: var(--primary)"></i>--primary</div>
  <div class="docs-swatch"><i style="background: var(--secondary)"></i>--secondary</div>
  <div class="docs-swatch"><i style="background: var(--muted)"></i>--muted</div>
  <div class="docs-swatch"><i style="background: var(--border)"></i>--border</div>
  <div class="docs-swatch"><i style="background: var(--destructive)"></i>--destructive</div>
  <div class="docs-swatch"><i style="background: var(--success)"></i>--success</div>
  <div class="docs-swatch"><i style="background: var(--warning)"></i>--warning</div>
  <div class="docs-swatch"><i style="background: var(--info)"></i>--info</div>
</div>

## Theming example

<egg-code-block filename="theme.css" lang="css">
  <pre><code data-lang="css">:root {
  color-scheme: light dark;
  --radius: 0.75rem; /* 0 to 2rem */
  --primary: light-dark(#7c4d2b, #d49a6a);
  --primary-foreground: light-dark(#fafafa, #141210);
}</code></pre>
</egg-code-block>

## Dark mode

Dark mode follows OS preference automatically using `light-dark()` and `color-scheme: light dark`. To force light or dark on the whole page or any container, set `data-theme="dark"` or `data-theme="light"`.

## Pick &amp; choose files

If you only want a few primitives, load these required base files first:

- `src/css/00-tokens.css`
- `src/css/01-base.css`
- `src/js/base.js` (only for interactive `egg-*` elements)
