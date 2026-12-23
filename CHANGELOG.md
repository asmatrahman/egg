# Changelog

All notable changes to **@asmatrahman/egg** will be documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.1] - 2026-12-24

### Fixed
- **Critical bundle fix:** Added `./egg.js` and `./src/js/*.js` back to `package.json` `sideEffects` so `esbuild` no longer tree-shakes out 13 Web Component modules when building `egg.min.js` (restoring the full `~46.3 kB` bundle).
- Added a minimum bundle-size guard in `make stage` to prevent publishing an accidentally tree-shaken `egg.min.js`.

## [1.0.0] - 2026-12-24

### Added
- **66 components** across zero-dependency semantic HTML/CSS (`css/`, 21 files) and minimal Light DOM Web Components (`js/`, 16 modules).
- **shadcn/ui aesthetic** with CSS `@layer` cascade, `:where()` zero-specificity base rules, `light-dark()` automatic dark mode, `data-variant`/`data-size` conventions, concentric radii (`0` to `2rem`), and restrained motion craft.
- **50 curated themes** (`themes.min.js`) grouped into 5 families (`Warm & Earthy`, `Botanical`, `Soft & Floral`, `Cool & Futuristic`, `Neutral & Dark`), with light and dark tokens.
- **Toast & Theme APIs** (`window.egg.toast` with 6 positions, filled status circle icons, custom icons, and `toast.promise()`; `window.egg.theme.get()` / `set()`).
- **Zola v0.22 documentation site** in `docs/`: Home (with Top 10 Themes live preview), Usage, Recipes, Customizing, dedicated Components catalog, and full-width interactive Theme Maker.
- **AI Agent Skill** at `skills/egg-ui/SKILL.md`.
- **Flat npm package layout** staged into `dist/pkg/` (`egg.min.css`, `egg.min.js`, `themes.min.js`, `css/`, `js/`, `skills/`, `README.md`, `LICENSE`, `package.json`) with CDN-ready paths and zero runtime dependencies.
- **CI/CD workflows** for GitHub Pages (Zola `v0.22.1`) and npm publishing with Node.js 24 actions, semver validation, and provenance.
