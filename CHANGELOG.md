# Changelog

All notable changes to the **Fluid Grids** project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.5.2] - 2026-12-14

### Added
- **Accessible Modal Focus Management**: Extracted `createModalController()` in `script.js` to unify open/close behavior, move keyboard focus to the modal close button on open, and restore focus to the triggering element on close.

### Fixed
- **Dark Mode Code Surfaces & Contrast**: Preserved `--color-dark` (`#0f172a`) backgrounds on `.preview-card` and `.modal-code`, and kept crisp `#ffffff` foreground text on `.btn-primary`, `.cta-banner`, and `.back-to-top` across Dark Mode.
- **Missing `--color-slate-300` Token**: Added `--color-slate-300` across light, dark, and high-contrast themes so `.shortcut-key` borders render consistently.
- **Export Download Label & MIME Type**: Updated `#btnDownloadTemplate` label (`Download .css` vs `Download .html`) and `Blob` MIME type (`text/css` vs `text/html`) dynamically when switching export modal tabs.
- **PWA Cache Refresh**: Bumped service worker `CACHE_NAME` to `fluid-grids-v1.5.2`.

---

## [1.5.1] - 2026-12-07

### Added
- **Reset Playground Control**: Added `#btnResetPlayground` button to restore default cards, gap, Flexbox alignment, Desktop viewport framing, inspector state, and clear URL hash state with toast feedback.

### Fixed
- **Viewport Simulator Selector Scoping**: Scoped `.viewport-btn[data-viewport]` in `initViewportSimulator()` so toggling the Layout Inspector Overlay no longer resets simulated tablet/mobile framing.
- **Browser Modifier Shortcut Guard**: Ignored single-letter playground hotkeys when `Ctrl`, `Meta`, or `Alt` modifiers are held so browser shortcuts (`Ctrl+F`, `Ctrl+T`, `Ctrl+S`) continue working normally.
- **High-Contrast `aria-pressed` Sync**: Synced `aria-pressed` state on `#btnHighContrast` both on load from `localStorage` and on toggle.
- **PWA Cache Refresh**: Bumped service worker `CACHE_NAME` to `fluid-grids-v1.5.1`.

---

## [1.5.0] - 2026-11-26

### Added
- **Layout Architecture Presets Library**: Built-in production presets for Holy Grail Grid (named grid areas), Bento 2D Grid (asymmetric slots), Auto-Fit Cards (minmax), Navigation Bar (Flexbox), and Media Object (Flexbox).
- **Visual Alignment Inspector Overlay**: Dotted alignment grid overlay with live track coordinates (`Cell 1..n` / `Item 1..n`), accessible via toolbar button and <kbd>I</kbd> hotkey.
- **Interactive 'Flex or Grid?' Decision Assistant**: 3-question guided wizard evaluating dimensionality, sizing control, and track spans with instant recommendation and playground auto-application (<kbd>W</kbd>).
- **Layout Deep-Linking & Web Share API**: Encodes playground parameters into URL hash for bookmarking and deep linking; includes native Web Share API dialog and one-click link copy (<kbd>S</kbd>).
- **High-Contrast Accessibility Mode**: WCAG AAA high-contrast mode toggle (`data-contrast="high"`) with enhanced borders, high-visibility focus rings, and persistent preference (<kbd>H</kbd>).

---

## [1.4.0] - 2026-11-13

### Added
- **Responsive Device Viewport Simulator**: Interactive desktop (100%), tablet (768px), and mobile (375px) framing controls in the playground to preview layouts across viewports.
- **Offline PWA Service Worker (`sw.js`)**: Full offline caching and instant page shell loading with cache-first asset strategy.
- **Interactive Code Export Modal**: Dynamic exporter generating ready-to-use HTML, CSS, and standalone boilerplate with one-click copy and `.html`/`.css` file download.
- **Floating Toast Notification System**: Smooth, non-blocking notification alerts for theme changes, clipboard actions, device switching, item adjustments, and form updates.
- **Keyboard Shortcuts System & Modal**: Global hotkeys (`T` for theme toggle, `F` for flexbox, `G` for grid, `E` for export, `?` for shortcuts, `Esc` to close) with accessible reference dialog.

---

## [1.3.0] - 2026-11-06

### Added
- **Manual Theme Switcher**: Added dark/light/system theme toggle in the navbar with `localStorage` persistence and live system preference sync.
- **Dynamic Playground Controls**: Added real-time gap selector (`8px` to `32px`), Flexbox justify controls, CSS Grid column presets, and dynamic node addition/removal buttons.
- **Scroll Progress Bar**: Added top reading progress bar that dynamically indicates viewport scroll position.
- **Back to Top Button**: Added floating smooth-scroll return button triggered upon scrolling past 300px.
- **Progressive Web App (PWA) Support**: Added `manifest.json`, mobile icon definitions, and standalone fullscreen meta tags.
- **CI/CD Automation**: Added GitHub Actions workflow (`deploy.yml`) for automated asset verification and GitHub Pages deployment.

---

## [1.2.0] - 2026-10-26

### Added
- **Dark Mode Support**: Automatic night mode styling responding to `prefers-color-scheme: dark`.
- **Print Stylesheet**: Clean media query for paper/PDF export omitting interactive controls.
- **Copy CSS Feature**: One-click clipboard copy button with feedback toast.
- **Accessibility Enhancements**: Skip-to-content anchor, focus-visible indicators, and `prefers-reduced-motion` fallbacks.
- **Documentation**: Added comprehensive `README.md`, `LICENSE`, and `CONTRIBUTING.md`.

### Changed
- Refactored mobile drawer to support `Escape` key dismiss and ARIA state updates.
- Updated main content landmark with accessible `id="main-content"`.

---

## [1.1.0] - 2026-08-18

### Added
- Interactive layout engine sandbox comparing Flexbox vs. CSS Grid in real time.
- Responsive showcase section with asymmetric 2-column image/content grid.
- Plus Jakarta Sans typography tokens and CSS custom variables.

### Changed
- Rebranded studio prototype to **Fluid Grids** with clean visual polish.
- Simplified CSS rule sets into modular, well-commented blocks.

---

## [1.0.0] - 2026-08-18

### Added
- Initial project creation with semantic HTML5 document.
- One-dimensional Flexbox navigation and action button groups.
- Two-dimensional CSS Grid feature matrix with auto-fit wrapping.
- Vanilla JavaScript for mobile navigation toggling.
