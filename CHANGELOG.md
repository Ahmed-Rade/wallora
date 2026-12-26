# Changelog

## v2.9.0 — 2026-12-26
- Removed WebM and QR code.
- Fixed active toggle contrast; added Arabic system font fallbacks. Android 1.8; cache v20.

## v2.8.0 — 2026-12-26
- "This device" size shown first on touch screens.
- Readable accent buttons and headline for every palette.
- Arabic labels for screen readers; app Save/Share errors handled. Android 1.7; cache v19.

## v2.7.0 — 2026-12-26
- Large photos are downscaled to 4096px.
- Stronger Gold Vein; dust lanes in Deep Nebula.
- Larger touch targets; Arabic share labels. Android 1.6; cache v18.

## v2.6.0 — 2026-12-26
- Engine search shows the real engine count (EN/AR).
- Text overlay: three system fonts (Serif, Sans, Mono).
- Screen detection snaps to phone presets within 4px.
- 2x supersampling limited to sizes that fit mobile canvas limits.
- Manifest screenshots; README placeholders removed. Android 1.5; cache v17.

## v2.5.1 — 2026-12-26
- Nine engines now appear in their categories; picker count follows the filter.
- Shortcut help hidden on touch devices and in the Android app. Android 1.4; cache v16.

## v2.5.0 — 2026-12-26
- Six new engines; Bauhaus redesigned; stronger Deep Nebula.
- System fonts on web and app. Lighter preview for heavy engines.
- Android 1.3: themed icon, safer icon margin, blocked-wallpaper message.

## v2.4.0 — 2026-12-26
- One source for web and Android; build.sh syncs web assets.
- No blur on touch devices, queued thumbnails, lighter slider preview, press feedback, transitions.
- P added to shortcut help. Android 1.2; cache v14.

## v2.3.0 — 2026-12-26
- Roll colors (P): new palette, same design; undo, history, crossfade.
- Android 1.1; cache v13.

## v2.2.0 — 2026-12-26
- New engines: Silk Mesh, Quiet Dunes, Deep Nebula (with Surprise recipes).
- Darker clock area on busy engines.
- Set wallpaper sheet, file sharing, Android bridge hook.
- JPG/WebP quality .95; cache v12.

## v2.1.0 — 2026-12-26
- Simpler first screen; advanced controls under Customize.
- Hidden: daily, gallery, collection, batch, ZIP pack, WebM, QR, onboarding.
- Calmer Surprise; screen-size detection; Honor X9d; cache v11.

## v2.0.3 — 2026-12-22
- New: "Surprise me" is now a recipe engine, not uniform random. 16
  curated archetypes (Neon Noir, Polar Calm, Eightfold Gold, Mesh Dream,
  …) each define harmonizing engine + palette families, tuned
  complexity/glow/grain/vignette and engine-param ranges, overlay-layer
  probability/pattern/opacity/scale correlated with engine busyness, and
  gradient-mesh probability. Weighted pick, never repeats the last
  archetype/engine/palette, ~10% wild card crosses archetypes inside the
  same guardrails. A toast names the archetype (EN/AR). Surprise also
  turns photo mode off (it hid the new design; undo restores) and keeps
  user text.
- Fix: overlay layer now joins randomization. "Randomize" stays
  seed-focused and never toggles the layer, but if the layer is on it
  re-rolls pattern/opacity/scale/blend/color with the new seed —
  opacity/scale are forced to move visibly, sliders sync. Randomize also
  marks batch variations stale like other design changes.
- Fix: mesh point dragging actually moves the wallpaper now. Root cause:
  ensureState() replaced mesh points with clones on every render, so the
  drag handler mutated an orphaned object. ensureState now sanitizes in
  place; drag uses pointer capture + pointercancel cleanup, grab offset
  (no jump), fresh rect per move, live preview. Mesh hint copy clarified
  EN/AR (mesh replaces engine art; drag glow centers; off restores).
- Version strings bumped to 2.0.3 (footer, JSON-LD, backup
  appVersion); service worker cache v10. seenVersion stays 2.0.0 so
  What's New doesn't re-pop.

## v2.0.2 — 2026-12-22
- Performance: animation caches the static engine base frame instead of
  re-rendering the full engine every frame; thumbnails truly lazy (no
  idle fallback rendering off-screen cards); trimmed unused font weights;
  removed duplicate inline favicon.
- Fix: batch variations no longer go stale after engine/palette/design
  changes (marked stale, regenerated when visible — still no off-screen
  rendering); remix banner clears when daily/gallery/other designs load;
  batch aria labels follow EN/AR switch; Arabic header toggle spacing.
- Service worker v9: same-origin only, network-first page/JS/CSS,
  cache-first images/manifest, icons precached, no caching of errors.
- Fix: lock-screen clock no longer writes DOM while overlay hidden;
  version strings synced.
- Live-test fixes: sticky preview column bounded to viewport with
  internal scroll (bottom actions reachable; mobile stays static);
  theme toggle unified through one setTheme path (attribute,
  color-scheme, theme-color meta, label/icon/aria always in sync);
  batch style names carry a dedicated class so EN/AR switch refreshes
  them reliably; palette-name row wraps instead of truncating the
  placeholder; size list capped at 55dvh with overscroll containment
  so it can't trap touch scrolling.
- Audit fixes: apple-touch-icon + manifest id/theme; real install
  prompt when Chrome offers it; dvh viewport units; 44px touch targets
  and hit areas; no sticky hover lift on touch; seed sanitization on
  shared links; photo object-URL cleanup + image type guard; backup
  import size caps.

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
