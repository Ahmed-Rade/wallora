# Contributing to Wallora

Thanks for your interest! Wallora is a dependency-free vanilla
HTML/CSS/JavaScript project — no build step.

## Run locally
Open `index.html` in a browser, or serve the folder:
`python3 -m http.server 8000` then visit http://localhost:8000

## Structure
- `index.html` — markup and metadata
- `assets/css/style.css` — all styles (glass UI, RTL, dark/light)
- `assets/js/app.js` — engines, palettes, export, i18n
- `sw.js` / `manifest.webmanifest` — PWA offline support

## Guidelines
- Every control must work — no dead buttons.
- Keep English/Arabic parity: new UI text needs both, with RTL checked.
- Test on mobile widths and large font sizes.
- Respect `prefers-reduced-motion`.

## Issues & ideas
Open an issue describing the engine/feature, your device/browser, and
steps to reproduce for bugs.
