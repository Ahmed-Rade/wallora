<p align="center">
  <!-- PLACEHOLDER: owner-generated image -->
  <img src="assets/images/readme-hero.png" alt="Wallora wallpapers on phone screens" width="100%">
</p>

<h1 align="center">Wallora</h1>
<p align="center"><b>Your next wallpaper is one tap away.</b><br>Generative wallpapers at your screen’s exact size. On the web and on Android.</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-2.5.0-7c4dff" alt="Version 2.5.0">
  <img src="https://img.shields.io/badge/PWA-offline-0f766e" alt="Offline PWA">
  <img src="https://img.shields.io/badge/Android-8%2B-3ddc84" alt="Android 8 or later">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/language-EN%20%7C%20AR-orange" alt="English and Arabic">
</p>

<p align="center"><a href="https://ahmed-rade.github.io/wallora/"><b>▶ Open Wallora</b></a> · <a href="#android-app">Android app</a> · <a href="#العربية">العربية</a></p>

## How it works
1. **Surprise me** for a curated design.
2. **Roll colors** to keep the design and change the palette, or **Randomize** for a new variation.
3. **Set wallpaper** or download it at your screen’s size.

## Screenshots
<!-- PLACEHOLDERS: replace with real screenshots -->
| Web | Android |
|:---:|:---:|
| <img src="assets/images/readme-web.png" alt="Wallora web app" width="100%"> | <img src="assets/images/readme-app.png" alt="Wallora Android app" width="100%"> |
| Design in any modern browser | Set Home, Lock or both |

<img src="assets/images/readme-engines.png" alt="Samples of Wallora engines" width="100%">

*Engine styles (promotional artwork)*

## Features
- **25 engines**, 12 palettes and 25 Surprise recipes
- **Simple first**, with a Customize panel for sliders, layers, gradient mesh, photo and text
- **Clock-friendly** compositions in many styles, with calmer upper areas
- **Exact size**: screen detection and device presets; PNG, JPG or WebP
- **Keep what you love**: favorites, undo, history and share links
- **English and Arabic** with right-to-left layout, dark and light themes
- **Works offline** as an installable web app
- **Private**: no account, ads or analytics. Designs and favorites stay on your device

## Engines
| Family | Engines |
|---|---|
| Nature and sky | Layered Waves · Desert Dunes · Quiet Dunes · Starfield · Topographic · Aurora Borealis · Deep Nebula · Forest Mist · Cosmic Rings · Ocean Depth |
| Abstract | Aurora Mesh · Silk Mesh · Low Poly · Bloom · Ink Marble · Fractal Flame · Liquid Chrome · Paper Cut · Gold Vein |
| Geometric and script | Islamic Star · Geometric · Bauhaus Poster · Calligraphy Flow |
| Neon | Vice Sunset · Synthwave City |

## Android app
The same Wallora, packaged with native extras:

- Set **Home, Lock or Both** directly
- Save to gallery, system share sheet and haptics
- No internet permission
- Permission: `SET_WALLPAPER`. Android 8–9 also asks for storage access to save to the gallery

**Install:** sideload the APK from Releases when one is published. Google Play is planned.

Inside the app, `window.WalloraBridge` connects the page to Android: `setWallpaper`, `saveToGallery`, `shareImage`, `haptic` and `setTheme`.

## Build from source
**Web:** no build step.

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

**Android:** needs JDK 17, `zip`, Android SDK platform 35 and build-tools 35.0.0. Keep the `wallora` (web) and `wallora-android/wallora-android` (app) folders side by side, then from the app folder:

```bash
ANDROID_HOME=~/Android/Sdk KS_PASS=your-password ./build.sh
```

The script copies the web files into the app, so both share one source. Set `WEB_DIR` if the web folder is elsewhere. Keep your keystore private and backed up.

## Tech
HTML, CSS, JavaScript and Canvas with no runtime libraries. The Android shell is plain Java with a WebView.

## Roadmap
- [ ] Publish the APK
- [ ] Google Play release
- [ ] Bundled fonts for consistent text overlays

## Contributing
Issues and ideas are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## العربية
<div dir="rtl">

**والورا**: خلفيات جميلة بمقاس شاشتك، على الويب وأندرويد.

- ٢٥ محرّكًا فنيًا، مع «فاجئني» و«ألوان جديدة»
- تعيين خلفية الشاشة الرئيسية أو القفل أو كلتيهما من تطبيق أندرويد
- واجهة عربية وإنجليزية، ووضع داكن وفاتح
- تعمل دون إنترنت، بلا حساب ولا تتبّع

**[جرّب والورا الآن](https://ahmed-rade.github.io/wallora/)**

</div>

## License and credit
[MIT](LICENSE). Built by [Ahmed Rade](https://ahmed-rade.github.io/portfolio/).
