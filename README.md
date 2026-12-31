<p align="center"><img src="assets/images/icon-512.png" width="96" alt="Wallora icon"></p>

<h1 align="center">Wallora</h1>
<p align="center"><b>Your next wallpaper is one tap away.</b><br>Real photos and generative art at your screen’s exact size. On the web and on Android.</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.9.3_pre--release-7c4dff" alt="Version 0.9.3 pre-release">
  <img src="https://img.shields.io/badge/PWA-offline-0f766e" alt="Offline PWA">
  <img src="https://img.shields.io/badge/Android-8%2B-3ddc84" alt="Android 8 or later">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/language-EN%20%7C%20AR-orange" alt="English and Arabic">
</p>

<p align="center"><a href="https://ahmed-rade.github.io/wallora/"><b>▶ Open Wallora</b></a> · <a href="#android-app">Android app</a> · <a href="#العربية">العربية</a></p>

## How it works
1. **Surprise me** for a photo or a design (choose All, Real or Generated).
2. **Enhance** a photo with filters, or use **Roll colors** and **Randomize** on a design. **Edit text** works on both.
3. **Set wallpaper** or download it at your screen’s size.

## Screenshot
<img src="assets/images/readme-web.png" alt="Wallora web app" width="300">

## Features
- **First-launch tour**: five steps, skippable and replayable from the ? button
- **Lock/Home preview** of the wallpaper before you set it
- **Android auto switch** and a **Next widget**
- **131 real photos** by category, with photographer, source and license shown in the app
- **Photo filters**: Vivid, Warm, Cool, Mono, Sepia and Fade presets; brightness, contrast, saturation, warmth, vignette, grain, background blur, AMOLED black and duotone
- **Text**: captions and English or Arabic proverbs; drag to place, choose font, color and shadow
- **35 engines**, 12 palettes and 103 Surprise recipes
- **Simple first**, with a Customize panel for sliders, layers, gradient mesh, photo and text
- **Clock-friendly** compositions in many styles, with calmer upper areas
- **Exact size**: screen detection and device presets; PNG, JPG or WebP
- **Keep what you love**: favorites, undo, history and share links
- **English and Arabic** with right-to-left layout, dark and light themes
- **Works offline** as an installable web app (a photo needs to be opened once while online)
- **Private**: no account, ads or analytics. Designs and favorites stay on your device

## Engines
| Family | Engines |
|---|---|
| Nature and sky | Layered Waves · Desert Dunes · Quiet Dunes · Starfield · Topographic · Aurora Borealis · Deep Nebula · Forest Mist · Cosmic Rings · Ocean Depth · Star Trails · Alpine Dawn · Moonlit Sea · Firefly Meadow |
| Abstract | Aurora Mesh · Silk Mesh · Low Poly · Bloom · Ink Marble · Fractal Flame · Liquid Chrome · Paper Cut · Gold Vein · Bokeh Glow · Quiet Arches · Retro Sunset · Lantern Night · Glass Orbs · Night Terrazzo |
| Geometric and script | Islamic Star · Geometric · Bauhaus Poster · Calligraphy Flow |
| Neon | Vice Sunset · Synthwave City |

## Android app
The same Wallora, packaged with native extras:

- Set **Home, Lock or Both** directly
- Save to gallery, system share sheet and haptics
- No internet permission
- Permission: `SET_WALLPAPER`. Android 8–9 also asks for storage access to save to the gallery

**Install:** download the [Pre-release 0.9.3 APK](https://github.com/Ahmed-Rade/wallora/releases/tag/v0.9.3-pre) from Releases and sideload it. Google Play release is planned; version 1.0 is reserved for Play.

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
- [x] Publish the APK in Releases (pre-release 0.9.3)
- [ ] Google Play release (1.0)

## Contributing
Issues and ideas are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## العربية
<div dir="rtl">

**والورا**: خلفيات جميلة بمقاس شاشتك، على الويب وأندرويد.

- ١٣١ صورة حقيقية مع مرشّحات ونص فوق الصورة
- ٣٥ محرّكًا فنيًا، مع «فاجئني» و«ألوان جديدة»
- جولة تعريفية، ومعاينة شاشة القفل والرئيسية، والتبديل التلقائي وأداة «التالي» على أندرويد
- تعيين خلفية الشاشة الرئيسية أو القفل أو كلتيهما من تطبيق أندرويد
- واجهة عربية وإنجليزية، ووضع داكن وفاتح
- تعمل دون إنترنت، بلا حساب ولا تتبّع

**[جرّب والورا الآن](https://ahmed-rade.github.io/wallora/)**

</div>

## Version

Current: pre-release 0.9.3 (web + Android). Version 1.0 is reserved for the Google Play release.

## License and credit
Code: [MIT](LICENSE). Photos keep their own licenses, listed in the app’s photo credits. Built by [Ahmed Radi](https://ahmed-rade.github.io/portfolio/).

## Contact / Support

Built by Ahmed Radi. For development or support inquiries: [ahmedrade.dev@gmail.com](mailto:ahmedrade.dev@gmail.com)

