+++
title = "Installation & Usage"
description = "Install Egg UI via jsDelivr CDN, npm, or single minified files. Zero dependencies, no bundler, automatic dark mode, and plain semantic HTML markup."
+++

## CDN

Include the minified CSS and JS directly in your HTML via **jsDelivr**:

<egg-code-block filename="index.html" lang="html">
  <pre><code data-lang="html">&lt;link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@asmatrahman/egg@1/egg.min.css"&gt;
&lt;script src="https://cdn.jsdelivr.net/npm/@asmatrahman/egg@1/egg.min.js" defer&gt;&lt;/script&gt;</code></pre>
</egg-code-block>

## npm

<egg-code-block filename="terminal" lang="sh">
  <pre><code>npm install @asmatrahman/egg</code></pre>
</egg-code-block>

Then import in your project (plus optional 50-theme pack):

<egg-code-block filename="app.js" lang="js">
  <pre><code data-lang="js">import '@asmatrahman/egg/egg.min.css';
import '@asmatrahman/egg/egg.min.js';
// Optional: curated 50-theme pack
import { THEMES, applyThemeTokens } from '@asmatrahman/egg/themes';</code></pre>
</egg-code-block>

Or import individual modules from `@asmatrahman/egg/css/` and `@asmatrahman/egg/js/`.

## Download

Clone the repository from [github.com/asmatrahman/egg](https://github.com/asmatrahman/egg):

<egg-code-block filename="terminal" lang="sh">
  <pre><code>git clone https://github.com/asmatrahman/egg.git</code></pre>
</egg-code-block>

Drop the single minified files straight into your project (works even from `file://`):

<egg-code-block filename="index.html" lang="html">
  <pre><code data-lang="html">&lt;link rel="stylesheet" href="./egg.min.css"&gt;
&lt;script src="./egg.min.js" defer&gt;&lt;/script&gt;</code></pre>
</egg-code-block>

## Basic usage

Egg UI styles semantic HTML elements out of the box. No classes needed for basic layout, typography, cards, forms, or buttons:

<egg-code-block filename="index.html" lang="html">
  <pre><code data-lang="html">&lt;!doctype html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="utf-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;
  &lt;title&gt;My App&lt;/title&gt;
  &lt;link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@asmatrahman/egg@1/egg.min.css"&gt;
  &lt;script src="https://cdn.jsdelivr.net/npm/@asmatrahman/egg@1/egg.min.js" defer&gt;&lt;/script&gt;
&lt;/head&gt;
&lt;body data-container="md" style="padding-block: 3rem;"&gt;
  &lt;h1&gt;Hello World&lt;/h1&gt;
  &lt;p&gt;This paragraph is styled automatically.&lt;/p&gt;
  &lt;button type="button"&gt;Click me&lt;/button&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
</egg-code-block>

## AI Agent Skill

An agent skill ships with the package at `skills/egg-ui/SKILL.md` (`@asmatrahman/egg/skills/egg-ui/SKILL.md`) so AI coding assistants write clean, idiomatic Egg UI markup.

## Local dev setup

### Requirements

- [Zola](https://www.getzola.org/) `v0.23+` to preview the docs site locally (`zola serve`).
- Optional: Node.js + `esbuild` to rebuild `dist/` minified bundles (`make dist`).

### Running

<egg-code-block filename="terminal" lang="sh">
  <pre><code>cd docs
zola serve
# open http://127.0.0.1:1111</code></pre>
</egg-code-block>

Changes to Markdown, templates, and CSS reload automatically.
