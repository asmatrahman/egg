# Changelog

All notable changes to **@asmatrahman/egg** will be documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-23

### Added
- **66 components** across zero-dependency semantic HTML/CSS (`src/css/`, 21 files) and minimal Light DOM Web Components (`src/js/`, 16 modules).
- **shadcn/ui aesthetic** with CSS `@layer` cascade, `:where()` zero-specificity base rules, `light-dark()` automatic dark mode, `data-variant`/`data-size` conventions, concentric radii (`0` to `2rem`), and restrained motion craft.
- **50 curated themes** (`themes.js`) grouped into 5 families (`Warm & Earthy`, `Botanical`, `Soft & Floral`, `Cool & Futuristic`, `Neutral & Dark`), with light and dark tokens.
- **Toast API** (`window.egg.toast`) with 6 positions, filled status circle icons (including blue `info`), custom icons, and `toast.promise()`.
- **Standalone docs & tools** in `docs/`: Home (with Top 10 Themes live preview), Usage, Recipes, Customizing, dedicated Components catalog, and full-width interactive Theme Maker.
- **AI Agent Skill** at `skills/egg-ui/SKILL.md`.
- **Brand assets** (`assets/logo.svg`, `assets/favicon.svg`) with automatic light/dark egg shell switching.
- **Packaging & CI:** `package.json`, `Makefile`, `.gitignore`, `.npmignore`, MIT `LICENSE`, GitHub Pages workflow, and npm publish workflow with semver tag validation and provenance.
