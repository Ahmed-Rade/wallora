# Changelog

## v2.0.1 — 2026-12-21
- Fix PWA installability: removed duplicate inline manifest that shadowed
  the real manifest (browsers only read the first), which blocked
  "Install app" in Samsung Internet and Chrome.

## v2.0.0 — 2026-12-21
Phase 7: polish & launch. Fully ready.
- Performance: lazy thumbnails, debounced search, animation pauses off-screen
- Accessibility: focus rings, focus-trapped dialogs, aria-live errors,
  contrast fixes, 44px touch targets, forced-colors + print styles
- SEO: JSON-LD structured data, complete OG/Twitter, hreflang, sitemap, robots
- Onboarding banner, What's New modal, empty/loading/error states
- Full QA sweep: all controls wired, EN/AR parity, mobile/RTL verified

## v1.4.0 — 2026-12-21
Phase 6: gallery & community.
- Daily wallpaper (date-seeded, streaks, browse previous days)
- Community gallery: 12 showcase designs, filters, remix/download
- Remix banner for shared designs; WhatsApp/X/Telegram share + QR code
- My Collection: unified favorites/history with search and bulk ZIP

## v1.3.0 — 2026-12-21
Phase 5: export & devices.
- Device library: 25 exact sizes (phones, tablets, desktop, watch, social)
- Export pack: multiple sizes in one ZIP; batch downloads as ZIP too
- Animated export: duration/fps controls, loop-perfect WebM
- Filename templates and download progress

## v1.2.0 — 2026-12-21
Phase 4: creation tools.
- Overlay layers: 7 patterns, opacity, scale, blend modes
- Text studio: fonts incl. Cairo/Amiri, arc text, outline, glow, Arabic shaping
- Gradient mesh editor with draggable color points
- Named palette library (localStorage, JSON export/import)
- Named undo/redo with clickable edit-history panel

## v1.1.0 — 2026-12-21
Phase 3: engine depth.
- 6 new engines (16 total): Synthwave City, Ink Marble, Bauhaus Poster,
  Fractal Flame, Aurora Borealis, Calligraphy Flow
- Per-engine tuning sliders (EN/AR), persisted in share links
- Export quality: 2x supersampling, Bayer dithering, quality indicator
- Engine picker with live thumbnails, categories, and search

## v1.0.0 — 2026-12-21
First professional release.
- Structured project: `index.html`, `assets/css/style.css`, `assets/js/app.js`
- Installable PWA: web manifest, service worker, offline support, app icons
- Social preview image and complete Open Graph/Twitter metadata
- Rebranded to **Wallora** (والورا)

## Pre-1.0 (Ai-Test era) — 2026-12-21
- Flagship build: animated engines + WebM export, batch-of-9 variations,
  palette studio, photo mode, lock-screen preview
- Professional build: 10 engines, 12 palettes, favorites, share links,
  PNG/JPG/WebP, custom sizes, text overlay
- Initial release: 7 engines, bilingual EN/AR RTL, dark/light, glass UI
