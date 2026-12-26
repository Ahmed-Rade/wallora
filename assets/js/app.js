"use strict";
/* =====================================================================
   Wallora — a generative wallpaper studio by Ahmed Rade.
   Sixteen seeded canvas engines, curated palettes, shareable designs.
   Everything renders locally; favorites/history/preferences persist in
   localStorage when available and degrade gracefully when it is not.
   ===================================================================== */
var SITE_URL = "https://ahmed-rade.github.io/wallora/";
var STORE_KEY = "wallpaper-generator-v2";

var STYLES = [
  {id:"vice",      en:"Vice Sunset",   ar:"غروب فايس",     enSub:"Palms & neon grid",   arSub:"نخيل وشبكة نيون",
   icon:'<circle cx="12" cy="10" r="4"/><path d="M3 18h18M6 21h12M12 3v2M4.5 5.5l1.4 1.4M19.5 5.5l-1.4 1.4"/>'},
  {id:"aurora",    en:"Aurora Mesh",   ar:"شفق متدرّج",    enSub:"Soft glowing ribbons",arSub:"أشرطة ضوئية ناعمة",
   icon:'<path d="M3 15c4-7 7 2 11-4 2.4-3.6 5-3 7-1M3 20c4-7 7 2 11-4 2.4-3.6 5-3 7-1"/>'},
  {id:"islamic",   en:"Islamic Star",  ar:"نجمة إسلامية",  enSub:"Eight-point geometry",arSub:"هندسة ثمانية",
   icon:'<rect x="6" y="6" width="12" height="12"/><rect x="6" y="6" width="12" height="12" transform="rotate(45 12 12)"/><circle cx="12" cy="12" r="2"/>'},
  {id:"waves",     en:"Layered Waves", ar:"موجات متراكبة", enSub:"Moonlit tide lines",  arSub:"مدّ تحت القمر",
   icon:'<path d="M2 9c3-3 6-3 10 0s7 3 10 0M2 15c3-3 6-3 10 0s7 3 10 0M2 21c3-3 6-3 10 0s7 3 10 0"/>'},
  {id:"dunes",     en:"Desert Dunes",  ar:"كثبان صحراوية", enSub:"Sculpted sand ridges",arSub:"تلال رملية منحوتة",
   icon:'<path d="M2 17c5-6 10-6 13-2 2 2.6 5 2.4 7 1M2 21h20M17 4.5a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2z"/>'},
  {id:"geometric", en:"Geometric",     ar:"هندسي",         enSub:"Bauhaus shapes",      arSub:"أشكال باوهاوس",
   icon:'<circle cx="8" cy="8" r="4.5"/><path d="M14 20 20 9H8z"/>'},
  {id:"facets",    en:"Low Poly",      ar:"مضلّعات",       enSub:"Faceted gradient mesh",arSub:"شبكة متدرّجة",
   icon:'<path d="M12 3 21 9l-9 12L3 9l9-6zM3 9h18M12 3 8.5 9 12 21 15.5 9 12 3"/>'},
  {id:"bloom",     en:"Bloom",         ar:"تفتّح",         enSub:"Petal mandala",       arSub:"ماندالا بتلات",
   icon:'<circle cx="12" cy="12" r="2.4"/><path d="M12 3c1.8 2.4 1.8 5 0 7-1.8-2-1.8-4.6 0-7zM12 21c-1.8-2.4-1.8-5 0-7 1.8 2 1.8 4.6 0 7zM3 12c2.4-1.8 5-1.8 7 0-2 1.8-4.6 1.8-7 0zM21 12c-2.4 1.8-5 1.8-7 0 2-1.8 4.6-1.8 7 0z"/>'},
  {id:"particles", en:"Starfield",     ar:"حقل النجوم",    enSub:"Nebula & constellations",arSub:"سديم وكوكبات",
   icon:'<path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3zM19 15l.7 1.8L21.5 17.5l-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7L19 15zM5 16l.6 1.5L7 18l-1.4.6L5 20l-.6-1.4L3 18l1.4-.5L5 16z"/>'},
  {id:"topo",      en:"Topographic",   ar:"طبوغرافي",      enSub:"Contour line terrain",arSub:"خطوط كنتور",
   icon:'<circle cx="12" cy="12" r="2.5"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="9.5"/>'},
  {id:"synthcity", en:"Synthwave City",ar:"مدينة سينثويف", enSub:"Neon skyline & grid", arSub:"أفق نيون وشبكة",
   icon:'<path d="M4 21V10h4v11M8 21V5h5v16M13 21v-8h4v8M17 21V8h3v13M2 21h20M10.5 8h.01M10.5 12h.01M6 13h.01M15 16h.01"/>'},
  {id:"marble",    en:"Ink Marble",    ar:"رخام الحبر",    enSub:"Flowing ink & gold veins",arSub:"حبر منساب وعروق ذهبية",
   icon:'<path d="M3 7c5-3 8 3 13 0 2-1.2 4-1 5 0M3 13c5-3 8 3 13 0 2-1.2 4-1 5 0M3 19c5-3 8 3 13 0 2-1.2 4-1 5 0"/>'},
  {id:"bauhaus",   en:"Bauhaus Poster",ar:"ملصق باوهاوس",  enSub:"Bold poster geometry",arSub:"هندسة ملصق جريئة",
   icon:'<circle cx="9" cy="9" r="5"/><path d="M14 4h7v7M4 20h16M14 20l3.5-6L21 20z"/>'},
  {id:"fractal",   en:"Fractal Flame", ar:"لهب كسري",      enSub:"Branching fire bloom",arSub:"تفرّع ناري متفتّح",
   icon:'<path d="M12 21v-6M12 15c-3 0-5-2-5-5M12 15c3 0 5-2 5-5M12 15V7M7 10c-2 0-3-1.5-3-3.5M17 10c2 0 3-1.5 3-3.5M12 7c-1.8-1-2.5-2.5-2-4.5M12 7c1.8-1 2.5-2.5 2-4.5"/>'},
  {id:"borealis",  en:"Aurora Borealis",ar:"الشفق القطبي", enSub:"Curtains over peaks & lake",arSub:"ستائر فوق قمم وبحيرة",
   icon:'<path d="M4 3c2 4 2 7 0 10M9 3c2 4 2 7 0 10M14 3c2 4 2 7 0 10M19 3c2 4 2 7 0 10M2 21l5-6 4 4 4-5 7 7z"/>'},
  {id:"calligraphy",en:"Calligraphy Flow",ar:"انسياب الخط",enSub:"Abstract sweeping strokes",arSub:"ضربات منسابة مجرّدة",
   icon:'<path d="M3 17c5 2 9-8 14-8 2.5 0 4 1.5 4 3.5M4 21c6 1.5 12-3 17-3"/><circle cx="18" cy="5" r="1.3" fill="currentColor"/><path d="M7 6l1.2 2.4L10.6 9.6 8.2 10.8 7 13.2 5.8 10.8 3.4 9.6 5.8 8.4z"/>'}
];
var STYLE_CATS={vice:"neon",aurora:"abstract",islamic:"geometric",waves:"nature",dunes:"nature",
  geometric:"geometric",facets:"abstract",bloom:"abstract",particles:"nature",topo:"nature",
  synthcity:"neon",marble:"abstract",bauhaus:"geometric",fractal:"abstract",borealis:"nature",calligraphy:"geometric"};
STYLES.forEach(function(s){ s.cat=STYLE_CATS[s.id]||"abstract"; });
var PALETTES = [
  {id:"vice",    en:"Leonida Sunset", ar:"غروب ليونيدا", colors:["#1a0533","#ff2e88","#ff7a18","#ffd166","#c084fc"]},
  {id:"aurora",  en:"Midnight Aurora",ar:"شفق منتصف الليل",colors:["#04101f","#00e5a0","#00b4ff","#7c4dff","#d9f7ff"]},
  {id:"emerald", en:"Emerald & Gold", ar:"زمرد وذهب",    colors:["#04231d","#0f766e","#2dd4bf","#d4af37","#fef3c7"]},
  {id:"desert",  en:"Desert Dusk",    ar:"غسق الصحراء",  colors:["#241108","#c2410c","#f59e0b","#fde68a","#fca5a5"]},
  {id:"sakura",  en:"Sakura Night",   ar:"ليل الساكورا", colors:["#2b0a1e","#ff8fab","#ffc2d1","#ffe5ec","#c9184a"]},
  {id:"ocean",   en:"Ocean Depth",    ar:"عمق المحيط",   colors:["#02141f","#0369a1","#06b6d4","#67e8f9","#e0f2fe"]},
  {id:"crimson", en:"Crimson Noir",   ar:"قرمزي داكن",   colors:["#160409","#9f1239","#e11d48","#fb7185","#ffe4e6"]},
  {id:"violet",  en:"Violet Haze",    ar:"ضباب بنفسجي",  colors:["#150826","#8b5cf6","#d946ef","#f0abfc","#ede9fe"]},
  {id:"forest",  en:"Forest Mist",    ar:"ضباب الغابة",  colors:["#071a12","#166534","#22c55e","#a3e635","#ecfccb"]},
  {id:"peach",   en:"Peach Sorbet",   ar:"سوربيه خوخ",   colors:["#2a120b","#fb7185","#fdba74","#fde68a","#fff7ed"]},
  {id:"cyber",   en:"Cyber Lime",     ar:"ليموني سيبراني",colors:["#0a1403","#65a30d","#a3e635","#facc15","#fef9c3"]},
  {id:"mono",    en:"Mono Ink",       ar:"حبر أحادي",    colors:["#0a0a10","#334155","#64748b","#cbd5e1","#ffffff"]}
];
var SIZE_CATS=[
  {id:"phones",en:"Phones",ar:"هواتف"},
  {id:"tablets",en:"Tablets",ar:"أجهزة لوحية"},
  {id:"desktop",en:"Desktop",ar:"سطح مكتب"},
  {id:"watch",en:"Watch",ar:"ساعات"},
  {id:"social",en:"Social",ar:"سوشيال"}
];
var ICON_PHONE='<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>';
var ICON_TABLET='<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>';
var ICON_DESK='<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M9 20.5h6M12 16.5v4"/>';
var ICON_WATCH='<rect x="7" y="6" width="10" height="12" rx="3.5"/><path d="M9.5 6 10 2.5h4L14.5 6M9.5 18l.5 3.5h4l.5-3.5"/>';
var ICON_SOCIAL='<rect x="4.5" y="4.5" width="15" height="15" rx="4"/><circle cx="12" cy="12" r="3.5"/><circle cx="17.2" cy="6.8" r=".9" fill="currentColor"/>';
var SIZES = [
  {id:"iphone16pro",cat:"phones",en:"iPhone 16 Pro",ar:"iPhone 16 Pro",w:1206,h:2622,ratio:"~19.5:9",icon:ICON_PHONE},
  {id:"iphone16promax",cat:"phones",en:"iPhone 16 Pro Max",ar:"iPhone 16 Pro Max",w:1320,h:2868,ratio:"~19.5:9",icon:ICON_PHONE},
  {id:"galaxys24",cat:"phones",en:"Galaxy S24",ar:"Galaxy S24",w:1080,h:2340,ratio:"19.5:9",icon:ICON_PHONE},
  {id:"galaxys24ultra",cat:"phones",en:"Galaxy S24 Ultra",ar:"Galaxy S24 Ultra",w:1440,h:3120,ratio:"19.5:9",icon:ICON_PHONE},
  {id:"pixel9",cat:"phones",en:"Pixel 9",ar:"Pixel 9",w:1080,h:2424,ratio:"20.2:9",icon:ICON_PHONE},
  {id:"pixel9pro",cat:"phones",en:"Pixel 9 Pro",ar:"Pixel 9 Pro",w:1280,h:2856,ratio:"20:9",icon:ICON_PHONE},
  {id:"honorx9d",cat:"phones",en:"Honor X9d",ar:"Honor X9d",w:1200,h:2640,ratio:"19.8:9",icon:ICON_PHONE},
  {id:"phone",cat:"phones",en:"Generic Android",ar:"أندرويد عام",w:1440,h:2560,ratio:"9:16",icon:ICON_PHONE},
  {id:"ipad",cat:"tablets",en:"iPad",ar:"iPad",w:1640,h:2360,ratio:"~3:4",icon:ICON_TABLET},
  {id:"ipadpro",cat:"tablets",en:"iPad Pro 13\u2033",ar:"iPad Pro 13\u2033",w:2064,h:2752,ratio:"3:4",icon:ICON_TABLET},
  {id:"galaxytab",cat:"tablets",en:"Galaxy Tab",ar:"Galaxy Tab",w:1600,h:2560,ratio:"5:8",icon:ICON_TABLET},
  {id:"tablet",cat:"tablets",en:"Tablet",ar:"لوحي",w:1668,h:2388,ratio:"~3:4",icon:ICON_TABLET},
  {id:"fhd",cat:"desktop",en:"Desktop 1080p",ar:"سطح مكتب 1080p",w:1920,h:1080,ratio:"16:9",icon:ICON_DESK},
  {id:"desktop",cat:"desktop",en:"Desktop 1440p",ar:"سطح مكتب 1440p",w:2560,h:1440,ratio:"16:9",icon:ICON_DESK},
  {id:"uhd",cat:"desktop",en:"4K UHD",ar:"4K فائق",w:3840,h:2160,ratio:"16:9",icon:ICON_DESK},
  {id:"ultrawide",cat:"desktop",en:"Ultrawide 21:9",ar:"عريض 21:9",w:3440,h:1440,ratio:"21:9",icon:ICON_DESK},
  {id:"superwide",cat:"desktop",en:"Super ultrawide 32:9",ar:"عريض جدًا 32:9",w:5120,h:1440,ratio:"32:9",icon:ICON_DESK},
  {id:"applewatch",cat:"watch",en:"Apple Watch",ar:"Apple Watch",w:416,h:496,ratio:"~5:6",icon:ICON_WATCH},
  {id:"galaxywatch",cat:"watch",en:"Galaxy Watch",ar:"Galaxy Watch",w:480,h:480,ratio:"1:1",icon:ICON_WATCH},
  {id:"story",cat:"social",en:"Story / Reel",ar:"ستوري / ريل",w:1080,h:1920,ratio:"9:16",icon:ICON_SOCIAL},
  {id:"post",cat:"social",en:"Post",ar:"منشور",w:1080,h:1080,ratio:"1:1",icon:ICON_SOCIAL},
  {id:"portrait",cat:"social",en:"Portrait post",ar:"منشور عمودي",w:1080,h:1350,ratio:"4:5",icon:ICON_SOCIAL},
  {id:"banner",cat:"social",en:"Banner",ar:"بانر",w:1500,h:500,ratio:"3:1",icon:ICON_SOCIAL},
  {id:"youtube",cat:"social",en:"YouTube thumbnail",ar:"مصغّرة يوتيوب",w:1280,h:720,ratio:"16:9",icon:ICON_SOCIAL},
  {id:"square",cat:"social",en:"Square",ar:"مربّع",w:2048,h:2048,ratio:"1:1",icon:ICON_SOCIAL},
  {id:"custom",cat:"custom",en:"Custom",ar:"مخصّص",w:0,h:0,ratio:"",
   icon:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/>'}
];
var SLIDERS = [
  {id:"complexity", en:"Complexity", ar:"التعقيد"},
  {id:"glow",       en:"Glow",       ar:"التوهّج"},
  {id:"grain",      en:"Grain",      ar:"الحبيبات"},
  {id:"vignette",   en:"Vignette",   ar:"التعتيم"}
];
var ENGINE_PARAMS={
  vice:[{en:"Sun size",ar:"حجم الشمس"},{en:"Grid density",ar:"كثافة الشبكة"},{en:"Palms",ar:"النخيل"}],
  aurora:[{en:"Ribbons",ar:"الأشرطة"},{en:"Ribbon width",ar:"عرض الشريط"},{en:"Mist",ar:"الضباب"}],
  islamic:[{en:"Tile density",ar:"كثافة البلاط"},{en:"Medallion",ar:"الميدالية"},{en:"Line light",ar:"إضاءة الخطوط"}],
  waves:[{en:"Layers",ar:"الطبقات"},{en:"Wave height",ar:"ارتفاع الموج"},{en:"Moon size",ar:"حجم القمر"}],
  dunes:[{en:"Ridges",ar:"التلال"},{en:"Ridge height",ar:"ارتفاع التلال"},{en:"Sun size",ar:"حجم الشمس"}],
  geometric:[{en:"Density",ar:"الكثافة"},{en:"Shape scale",ar:"حجم الأشكال"},{en:"Focal ring",ar:"الحلقة المركزية"}],
  facets:[{en:"Facet density",ar:"كثافة المضلّعات"},{en:"Jitter",ar:"الاهتزاز"},{en:"Facet light",ar:"إضاءة المضلّعات"}],
  bloom:[{en:"Petal layers",ar:"طبقات البتلات"},{en:"Bloom size",ar:"حجم التفتّح"},{en:"Petal fill",ar:"امتلاء البتلات"}],
  particles:[{en:"Star density",ar:"كثافة النجوم"},{en:"Nebula",ar:"السديم"},{en:"Planet size",ar:"حجم الكوكب"}],
  topo:[{en:"Contour levels",ar:"مستويات الكنتور"},{en:"Terrain span",ar:"امتداد التضاريس"},{en:"Wobble",ar:"التموّج"}],
  synthcity:[{en:"Buildings",ar:"المباني"},{en:"Window lights",ar:"أضواء النوافذ"},{en:"Sun size",ar:"حجم الشمس"}],
  marble:[{en:"Flow bands",ar:"أشرطة الانسياب"},{en:"Swirl",ar:"الدوّامة"},{en:"Gold veins",ar:"العروق الذهبية"}],
  bauhaus:[{en:"Shape scale",ar:"حجم الأشكال"},{en:"Grid dots",ar:"نقاط الشبكة"},{en:"Rotation",ar:"الدوران"}],
  fractal:[{en:"Branch depth",ar:"عمق التفرّع"},{en:"Spread",ar:"الانتشار"},{en:"Curl",ar:"الالتفاف"}],
  borealis:[{en:"Curtain height",ar:"ارتفاع الستائر"},{en:"Light rays",ar:"أشعة الضوء"},{en:"Stars",ar:"النجوم"}],
  calligraphy:[{en:"Strokes",ar:"الضربات"},{en:"Sweep",ar:"الانسياب"},{en:"Dots & stars",ar:"النقاط والنجوم"}]
};
var COLOR_FIELDS = [
  {idx:0,en:"Background",ar:"الخلفية"},{idx:1,en:"Primary",ar:"الأساسي"},
  {idx:2,en:"Secondary",ar:"الثانوي"},{idx:3,en:"Highlight",ar:"الإضاءة"}
];
var PRESETS = [
  {en:"Leonida Nights", ar:"ليالي ليونيدا", style:"vice",    palette:"vice",    seed:"LEONIDA-4821", complexity:65, glow:70, grain:16, vignette:34},
  {en:"Aurora Calm",    ar:"هدوء الشفق",    style:"aurora",  palette:"aurora",  seed:"NOOR-2210",    complexity:55, glow:75, grain:10, vignette:28},
  {en:"Emerald Geometry",ar:"هندسة زمردية", style:"islamic", palette:"emerald", seed:"OASIS-7741",   complexity:60, glow:55, grain:8,  vignette:30},
  {en:"Desert Bloom",   ar:"تفتّح الصحراء", style:"bloom",   palette:"desert",  seed:"DUNE-3098",    complexity:70, glow:60, grain:14, vignette:36},
  {en:"Sakura Facets",  ar:"مضلّعات ساكورا",style:"facets",  palette:"sakura",  seed:"VELVET-5512",  complexity:58, glow:45, grain:12, vignette:26},
  {en:"Ocean Contours", ar:"كنتور المحيط",  style:"topo",    palette:"ocean",   seed:"TIDE-8840",    complexity:72, glow:50, grain:10, vignette:32},
  {en:"Neon Skyline",   ar:"أفق نيون",      style:"synthcity",palette:"vice",   seed:"GRID-2077",    complexity:68, glow:78, grain:12, vignette:30},
  {en:"Polar Night",    ar:"ليل قطبي",      style:"borealis", palette:"aurora", seed:"POLAR-1109",   complexity:62, glow:72, grain:8,  vignette:26}
];
var I18N = {
  en:{brand:"Wallora", headline:'Make a wallpaper that\'s <em>actually yours.</em>',
      subtitle:"Tap Surprise me, then download at your screen size.",
      seed:"Seed", randomize:"Randomize", surprise:"Surprise me", download:"Download", copySettings:"Copy settings",
      copyLink:"Copy design link", copyImage:"Copy image", favorite:"Favorite", undo:"Undo", format:"Format",
      customize:"Customize", presets:"Curated presets", style:"Style", palette:"Palette", tune:"Tune it", size:"Size", seedGroup:"Seed",
      width:"Width (px)", height:"Height (px)", applyDims:"Apply custom size", applySeed:"Apply seed", copySeed:"Copy seed",
      textOverlay:"Text overlay", textPlaceholder:"Optional caption — e.g. your name or a motto",
      posTop:"Top", posCenter:"Center", posBottom:"Bottom",
      seedHint:"Same seed + same settings = same wallpaper, every time. Paste a copied settings code or link here to restore one.",
      favorites:"Favorites", favEmpty:"Tap Favorite on a design you love — it will wait for you here, even after you close the tab.",
      recent:"Recent rolls", recentEmpty:"Your last rolls will land here — tap one to bring it back.",
      remove:"Remove", shortcuts:"Shortcuts", close:"Close", skip:"Skip to controls",
      footerNote:"No uploads, no tracking, no server. Every pixel is drawn locally on a canvas; favorites and history live only in your browser.",
      builtBy:"Built by", portfolio:"Portfolio", source:"Source on GitHub",
      dark:"Dark", light:"Light", themeAria:"Toggle dark mode",
      hint:'Press <kbd>Space</kbd> or <kbd>R</kbd> to roll · <kbd>D</kbd> download · <kbd>F</kbd> favorite · <kbd>?</kbd> all shortcuts',
      toastDownload:"Saved — check your downloads", toastCopy:"Settings copied", toastSeed:"Seed copied",
      toastLink:"Link copied — it opens this exact design", toastImage:"Image copied to clipboard",
      toastImageFail:"Clipboard image isn't available here — download instead",
      toastRestored:"Design restored", toastRoll:"Brought that roll back", toastBadCode:"That code didn't parse — check it and retry",
      toastFav:"Saved to favorites", toastUnfav:"Removed from favorites", toastUndo:"Undone",
      toastPreset:"Preset applied", toastDims:"Custom size applied",
      custom:"Custom", rendering:"Rendering…",
      animate:"Animate", pause:"Pause", exportWebm:"WebM video", lockPreview:"Lock screen", guides:"Safe areas",
      guideClock:"Clock zone", guideDock:"Dock / shortcuts",
      addStop:"Add stop", randomPalette:"Random palette", extractImage:"From image",
      moveUp:"Move stop up", moveDown:"Move stop down", colorStop:"Color stop",
      photoMode:"Photo mode", uploadPhoto:"Upload photo", removePhoto:"Remove", usePhotoColors:"Use its colors",
      photoBlur:"Blur", photoTint:"Tint", modeDuotone:"Duotone", modeOverlay:"Gradient", modeClean:"Clean",
      photoNote:"Your photo never leaves this device — it's processed locally and isn't part of share links.",
      photoLoaded:"Photo loaded — tune blur and tint, or steal its colors for the palette.",
      batch:"Batch variations", batchHint:"Nine takes on your current design — six new seeds, three wildcards. Tap one to load it, or download the whole set.", batchStale:"Design changed — fresh takes on your current design are on the way…",
      newBatch:"New batch", downloadAll:"Download all 9 (ZIP)", loadVariation:"Load variation", downloadOne:"Download this one",
      library:"Library & backup", exportJson:"Export JSON", importJson:"Import JSON", installApp:"Install app",
      installHint:"Tip: add Wallora to your home screen from the browser menu for a full-screen studio. Export JSON backs up your design, favorites and history.",
      clearHistory:"Clear history",
      toastBatch:"Fresh batch of 9 ready", toastBatchDone:"Batch saved — all 9 in one ZIP",
      toastPalette:"New harmonious palette", toastExtract:"Palette extracted from image",
      toastPhoto:"Photo mode on", toastPhotoOff:"Photo removed",
      toastWebm:"Video wallpaper saved", toastWebmFail:"WebM recording isn't supported in this browser — try Chrome or Edge",
      toastRecording:"Recording your video wallpaper…",
      toastExport:"Backup JSON downloaded", toastImport:"Backup restored", toastImportFail:"That file isn't a Wallora backup",
      toastInstall:"Use your browser menu → Add to Home Screen / Install app",
      toastCleared:"History cleared", toastAnimOn:"Animation on", toastAnimOff:"Animation paused",
      toastMaxStops:"Six stops is the max", toastMinStops:"Keep at least two stops",
      searchStyles:"Search {n} engines…", catAll:"All", catNature:"Nature", catGeometric:"Geometric",
      catAbstract:"Abstract", catNeon:"Neon", noStyles:"No engine matches — clear the search or pick another category.",
      engineTune:"Engine tune", resetParams:"Reset", toastParamsReset:"Engine sliders reset",
      exportQuality:"Export quality", dither:"Dither", ss1:"1×", ss2:"2× supersample",
      qualityLine:"{dims} · {mp} MP · {ss} · {dither} · {fmt}",
      qSs1:"1× direct render", qSs2:"2× supersampled, downscaled to exact size", qSsCap:"2× capped at this size — direct render",
      qDitherOn:"dithered (no banding)", qDitherOff:"no dither",
      toastDitherOn:"Dithering on — smoother gradients", toastDitherOff:"Dithering off",
      toastSs:"Supersampling set — exports stay exact-size",
      redo:"Redo", layers:"Overlay layer", layerOn:"Layer on", layerOff:"Layer off",
      layDots:"Dots", layGrid:"Grid", layDiag:"Diagonal lines", layStar:"Star lattice",
      layNoise:"Noise", layVignette:"Frame shapes", layArches:"Soft arches",
      layerOpacity:"Opacity", layerScale:"Scale", layerBlend:"Blend mode", layerColor:"Color from palette",
      blendNormal:"Normal", blendMultiply:"Multiply", blendScreen:"Screen", blendOverlay:"Overlay",
      mesh:"Gradient mesh", meshOn:"Mesh on", meshOff:"Mesh off",
      meshHint:"Mesh replaces the engine art with soft blended color glows. Turn it on, then drag the points on the preview to move each glow center (or focus a point and use arrow keys). Tap a point to select it, then recolor or resize it. Turn mesh off to bring the engine art back.",
      addPoint:"Add point", removePoint:"Remove point", resetMesh:"Reset points",
      pointColor:"Point color", pointRadius:"Point radius", meshPoint:"Mesh point",
      toastMeshOn:"Gradient mesh background on — drag the points", toastMeshOff:"Gradient mesh off",
      toastMaxPoints:"Eight points is the max", toastMinPoints:"Keep at least two points",
      textFont:"Font", fontSerif:"Serif", fontSans:"Sans", fontDisplay:"Mono", fontCairo:"Cairo", fontAmiri:"Amiri",
      textSize:"Text size", textWeight:"Weight", textSpacing:"Letter spacing", textStroke:"Outline",
      textGlow:"Glow / shadow", textArc:"Arc curve", textY:"Vertical position", textAlign:"Alignment",
      alignLeft:"Left", alignCenter:"Center", alignRight:"Right",
      paletteLibrary:"Your palette library", savePalette:"Save palette",
      paletteNamePlaceholder:"Name this palette — e.g. Sunset vibes",
      savedEmpty:"Save the current colors with a name and they'll live here, ready to reapply.",
      toastPaletteSaved:"Palette saved to your library", toastPaletteApplied:"Saved palette applied",
      toastPaletteDeleted:"Saved palette deleted", myPalette:"My palette",
      editHistory:"Edit history", historyEmpty:"Your edits will be named here — undo, redo, or tap a state to jump to it.",
      currentState:"Now", toastRedo:"Redone",
      actPreset:"Preset", actRandom:"New seed", actSurprise:"Surprise me", actRestore:"Restored design",
      actRoll:"Earlier roll", actSeed:"Seed change", actImport:"Imported backup", actStyle:"Engine change",
      actPalette:"Palette change", actLayer:"Layer edit", actMesh:"Mesh edit", actText:"Text edit",
      actSize:"Size change", actEdit:"Edit",
      arcNote:"Arc curve bends Latin text; Arabic keeps its natural letter joining and shaping.",
      searchSizes:"Search devices & sizes\u2026", noSizes:"No device matches \u2014 clear the search or pick another category.",
      packCheckHint:"Tap a device to preview at its exact size. Tick the box to add it to the export pack below.",
      includeInPack:"Include {name} in export pack",
      exportPack:"Export pack (ZIP)", exportPackHint:"One design, every ticked size, one ZIP file \u2014 rendered at exact pixels in the format chosen above.",
      designName:"Design name", designNamePlaceholder:"e.g. Leonida Nights",
      filenameTemplate:"Filename template", filenameTokens:"Tokens: {name} {style} {seed} {size} {device} {format} \u2014 the extension is added for you.",
      filenamePreview:"Next file: ", packClear:"Clear ticks",
      packBtn:"Download pack ({n} sizes)", packBtnOne:"Download pack (1 size)", packBtnNone:"Tick a size above first",
      packCount:"{n} ticked", toastPackNone:"Tick at least one size in the device list first",
      toastPackDone:"Export pack saved \u2014 {n} sizes in one ZIP", toastPackFail:"Pack export hit a snag \u2014 try fewer or smaller sizes",
      queuePack:"Rendering pack", queueBatch:"Rendering batch", queueWebm:"Recording video",
      queueItem:"{label} \u00b7 {done}/{total}",
      animatedExport:"Animated export", animDuration:"Duration", animFps:"Frame rate",
      seconds:"{n}s", fpsUnit:"{n} fps", loopPerfect:"Loop-perfect",
      loopHint:"Loop-perfect quantizes the motion to whole cycles, so the last frame flows straight back into the first.",
      gifNote:"GIF isn't offered: encoding it well in the browser needs a large encoder and produces huge, banded files. WebM is smaller, smoother and loops cleanly \u2014 use that instead.",
      toastLoopOn:"Loop-perfect on \u2014 seamless repeats", toastLoopOff:"Loop-perfect off",
      daily:"Wallpaper of the day", dailyHint:"One design for everyone, seeded by the date — the same wallpaper greets every visitor today. Browse back through previous days, use it as-is, or remix it into your own.",
      dailyToday:"Today", dailyYesterday:"Yesterday", dailyDaysAgo:"{n} days ago",
      prevDay:"Previous day", nextDay:"Next day",
      useDaily:"Use today's design", useThisDay:"Use this design",
      downloadDaily:"Download it", remix:"Remix",
      streakStart:"Start a streak — use today's design, then come back tomorrow for a fresh one.",
      streakKeep:"{n}-day streak going — use today's design to keep it alive.",
      streakDone:"{n}-day streak — today's design is yours. See you tomorrow for the next one.",
      toastDaily:"Today's design is on your canvas", toastDailyPast:"That day's design is on your canvas",
      gallery:"Community gallery", galleryHint:"Twelve showcase designs, rendered live from their seeds. Tap one to load it, remix it into something yours, or download it at your chosen size and format.",
      byAuthor:"by {name}", toastGallery:"Gallery design loaded",
      collection:"My collection", collectionHint:"Your favorites and recent rolls in one place. Search by engine, palette or seed, remix any of them, or grab every favorite as one ZIP.",
      searchCollection:"Search your collection…", colAll:"All", colFav:"Favorites", colRecent:"Recent",
      favTag:"Favorite", recentTag:"Recent",
      bulkFavZip:"Download favorites ZIP ({n})", bulkFavOne:"Download favorites ZIP (1)", bulkFavNone:"No favorites yet",
      toastBulkNone:"Favorite a design first — then this packs them all into one ZIP",
      toastBulkDone:"Favorites saved — {n} designs in one ZIP", queueCollection:"Rendering favorites",
      collectionEmpty:"Nothing here yet — favorite a design you love or roll a few seeds, and they'll collect here.",
      collectionNoMatch:"No design matches — clear the search or pick another filter.",
      removeDesign:"Remove from collection", toastCollectionRemoved:"Removed from your collection",
      share:"Share", qrCode:"QR code", qrTitle:"Scan to open this design",
      qrHint:"Point a phone camera at the code — it opens this exact design in Wallora, ready to remix.",
      qrTooLong:"This design link is too long for a QR code — copy the link instead.",
      downloadQr:"Download QR PNG",
      shareText:"I made this wallpaper in Wallora — {style}, seed {seed}. Remix it:",
      remixBanner:"You're remixing a shared design — make it yours, or start fresh.",
      remixBannerNamed:"You're remixing “{name}” — make it yours, or start fresh.",
      remixSeedLine:"Original: {style} · seed {seed}",
      startFresh:"Start fresh", dismiss:"Dismiss",
      toastRemix:"Remix mode — the design is yours to change",
      toastFresh:"Fresh canvas — surprise design rolled",
      toastSurprise:"Surprise — {name}", toastWild:"Wild card — {name}",
      actDaily:"Daily design", actGallery:"Gallery design", actRemix:"Remix", actCollection:"Collection design",
      whatsNew:"What's new", whatsNewTitle:"What's new in Wallora 2.0",
      whatsNewIntro:"The polish & launch release — faster to open, easier for everyone to use, and ready to share.",
      whatsNewItems:["Faster first paint: gallery, batch, preset and engine thumbnails now render lazily as you scroll to them, and animation pauses when the preview is off-screen or the tab is hidden.",
        "Accessibility pass: visible focus rings everywhere, focus-trapped dialogs that return focus, keyboard-operable upload buttons, stronger contrast, bigger touch targets and full reduced-motion respect.",
        "A gentle first-visit guide (this panel included) so new visitors make their first wallpaper in three steps.",
        "Clearer feedback: loading states on heavy exports and honest error messages when a download or copy fails.",
        "Launch-ready sharing: structured data and complete social previews, so Wallora links unfurl beautifully everywhere.",
        "Final QA sweep across mobile, large fonts and Arabic RTL — every control checked, no dead buttons."],
      gotIt:"Got it",
      onboardTitle:"New here? Your first wallpaper takes three steps",
      onboardText:"Wallora draws everything locally in your browser — no uploads, no account. Start with today's design below, or roll your own:",
      onboardSteps:["Pick an engine and palette — or press Randomize / Surprise me.","Tune the sliders, layers, text and mesh until it feels yours.","Download at your exact device size, or share the design by link or QR."],
      toastDownloadFail:"Download hit a snag — try a smaller size or another format",
      toastCopyFail:"Copy didn't work here — your browser blocked it, try again or copy manually",
      galleryEmpty:"No showcase design in this category yet — try another filter.",
      keys:[["P","Roll colors"],["Space / R","New seed"],["S","Surprise me"],["D","Download"],["F","Favorite / unfavorite"],
            ["C","Copy share link"],["U or Ctrl+Z","Undo"],["Ctrl+Shift+Z","Redo"],["L","Switch language"],["T","Toggle theme"],
            ["A","Animate / pause"],["B","New batch of 9"],["G","Safe-area guides"],["?","This shortcuts panel"],["Esc","Close panel"]]},
  ar:{brand:"والورا", headline:'اصنع خلفية <em>تشبهك فعلًا.</em>',
      subtitle:"اضغط «فاجئني» ثم حمّل بمقاس شاشتك.",
      seed:"البذرة", randomize:"عشوائي", surprise:"فاجئني", download:"تحميل", copySettings:"نسخ الإعدادات",
      copyLink:"نسخ رابط التصميم", copyImage:"نسخ الصورة", favorite:"مفضّلة", undo:"تراجع", format:"الصيغة",
      customize:"تخصيص", presets:"تصاميم جاهزة", style:"الأسلوب", palette:"لوحة الألوان", tune:"اضبطها", size:"المقاس", seedGroup:"البذرة",
      width:"العرض (بكسل)", height:"الارتفاع (بكسل)", applyDims:"تطبيق المقاس المخصّص", applySeed:"تطبيق البذرة", copySeed:"نسخ البذرة",
      textOverlay:"نص فوق الخلفية", textPlaceholder:"نص اختياري — اسمك أو شعارك مثلًا",
      posTop:"أعلى", posCenter:"وسط", posBottom:"أسفل",
      seedHint:"نفس البذرة + نفس الإعدادات = نفس الخلفية دائمًا. الصق كود إعدادات أو رابطًا منسوخًا هنا لاستعادته.",
      favorites:"المفضّلة", favEmpty:"اضغط «مفضّلة» على تصميم يعجبك — سيبقى بانتظارك هنا حتى بعد إغلاق التبويب.",
      recent:"آخر المحاولات", recentEmpty:"ستظهر محاولاتك الأخيرة هنا — اضغط واحدة لاستعادتها.",
      remove:"إزالة", shortcuts:"الاختصارات", close:"إغلاق", skip:"تخطَّ إلى أدوات التحكم",
      footerNote:"لا رفع، لا تتبّع، لا خادم. كل بكسل يُرسم محليًا على لوحة رسم، والمفضّلة والسجل يعيشان في متصفحك فقط.",
      builtBy:"من صنع", portfolio:"معرض الأعمال", source:"المصدر على GitHub",
      dark:"داكن", light:"فاتح", themeAria:"تبديل الوضع الداكن",
      hint:'اضغط <kbd>Space</kbd> أو <kbd>R</kbd> لبذرة جديدة · <kbd>D</kbd> للتحميل · <kbd>F</kbd> للمفضّلة · <kbd>?</kbd> لكل الاختصارات',
      toastDownload:"تم الحفظ — تحقق من التحميلات", toastCopy:"نُسخت الإعدادات", toastSeed:"نُسخت البذرة",
      toastLink:"نُسخ الرابط — يفتح هذا التصميم بالضبط", toastImage:"نُسخت الصورة إلى الحافظة",
      toastImageFail:"نسخ الصورة غير متاح هنا — حمّلها بدلًا من ذلك",
      toastRestored:"استُعيد التصميم", toastRoll:"رجعنا لتلك المحاولة", toastBadCode:"الكود غير صالح — تحقق منه وحاول مجددًا",
      toastFav:"حُفظ في المفضّلة", toastUnfav:"أُزيل من المفضّلة", toastUndo:"تم التراجع",
      toastPreset:"طُبّق التصميم الجاهز", toastDims:"طُبّق المقاس المخصّص",
      custom:"مخصّصة", rendering:"جارٍ الرسم…",
      animate:"حرّكها", pause:"إيقاف", exportWebm:"فيديو WebM", lockPreview:"شاشة القفل", guides:"مناطق الأمان",
      guideClock:"منطقة الساعة", guideDock:"الأزرار السفلية",
      addStop:"إضافة لون", randomPalette:"لوحة عشوائية", extractImage:"من صورة",
      moveUp:"نقل اللون لأعلى", moveDown:"نقل اللون لأسفل", colorStop:"لون",
      photoMode:"وضع الصورة", uploadPhoto:"ارفع صورة", removePhoto:"إزالة", usePhotoColors:"خذ ألوانها",
      photoBlur:"التمويه", photoTint:"الصبغة", modeDuotone:"ثنائي اللون", modeOverlay:"تدرّج", modeClean:"نظيفة",
      photoNote:"صورتك لا تغادر جهازك أبدًا — تُعالج محليًا ولا تدخل في روابط المشاركة.",
      photoLoaded:"حُمّلت الصورة — اضبط التمويه والصبغة، أو اسرق ألوانها للوحة.",
      batch:"دفعة تنويعات", batchHint:"تسع نسخ من تصميمك الحالي — ست بذور جديدة وثلاث مفاجآت. اضغط واحدة لتحميلها، أو حمّل المجموعة كاملة.", batchStale:"تغيّر التصميم — نسخ جديدة من تصميمك الحالي في الطريق…",
      newBatch:"دفعة جديدة", downloadAll:"تحميل التسعة (ZIP)", loadVariation:"تحميل التنويعة", downloadOne:"تحميل هذه",
      library:"المكتبة والنسخ الاحتياطي", exportJson:"تصدير JSON", importJson:"استيراد JSON", installApp:"تثبيت التطبيق",
      installHint:"نصيحة: أضف والورا لشاشتك الرئيسية من قائمة المتصفح لاستوديو بملء الشاشة. تصدير JSON يحفظ تصميمك ومفضّلاتك وسجلّك.",
      clearHistory:"مسح السجل",
      toastBatch:"دفعة جديدة من 9 جاهزة", toastBatchDone:"حُفظت الدفعة — التسعة في ZIP واحد",
      toastPalette:"لوحة متناسقة جديدة", toastExtract:"استُخرجت اللوحة من الصورة",
      toastPhoto:"وضع الصورة مفعّل", toastPhotoOff:"أُزيلت الصورة",
      toastWebm:"حُفظت الخلفية المتحركة", toastWebmFail:"تسجيل WebM غير مدعوم في هذا المتصفح — جرّب Chrome أو Edge",
      toastRecording:"نسجّل خلفيتك المتحركة…",
      toastExport:"حُمّل ملف النسخ الاحتياطي", toastImport:"استُعيدت النسخة الاحتياطية", toastImportFail:"هذا الملف ليس نسخة احتياطية من والورا",
      toastInstall:"من قائمة المتصفح ← إضافة إلى الشاشة الرئيسية / تثبيت التطبيق",
      toastCleared:"مُسح السجل", toastAnimOn:"الحركة مفعّلة", toastAnimOff:"أُوقفت الحركة",
      toastMaxStops:"ستة ألوان هو الحد الأقصى", toastMinStops:"أبقِ لونين على الأقل",
      searchStyles:"ابحث في {n} محركًا…", catAll:"الكل", catNature:"طبيعة", catGeometric:"هندسي",
      catAbstract:"مجرّد", catNeon:"نيون", noStyles:"لا محرك يطابق — امسح البحث أو اختر فئة أخرى.",
      engineTune:"ضبط المحرك", resetParams:"إعادة", toastParamsReset:"أُعيدت منزلقات المحرك",
      exportQuality:"جودة التصدير", dither:"تنقيط", ss1:"1×", ss2:"2× فائق",
      qualityLine:"{dims} · {mp} ميغابكسل · {ss} · {dither} · {fmt}",
      qSs1:"رسم مباشر 1×", qSs2:"2× ثم تصغير للمقاس الدقيق", qSsCap:"2× محدود عند هذا المقاس — رسم مباشر",
      qDitherOn:"منقّط (بلا تدرّج متكسّر)", qDitherOff:"بلا تنقيط",
      toastDitherOn:"التنقيط مفعّل — تدرّجات أنعم", toastDitherOff:"التنقيط متوقف",
      toastSs:"ضُبطت العيّنة الفائقة — التصدير يبقى بالمقاس الدقيق",
      redo:"إعادة", layers:"طبقة فوقية", layerOn:"الطبقة مفعّلة", layerOff:"الطبقة متوقفة",
      layDots:"نقاط", layGrid:"شبكة", layDiag:"خطوط قطرية", layStar:"شبكة نجوم",
      layNoise:"ضجيج", layVignette:"أشكال إطار", layArches:"أقواس ناعمة",
      layerOpacity:"الشفافية", layerScale:"المقياس", layerBlend:"وضع المزج", layerColor:"لون من اللوحة",
      blendNormal:"عادي", blendMultiply:"ضرب", blendScreen:"شاشة", blendOverlay:"تراكب",
      mesh:"شبكة تدرّج", meshOn:"الشبكة مفعّلة", meshOff:"الشبكة متوقفة",
      meshHint:"التدرّج يستبدل فنّ المحرك بتوهّجات لونية ناعمة ممزوجة. فعّله ثم اسحب النقاط على المعاينة لتحريك مركز كل توهّج (أو ركّز على نقطة واستخدم الأسهم). اضغط نقطة لتحديدها ثم غيّر لونها أو حجمها. أوقف التدرّج ليعود فنّ المحرك.",
      addPoint:"إضافة نقطة", removePoint:"حذف نقطة", resetMesh:"إعادة النقاط",
      pointColor:"لون النقطة", pointRadius:"نصف قطر النقطة", meshPoint:"نقطة تدرّج",
      toastMeshOn:"خلفية شبكة التدرّج مفعّلة — اسحب النقاط", toastMeshOff:"أُوقفت شبكة التدرّج",
      toastMaxPoints:"ثماني نقاط هو الحد الأقصى", toastMinPoints:"أبقِ نقطتين على الأقل",
      textFont:"الخط", fontSerif:"سيريف", fontSans:"سانس", fontDisplay:"أحادي", fontCairo:"القاهرة", fontAmiri:"أميري",
      textSize:"حجم النص", textWeight:"الوزن", textSpacing:"تباعد الحروف", textStroke:"الحدود",
      textGlow:"التوهّج / الظل", textArc:"انحناء القوس", textY:"الموضع العمودي", textAlign:"المحاذاة",
      alignLeft:"يسار", alignCenter:"وسط", alignRight:"يمين",
      paletteLibrary:"مكتبة لوحاتك", savePalette:"حفظ اللوحة",
      paletteNamePlaceholder:"سمِّ هذه اللوحة — مثل: أجواء الغروب",
      savedEmpty:"احفظ الألوان الحالية باسم وستعيش هنا جاهزة لإعادة التطبيق.",
      toastPaletteSaved:"حُفظت اللوحة في مكتبتك", toastPaletteApplied:"طُبّقت اللوحة المحفوظة",
      toastPaletteDeleted:"حُذفت اللوحة المحفوظة", myPalette:"لوحتي",
      editHistory:"سجل التحرير", historyEmpty:"ستُسمّى تعديلاتك هنا — تراجع أو أعد أو اضغط حالة للقفز إليها.",
      currentState:"الآن", toastRedo:"تمت الإعادة",
      actPreset:"تصميم جاهز", actRandom:"بذرة جديدة", actSurprise:"فاجئني", actRestore:"استعادة تصميم",
      actRoll:"محاولة سابقة", actSeed:"تغيير البذرة", actImport:"استيراد نسخة", actStyle:"تغيير المحرك",
      actPalette:"تغيير اللوحة", actLayer:"تعديل الطبقة", actMesh:"تعديل الشبكة", actText:"تعديل النص",
      actSize:"تغيير المقاس", actEdit:"تعديل",
      arcNote:"انحناء القوس يثني النص اللاتيني؛ والعربية تحافظ على اتصال حروفها وتشكيلها الطبيعي.",
      searchSizes:"ابحث في الأجهزة والمقاسات\u2026", noSizes:"لا جهاز يطابق \u2014 امسح البحث أو اختر فئة أخرى.",
      packCheckHint:"اضغط جهازًا للمعاينة بمقاسه الدقيق، وعلّم المربع لإضافته لحزمة التصدير بالأسفل.",
      includeInPack:"ضمّن {name} في حزمة التصدير",
      exportPack:"حزمة التصدير (ZIP)", exportPackHint:"تصميم واحد، كل المقاسات المعلّمة، ملف ZIP واحد \u2014 يُرسم بالبكسل الدقيق وبالصيغة المختارة أعلاه.",
      designName:"اسم التصميم", designNamePlaceholder:"مثل: ليالي ليونيدا",
      filenameTemplate:"قالب اسم الملف", filenameTokens:"الرموز: {name} {style} {seed} {size} {device} {format} \u2014 والامتداد يُضاف تلقائيًا.",
      filenamePreview:"الملف التالي: ", packClear:"مسح التعليم",
      packBtn:"تحميل الحزمة ({n} مقاسات)", packBtnOne:"تحميل الحزمة (مقاس واحد)", packBtnNone:"علّم مقاسًا بالأعلى أولًا",
      packCount:"{n} معلّمة", toastPackNone:"علّم مقاسًا واحدًا على الأقل في قائمة الأجهزة أولًا",
      toastPackDone:"حُفظت حزمة التصدير \u2014 {n} مقاسات في ZIP واحد", toastPackFail:"تعثّر تصدير الحزمة \u2014 جرّب مقاسات أقل أو أصغر",
      queuePack:"رسم الحزمة", queueBatch:"رسم الدفعة", queueWebm:"تسجيل الفيديو",
      queueItem:"{label} \u00b7 {done}/{total}",
      animatedExport:"تصدير متحرك", animDuration:"المدة", animFps:"معدل الإطارات",
      seconds:"{n} ث", fpsUnit:"{n} إطار/ث", loopPerfect:"حلقة مثالية",
      loopHint:"الحلقة المثالية تضبط الحركة على دورات كاملة، فينساب آخر إطار عائدًا إلى الأول بلا قفزة.",
      gifNote:"GIF غير متاح: ترميزه جيدًا داخل المتصفح يحتاج مرمّزًا كبيرًا وينتج ملفات ضخمة متكسّرة الألوان. WebM أصغر وأنعم ويتكرر بنظافة \u2014 استخدمه بدلًا منه.",
      toastLoopOn:"الحلقة المثالية مفعّلة \u2014 تكرار سلس", toastLoopOff:"أُوقفت الحلقة المثالية",
      daily:"خلفية اليوم", dailyHint:"تصميم واحد للجميع، بذرته هي التاريخ — نفس الخلفية تستقبل كل زائر اليوم. تصفّح الأيام السابقة، أو استخدمه كما هو، أو أعد مزجه ليصبح تصميمك.",
      dailyToday:"اليوم", dailyYesterday:"أمس", dailyDaysAgo:"قبل {n} أيام",
      prevDay:"اليوم السابق", nextDay:"اليوم التالي",
      useDaily:"استخدم تصميم اليوم", useThisDay:"استخدم هذا التصميم",
      downloadDaily:"حمّله", remix:"أعد المزج",
      streakStart:"ابدأ سلسلة — استخدم تصميم اليوم، وعد غدًا لتصميم جديد.",
      streakKeep:"سلسلة من {n} أيام مستمرة — استخدم تصميم اليوم لتحافظ عليها.",
      streakDone:"سلسلة من {n} أيام — تصميم اليوم صار لك. نراك غدًا مع التصميم التالي.",
      toastDaily:"تصميم اليوم على لوحتك الآن", toastDailyPast:"تصميم ذلك اليوم على لوحتك الآن",
      gallery:"معرض المجتمع", galleryHint:"اثنا عشر تصميمًا مميزًا تُرسم مباشرة من بذورها. اضغط واحدًا لتحميله، أو أعد مزجه ليصبح لك، أو حمّله بالمقاس والصيغة اللذين اخترتهما.",
      byAuthor:"من {name}", toastGallery:"حُمّل تصميم المعرض",
      collection:"مجموعتي", collectionHint:"مفضّلاتك ومحاولاتك الأخيرة في مكان واحد. ابحث بالمحرك أو اللوحة أو البذرة، وأعد مزج أي منها، أو خذ كل المفضّلات في ZIP واحد.",
      searchCollection:"ابحث في مجموعتك…", colAll:"الكل", colFav:"المفضّلة", colRecent:"الأخيرة",
      favTag:"مفضّلة", recentTag:"أخيرة",
      bulkFavZip:"تحميل المفضّلات ZIP ({n})", bulkFavOne:"تحميل المفضّلات ZIP (1)", bulkFavNone:"لا مفضّلات بعد",
      toastBulkNone:"فضّل تصميمًا أولًا — ثم يجمعها هذا الزر كلها في ZIP واحد",
      toastBulkDone:"حُفظت المفضّلات — {n} تصاميم في ZIP واحد", queueCollection:"رسم المفضّلات",
      collectionEmpty:"لا شيء هنا بعد — فضّل تصميمًا يعجبك أو جرّب بضع بذور، وستتجمع هنا.",
      collectionNoMatch:"لا تصميم يطابق — امسح البحث أو اختر مرشّحًا آخر.",
      removeDesign:"إزالة من المجموعة", toastCollectionRemoved:"أُزيل من مجموعتك",
      share:"شارك", qrCode:"رمز QR", qrTitle:"امسح لفتح هذا التصميم",
      qrHint:"وجّه كاميرا هاتفك إلى الرمز — سيفتح هذا التصميم بالضبط في والورا، جاهزًا لإعادة المزج.",
      qrTooLong:"رابط هذا التصميم أطول من أن يسعه رمز QR — انسخ الرابط بدلًا من ذلك.",
      downloadQr:"تحميل QR بصيغة PNG",
      shareText:"صنعت هذه الخلفية في والورا — {style}، البذرة {seed}. أعد مزجها:",
      remixBanner:"أنت تعيد مزج تصميم مشترك — اجعله لك، أو ابدأ من جديد.",
      remixBannerNamed:"أنت تعيد مزج «{name}» — اجعله لك، أو ابدأ من جديد.",
      remixSeedLine:"الأصلي: {style} · البذرة {seed}",
      startFresh:"ابدأ من جديد", dismiss:"إغلاق",
      toastRemix:"وضع إعادة المزج — التصميم لك لتغيّره",
      toastFresh:"لوحة جديدة — تصميم مفاجئ جاهز",
      toastSurprise:"مفاجأة — {name}", toastWild:"ورقة جامحة — {name}",
      actDaily:"تصميم اليوم", actGallery:"تصميم المعرض", actRemix:"إعادة مزج", actCollection:"تصميم من المجموعة",
      whatsNew:"ما الجديد", whatsNewTitle:"ما الجديد في والورا 2.0",
      whatsNewIntro:"إصدار الصقل والإطلاق — أسرع في الفتح، وأسهل للجميع، وجاهز للمشاركة.",
      whatsNewItems:["رسم أول أسرع: مصغّرات المعرض والدفعات والتصاميم الجاهزة والمحركات تُرسم الآن عند التمرير إليها، والحركة تتوقف عندما تخرج المعاينة عن الشاشة أو يُخفى التبويب.",
        "مراجعة إمكانية وصول: حلقات تركيز واضحة في كل مكان، وحوارات تحبس التركيز وتعيده، وأزرار رفع تعمل بلوحة المفاتيح، وتباين أقوى، وأهداف لمس أكبر، واحترام كامل لتقليل الحركة.",
        "دليل لطيف للزيارة الأولى (وهذه اللوحة جزء منه) ليصنع الزائر الجديد أول خلفية في ثلاث خطوات.",
        "تغذية راجعة أوضح: حالات تحميل عند التصدير الثقيل ورسائل خطأ صادقة عندما يفشل تحميل أو نسخ.",
        "مشاركة جاهزة للإطلاق: بيانات منظمة ومعاينات اجتماعية كاملة، لتظهر روابط والورا بأبهى صورة في كل مكان.",
        "مراجعة جودة أخيرة على الجوال والخطوط الكبيرة والعربية RTL — كل زر مُختبَر، ولا أزرار ميتة."],
      gotIt:"فهمت",
      onboardTitle:"جديد هنا؟ أول خلفية لك في ثلاث خطوات",
      onboardText:"والورا ترسم كل شيء محليًا داخل متصفحك — بلا رفع وبلا حساب. ابدأ بتصميم اليوم بالأسفل، أو اصنع تصميمك:",
      onboardSteps:["اختر محركًا ولوحة ألوان — أو اضغط «عشوائي» / «فاجئني».","اضبط المنزلقات والطبقات والنص والشبكة حتى تشبهك.","حمّل بمقاس جهازك الدقيق، أو شارك التصميم برابط أو رمز QR."],
      toastDownloadFail:"تعثّر التحميل — جرّب مقاسًا أصغر أو صيغة أخرى",
      toastCopyFail:"لم يعمل النسخ هنا — متصفحك منعه، حاول مجددًا أو انسخ يدويًا",
      galleryEmpty:"لا تصميم في هذه الفئة بعد — جرّب مرشّحًا آخر.",
      keys:[["P","ألوان جديدة"],["Space / R","بذرة جديدة"],["S","فاجئني"],["D","تحميل"],["F","مفضّلة / إلغاء"],
            ["C","نسخ رابط المشاركة"],["U أو Ctrl+Z","تراجع"],["Ctrl+Shift+Z","إعادة"],["L","تبديل اللغة"],["T","تبديل المظهر"],
            ["A","حركة / إيقاف"],["B","دفعة جديدة من 9"],["G","مناطق الأمان"],["?","لوحة الاختصارات هذه"],["Esc","إغلاق اللوحة"]]}
};
var SEED_WORDS = ["PALM","LEONIDA","NEON","DUNE","ORBIT","VELVET","MIRAGE","SOLAR","LUNAR","EMBER","TIDE","OASIS","PRISM","ECHO","ZEPHYR","NOOR","ATLAS","COMET","SAHRA","WAVE"];

/* ============================== state + persistence ============================== */
var state = {
  style:"vice", palette:"vice",
  custom:["#1a0533","#ff2e88","#ff7a18","#ffd166"],
  seed:"LEONIDA-4821",
  complexity:60, glow:65, grain:9, vignette:34,
  size:"phone", customW:1600, customH:1200,
  format:"png", text:"", textPos:"bottom",
  photoOn:false, photoMode:"duotone", photoBlur:0, photoTint:55,
  lockPreview:false, guides:false,
  engineParams:{}, exportSS:1, dither:true,
  layer:{on:false,type:"dots",opacity:38,scale:50,blend:"screen",colorIdx:3},
  textStyle:{font:"serif",size:100,weight:600,spacing:0,stroke:0,glow:35,arc:0,y:87,align:"center"},
  mesh:{on:false,points:[
    {x:.22,y:.24,c:"#ff2e88",r:72},{x:.82,y:.30,c:"#ff7a18",r:66},
    {x:.30,y:.82,c:"#7c4dff",r:78},{x:.85,y:.85,c:"#ffd166",r:54}]}
};
var styleFilter="all", styleQuery="", styleThumbCache={};
var sizeFilter="all", sizeQuery="";
/* Phase 5 export preferences: personal, persisted locally, not in share links */
var packSel=["iphone16pro","story","desktop"];
var designName="", filenameTemplate="wallora-{name}-{seed}-{size}";
var animDuration=4, animFps=30, animLoop=true;
var lang = "en";
var rollHistory = [], favorites = [], undoStack = [], redoStack = [], savedPalettes = [];
var currentName="actEdit", meshSel=0;
var onboarded=false, seenVersion="", onboardVisible=false;

function storeGet(){
  try{ var raw = window.localStorage.getItem(STORE_KEY); return raw ? JSON.parse(raw) : null; }
  catch(e){ return null; }
}
var persistTimer = null;
function persist(){
  clearTimeout(persistTimer);
  persistTimer = setTimeout(function(){
    try{
      window.localStorage.setItem(STORE_KEY, JSON.stringify({
        lang:lang, theme:currentTheme(), format:state.format,
        favorites:favorites.slice(0,24), history:rollHistory.slice(0,10), savedPalettes:savedPalettes.slice(0,30),
        packSel:packSel, designName:designName, filenameTemplate:filenameTemplate,
        animDuration:animDuration, animFps:animFps, animLoop:animLoop,
        dailyStreak:dailyStreak, onboarded:onboarded, seenVersion:seenVersion
      }));
    }catch(e){ /* storage unavailable (private mode / sandbox): session-only */ }
  }, 250);
}

function $(id){return document.getElementById(id)}
function t(k){var v=I18N[lang][k];return k==="searchStyles"?v.replace("{n}",STYLES.length):v}
function styleObj(id){return STYLES.filter(function(s){return s.id===id})[0]}
function paletteObj(id){return PALETTES.filter(function(p){return p.id===id})[0]}

/* ---------- Phase 7: performance + feedback helpers ---------- */
var prefersReducedMotion=!!(window.matchMedia&&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches);
function scrollBehavior(){ return prefersReducedMotion?"auto":"smooth"; }
function debounce(fn,wait){
  var timer=null;
  return function(){
    var self=this, args=arguments;
    clearTimeout(timer);
    timer=setTimeout(function(){ fn.apply(self,args); },wait||140);
  };
}
function setBusy(el,on){
  if(!el)return;
  if(on)el.setAttribute("aria-busy","true"); else el.removeAttribute("aria-busy");
}
/* Lazy thumbnails: heavy canvas renders wait until the card is near the
   viewport. At init this defers the 12 gallery + 9 batch renders (and any
   off-screen preset/engine thumbs) instead of painting ~45 canvases up front. */
var lazyObserver=null;

/* ---- v2.3 smoothness ---- */
var lastScrollAt=0,thumbQ=[],thumbBusy=false;
document.addEventListener("scroll",function(){lastScrollAt=Date.now()},{passive:true,capture:true});
/* one thumbnail per task, and none while a scroll is in progress */
function pumpThumbs(){if(thumbBusy||!thumbQ.length)return;thumbBusy=true;
  setTimeout(function(){thumbBusy=false;if(Date.now()-lastScrollAt>150)thumbQ.shift()();pumpThumbs()},Date.now()-lastScrollAt>150?16:160)}
function lazyRender(el,draw){
  el.classList.add("lazy-thumb");
  function run(){ thumbQ.push(paint); pumpThumbs(); }
  function paint(){
    try{ draw(); }catch(e){ /* a failed thumb must never break the grid */ }
    el.classList.add("thumb-ready");
  }
  if(!("IntersectionObserver" in window)){ run(); return; }
  if(!lazyObserver){
    lazyObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        var target=entry.target;
        if(entry.isIntersecting){
          lazyObserver.unobserve(target);
          if(target._lazyDraw){ var fn=target._lazyDraw; target._lazyDraw=null; fn(); }
        }else if(!target.isConnected){
          lazyObserver.unobserve(target); target._lazyDraw=null;
        }
      });
    },{rootMargin:"400px 0px"});
  }
  el._lazyDraw=run;
  lazyObserver.observe(el);
  /* No idle fallback: off-screen thumbs stay unrendered until scrolled
     near (perf). IntersectionObserver fires immediately for on-screen
     cards, so visible placeholders never stay blank. */
}
function sizeObj(id){
  if(id==="custom") return {id:"custom",cat:"custom",en:"Custom",ar:"\u0645\u062e\u0635\u0651\u0635",w:state.customW, h:state.customH, ratio:""};
  return SIZES.filter(function(s){return s.id===id})[0];
}
function colors(){
  if(state.palette==="custom"){
    var c=state.custom.slice();
    while(c.length<4)c.push(mix(c[c.length-1],"#ffffff",.35));
    if(c.length<5)c.push(mix(c[3],"#ffffff",.55));
    return c.slice(0,5);
  }
  return paletteObj(state.palette).colors.slice();
}
function clone(o){return JSON.parse(JSON.stringify(o))}

/* ============================== color + rng helpers ============================== */
function hexRgb(hex){
  hex = String(hex).replace("#","");
  if(hex.length===3) hex = hex.split("").map(function(c){return c+c}).join("");
  var n = parseInt(hex,16);
  return [n>>16&255, n>>8&255, n&255];
}
function rgba(hex,a){var c=hexRgb(hex);return "rgba("+c[0]+","+c[1]+","+c[2]+","+a+")"}
function mix(h1,h2,f){
  var a=hexRgb(h1),b=hexRgb(h2);
  var c=a.map(function(v,i){return Math.round(v+(b[i]-v)*f)});
  return "#"+c.map(function(v){return v.toString(16).padStart(2,"0")}).join("");
}
function hashSeed(str){
  var h1=0xdeadbeef, h2=0x41c6ce57;
  for(var i=0;i<str.length;i++){
    var ch=str.charCodeAt(i);
    h1=Math.imul(h1^ch,2654435761); h2=Math.imul(h2^ch,1597334677);
  }
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
  h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  return (h2>>>0)*4294967296+(h1>>>0);
}
function makeRng(seedStr){
  var a = hashSeed(seedStr) % 4294967296;
  return function(){
    a|=0; a=a+0x6D2B79F5|0;
    var x=Math.imul(a^a>>>15,1|a);
    x=x+Math.imul(x^x>>>7,61|x)^x;
    return ((x^x>>>14)>>>0)/4294967296;
  };
}
function rr(rng,min,max){return min+rng()*(max-min)}
function pick(rng,arr){return arr[Math.floor(rng()*arr.length)]}
function clampNum(v,fallback,min,max){
  var n=Number(v);
  return isNaN(n)?fallback:Math.max(min,Math.min(max,Math.round(n)));
}

function ep(p,i){ /* per-engine param 0..100, default 50 */
  var arr=p&&p.engineParams?p.engineParams[p.style]:null;
  var v=arr?Number(arr[i]):NaN;
  return isNaN(v)?50:Math.max(0,Math.min(100,v));
}
function pf(p,i,min,max){ return min+(ep(p,i)/100)*(max-min); }
function ensureState(){
  /* Sanitize IN PLACE, preserving object identity. ensureState runs on
     every render/settingsCode call; replacing state.mesh.points (etc.)
     with clones orphaned closures captured by drag/key handlers, so mesh
     dragging mutated a dead object and the wallpaper never moved. */
  if(!state.engineParams||typeof state.engineParams!=="object"||Array.isArray(state.engineParams))state.engineParams={};
  STYLES.forEach(function(st){
    var defs=ENGINE_PARAMS[st.id]||[];
    var arr=Array.isArray(state.engineParams[st.id])?state.engineParams[st.id]:[];
    arr.length=defs.length;
    for(var i=0;i<defs.length;i++)arr[i]=clampNum(arr[i],50,0,100);
    state.engineParams[st.id]=arr;
  });
  if(state.exportSS!==2)state.exportSS=1;
  state.dither=state.dither!==false;
  /* Phase 4 creation tools: sanitize layer / text style / mesh */
  if(!state.layer||typeof state.layer!=="object")state.layer={};
  var L=state.layer;
  L.on=!!L.on;
  if(["dots","grid","diag","star","noise","frame","arches"].indexOf(L.type)<0)L.type="dots";
  L.opacity=clampNum(L.opacity,38,0,100); L.scale=clampNum(L.scale,50,0,100);
  if(["normal","multiply","screen","overlay"].indexOf(L.blend)<0)L.blend="screen";
  L.colorIdx=clampNum(L.colorIdx,3,0,4);
  if(!state.textStyle||typeof state.textStyle!=="object")state.textStyle={};
  var T=state.textStyle;
  var legacyY=state.textPos==="top"?13:(state.textPos==="center"?50:87);
  if(["serif","sans","display","cairo","amiri"].indexOf(T.font)<0)T.font="serif";
  T.size=clampNum(T.size,100,40,220);
  if([400,600,800].indexOf(Number(T.weight))<0)T.weight=600; else T.weight=Number(T.weight);
  T.spacing=clampNum(T.spacing,0,0,40); T.stroke=clampNum(T.stroke,0,0,100);
  T.glow=clampNum(T.glow,35,0,100); T.arc=clampNum(T.arc,0,-70,70);
  T.y=clampNum(T.y,legacyY,4,96);
  if(["left","center","right"].indexOf(T.align)<0)T.align="center";
  if(!state.mesh||typeof state.mesh!=="object")state.mesh={on:false,points:[]};
  var M=state.mesh;
  M.on=!!M.on;
  if(!Array.isArray(M.points))M.points=[];
  for(var j=M.points.length-1;j>=0;j--)
    if(!M.points[j]||typeof M.points[j]!=="object")M.points.splice(j,1);
  if(M.points.length>8)M.points.length=8;
  M.points.forEach(function(pt){
    pt.x=Math.max(0,Math.min(1,Number(pt.x)||0));
    pt.y=Math.max(0,Math.min(1,Number(pt.y)||0));
    if(!/^#[0-9a-fA-F]{6}$/.test(pt.c||""))pt.c="#ff2e88";
    pt.r=clampNum(pt.r,66,18,130);
  });
  if(M.points.length<2)M.points=[{x:.22,y:.24,c:"#ff2e88",r:72},{x:.82,y:.30,c:"#ff7a18",r:66},
                       {x:.30,y:.82,c:"#7c4dff",r:78},{x:.85,y:.85,c:"#ffd166",r:54}];
  if(meshSel>=M.points.length)meshSel=M.points.length-1;
  if(meshSel<0)meshSel=0;
}
/* ============================== drawing primitives ============================== */
function bgGradient(ctx,w,h,c){
  var g=ctx.createLinearGradient(0,0,w*.35,h);
  g.addColorStop(0,mix(c[0],c[1],.28));
  g.addColorStop(.55,c[0]);
  g.addColorStop(1,mix(c[0],"#000000",.45));
  ctx.fillStyle=g; ctx.fillRect(0,0,w,h);
}
function blob(ctx,x,y,r,color,alpha){
  var g=ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,rgba(color,alpha));
  g.addColorStop(.55,rgba(color,alpha*.38));
  g.addColorStop(1,rgba(color,0));
  ctx.fillStyle=g;
  ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
}
function stars(ctx,w,h,rng,count,maxY,alphaMax){
  for(var i=0;i<count;i++){
    var x=rng()*w, y=rng()*h*maxY, r=rr(rng,.6,2.1)*(Math.min(w,h)/900+.4);
    ctx.fillStyle="rgba(255,255,255,"+rr(rng,.15,alphaMax).toFixed(2)+")";
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
    if(rng()>.93){
      ctx.strokeStyle="rgba(255,255,255,.5)"; ctx.lineWidth=Math.max(1,r*.5);
      var s=r*5;
      ctx.beginPath();
      ctx.moveTo(x-s,y); ctx.lineTo(x+s,y); ctx.moveTo(x,y-s); ctx.lineTo(x,y+s);
      ctx.stroke();
    }
  }
}
function birds(ctx,w,h,rng,count,color){
  var min=Math.min(w,h);
  ctx.strokeStyle=color;
  ctx.lineWidth=Math.max(1.4,min*.003); ctx.lineCap="round";
  for(var b=0;b<count;b++){
    var bx=w*rr(rng,.12,.88), by=h*rr(rng,.1,.3), bs=min*rr(rng,.012,.022);
    ctx.beginPath();
    ctx.moveTo(bx-bs,by); ctx.quadraticCurveTo(bx-bs*.4,by-bs*.8,bx,by);
    ctx.quadraticCurveTo(bx+bs*.4,by-bs*.8,bx+bs,by);
    ctx.stroke();
  }
}
function palm(ctx,x,y,scale,flip,color,alpha){
  ctx.save();
  ctx.translate(x,y); ctx.scale(flip*scale,scale);
  ctx.strokeStyle=rgba(color,alpha); ctx.lineCap="round";
  ctx.lineWidth=7;
  ctx.beginPath(); ctx.moveTo(0,0);
  ctx.quadraticCurveTo(14,-70,34,-128); ctx.stroke();
  ctx.lineWidth=4.5;
  var angles=[-2.75,-2.25,-1.75,-1.25,-.7,-.2,.35];
  for(var i=0;i<angles.length;i++){
    var a=angles[i], len=64+((i*37)%26);
    var ex=34+Math.cos(a)*len, ey=-128+Math.sin(a)*len*.62+len*.34;
    ctx.beginPath(); ctx.moveTo(34,-128);
    ctx.quadraticCurveTo(34+Math.cos(a)*len*.62,-128+Math.sin(a)*len*.62-16,ex,ey);
    ctx.stroke();
  }
  ctx.fillStyle=rgba(color,alpha);
  ctx.beginPath(); ctx.arc(28,-120,6,0,Math.PI*2); ctx.arc(41,-118,5,0,Math.PI*2); ctx.fill();
  ctx.restore();
}
function star8Path(ctx,x,y,r,rot){
  ctx.beginPath();
  for(var i=0;i<16;i++){
    var rad=(i%2===0)?r:r*.62;
    var a=rot+i*Math.PI/8;
    var px=x+Math.cos(a)*rad, py=y+Math.sin(a)*rad;
    if(i===0)ctx.moveTo(px,py); else ctx.lineTo(px,py);
  }
  ctx.closePath();
}

/* ============================== the sixteen engines ============================== */
function drawVice(ctx,w,h,rng,c,p){
  var horizon=h*.68, min=Math.min(w,h);
  var sky=ctx.createLinearGradient(0,0,0,horizon);
  sky.addColorStop(0,mix(c[0],"#000000",.25));
  sky.addColorStop(.42,mix(c[0],c[1],.55));
  sky.addColorStop(.74,c[1]);
  sky.addColorStop(1,c[2]);
  ctx.fillStyle=sky; ctx.fillRect(0,0,w,horizon+2);
  stars(ctx,w,h,rng,Math.round(30+p.complexity*1.4),.34,.85);
  var sx=w*.5, sy=h*.47, sr=min*pf(p,0,.15,.40);
  ctx.save();
  ctx.shadowColor=rgba(c[2],.9); ctx.shadowBlur=p.glow*.9*(min/700);
  var sg=ctx.createLinearGradient(0,sy-sr,0,sy+sr);
  sg.addColorStop(0,c[3]); sg.addColorStop(.55,c[2]); sg.addColorStop(1,c[1]);
  ctx.fillStyle=sg;
  ctx.beginPath(); ctx.arc(sx,sy,sr,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.arc(sx,sy,sr,0,Math.PI*2); ctx.clip();
  var slits=5+Math.round(p.complexity/16);
  for(var i=0;i<slits;i++){
    var yy=sy+sr*.08+i*(sr*.92/slits);
    ctx.fillStyle=rgba(mix(c[0],c[1],.5),.92);
    ctx.fillRect(sx-sr,yy,sr*2,sr*.018+i*sr*.016);
  }
  ctx.restore();
  [ {y:.60,col:mix(c[0],c[1],.38),amp:.05}, {y:.655,col:mix(c[0],"#000000",.35),amp:.035} ].forEach(function(layer){
    ctx.fillStyle=layer.col;
    ctx.beginPath(); ctx.moveTo(0,horizon+2);
    var steps=9+Math.round(p.complexity/9);
    for(var i=0;i<=steps;i++) ctx.lineTo(w*i/steps, h*layer.y - rng()*h*layer.amp - h*.008);
    ctx.lineTo(w,horizon+2); ctx.closePath(); ctx.fill();
  });
  var ground=ctx.createLinearGradient(0,horizon,0,h);
  ground.addColorStop(0,mix(c[0],c[1],.22));
  ground.addColorStop(1,mix(c[0],"#000000",.6));
  ctx.fillStyle=ground; ctx.fillRect(0,horizon,w,h-horizon);
  ctx.save();
  ctx.strokeStyle=rgba(c[1],.75); ctx.lineWidth=Math.max(1.2,min*.0022);
  ctx.shadowColor=rgba(c[1],.95); ctx.shadowBlur=p.glow*.45*(min/700);
  var vLines=Math.round(pf(p,1,6,30)+p.complexity/12);
  for(var i2=-vLines;i2<=vLines;i2++){
    ctx.beginPath();
    ctx.moveTo(w*.5+i2*w*.018,horizon);
    ctx.lineTo(w*.5+i2*w*.16,h);
    ctx.stroke();
  }
  var hLines=Math.round(pf(p,1,5,20));
  for(var j=1;j<=hLines;j++){
    var f=j/hLines, yy2=horizon+(h-horizon)*f*f;
    ctx.beginPath(); ctx.moveTo(0,yy2); ctx.lineTo(w,yy2); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle=rgba(c[3],.9);
  ctx.fillRect(0,horizon-1.5,w,3);
  var palms=Math.round(pf(p,2,0,8));
  for(var k=0;k<palms;k++){
    var left=k%2===0;
    palm(ctx,left?w*rr(rng,.02,.16):w*rr(rng,.84,.99),h*rr(rng,.86,1.02),
         (min/620)*rr(rng,.85,1.5),left?1:-1,mix(c[0],"#000000",.72),.96);
  }
  birds(ctx,w,h,rng,2+Math.round(rng()*4),rgba(mix(c[0],"#000000",.5),.8));
}

function drawAurora(ctx,w,h,rng,c,p){
  bgGradient(ctx,w,h,c);
  var min=Math.min(w,h);
  ctx.globalCompositeOperation="screen";
  var blobs=Math.round(pf(p,2,2,20)+p.complexity/14);
  for(var i=0;i<blobs;i++)
    blob(ctx,rng()*w,rng()*h,min*rr(rng,.35,.85),pick(rng,[c[1],c[2],c[3]]),.24+p.glow/300);
  var ribbons=Math.max(1,Math.round(pf(p,0,1,10)));
  for(var r=0;r<ribbons;r++){
    var baseY=h*(.18+.64*(r/Math.max(1,ribbons-1)))+rr(rng,-h*.05,h*.05);
    var amp=min*rr(rng,.06,.15), phase=rng()*Math.PI*2, freq=rr(rng,.55,1.15);
    var grad=ctx.createLinearGradient(0,0,w,0);
    grad.addColorStop(0,rgba(c[1],0));
    grad.addColorStop(.3,rgba(pick(rng,[c[1],c[2]]),.55+p.glow/260));
    grad.addColorStop(.65,rgba(c[3],.5+p.glow/300));
    grad.addColorStop(1,rgba(c[2],0));
    ctx.strokeStyle=grad;
    ctx.lineWidth=min*rr(rng,.028,.062)*pf(p,1,.35,2.1);
    ctx.lineCap="round";
    ctx.shadowColor=rgba(c[1],.8); ctx.shadowBlur=p.glow*.8*(min/700);
    ctx.beginPath();
    for(var x=-w*.05;x<=w*1.05;x+=w/60){
      var y=baseY+Math.sin(x/w*Math.PI*2*freq+phase)*amp;
      if(x<0)ctx.moveTo(x,y); else ctx.lineTo(x,y);
    }
    ctx.stroke();
  }
  ctx.shadowBlur=0;
  ctx.globalCompositeOperation="source-over";
  stars(ctx,w,h,rng,Math.round(20+p.complexity),.9,.7);
}

function drawIslamic(ctx,w,h,rng,c,p){
  bgGradient(ctx,w,h,c);
  var min=Math.min(w,h);
  ctx.globalCompositeOperation="screen";
  blob(ctx,w/2,h/2,min*.75,c[1],.30+p.glow/300);
  ctx.globalCompositeOperation="source-over";
  var cols=Math.max(2,Math.round(pf(p,0,2,9)));
  var tile=Math.max(w,h)/cols;
  var rows=Math.ceil(h/tile)+1, colCount=Math.ceil(w/tile)+1;
  var rot=rng()*Math.PI/8;
  for(var gy=-1;gy<rows;gy++){
    for(var gx=-1;gx<colCount;gx++){
      var cx=gx*tile+tile/2, cy=gy*tile+tile/2;
      var alt=((gx+gy)%2+2)%2===0;
      var lineCol=alt?c[3]:c[2];
      ctx.strokeStyle=rgba(lineCol,Math.min(1,.18+ep(p,2)/130+p.glow/400));
      ctx.lineWidth=Math.max(1.2,tile*.016);
      ctx.shadowColor=rgba(lineCol,.65); ctx.shadowBlur=p.glow*.22*(min/700);
      star8Path(ctx,cx,cy,tile*.46,rot); ctx.stroke();
      star8Path(ctx,cx,cy,tile*.30,rot+Math.PI/8);
      ctx.strokeStyle=rgba(alt?c[2]:c[3],.42); ctx.stroke();
      ctx.shadowBlur=0;
      ctx.beginPath(); ctx.arc(cx,cy,tile*.13,0,Math.PI*2);
      ctx.fillStyle=rgba(alt?c[1]:c[3],.30); ctx.fill();
      ctx.strokeStyle=rgba(c[4],.5); ctx.stroke();
      ctx.save();
      ctx.translate(gx*tile,gy*tile); ctx.rotate(Math.PI/4);
      ctx.fillStyle=rgba(c[3],.55);
      var d=tile*.055;
      ctx.fillRect(-d,-d,d*2,d*2);
      ctx.restore();
    }
  }
  var mr=min*pf(p,1,.12,.46);
  ctx.save();
  ctx.shadowColor=rgba(c[3],.9); ctx.shadowBlur=p.glow*.7*(min/700);
  star8Path(ctx,w/2,h/2,mr,rot);
  ctx.fillStyle=rgba(c[0],.72); ctx.fill();
  ctx.strokeStyle=rgba(c[3],.95); ctx.lineWidth=Math.max(2,min*.006); ctx.stroke();
  star8Path(ctx,w/2,h/2,mr*.78,rot+Math.PI/8);
  ctx.strokeStyle=rgba(c[2],.9); ctx.stroke();
  star8Path(ctx,w/2,h/2,mr*.52,rot);
  ctx.fillStyle=rgba(c[1],.5); ctx.fill();
  ctx.strokeStyle=rgba(c[3],.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(w/2,h/2,mr*.24,0,Math.PI*2);
  ctx.fillStyle=rgba(c[3],.92); ctx.fill();
  ctx.strokeStyle=rgba(c[4],.8); ctx.stroke();
  ctx.restore();
}

function drawWaves(ctx,w,h,rng,c,p){
  bgGradient(ctx,w,h,c);
  var min=Math.min(w,h);
  stars(ctx,w,h,rng,Math.round(25+p.complexity*1.2),.42,.85);
  var mx=w*rr(rng,.68,.84), my=h*rr(rng,.13,.22), mr=min*pf(p,2,.04,.16);
  ctx.save();
  ctx.shadowColor=rgba(c[4],.95); ctx.shadowBlur=p.glow*.9*(min/700);
  ctx.fillStyle=c[4];
  ctx.beginPath(); ctx.arc(mx,my,mr,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.fillStyle=rgba(c[0],.16);
  [[-.3,-.15,.2],[.25,.3,.15],[.05,-.42,.12]].forEach(function(cr){
    ctx.beginPath(); ctx.arc(mx+cr[0]*mr,my+cr[1]*mr,cr[2]*mr,0,Math.PI*2); ctx.fill();
  });
  ctx.globalCompositeOperation="screen";
  blob(ctx,mx,my,mr*4.2,c[2],.28+p.glow/280);
  ctx.globalCompositeOperation="source-over";
  var layers=Math.max(3,Math.round(pf(p,0,3,18)));
  for(var i=0;i<layers;i++){
    var f=i/(layers-1);
    var baseY=h*(.34+.62*f);
    var amp=h*rr(rng,.016,.04)*(1+f)*pf(p,1,.3,2.4);
    var phase=rng()*Math.PI*2, freq=rr(rng,1.4,2.8);
    var col=(i===layers-1)?mix(c[0],"#000000",.3):mix(c[1],c[2],f);
    var grad=ctx.createLinearGradient(0,baseY-amp,0,h);
    grad.addColorStop(0,rgba(col,.88));
    grad.addColorStop(1,rgba(mix(col,"#000000",.55),.97));
    function waveY(x){
      return baseY+Math.sin(x/w*Math.PI*2*freq+phase)*amp
                  +Math.sin(x/w*Math.PI*2*freq*2.7+phase*1.7)*amp*.35;
    }
    ctx.beginPath(); ctx.moveTo(0,h);
    for(var x=0;x<=w;x+=w/72) ctx.lineTo(x,waveY(x));
    ctx.lineTo(w,h); ctx.closePath();
    ctx.fillStyle=grad; ctx.fill();
    ctx.beginPath();
    for(var x2=0;x2<=w;x2+=w/72){
      if(x2===0)ctx.moveTo(x2,waveY(x2)); else ctx.lineTo(x2,waveY(x2));
    }
    ctx.strokeStyle=rgba(c[4],.28+.5*f);
    ctx.lineWidth=Math.max(1.2,min*.0035);
    ctx.shadowColor=rgba(c[3],.8); ctx.shadowBlur=p.glow*.3*(min/700);
    ctx.stroke(); ctx.shadowBlur=0;
  }
}

function drawDunes(ctx,w,h,rng,c,p){
  var min=Math.min(w,h), horizon=h*.58;
  var sky=ctx.createLinearGradient(0,0,0,horizon);
  sky.addColorStop(0,mix(c[0],"#000000",.3));
  sky.addColorStop(.5,mix(c[0],c[1],.5));
  sky.addColorStop(1,mix(c[1],c[2],.45));
  ctx.fillStyle=sky; ctx.fillRect(0,0,w,h);
  stars(ctx,w,h,rng,Math.round(20+p.complexity),.3,.8);
  var sx=w*rr(rng,.24,.42), sy=h*rr(rng,.2,.3), sr=min*pf(p,2,.05,.24);
  ctx.save();
  ctx.shadowColor=rgba(c[3],.95); ctx.shadowBlur=p.glow*(min/700);
  var sg=ctx.createRadialGradient(sx-sr*.3,sy-sr*.3,sr*.1,sx,sy,sr);
  sg.addColorStop(0,c[4]); sg.addColorStop(.55,c[3]); sg.addColorStop(1,c[2]);
  ctx.fillStyle=sg;
  ctx.beginPath(); ctx.arc(sx,sy,sr,0,Math.PI*2); ctx.fill();
  ctx.restore();
  birds(ctx,w,h,rng,3+Math.round(rng()*3),rgba(mix(c[0],"#000000",.4),.75));
  var layers=Math.max(3,Math.round(pf(p,0,3,14)));
  for(var i=0;i<layers;i++){
    var f=i/(layers-1);
    var baseY=h*(.42+.55*f);
    var amp=h*rr(rng,.03,.075)*pf(p,1,.35,2.2);
    var phase=rng()*Math.PI*2, freq=rr(rng,.7,1.5), slope=rr(rng,-.12,.12);
    var col=mix(mix(c[1],c[2],f*.7),"#000000",f*.42);
    function ridgeY(x){
      return baseY+Math.sin(x/w*Math.PI*2*freq+phase)*amp
                  +Math.sin(x/w*Math.PI*2*freq*2.3+phase*1.6)*amp*.32
                  +(x/w-.5)*h*slope;
    }
    var grad=ctx.createLinearGradient(0,baseY-amp,0,h);
    grad.addColorStop(0,rgba(mix(col,c[3],.22*(1-f)),.96));
    grad.addColorStop(1,rgba(mix(col,"#000000",.5),1));
    ctx.beginPath(); ctx.moveTo(0,h);
    for(var x=0;x<=w;x+=w/80) ctx.lineTo(x,ridgeY(x));
    ctx.lineTo(w,h); ctx.closePath();
    ctx.fillStyle=grad; ctx.fill();
    /* lit crest */
    ctx.beginPath();
    for(var x2=0;x2<=w;x2+=w/80){
      if(x2===0)ctx.moveTo(x2,ridgeY(x2)); else ctx.lineTo(x2,ridgeY(x2));
    }
    ctx.strokeStyle=rgba(c[3],.5-.3*f+p.glow/400);
    ctx.lineWidth=Math.max(1.2,min*.003);
    ctx.shadowColor=rgba(c[3],.7); ctx.shadowBlur=p.glow*.25*(min/700);
    ctx.stroke(); ctx.shadowBlur=0;
  }
}

function drawGeometric(ctx,w,h,rng,c,p){
  bgGradient(ctx,w,h,c);
  var min=Math.min(w,h);
  var cols=Math.max(3,Math.round(pf(p,0,3,13)));
  var cell=Math.max(w,h)/cols;
  var rows=Math.ceil(h/cell)+1, colCount=Math.ceil(w/cell)+1;
  var palette=[c[1],c[2],c[3],c[4]];
  for(var gy=0;gy<rows;gy++){
    for(var gx=0;gx<colCount;gx++){
      if(rng()<.16)continue;
      var cx=gx*cell+cell/2, cy=gy*cell+cell/2;
      var col=pick(rng,palette);
      ctx.fillStyle=rgba(col,rr(rng,.55,.95));
      ctx.strokeStyle=rgba(col,.9);
      var kind=Math.floor(rng()*6), rot=Math.floor(rng()*4)*Math.PI/2;
      ctx.save(); ctx.translate(cx,cy); ctx.rotate(rot);
      var r=cell*.42*pf(p,1,.45,1.25);
      if(kind===0){ ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.fill(); }
      else if(kind===1){ ctx.beginPath(); ctx.arc(0,0,r,Math.PI,0); ctx.closePath(); ctx.fill(); }
      else if(kind===2){ ctx.beginPath(); ctx.moveTo(-r,r); ctx.lineTo(r,r); ctx.lineTo(0,-r); ctx.closePath(); ctx.fill(); }
      else if(kind===3){ ctx.fillRect(-r,-r,r*2,r*2); }
      else if(kind===4){ ctx.lineWidth=cell*.09; ctx.beginPath(); ctx.arc(0,0,r*.8,0,Math.PI*1.5); ctx.stroke(); }
      else{
        ctx.lineWidth=cell*.07; ctx.lineCap="round";
        for(var l=-1;l<=1;l++){
          ctx.beginPath(); ctx.moveTo(-r,l*r*.62); ctx.lineTo(r,l*r*.62); ctx.stroke();
        }
      }
      ctx.restore();
    }
  }
  var fx=w*rr(rng,.3,.7), fy=h*rr(rng,.3,.7), fr=min*pf(p,2,.08,.42);
  ctx.save();
  ctx.shadowColor=rgba(c[3],.9); ctx.shadowBlur=p.glow*.7*(min/700);
  ctx.strokeStyle=rgba(c[4],.95); ctx.lineWidth=min*.012;
  ctx.beginPath(); ctx.arc(fx,fy,fr,0,Math.PI*2); ctx.stroke();
  ctx.strokeStyle=rgba(c[3],.9); ctx.lineWidth=min*.006;
  ctx.beginPath(); ctx.arc(fx,fy,fr*.8,0,Math.PI*2); ctx.stroke();
  ctx.fillStyle=rgba(c[1],.92);
  ctx.beginPath(); ctx.arc(fx,fy,fr*.16,0,Math.PI*2); ctx.fill();
  ctx.restore();
}

function drawFacets(ctx,w,h,rng,c,p){
  ctx.fillStyle=c[0]; ctx.fillRect(0,0,w,h);
  var min=Math.min(w,h);
  var cols=Math.max(4,Math.round(pf(p,0,4,22)));
  var rows=Math.max(4,Math.round(cols*h/w));
  var pts=[];
  for(var gy=0;gy<=rows;gy++){
    pts.push([]);
    for(var gx=0;gx<=cols;gx++){
      var jx=(gx===0||gx===cols)?0:rr(rng,-.32,.32)*(w/cols)*pf(p,1,0,1.9);
      var jy=(gy===0||gy===rows)?0:rr(rng,-.32,.32)*(h/rows)*pf(p,1,0,1.9);
      pts[gy].push([gx*w/cols+jx, gy*h/rows+jy]);
    }
  }
  function tri(a,b,d){
    var cx=(a[0]+b[0]+d[0])/3/w, cy=(a[1]+b[1]+d[1])/3/h;
    var base=mix(c[1],c[2],Math.max(0,Math.min(1,cx*.65+cy*.35)));
    if(cy>.62) base=mix(base,c[3],(cy-.62)*1.4);
    if(cx<.2&&cy<.25) base=mix(base,c[0],.45);
    var shade=rr(rng,-.16,.2);
    var col=shade>0?mix(base,"#ffffff",shade):mix(base,"#000000",-shade);
    ctx.beginPath();
    ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.lineTo(d[0],d[1]); ctx.closePath();
    ctx.fillStyle=rgba(col,.94); ctx.fill();
    ctx.strokeStyle=rgba(c[0],.28);
    ctx.lineWidth=Math.max(1,min*.0016); ctx.stroke();
  }
  for(var y=0;y<rows;y++){
    for(var x=0;x<cols;x++){
      var a=pts[y][x], b=pts[y][x+1], d=pts[y+1][x], e=pts[y+1][x+1];
      if((x+y)%2===0){ tri(a,b,e); tri(a,e,d); }
      else{ tri(a,b,d); tri(b,e,d); }
    }
  }
  ctx.globalCompositeOperation="screen";
  blob(ctx,w*rr(rng,.25,.75),h*rr(rng,.2,.45),min*.65,c[3],(.05+ep(p,2)/220)+p.glow/500);
  blob(ctx,w*.5,h*1.05,min*.8,c[1],.18+p.glow/380);
  ctx.globalCompositeOperation="source-over";
  stars(ctx,w,h,rng,Math.round(p.complexity*.5),.4,.55);
}

function drawBloom(ctx,w,h,rng,c,p){
  bgGradient(ctx,w,h,c);
  var min=Math.min(w,h);
  ctx.globalCompositeOperation="screen";
  blob(ctx,w/2,h/2,min*.8,c[1],.30+p.glow/300);
  blob(ctx,w*.15,h*.85,min*.5,c[2],.20+p.glow/360);
  blob(ctx,w*.88,h*.12,min*.5,c[3],.18+p.glow/360);
  ctx.globalCompositeOperation="source-over";
  stars(ctx,w,h,rng,Math.round(15+p.complexity*.8),1,.6);
  var cx=w/2, cy=h/2, baseRot=rng()*Math.PI;
  var layers=Math.max(2,Math.round(pf(p,0,2,9)));
  for(var li=layers-1;li>=0;li--){
    var f=li/Math.max(1,layers-1);
    var radius=min*(.16+.30*f)*pf(p,1,.55,1.45);
    var petals=8+li*4;
    var col=[c[1],c[2],c[3],c[4]][li%4];
    for(var i=0;i<petals;i++){
      var a=baseRot+(i/petals)*Math.PI*2+(li%2?Math.PI/petals:0);
      ctx.save();
      ctx.translate(cx,cy); ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0,-radius*.62,radius*.20,radius*.62,0,0,Math.PI*2);
      ctx.fillStyle=rgba(col,Math.min(.9,.03+ep(p,2)/180+.18*(1-f)+p.glow/700));
      ctx.fill();
      ctx.strokeStyle=rgba(mix(col,"#ffffff",.25),.55);
      ctx.lineWidth=Math.max(1.1,min*.0026);
      ctx.shadowColor=rgba(col,.8); ctx.shadowBlur=p.glow*.3*(min/700);
      ctx.stroke();
      ctx.restore();
    }
    /* dotted ring between layers */
    ctx.fillStyle=rgba(c[4],.65);
    var dots=petals*2;
    for(var dI=0;dI<dots;dI++){
      var da=baseRot+(dI/dots)*Math.PI*2;
      ctx.beginPath();
      ctx.arc(cx+Math.cos(da)*radius*1.06,cy+Math.sin(da)*radius*1.06,min*.0045,0,Math.PI*2);
      ctx.fill();
    }
  }
  ctx.save();
  ctx.shadowColor=rgba(c[3],.95); ctx.shadowBlur=p.glow*.8*(min/700);
  var cg=ctx.createRadialGradient(cx-min*.03,cy-min*.03,min*.01,cx,cy,min*.085);
  cg.addColorStop(0,c[4]); cg.addColorStop(.55,c[3]); cg.addColorStop(1,c[2]);
  ctx.fillStyle=cg;
  ctx.beginPath(); ctx.arc(cx,cy,min*.085,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.strokeStyle=rgba(c[4],.85); ctx.lineWidth=Math.max(1.4,min*.0035);
  ctx.beginPath(); ctx.arc(cx,cy,min*.115,0,Math.PI*2); ctx.stroke();
}

function drawParticles(ctx,w,h,rng,c,p){
  bgGradient(ctx,w,h,c);
  var min=Math.min(w,h);
  ctx.globalCompositeOperation="screen";
  var blobs=Math.round(pf(p,1,1,16));
  for(var i=0;i<blobs;i++)
    blob(ctx,rng()*w,rng()*h,min*rr(rng,.3,.75),pick(rng,[c[1],c[2],c[3]]),.26+p.glow/260);
  ctx.globalCompositeOperation="source-over";
  stars(ctx,w,h,rng,Math.round(pf(p,0,20,900)+p.complexity*2),1,.95);
  var nodes=[], nodeCount=7+Math.round(p.complexity/10);
  for(var n=0;n<nodeCount;n++)nodes.push([w*rr(rng,.08,.92),h*rr(rng,.08,.8)]);
  ctx.strokeStyle=rgba(c[4],.4); ctx.lineWidth=Math.max(1,min*.0018);
  ctx.shadowColor=rgba(c[3],.8); ctx.shadowBlur=p.glow*.3*(min/700);
  ctx.beginPath();
  nodes.forEach(function(pt,idx){
    if(idx===0)ctx.moveTo(pt[0],pt[1]); else ctx.lineTo(pt[0],pt[1]);
  });
  ctx.stroke(); ctx.shadowBlur=0;
  nodes.forEach(function(pt){
    ctx.fillStyle="#ffffff";
    ctx.beginPath(); ctx.arc(pt[0],pt[1],min*.006,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle=rgba(c[3],.7);
    ctx.beginPath(); ctx.arc(pt[0],pt[1],min*.014,0,Math.PI*2); ctx.stroke();
  });
  var sx=w*rr(rng,.15,.55), sy=h*rr(rng,.1,.3), len=min*.34;
  var grad=ctx.createLinearGradient(sx,sy,sx+len,sy+len*.45);
  grad.addColorStop(0,"rgba(255,255,255,.95)");
  grad.addColorStop(1,"rgba(255,255,255,0)");
  ctx.strokeStyle=grad; ctx.lineWidth=Math.max(1.6,min*.004); ctx.lineCap="round";
  ctx.shadowColor="rgba(255,255,255,.9)"; ctx.shadowBlur=p.glow*.5*(min/700);
  ctx.beginPath(); ctx.moveTo(sx,sy); ctx.lineTo(sx+len,sy+len*.45); ctx.stroke();
  ctx.shadowBlur=0;
  var px=w*rr(rng,.66,.84), py=h*rr(rng,.68,.84), pr=min*pf(p,2,.04,.24);
  ctx.save();
  ctx.translate(px,py); ctx.rotate(-.32);
  ctx.strokeStyle=rgba(c[3],.85); ctx.lineWidth=min*.012;
  ctx.shadowColor=rgba(c[3],.8); ctx.shadowBlur=p.glow*.5*(min/700);
  ctx.beginPath(); ctx.ellipse(0,0,pr*1.9,pr*.52,0,Math.PI,Math.PI*2); ctx.stroke();
  ctx.shadowBlur=0;
  var pg=ctx.createRadialGradient(-pr*.4,-pr*.4,pr*.1,0,0,pr);
  pg.addColorStop(0,c[4]); pg.addColorStop(.5,c[2]); pg.addColorStop(1,mix(c[1],"#000000",.35));
  ctx.fillStyle=pg;
  ctx.beginPath(); ctx.arc(0,0,pr,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle=rgba(c[3],.95);
  ctx.beginPath(); ctx.ellipse(0,0,pr*1.9,pr*.52,0,0,Math.PI); ctx.stroke();
  ctx.restore();
}

function drawTopo(ctx,w,h,rng,c,p){
  bgGradient(ctx,w,h,c);
  var min=Math.min(w,h);
  ctx.globalCompositeOperation="screen";
  blob(ctx,w*.3,h*.28,min*.6,c[1],.24+p.glow/320);
  blob(ctx,w*.78,h*.8,min*.55,c[2],.22+p.glow/320);
  ctx.globalCompositeOperation="source-over";
  var peaks=[], peakCount=2+(p.complexity>55?1:0);
  for(var i=0;i<peakCount;i++){
    peaks.push({x:w*rr(rng,.2,.8),y:h*rr(rng,.2,.8),
      phase:rng()*Math.PI*2,k1:rr(rng,2,3.4),k2:rr(rng,4,6),
      a1:rr(rng,.05,.13)*pf(p,2,0,2.2),a2:rr(rng,.02,.06)*pf(p,2,0,2.2)});
  }
  var levels=Math.max(5,Math.round(pf(p,0,5,42)));
  peaks.forEach(function(peak){
    for(var lv=levels;lv>=1;lv--){
      var f=lv/levels, radius=f*min*pf(p,1,.35,1.15);
      var col=mix(c[1],c[3],1-f);
      ctx.strokeStyle=rgba(col,.16+.62*(1-f)+p.glow/420);
      ctx.lineWidth=Math.max(1,min*.0026)*(lv%5===0?1.9:1);
      if(lv%5===0){ctx.shadowColor=rgba(col,.8);ctx.shadowBlur=p.glow*.35*(min/700);}
      ctx.beginPath();
      var steps=110;
      for(var s=0;s<=steps;s++){
        var a=s/steps*Math.PI*2;
        var wob=1+Math.sin(a*peak.k1+peak.phase+lv*.16)*peak.a1
                  +Math.sin(a*peak.k2-peak.phase*1.4)*peak.a2;
        var px=peak.x+Math.cos(a)*radius*wob;
        var py=peak.y+Math.sin(a)*radius*wob*.86;
        if(s===0)ctx.moveTo(px,py); else ctx.lineTo(px,py);
      }
      ctx.closePath(); ctx.stroke();
      ctx.shadowBlur=0;
    }
    ctx.fillStyle=c[4];
    ctx.beginPath(); ctx.arc(peak.x,peak.y,min*.008,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle=rgba(c[3],.9); ctx.lineWidth=Math.max(1.4,min*.003);
    ctx.beginPath(); ctx.arc(peak.x,peak.y,min*.02,0,Math.PI*2); ctx.stroke();
  });
  stars(ctx,w,h,rng,Math.round(p.complexity*.7),1,.5);
}


function drawSynthCity(ctx,w,h,rng,c,p){
  var min=Math.min(w,h), horizon=h*.72;
  var sky=ctx.createLinearGradient(0,0,0,horizon);
  sky.addColorStop(0,mix(c[0],"#000000",.35));
  sky.addColorStop(.45,mix(c[0],c[1],.5));
  sky.addColorStop(.8,c[1]); sky.addColorStop(1,c[2]);
  ctx.fillStyle=sky; ctx.fillRect(0,0,w,horizon+2);
  stars(ctx,w,h,rng,Math.round(40+p.complexity*1.6),.4,.9);
  /* striped sun */
  var sx=w*.5, sy=h*.42, sr=min*pf(p,2,.14,.38);
  ctx.save();
  ctx.shadowColor=rgba(c[2],.95); ctx.shadowBlur=p.glow*(Math.min(min,1400)/650);
  var sg=ctx.createLinearGradient(0,sy-sr,0,sy+sr);
  sg.addColorStop(0,c[3]); sg.addColorStop(.55,c[2]); sg.addColorStop(1,c[1]);
  ctx.fillStyle=sg;
  ctx.beginPath(); ctx.arc(sx,sy,sr,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.arc(sx,sy,sr,0,Math.PI*2); ctx.clip();
  for(var i=0;i<6;i++){
    ctx.fillStyle=rgba(mix(c[0],c[1],.55),.92);
    ctx.fillRect(sx-sr,sy+sr*.05+i*sr*.16,sr*2,sr*.02+i*sr*.018);
  }
  ctx.restore();
  /* distant ridge */
  ctx.fillStyle=rgba(mix(c[0],"#000000",.25),.85);
  ctx.beginPath(); ctx.moveTo(0,horizon);
  for(var mI=0;mI<=12;mI++)ctx.lineTo(w*mI/12,horizon-h*rr(rng,.02,.09));
  ctx.lineTo(w,horizon); ctx.closePath(); ctx.fill();
  /* skyline: two depth layers */
  var density=pf(p,0,.6,1.9), litRatio=ep(p,1)/100;
  [{base:horizon,scale:.62,col:mix(c[0],c[1],.35),alpha:.9},
   {base:horizon+h*.012,scale:1,col:mix(c[0],"#000000",.55),alpha:1}].forEach(function(layer,li){
    var x=-w*.02;
    while(x<w*1.02){
      var bw=w*rr(rng,.045,.1)/density;
      var bh=h*rr(rng,.1,.34)*layer.scale*(0.7+p.complexity/160);
      var by=layer.base-bh;
      ctx.fillStyle=rgba(layer.col,layer.alpha);
      ctx.fillRect(x,by,bw,bh);
      /* rooftop details */
      if(rng()>.55){
        ctx.fillRect(x+bw*.18,by-bh*.05,bw*.64,bh*.05);
      }
      if(rng()>.62){
        ctx.strokeStyle=rgba(layer.col,layer.alpha);
        ctx.lineWidth=Math.max(1.2,min*.0025);
        ctx.beginPath(); ctx.moveTo(x+bw/2,by); ctx.lineTo(x+bw/2,by-h*rr(rng,.03,.07)); ctx.stroke();
        ctx.fillStyle=rgba(c[1],.95);
        ctx.shadowColor=rgba(c[1],1); ctx.shadowBlur=p.glow*.4*(Math.min(min,1400)/700);
        ctx.beginPath(); ctx.arc(x+bw/2,by-h*.045,min*.005,0,Math.PI*2); ctx.fill();
        ctx.shadowBlur=0;
      }
      /* neon edge on front layer */
      if(li===1&&rng()>.45){
        ctx.strokeStyle=rgba(pick(rng,[c[1],c[2],c[3]]),.85);
        ctx.lineWidth=Math.max(1.2,min*.0028);
        ctx.shadowColor=rgba(c[1],.9); ctx.shadowBlur=p.glow*.45*(Math.min(min,1400)/700);
        ctx.beginPath(); ctx.moveTo(x,by); ctx.lineTo(x+bw,by); ctx.stroke();
        ctx.shadowBlur=0;
      }
      /* windows */
      var colsW=Math.max(2,Math.floor(bw/(min*.022)));
      var rowsW=Math.max(3,Math.floor(bh/(min*.03)));
      var ww=bw/colsW, wh=bh/rowsW;
      for(var wy=0;wy<rowsW;wy++){
        for(var wx=0;wx<colsW;wx++){
          if(rng()<litRatio*.75){
            ctx.fillStyle=rgba(pick(rng,[c[3],c[4],c[2]]),rr(rng,.45,1));
            ctx.fillRect(x+wx*ww+ww*.28,by+wy*wh+wh*.3,ww*.44,wh*.4);
          }
        }
      }
      /* vertical neon sign */
      if(li===1&&rng()>.72){
        var signCol=pick(rng,[c[1],c[2],c[3]]);
        ctx.save();
        ctx.shadowColor=rgba(signCol,1); ctx.shadowBlur=p.glow*.6*(Math.min(min,1400)/700);
        ctx.fillStyle=rgba(signCol,.95);
        ctx.fillRect(x+bw*.72,by+bh*.14,Math.max(2,min*.006),bh*.42);
        ctx.restore();
      }
      x+=bw+w*rr(rng,.002,.014);
    }
  });
  /* neon grid floor */
  var ground=ctx.createLinearGradient(0,horizon,0,h);
  ground.addColorStop(0,mix(c[0],c[1],.3));
  ground.addColorStop(1,mix(c[0],"#000000",.65));
  ctx.fillStyle=ground; ctx.fillRect(0,horizon,w,h-horizon);
  /* sun reflection column */
  var refl=ctx.createLinearGradient(0,horizon,0,h);
  refl.addColorStop(0,rgba(c[2],.4)); refl.addColorStop(1,rgba(c[1],0));
  ctx.fillStyle=refl;
  ctx.beginPath();
  ctx.moveTo(sx-sr*.55,horizon); ctx.lineTo(sx+sr*.55,horizon);
  ctx.lineTo(sx+sr*1.15,h); ctx.lineTo(sx-sr*1.15,h);
  ctx.closePath(); ctx.fill();
  ctx.save();
  ctx.strokeStyle=rgba(c[1],.8);
  ctx.lineWidth=Math.max(1.2,min*.0022);
  ctx.shadowColor=rgba(c[1],.95); ctx.shadowBlur=p.glow*.45*(Math.min(min,1400)/700);
  for(var v=-14;v<=14;v++){
    ctx.beginPath();
    ctx.moveTo(w*.5+v*w*.016,horizon);
    ctx.lineTo(w*.5+v*w*.15,h);
    ctx.stroke();
  }
  for(var hj=1;hj<=9;hj++){
    var f=hj/9, yy=horizon+(h-horizon)*f*f;
    ctx.beginPath(); ctx.moveTo(0,yy); ctx.lineTo(w,yy); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle=rgba(c[3],.95);
  ctx.fillRect(0,horizon-1.5,w,3);
}

function drawMarble(ctx,w,h,rng,c,p){
  var min=Math.min(w,h);
  var base=ctx.createLinearGradient(0,0,w,h);
  base.addColorStop(0,mix(c[0],c[1],.35));
  base.addColorStop(.5,c[0]);
  base.addColorStop(1,mix(c[0],c[2],.3));
  ctx.fillStyle=base; ctx.fillRect(0,0,w,h);
  ctx.globalCompositeOperation="screen";
  for(var b=0;b<6;b++)
    blob(ctx,rng()*w,rng()*h,min*rr(rng,.35,.8),pick(rng,[c[1],c[2],c[3]]),.2+p.glow/320);
  ctx.globalCompositeOperation="source-over";
  var bands=Math.round(pf(p,0,8,42)+p.complexity/4);
  var swirl=pf(p,1,.25,2.4);
  var angle=rr(rng,-.5,.5);
  ctx.save();
  ctx.translate(w/2,h/2); ctx.rotate(angle);
  var diag=Math.hypot(w,h);
  ctx.lineCap="round";
  for(var i=0;i<bands;i++){
    var f=i/Math.max(1,bands-1);
    var y0=(f-.5)*diag*1.05+rr(rng,-min*.03,min*.03);
    var amp=min*rr(rng,.03,.13)*swirl;
    var freq=rr(rng,.8,2.2), phase=rng()*Math.PI*2;
    var col=[c[1],c[2],c[3],c[4],mix(c[1],c[3],.5)][i%5];
    ctx.strokeStyle=rgba(col,rr(rng,.1,.3)+p.glow/500);
    ctx.lineWidth=min*rr(rng,.012,.075)*(1.15-f*.5);
    ctx.shadowColor=rgba(col,.55); ctx.shadowBlur=p.glow*.28*(Math.min(min,1400)/700);
    ctx.beginPath();
    for(var x=-diag/2;x<=diag/2;x+=diag/72){
      var y=y0+Math.sin(x/diag*Math.PI*2*freq+phase)*amp
             +Math.sin(x/diag*Math.PI*2*freq*2.6+phase*1.8)*amp*.32;
      if(x<=-diag/2+1)ctx.moveTo(x,y); else ctx.lineTo(x,y);
    }
    ctx.stroke();
  }
  /* gold veins */
  var veins=Math.round(pf(p,2,0,26));
  ctx.shadowBlur=p.glow*.5*(Math.min(min,1400)/700);
  for(var v=0;v<veins;v++){
    var vy=rr(rng,-.5,.5)*diag;
    var vamp=min*rr(rng,.02,.09)*swirl, vfreq=rr(rng,1,2.6), vphase=rng()*Math.PI*2;
    ctx.strokeStyle=rgba(mix(c[3],"#ffd166",.45),rr(rng,.35,.85));
    ctx.shadowColor=rgba(c[3],.9);
    ctx.lineWidth=Math.max(1,min*rr(rng,.0016,.004));
    ctx.beginPath();
    for(var vx=-diag/2;vx<=diag/2;vx+=diag/90){
      var yy2=vy+Math.sin(vx/diag*Math.PI*2*vfreq+vphase)*vamp
                 +Math.sin(vx/diag*Math.PI*2*vfreq*3.1+vphase)*vamp*.28;
      if(vx<=-diag/2+1)ctx.moveTo(vx,yy2); else ctx.lineTo(vx,yy2);
    }
    ctx.stroke();
  }
  ctx.restore();
  ctx.shadowBlur=0;
  /* ink speckles */
  for(var sp=0;sp<Math.round(p.complexity*1.6);sp++){
    ctx.fillStyle=rgba(pick(rng,[c[3],c[4]]),rr(rng,.15,.6));
    ctx.beginPath();
    ctx.arc(rng()*w,rng()*h,rr(rng,.6,2.4)*(min/900+.4),0,Math.PI*2);
    ctx.fill();
  }
}

function drawBauhaus(ctx,w,h,rng,c,p){
  var min=Math.min(w,h);
  ctx.fillStyle=mix(c[0],c[4],.88);
  ctx.fillRect(0,0,w,h);
  var scale=pf(p,0,.55,1.5);
  var rot=pf(p,2,-.5,.5);
  /* dot grid */
  var dots=Math.round(pf(p,1,0,16));
  if(dots>0){
    ctx.fillStyle=rgba(c[0],.55);
    var step=min/(dots+2);
    for(var gy=1;gy<=dots;gy++)for(var gx=1;gx<=dots;gx++){
      ctx.beginPath();
      ctx.arc(gx*w/(dots+1),gy*h/(dots+1),Math.max(1.2,min*.004),0,Math.PI*2);
      ctx.fill();
    }
  }
  ctx.save();
  ctx.translate(w/2,h/2); ctx.rotate(rot);
  var R=min*.34*scale;
  /* big circle, offset */
  ctx.fillStyle=c[1];
  ctx.beginPath(); ctx.arc(-R*.45,-R*.5,R*.92,0,Math.PI*2); ctx.fill();
  /* semicircle */
  ctx.fillStyle=c[2];
  ctx.beginPath(); ctx.arc(R*.75,-R*.15,R*.78,Math.PI*.5,Math.PI*1.5); ctx.closePath(); ctx.fill();
  /* quarter arc block */
  ctx.fillStyle=c[3];
  ctx.beginPath();
  ctx.moveTo(-R*1.25,R*1.05);
  ctx.arc(-R*1.25,R*1.05,R*1.05,-Math.PI/2,0);
  ctx.closePath(); ctx.fill();
  /* triangle */
  ctx.fillStyle=mix(c[0],"#000000",.15);
  ctx.beginPath();
  ctx.moveTo(R*.15,R*1.15); ctx.lineTo(R*1.35,R*1.15); ctx.lineTo(R*.75,R*.05);
  ctx.closePath(); ctx.fill();
  /* bars */
  ctx.fillStyle=c[1];
  for(var i=0;i<3;i++)ctx.fillRect(-R*1.35,R*(.25+i*.34),R*(1.1-i*.22),R*.15);
  /* ring */
  ctx.strokeStyle=mix(c[0],"#000000",.1);
  ctx.lineWidth=R*.11;
  ctx.shadowColor=rgba(c[0],.35); ctx.shadowBlur=p.glow*.3*(Math.min(min,1400)/700);
  ctx.beginPath(); ctx.arc(R*.55,-R*.85,R*.42,0,Math.PI*2); ctx.stroke();
  ctx.shadowBlur=0;
  /* small sun dot + arc lines */
  ctx.fillStyle=c[3];
  ctx.beginPath(); ctx.arc(R*1.25,-R*1.15,R*.2,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle=c[2]; ctx.lineWidth=R*.07; ctx.lineCap="round";
  for(var aI=0;aI<3;aI++){
    ctx.beginPath();
    ctx.arc(-R*.45,-R*.5,R*(1.12+aI*.22),Math.PI*.15,Math.PI*.95);
    ctx.stroke();
  }
  ctx.restore();
  /* frame rule */
  ctx.strokeStyle=rgba(c[0],.8);
  ctx.lineWidth=Math.max(2,min*.006);
  ctx.strokeRect(min*.045,min*.045,w-min*.09,h-min*.09);
}

function drawFractal(ctx,w,h,rng,c,p){
  bgGradient(ctx,w,h,c);
  var min=Math.min(w,h);
  ctx.globalCompositeOperation="screen";
  blob(ctx,w/2,h*.62,min*.75,c[1],.3+p.glow/280);
  blob(ctx,w/2,h*.3,min*.5,c[2],.22+p.glow/340);
  ctx.globalCompositeOperation="source-over";
  stars(ctx,w,h,rng,Math.round(25+p.complexity),.75,.75);
  /* flame halo petals behind */
  var cx=w/2, cy=h*.58;
  for(var li=0;li<3;li++){
    var petals=9+li*5, radius=min*(.2+li*.11);
    for(var i=0;i<petals;i++){
      var a=(i/petals)*Math.PI*2+li*.3;
      ctx.save(); ctx.translate(cx,cy); ctx.rotate(a);
      ctx.beginPath();
      ctx.ellipse(0,-radius*.66,radius*.17,radius*.66,0,0,Math.PI*2);
      ctx.fillStyle=rgba([c[1],c[2],c[3]][li],.1+p.glow/700);
      ctx.fill();
      ctx.restore();
    }
  }
  var maxDepth=Math.max(6,Math.min(11,Math.round(pf(p,0,6,11))));
  var spread=pf(p,1,.18,.62);
  var curl=pf(p,2,-.34,.34);
  var branchRng=makeRng(state.seed+"::fractal-branches");
  ctx.lineCap="round";
  function branch(x,y,angle,len,width,depth){
    var bend=curl*(1-depth/maxDepth)*1.4+(branchRng()-.5)*.14;
    var x2=x+Math.cos(angle+bend)*len;
    var y2=y+Math.sin(angle+bend)*len;
    var mxp=x+Math.cos(angle)*len*.55, myp=y+Math.sin(angle)*len*.55;
    var f=depth/maxDepth;
    var col=f<.5?mix(c[1],c[2],f*2):mix(c[2],c[3],(f-.5)*2);
    ctx.strokeStyle=rgba(col,.55+.45*f);
    ctx.lineWidth=Math.max(.7,width);
    ctx.shadowColor=rgba(col,.9);
    ctx.shadowBlur=p.glow*.42*(Math.min(min,1400)/700)*(0.4+f);
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(mxp,myp,x2,y2);
    ctx.stroke();
    if(depth>=maxDepth||len<min*.008){
      ctx.shadowBlur=p.glow*.7*(Math.min(min,1400)/700);
      ctx.fillStyle=rgba(mix(c[3],"#ffffff",.35),.95);
      ctx.beginPath(); ctx.arc(x2,y2,Math.max(1.1,min*.0055),0,Math.PI*2); ctx.fill();
      ctx.shadowBlur=0;
      return;
    }
    var shrink=rr(branchRng,.68,.8);
    branch(x2,y2,angle-spread*rr(branchRng,.7,1.15),len*shrink,width*.68,depth+1);
    branch(x2,y2,angle+spread*rr(branchRng,.7,1.15),len*shrink,width*.68,depth+1);
    if(depth<3&&branchRng()>.45)
      branch(x2,y2,angle+(branchRng()-.5)*.2,len*shrink*.92,width*.6,depth+1);
  }
  branch(w/2,h*.97,-Math.PI/2,min*.24,min*.02,0);
  ctx.shadowBlur=0;
  /* ground glow */
  ctx.globalCompositeOperation="screen";
  blob(ctx,w/2,h*.98,min*.5,c[2],.32+p.glow/300);
  ctx.globalCompositeOperation="source-over";
}

function drawBorealis(ctx,w,h,rng,c,p){
  var min=Math.min(w,h);
  var sky=ctx.createLinearGradient(0,0,0,h*.78);
  sky.addColorStop(0,mix(c[0],"#000000",.45));
  sky.addColorStop(.55,mix(c[0],c[1],.32));
  sky.addColorStop(1,mix(c[0],c[2],.38));
  ctx.fillStyle=sky; ctx.fillRect(0,0,w,h);
  stars(ctx,w,h,rng,Math.round(pf(p,2,30,650)+p.complexity*2),.62,.95);
  /* milky way band */
  var mwRng=makeRng(state.seed+"::milkyway");
  for(var mw=0;mw<260;mw++){
    var t=mwRng();
    var mxp=w*(.08+.84*t)+(mwRng()-.5)*min*.16;
    var myp=h*(.05+.42*t)+(mwRng()-.5)*min*.13;
    ctx.fillStyle="rgba(255,255,255,"+rr(mwRng,.08,.4).toFixed(2)+")";
    ctx.beginPath(); ctx.arc(mxp,myp,rr(mwRng,.5,1.7)*(min/900+.4),0,Math.PI*2); ctx.fill();
  }
  /* aurora curtains */
  var curtainH=pf(p,0,.18,.62)*h;
  var rays=Math.round(pf(p,1,26,150));
  var curtains=2+Math.round(p.complexity/34);
  ctx.globalCompositeOperation="screen";
  for(var ci=0;ci<curtains;ci++){
    var baseTop=h*(.06+ci*.1);
    var phase=rng()*Math.PI*2, freq=rr(rng,.7,1.3);
    var colA=[c[1],c[2],c[3]][ci%3];
    var colB=[c[2],c[3],c[1]][ci%3];
    function topY(x){ return baseTop+Math.sin(x/w*Math.PI*2*freq+phase)*h*.045
                             +Math.sin(x/w*Math.PI*2*freq*2.7+phase*1.6)*h*.016; }
    function botY(x){ return topY(x)+curtainH*(0.72+0.28*Math.sin(x/w*Math.PI*2*freq*.8+phase+1.2)); }
    /* soft filled curtain */
    var grad=ctx.createLinearGradient(0,baseTop,0,baseTop+curtainH);
    grad.addColorStop(0,rgba(colB,0));
    grad.addColorStop(.25,rgba(colA,.34+p.glow/300));
    grad.addColorStop(.75,rgba(colA,.2+p.glow/420));
    grad.addColorStop(1,rgba(colB,0));
    ctx.fillStyle=grad;
    ctx.shadowColor=rgba(colA,.8); ctx.shadowBlur=p.glow*.55*(Math.min(min,1400)/700);
    ctx.beginPath();
    for(var x=0;x<=w;x+=w/64){ if(x===0)ctx.moveTo(x,topY(x)); else ctx.lineTo(x,topY(x)); }
    for(var x2=w;x2>=0;x2-=w/64)ctx.lineTo(x2,botY(x2));
    ctx.closePath(); ctx.fill();
    ctx.shadowBlur=0;
    /* vertical light rays */
    for(var rI=0;rI<rays;rI++){
      var rx=(rI/(rays-1))*w+rr(rng,-w*.004,w*.004);
      var sway=Math.sin(rx/w*Math.PI*2*freq+phase)*min*.02;
      var rayGrad=ctx.createLinearGradient(0,topY(rx),0,botY(rx));
      rayGrad.addColorStop(0,rgba(colB,0));
      rayGrad.addColorStop(.3,rgba(mix(colA,"#ffffff",.25),rr(rng,.12,.42)+p.glow/520));
      rayGrad.addColorStop(1,rgba(colA,0));
      ctx.strokeStyle=rayGrad;
      ctx.lineWidth=Math.max(1,min*rr(rng,.002,.006));
      ctx.beginPath();
      ctx.moveTo(rx,topY(rx));
      ctx.quadraticCurveTo(rx+sway,(topY(rx)+botY(rx))/2,rx+sway*1.6,botY(rx));
      ctx.stroke();
    }
    /* bright lower edge */
    ctx.strokeStyle=rgba(mix(colA,"#ffffff",.3),.5+p.glow/300);
    ctx.lineWidth=Math.max(1.2,min*.003);
    ctx.shadowColor=rgba(colA,.95); ctx.shadowBlur=p.glow*.5*(Math.min(min,1400)/700);
    ctx.beginPath();
    for(var x3=0;x3<=w;x3+=w/64){
      var y3=botY(x3)-curtainH*.1;
      if(x3===0)ctx.moveTo(x3,y3); else ctx.lineTo(x3,y3);
    }
    ctx.stroke(); ctx.shadowBlur=0;
  }
  ctx.globalCompositeOperation="source-over";
  /* mountain layers with snow */
  var lakeY=h*.8;
  [{base:lakeY,amp:.2,col:mix(c[0],c[1],.3),snow:.5},
   {base:lakeY+h*.015,amp:.13,col:mix(c[0],"#000000",.3),snow:.75}].forEach(function(layer){
    var peaks=[];
    var n=7+Math.round(p.complexity/12);
    for(var i=0;i<=n;i++)peaks.push([w*i/n,layer.base-h*rr(rng,.02,layer.amp)]);
    ctx.fillStyle=layer.col;
    ctx.beginPath(); ctx.moveTo(0,lakeY+h*.03);
    peaks.forEach(function(pt){ ctx.lineTo(pt[0],pt[1]); });
    ctx.lineTo(w,lakeY+h*.03); ctx.closePath(); ctx.fill();
    ctx.fillStyle=rgba(mix(c[4],"#ffffff",.4),layer.snow);
    peaks.forEach(function(pt,idx){
      if(idx===0||idx===peaks.length-1)return;
      if(pt[1]>layer.base-h*layer.amp*.55)return;
      var sw2=min*.035, sh2=min*.045;
      ctx.beginPath();
      ctx.moveTo(pt[0]-sw2,pt[1]+sh2);
      ctx.lineTo(pt[0],pt[1]);
      ctx.lineTo(pt[0]+sw2,pt[1]+sh2);
      ctx.lineTo(pt[0]+sw2*.35,pt[1]+sh2*.72);
      ctx.lineTo(pt[0],pt[1]+sh2*.95);
      ctx.lineTo(pt[0]-sw2*.35,pt[1]+sh2*.72);
      ctx.closePath(); ctx.fill();
    });
  });
  /* pine silhouettes */
  ctx.fillStyle=mix(c[0],"#000000",.55);
  var pines=10+Math.round(p.complexity/6);
  for(var pi=0;pi<pines;pi++){
    var px=rng()*w, ph=min*rr(rng,.035,.085), pw=ph*.34;
    var py=lakeY+h*.012;
    ctx.beginPath();
    ctx.moveTo(px-pw,py); ctx.lineTo(px,py-ph); ctx.lineTo(px+pw,py);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(px-pw*.12,py,pw*.24,ph*.16);
  }
  /* lake + aurora reflection */
  var lake=ctx.createLinearGradient(0,lakeY,0,h);
  lake.addColorStop(0,mix(c[0],c[2],.35));
  lake.addColorStop(1,mix(c[0],"#000000",.55));
  ctx.fillStyle=lake; ctx.fillRect(0,lakeY+h*.01,w,h-lakeY);
  ctx.globalCompositeOperation="screen";
  for(var sh=0;sh<70;sh++){
    var shy=lakeY+h*.03+rng()*(h-lakeY-h*.05);
    var shw=w*rr(rng,.03,.2)*(0.4+(shy-lakeY)/(h-lakeY));
    var shx=w/2+(rng()-.5)*w*.72;
    ctx.strokeStyle=rgba(pick(rng,[c[1],c[2],c[3]]),rr(rng,.1,.45)+p.glow/600);
    ctx.lineWidth=Math.max(1,min*.0024);
    ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(shx-shw/2,shy); ctx.lineTo(shx+shw/2,shy); ctx.stroke();
  }
  ctx.globalCompositeOperation="source-over";
}

function drawCalligraphy(ctx,w,h,rng,c,p){
  var min=Math.min(w,h);
  bgGradient(ctx,w,h,c);
  ctx.globalCompositeOperation="screen";
  blob(ctx,w*.72,h*.26,min*.6,c[1],.26+p.glow/320);
  blob(ctx,w*.2,h*.82,min*.55,c[2],.22+p.glow/340);
  ctx.globalCompositeOperation="source-over";
  /* faint eight-point star lattice */
  var tile=min/3.2;
  ctx.strokeStyle=rgba(c[3],.14+p.glow/700);
  ctx.lineWidth=Math.max(1,min*.002);
  for(var gy=0;gy<Math.ceil(h/tile)+1;gy++)
    for(var gx=0;gx<Math.ceil(w/tile)+1;gx++){
      star8Path(ctx,gx*tile,gy*tile,tile*.42,Math.PI/8);
      ctx.stroke();
    }
  function cubic(p0,p1,p2,p3,t){
    var u=1-t;
    return [u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],
            u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]];
  }
  function taperedStroke(pts,maxWidth,col,alpha){
    var steps=64;
    ctx.save();
    ctx.shadowColor=rgba(col,.85);
    ctx.shadowBlur=p.glow*.45*(Math.min(min,1400)/700);
    ctx.fillStyle=rgba(col,alpha);
    for(var i=0;i<=steps;i++){
      var t=i/steps;
      var pos=cubic(pts[0],pts[1],pts[2],pts[3],t);
      var taper=Math.sin(Math.PI*Math.min(1,.08+t*.92));
      var rad=Math.max(.6,maxWidth*.5*Math.pow(taper,.72));
      ctx.beginPath(); ctx.arc(pos[0],pos[1],rad,0,Math.PI*2); ctx.fill();
    }
    ctx.restore();
  }
  var strokes=Math.max(2,Math.round(pf(p,0,2,9)));
  var sweep=pf(p,1,.35,1.9);
  for(var si=0;si<strokes;si++){
    var f=strokes===1?.5:si/(strokes-1);
    var yBase=h*(.16+.68*f)+rr(rng,-h*.03,h*.03);
    var dir=si%2===0?1:-1;
    var x0=dir>0?-w*.06:w*1.06, x3=dir>0?w*1.06:-w*.06;
    var lift=h*rr(rng,.1,.24)*sweep;
    var col=[c[3],c[2],c[1],mix(c[3],"#ffffff",.3)][si%4];
    taperedStroke(
      [[x0,yBase+lift*.3],
       [w*rr(rng,.22,.4),yBase-lift],
       [w*rr(rng,.6,.82),yBase+lift*rr(rng,.5,1)],
       [x3,yBase-lift*.42]],
      min*rr(rng,.028,.06),col,.82);
    /* fine echo stroke */
    taperedStroke(
      [[x0,yBase+lift*.3+min*.045],
       [w*.32,yBase-lift+min*.045],
       [w*.7,yBase+lift*.8+min*.045],
       [x3,yBase-lift*.42+min*.045]],
      min*.012,mix(col,"#ffffff",.35),.55);
    /* ascending vertical gesture */
    if(rng()>.35){
      var vx=w*rr(rng,.2,.85);
      taperedStroke(
        [[vx,yBase+min*.05],
         [vx+min*.05*sweep,yBase-lift*.75],
         [vx-min*.04*sweep,yBase-lift*1.35],
         [vx+min*.1*sweep,yBase-lift*1.7]],
        min*rr(rng,.016,.03),col,.75);
    }
  }
  /* abstract dots (nuqta-like) and diamonds */
  var dots=Math.round(pf(p,2,0,70));
  for(var d=0;d<dots;d++){
    var dx=rng()*w, dy=rng()*h, dr=min*rr(rng,.004,.011);
    ctx.save();
    ctx.shadowColor=rgba(c[3],.9); ctx.shadowBlur=p.glow*.4*(Math.min(min,1400)/700);
    ctx.fillStyle=rgba(pick(rng,[c[3],c[4],c[2]]),rr(rng,.5,.95));
    if(rng()>.5){
      ctx.beginPath(); ctx.arc(dx,dy,dr,0,Math.PI*2); ctx.fill();
    }else{
      ctx.translate(dx,dy); ctx.rotate(Math.PI/4);
      ctx.fillRect(-dr,-dr,dr*2,dr*2);
    }
    ctx.restore();
  }
  /* hero medallion star */
  ctx.save();
  ctx.shadowColor=rgba(c[3],.95); ctx.shadowBlur=p.glow*.7*(Math.min(min,1400)/700);
  star8Path(ctx,w*.5,h*.5,min*.13,Math.PI/8);
  ctx.fillStyle=rgba(c[0],.55); ctx.fill();
  ctx.strokeStyle=rgba(c[3],.95); ctx.lineWidth=Math.max(1.6,min*.005); ctx.stroke();
  star8Path(ctx,w*.5,h*.5,min*.085,0);
  ctx.strokeStyle=rgba(c[2],.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(w*.5,h*.5,min*.028,0,Math.PI*2);
  ctx.fillStyle=rgba(c[3],.95); ctx.fill();
  ctx.restore();
}

var ENGINES={vice:drawVice,aurora:drawAurora,islamic:drawIslamic,waves:drawWaves,
             dunes:drawDunes,geometric:drawGeometric,facets:drawFacets,bloom:drawBloom,
             particles:drawParticles,topo:drawTopo,synthcity:drawSynthCity,marble:drawMarble,
             bauhaus:drawBauhaus,fractal:drawFractal,borealis:drawBorealis,calligraphy:drawCalligraphy};

/* ---- v2.2 engines: calm top third by construction ---- */
function q2(){var v=state.engineParams[state.style];return (v&&v[0]!=null?v[0]:50)/100}
function q2bg(x,w,h,a,b){var g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,w,h)}
function q2blob(x,X,Y,r,col,a){var g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,col);g.addColorStop(1,"transparent");x.save();x.globalAlpha=a;x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2);x.restore()}
function drawSilk(x,w,h,r,c){var m=Math.max(w,h),k=q2();q2bg(x,w,h,"#0b0a12",c[0]);x.fillStyle="rgba(8,7,16,.3)";x.fillRect(0,0,w,h);
  for(var i=0;i<4;i++)q2blob(x,w*r(),h*(.45+r()*.55),m*(.25+k*.3),c[i],.8)}
function drawRidge(x,w,h,r,c){q2bg(x,w,h,"#0d0c18",c[0]);q2blob(x,w*(.3+r()*.4),h*.47,w*.5,c[3],.7);
  var n=3+Math.round(q2()*3);for(var i=0;i<n;i++){var y=h*(.52+i*.42/n),a=h*.05,p=r()*6,f=1+r();
  x.beginPath();x.moveTo(0,h);for(var j=0;j<=60;j++)x.lineTo(w*j/60,y+Math.sin(p+j/60*f*3.14)*a);x.lineTo(w,h);
  x.fillStyle=c[1+i%2];x.fill();x.fillStyle="rgba(8,6,16,"+(.15+.6*i/n)+")";x.fill()}}
function drawNebula(x,w,h,r,c){q2bg(x,w,h,"#04040a","#0a0814");x.save();x.globalCompositeOperation="screen";
  var y0=h*(.55+r()*.12);for(var i=0;i<26;i++){var u=r();q2blob(x,w*u,y0+(u-.5)*h*.3+(r()-.5)*h*.14,w*(.14+r()*.3),c[i%4],.45+q2()*.3)}x.restore();
  for(var m=0;m<14;m++){var v=r();q2blob(x,w*v,y0+(v-.5)*h*.3+(r()-.5)*h*.1,w*(.05+r()*.12),"#04040a",.55)}
  for(var j=0;j<220;j++){var s=w/1200*(.6+r()*r()*3);x.fillStyle="rgba(255,255,255,"+(.2+r()*.6)+")";x.fillRect(r()*w,r()*h,s,s)}}
[["silk","Silk Mesh","حرير متدرج",drawSilk,"abstract","Softness","النعومة"],
 ["ridge","Quiet Dunes","كثبان هادئة",drawRidge,"nature","Layers","الطبقات"],
 ["nebula","Deep Nebula","سديم عميق",drawNebula,"nature","Density","الكثافة"]].forEach(function(e){
  ENGINES[e[0]]=e[3];STYLES.push({id:e[0],en:e[1],ar:e[2],enSub:"Calm, clock-friendly",arSub:"هادئ ومناسب للساعة",cat:e[4],icon:'<circle cx="12" cy="12" r="7"/>'});
  STYLE_CATS[e[0]]=e[4];ENGINE_PARAMS[e[0]]=[{en:e[5],ar:e[6]}];});

/* ---- v2.5 engines ---- */
function wav(x,w,h,y,a,f,p){x.beginPath();x.moveTo(0,h);for(var j=0;j<=80;j++){var u=j/80;x.lineTo(w*u,y+Math.sin(p+u*f)*a+Math.sin(p*2+u*f*2.3)*a*.35)}x.lineTo(w,h);x.closePath()}
function drawChrome(x,w,h,r,c){q2bg(x,w,h,"#07070d","#141426");var n=4+Math.round(q2()*4);for(var i=0;i<n;i++){var y=h*(.42+i*.55/n),g=x.createLinearGradient(0,y-h*.05,w,y+h*.14);
  [c[1],"#ffffff",c[2],"#08080f",c[3],"#0a0a12"].forEach(function(k,j){g.addColorStop(j/5,k)});wav(x,w,h,y,h*.035,3+r()*3,r()*6);x.fillStyle=g;x.fill()}}
function drawMist(x,w,h,r,c){q2bg(x,w,h,"#080c12",c[1]);for(var i=0;i<5;i++){var y=h*(.55+i*.1),s=w*(.07+i*.025);x.fillStyle=mix(c[1],"#05070a",.25+i*.17);x.fillRect(0,y,w,h-y);
  for(var X=0;X<w+s;X+=s*(.35+r()*.35)){var t=s*(1+r()*1.8);x.beginPath();x.moveTo(X-s*.4,y+2);x.lineTo(X,y-t);x.lineTo(X+s*.4,y+2);x.fill()}
  var g=x.createLinearGradient(0,y-h*.04,0,y+h*.09);g.addColorStop(0,"rgba(220,235,240,0)");g.addColorStop(.6,"rgba(220,235,240,"+(.04+q2()*.14)+")");g.addColorStop(1,"rgba(220,235,240,0)");x.fillStyle=g;x.fillRect(0,y-h*.04,w,h*.13)}}
function drawRings(x,w,h,r,c){q2bg(x,w,h,"#05050c","#100d1e");for(var i=0;i<140;i++){x.fillStyle="rgba(255,255,255,"+r()*.6+")";x.fillRect(r()*w,r()*h,w/500,w/500)}
  var X=w*(.4+r()*.2),Y=h*.66,R=w*(.2+r()*.08),a=-.45+r()*.3,n=5+Math.round(q2()*9);
  function ring(from,to){for(var i=0;i<n;i++){x.strokeStyle=c[1+i%3];x.globalAlpha=.85-i/n*.6;x.lineWidth=w*.009;x.beginPath();x.ellipse(X,Y,R*(1.35+i*.09),R*(.38+i*.025),a,from,to);x.stroke()}x.globalAlpha=1}
  ring(Math.PI,Math.PI*2);var g=x.createRadialGradient(X-R*.4,Y-R*.4,R*.1,X,Y,R);g.addColorStop(0,c[3]);g.addColorStop(.55,c[1]);g.addColorStop(1,"#090710");x.fillStyle=g;x.beginPath();x.arc(X,Y,R,0,7);x.fill();ring(0,Math.PI)}
function drawPaper(x,w,h,r,c){q2bg(x,w,h,mix(c[0],"#000000",.2),c[0]);var n=4+Math.round(q2()*3);x.save();x.shadowColor="rgba(0,0,0,.55)";x.shadowBlur=w*.04;x.shadowOffsetY=-w*.012;
  for(var i=0;i<n;i++){wav(x,w,h,h*(.45+i*.52/n),h*.035,2+r()*4,r()*6);x.fillStyle=mix(c[1+i%3],c[0],.45-.35*i/n);x.fill()}x.restore()}
function drawVein(x,w,h,r,c){q2bg(x,w,h,"#0a0a0d",mix(c[0],"#141418",.5));for(var i=0;i<14;i++)q2blob(x,r()*w,r()*h,w*(.2+r()*.3),c[1],.1);
  var n=3+Math.round(q2()*4);x.lineCap="round";for(var v=0;v<n;v++){var X=-w*.05,Y=h*(.4+r()*.65),d=-.5+r()*.5;for(var k=0;k<70&&X<w*1.05;k++){var nx=X+Math.cos(d)*w*.025,ny=Y+Math.sin(d)*w*.025;
  var a=Y<h*.35?.3:1,lw=w*(.004+r()*.008);x.strokeStyle=c[3];x.beginPath();x.moveTo(X,Y);x.lineTo(nx,ny);x.globalAlpha=a*.12;x.lineWidth=lw*5;x.stroke();x.globalAlpha=a*.95;x.lineWidth=lw;x.stroke();if(r()<.08){x.lineWidth=w*.001;x.beginPath();x.moveTo(X,Y);x.lineTo(X+w*.1*r(),Y+w*(r()-.5)*.2);x.stroke()}X=nx;Y=ny;d+=(r()-.5)*.7;d*=.9}}x.globalAlpha=1}
function drawOcean(x,w,h,r,c){q2bg(x,w,h,"#03070f",mix(c[1],"#020409",.55));for(var i=0;i<6;i++){wav(x,w,h,h*(.48+i*.09),h*.022,3+r()*4,r()*6);x.fillStyle=mix(c[1+i%2],"#02050b",.3+i*.11);x.globalAlpha=.8;x.fill()}
  x.globalAlpha=1;x.strokeStyle=c[3];var n=Math.round(10+q2()*50);for(var j=0;j<n;j++){x.globalAlpha=.15+r()*.45;x.lineWidth=w/600;x.beginPath();x.arc(r()*w,h*(.45+r()*.55),w*(.003+r()*r()*.018),0,7);x.stroke()}x.globalAlpha=1}
/* calmer Bauhaus: dark ground, a few large forms below the clock */
ENGINES.bauhaus=function(x,w,h,r,c){var v=state.engineParams.bauhaus||[50,50,50];q2bg(x,w,h,mix(c[0],"#101014",.5),c[0]);
  var s=w/3,top=h-s*4,k=.7+v[0]/100*.3;for(var row=0;row<4;row++)for(var col=0;col<3;col++){var X=col*s+s/2,Y=top+row*s+s/2,t=Math.floor(r()*5);
  x.save();x.translate(X,Y);x.rotate(Math.floor(r()*4)*Math.PI/2*(v[2]/50));x.fillStyle=mix(c[1+Math.floor(r()*3)],c[0],.18);var q=s/2*k;x.beginPath();
  if(t===0)x.arc(0,0,q,0,7);else if(t===1){x.moveTo(-q,q);x.arc(-q,q,q*2,-Math.PI/2,0)}else if(t===2)x.arc(0,0,q,0,Math.PI);else if(t===3)x.rect(-q,-q,q*2,q*2);
  if(row||t<2)x.fill();x.restore();x.fillStyle="rgba(255,255,255,"+v[1]/250+")";x.fillRect(X-s/2,Y-s/2,w/250,w/250)}};
[["chrome","Liquid Chrome","كروم سائل",drawChrome,"abstract","Folds","الطيّات"],["mist","Forest Mist","ضباب الغابة",drawMist,"nature","Fog","الضباب"],
 ["rings","Cosmic Rings","حلقات كونية",drawRings,"nature","Rings","الحلقات"],["paper","Paper Cut","طبقات ورقية",drawPaper,"abstract","Layers","الطبقات"],
 ["goldvein","Gold Vein","عروق ذهبية",drawVein,"abstract","Veins","العروق"],["ocean","Ocean Depth","أعماق المحيط",drawOcean,"nature","Bubbles","الفقاعات"]].forEach(function(e){
  ENGINES[e[0]]=e[3];STYLES.push({id:e[0],en:e[1],ar:e[2],enSub:"Calm, clock-friendly",arSub:"هادئ ومناسب للساعة",cat:e[4],icon:'<path d="M3 16c4-6 6 2 10-3s6-1 8-3"/>'});
  STYLE_CATS[e[0]]=e[4];ENGINE_PARAMS[e[0]]=[{en:e[5],ar:e[6]}];});

/* ============================== overlays + render ============================== */
var grainCanvas=null;
function makeGrain(){
  grainCanvas=document.createElement("canvas");
  grainCanvas.width=grainCanvas.height=180;
  var g=grainCanvas.getContext("2d");
  var img=g.createImageData(180,180);
  var rng=makeRng("grain-fixed");
  for(var i=0;i<img.data.length;i+=4){
    var v=Math.floor(rng()*255);
    img.data[i]=img.data[i+1]=img.data[i+2]=v; img.data[i+3]=255;
  }
  g.putImageData(img,0,0);
}
var TEXT_FONTS={
  serif:'Georgia,"Noto Serif","Noto Naskh Arabic",serif',
  sans:'system-ui,Roboto,sans-serif',
  display:'ui-monospace,"Droid Sans Mono",Menlo,Consolas,monospace'
};
TEXT_FONTS.cairo=TEXT_FONTS.sans; TEXT_FONTS.amiri=TEXT_FONTS.serif;
function drawTextOverlay(ctx,w,h,c){
  var text=(state.text||"").trim();
  if(!text)return;
  ensureState();
  var ts=state.textStyle, min=Math.min(w,h);
  var arabic=/[\u0600-\u06FF]/.test(text);
  /* Arabic-friendly fonts win automatically for Arabic script unless Amiri/Cairo chosen */
  var fontKey=ts.font;
  if(arabic&&fontKey!=="amiri"&&fontKey!=="cairo")fontKey="cairo";
  var size=min*.052*(ts.size/100);
  var spacing=size*ts.spacing/100*.55;
  ctx.save();
  ctx.direction=arabic?"rtl":"ltr";
  ctx.textBaseline="middle";
  function setFont(px){ ctx.font=ts.weight+" "+px+"px "+TEXT_FONTS[fontKey]; }
  setFont(size);
  try{ ctx.letterSpacing=spacing+"px"; }catch(e){}
  var maxW=w*.88, measured=ctx.measureText(text).width+spacing*Math.max(0,text.length-1);
  if(measured>maxW){
    size=size*maxW/measured; spacing=size*ts.spacing/100*.55;
    setFont(size);
    try{ ctx.letterSpacing=spacing+"px"; }catch(e){}
    measured=ctx.measureText(text).width+spacing*Math.max(0,text.length-1);
  }
  var y=h*ts.y/100;
  var cx=ts.align==="left"?w*.08:(ts.align==="right"?w*.92:w/2);
  if(ts.glow>0){
    ctx.shadowColor=rgba(c[1],.25+ts.glow/100*.6);
    ctx.shadowBlur=size*(.12+ts.glow/100*.75);
    ctx.shadowOffsetY=size*.03;
  }else{
    ctx.shadowColor="rgba(0,0,0,.55)"; ctx.shadowBlur=size*.3; ctx.shadowOffsetY=size*.04;
  }
  ctx.fillStyle=rgba(mix(c[3],"#ffffff",.35),.97);
  ctx.lineJoin="round";
  function paint(str,x,yy){
    if(ts.stroke>0){
      ctx.lineWidth=Math.max(1,size*ts.stroke/100*.16);
      ctx.strokeStyle=rgba(mix(c[0],"#000000",.35),.9);
      ctx.strokeText(str,x,yy);
    }
    ctx.fillText(str,x,yy);
  }
  /* Arc text: per-glyph along a curve. Skipped for Arabic so letter
     joining/shaping stays correct — canvas fillText shapes RTL natively. */
  if(ts.arc!==0&&!arabic){
    try{ ctx.letterSpacing="0px"; }catch(e){}
    var chars=text.split("");
    var widths=chars.map(function(ch){return ctx.measureText(ch).width});
    var total=widths.reduce(function(a,b){return a+b},0)+spacing*(chars.length-1);
    var theta=Math.abs(ts.arc)/100*1.5;               /* total sweep, radians */
    var R=Math.max(total/Math.max(theta,.05),min*.4);
    var startX=cx-(ts.align==="left"?0:(ts.align==="right"?total:total/2));
    var centerX=startX+total/2;
    var run=-total/2;
    ctx.textAlign="center";
    chars.forEach(function(ch,i){
      var mid=run+widths[i]/2;
      var ang=mid/R;
      var px=centerX+Math.sin(ang)*R;
      /* +arc lifts the middle (arch), -arc drops it (smile); ends stay at y */
      var py=y - Math.sign(ts.arc)*(Math.cos(ang)-Math.cos(theta/2))*R;
      ctx.save();
      ctx.translate(px,py);
      ctx.rotate(Math.sign(ts.arc)*ang);
      paint(ch,0,0);
      ctx.restore();
      run+=widths[i]+spacing;
    });
  }else{
    ctx.textAlign=ts.align;
    paint(text,cx,y);
    /* fine rule under the caption */
    var tw=Math.min(measured,maxW);
    var ruleX=ts.align==="left"?cx:(ts.align==="right"?cx-tw*.36:cx-tw*.18);
    ctx.shadowBlur=0;
    ctx.fillStyle=rgba(c[3],.75);
    ctx.fillRect(ruleX,y+size*.78,tw*.36,Math.max(1.5,min*.0022));
  }
  try{ ctx.letterSpacing="0px"; }catch(e){}
  ctx.restore();
}
function drawMesh(ctx,w,h,c){
  ensureState();
  var g=ctx.createLinearGradient(0,0,w,h);
  g.addColorStop(0,mix(c[0],"#000000",.25));
  g.addColorStop(1,mix(c[0],c[1],.18));
  ctx.fillStyle=g; ctx.fillRect(0,0,w,h);
  var maxD=Math.max(w,h);
  ctx.save();
  state.mesh.points.forEach(function(pt){
    var x=pt.x*w, y=pt.y*h, r=maxD*pt.r/100*.95;
    var rg=ctx.createRadialGradient(x,y,0,x,y,r);
    rg.addColorStop(0,rgba(pt.c,.96));
    rg.addColorStop(.45,rgba(pt.c,.55));
    rg.addColorStop(1,rgba(pt.c,0));
    ctx.fillStyle=rg;
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  });
  /* soft sheen so flat blends keep depth */
  ctx.globalCompositeOperation="screen";
  state.mesh.points.forEach(function(pt){
    blob(ctx,pt.x*w,pt.y*h,maxD*pt.r/100*.42,mix(pt.c,"#ffffff",.35),.20);
  });
  ctx.restore();
}
function drawLayer(ctx,w,h,c){
  ensureState();
  var L=state.layer;
  if(!L.on||L.opacity<=0)return;
  var min=Math.min(w,h);
  var col=c[L.colorIdx]||c[3];
  var alpha=L.opacity/100;
  var sc=.35+L.scale/100*1.85;
  ctx.save();
  ctx.globalAlpha=alpha;
  ctx.globalCompositeOperation=L.blend==="normal"?"source-over":L.blend;
  ctx.fillStyle=col; ctx.strokeStyle=col;
  if(L.type==="dots"){
    var sp=min*.058*sc, r=Math.max(1,sp*.17);
    for(var yy=sp/2;yy<h+sp;yy+=sp)
      for(var xx=sp/2;xx<w+sp;xx+=sp){
        ctx.beginPath(); ctx.arc(xx,yy,r,0,Math.PI*2); ctx.fill();
      }
  }else if(L.type==="grid"){
    var gsp=min*.072*sc;
    ctx.lineWidth=Math.max(1,min*.0022*sc);
    ctx.beginPath();
    for(var gx=gsp;gx<w;gx+=gsp){ ctx.moveTo(gx,0); ctx.lineTo(gx,h); }
    for(var gy=gsp;gy<h;gy+=gsp){ ctx.moveTo(0,gy); ctx.lineTo(w,gy); }
    ctx.stroke();
  }else if(L.type==="diag"){
    var dsp=min*.06*sc;
    ctx.lineWidth=Math.max(1,min*.004*sc);
    ctx.beginPath();
    for(var d=-h;d<w+h;d+=dsp){ ctx.moveTo(d,0); ctx.lineTo(d+h,h); }
    ctx.stroke();
  }else if(L.type==="star"){
    var ssp=min*.17*sc, sr=ssp*.42;
    ctx.lineWidth=Math.max(1,min*.0026*sc);
    var row=0;
    for(var sy=ssp/2;sy<h+ssp;sy+=ssp,row++)
      for(var sx=ssp/2+(row%2?ssp/2:0);sx<w+ssp;sx+=ssp){
        star8Path(ctx,sx,sy,sr,0); ctx.stroke();
        ctx.beginPath(); ctx.arc(sx,sy,Math.max(1,sr*.1),0,Math.PI*2); ctx.fill();
      }
  }else if(L.type==="noise"){
    if(!grainCanvas)makeGrain();
    ctx.globalAlpha=alpha*.95;
    var pat=ctx.createPattern(grainCanvas,"repeat");
    if(pat&&pat.setTransform&&window.DOMMatrix){
      try{ pat.setTransform(new DOMMatrix().scale(sc)); }catch(e){}
    }
    ctx.fillStyle=pat; ctx.fillRect(0,0,w,h);
  }else if(L.type==="frame"){
    var inset=min*.055*sc;
    ctx.lineWidth=Math.max(1.2,min*.004*sc);
    for(var i=0;i<3;i++){
      var ins=inset*(1+i*.85), rad=min*.06*sc;
      ctx.beginPath();
      if(ctx.roundRect)ctx.roundRect(ins,ins,w-ins*2,h-ins*2,rad);
      else ctx.rect(ins,ins,w-ins*2,h-ins*2);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(w/2,h/2,min*.30*sc,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.arc(w/2,h/2,min*.345*sc,0,Math.PI*2);
    ctx.setLineDash([min*.018,min*.014]); ctx.stroke(); ctx.setLineDash([]);
  }else if(L.type==="arches"){
    ctx.globalAlpha=alpha*.8;
    var aw=w*.34*sc, ah=h*.72*sc;
    [[.16,c[1]],[.5,col],[.84,c[2]]].forEach(function(pair,idx){
      var ax=w*pair[0]-aw/2, ay=h-ah+(idx===1?-h*.06:0);
      var grad=ctx.createLinearGradient(0,ay,0,h);
      grad.addColorStop(0,rgba(pair[1],.85));
      grad.addColorStop(1,rgba(pair[1],.05));
      ctx.fillStyle=grad;
      ctx.beginPath();
      ctx.moveTo(ax,h);
      ctx.lineTo(ax,ay+aw/2);
      ctx.arc(ax+aw/2,ay+aw/2,aw/2,Math.PI,0);
      ctx.lineTo(ax+aw,h);
      ctx.closePath(); ctx.fill();
    });
  }
  ctx.restore();
}
function renderBase(ctx,w,h,c){
  if(state.photoOn&&photoImg){
    drawPhoto(ctx,w,h,c);
  }else if(state.mesh&&state.mesh.on){
    drawMesh(ctx,w,h,c);
  }else{
    var rng=makeRng(state.seed+"::"+state.style);
    ENGINES[state.style](ctx,w,h,rng,c,state);
  }
}
/* Animation perf: the engine/photo/mesh base is static between frames, so
   render it once to an offscreen canvas and composite per frame instead of
   re-running the full engine at 30fps. Key covers every input renderBase
   reads (settingsCode) plus size and photo identity. */
var animBaseCanvas=null, animBaseKey="";
function render(ctx,w,h){
  var c=colors();
  if(animActive){
    var key=settingsCode()+"|"+w+"x"+h+"|"+c.join(",")+"|"+(state.photoOn&&photoImg?photoName+photoImg.width+"x"+photoImg.height+"|"+state.photoMode+"|"+state.photoBlur+"|"+state.photoTint:"");
    if(key!==animBaseKey||!animBaseCanvas){
      animBaseCanvas=document.createElement("canvas");
      animBaseCanvas.width=w; animBaseCanvas.height=h;
      renderBase(animBaseCanvas.getContext("2d"),w,h,c);
      animBaseKey=key;
    }
    ctx.drawImage(animBaseCanvas,0,0);
  }else{
    renderBase(ctx,w,h,c);
  }
  if(animActive)drawAnimOverlay(ctx,w,h,c,animT);
  var calm={aurora:.4,islamic:.42,waves:.2,geometric:.4,facets:.45,particles:.3,topo:.3,marble:.45,borealis:.35,calligraphy:.4,bloom:.15}[state.style];
  if(calm&&!state.photoOn&&!(state.mesh&&state.mesh.on)){var tg=ctx.createLinearGradient(0,0,0,h*.45);tg.addColorStop(0,"rgba(8,6,18,"+calm+")");tg.addColorStop(.6,"rgba(8,6,18,"+calm*.7+")");tg.addColorStop(1,"rgba(8,6,18,0)");ctx.fillStyle=tg;ctx.fillRect(0,0,w,h*.45);}
  drawLayer(ctx,w,h,c);
  if(state.grain>0){
    if(!grainCanvas)makeGrain();
    ctx.save();
    ctx.globalAlpha=state.grain/420;
    ctx.globalCompositeOperation="overlay";
    ctx.fillStyle=ctx.createPattern(grainCanvas,"repeat");
    ctx.fillRect(0,0,w,h);
    ctx.restore();
  }
  if(state.vignette>0){
    var r=Math.hypot(w,h)/2;
    var g=ctx.createRadialGradient(w/2,h/2,r*.42,w/2,h/2,r);
    g.addColorStop(0,"rgba(0,0,0,0)");
    g.addColorStop(1,"rgba(0,0,0,"+(state.vignette/130).toFixed(3)+")");
    ctx.fillStyle=g; ctx.fillRect(0,0,w,h);
  }
  drawTextOverlay(ctx,w,h,c);
}
var previewQueued=false, hashTimer=null;
var previewCost=0,sliding=false;
/* draft resolution while a slider is held, full preview on release */
document.addEventListener("input",function(e){if(e.target.type==="range")sliding=true},true);
["change","pointerup","pointercancel"].forEach(function(n){document.addEventListener(n,function(){if(sliding){sliding=false;renderPreview()}},true)});
function renderPreview(){
  if(animating){ updateMeta(); scheduleHash(); return; }
  if(previewQueued)return;
  previewQueued=true;
  setTimeout(function(){requestAnimationFrame(function(){
    var t0=performance.now();
    previewQueued=false;
    var size=sizeObj(state.size);
    var heavy=/^(borealis|fractal|marble)$/.test(state.style);
    var cap=sliding?(heavy?340:440):(window.innerWidth<640?(heavy?640:820):1050);
    var scale=Math.min(1,cap/Math.max(size.w,size.h));
    var canvas=$("preview");
    canvas.width=Math.round(size.w*scale);
    canvas.height=Math.round(size.h*scale);
    render(canvas.getContext("2d"),canvas.width,canvas.height);
    updateMeta();
    previewCost=performance.now()-t0;
  })},previewCost>40?80:0);
  scheduleHash();
}
function scheduleHash(){
  clearTimeout(hashTimer);
  hashTimer=setTimeout(function(){
    try{ history.replaceState(null,"","#w="+encodeURIComponent(settingsCode())); }catch(e){}
  },400);
}
function updateMeta(){
  var size=sizeObj(state.size);
  $("metaStyle").textContent=styleObj(state.style)[lang];
  $("metaPalette").textContent=state.palette==="custom"?t("custom"):paletteObj(state.palette)[lang];
  $("metaSeed").textContent=state.seed;
  $("metaDims").textContent=size.w+"×"+size.h;
  $("preview").setAttribute("aria-label",
    styleObj(state.style)[lang]+" wallpaper, "+size.w+" by "+size.h+", seed "+state.seed);
  var c=colors();
  document.documentElement.style.setProperty("--a1",c[1]);
  document.documentElement.style.setProperty("--a2",c[2]);
  document.documentElement.style.setProperty("--b1",readableOnWhite(c[1]));
  document.documentElement.style.setProperty("--b2",readableOnWhite(c[2]));
  var fav=isFavorite();
  $("favBtn").classList.toggle("fav-on",fav);
  $("favBtn").setAttribute("aria-pressed",String(fav));
  updateUndoUI();
  updateQualityInfo();
  updateFilenamePreview();
  updateShareLinks();
}

/* ============================== settings code / share link ============================== */
function settingsCode(){
  ensureState();
  /* only non-default engine params travel, as styleIndex:v.v.v entries */
  var paramCode=[];
  STYLES.forEach(function(st,idx){
    var arr=state.engineParams[st.id];
    if(arr.some(function(v){return v!==50}))paramCode.push(idx+":"+arr.join("."));
  });
  var L=state.layer, T=state.textStyle, M=state.mesh;
  var layerCode=[L.on?1:0,L.type,L.opacity,L.scale,L.blend,L.colorIdx].join(",");
  var textCode=[T.font,T.size,T.weight,T.spacing,T.stroke,T.glow,T.arc,T.y,T.align].join(",");
  var meshCode=(M.on?1:0)+":"+M.points.map(function(pt){
    return Math.round(pt.x*1000)+"."+Math.round(pt.y*1000)+"."+pt.r+"."+pt.c.slice(1);
  }).join(";");
  var parts=["WF4",state.style,state.palette,state.seed,state.complexity,state.glow,
             state.grain,state.vignette,state.size,state.customW,state.customH,
             state.textPos,encodeURIComponent(state.text||""),
             state.palette==="custom"?state.custom.join(","):"",
             paramCode.join(";"),state.exportSS,state.dither?1:0,
             layerCode,textCode,meshCode];
  return parts.join("|");
}
function shareLink(){ return SITE_URL+"#w="+encodeURIComponent(settingsCode()); }
function applyCode(code){
  code=String(code||"").trim();
  /* accept a full share link too */
  var hashIdx=code.indexOf("#w=");
  if(hashIdx>=0){
    try{ code=decodeURIComponent(code.slice(hashIdx+3)); }catch(e){ return false; }
  }
  var parts=code.split("|");
  if((parts[0]!=="WF1"&&parts[0]!=="WF2"&&parts[0]!=="WF3"&&parts[0]!=="WF4")||parts.length<9)return false;
  if(!styleObj(parts[1])||!sizeObj(parts[8]))return false;
  if(parts[2]!=="custom"&&!paletteObj(parts[2]))return false;
  pushUndo("actRestore");
  state.style=parts[1]; state.palette=parts[2];
  state.seed=String(parts[3]||state.seed).replace(/[|\s<>"'`]+/g,"-").slice(0,40);
  state.complexity=clampNum(parts[4],state.complexity,0,100);
  state.glow=clampNum(parts[5],state.glow,0,100);
  state.grain=clampNum(parts[6],state.grain,0,100);
  state.vignette=clampNum(parts[7],state.vignette,0,100);
  state.size=parts[8];
  if(parts[0]==="WF2"||parts[0]==="WF3"||parts[0]==="WF4"){
    state.customW=clampNum(parts[9],state.customW,200,8000);
    state.customH=clampNum(parts[10],state.customH,200,8000);
    if(["top","center","bottom"].indexOf(parts[11])>=0)state.textPos=parts[11];
    try{ state.text=decodeURIComponent(parts[12]||"").slice(0,60); }catch(e){ state.text=""; }
    if(state.palette==="custom"&&parts[13]){
      var cols=parts[13].split(",");
      if(cols.length>=2&&cols.length<=6&&cols.every(function(x){return /^#[0-9a-fA-F]{6}$/.test(x)}))state.custom=cols.slice(0,6);
    }
    if(parts[0]==="WF3"||parts[0]==="WF4"){
      ensureState();
      STYLES.forEach(function(st){
        state.engineParams[st.id]=(ENGINE_PARAMS[st.id]||[]).map(function(){return 50});
      });
      String(parts[14]||"").split(";").forEach(function(entry){
        var kv=entry.split(":");
        var st=STYLES[Number(kv[0])];
        if(!st||!kv[1])return;
        var vals=kv[1].split(".");
        state.engineParams[st.id]=(ENGINE_PARAMS[st.id]||[]).map(function(_,i){
          return clampNum(vals[i],50,0,100);
        });
      });
      state.exportSS=parts[15]==="2"?2:1;
      state.dither=parts[16]!=="0";
    }
    if(parts[0]==="WF4"){
      var lc=String(parts[17]||"").split(",");
      state.layer={on:lc[0]==="1",type:lc[1],opacity:lc[2],scale:lc[3],blend:lc[4],colorIdx:lc[5]};
      var tc=String(parts[18]||"").split(",");
      state.textStyle={font:tc[0],size:tc[1],weight:tc[2],spacing:tc[3],stroke:tc[4],
                       glow:tc[5],arc:tc[6],y:tc[7],align:tc[8]};
      var mc=String(parts[19]||"").split(":");
      var mpts=String(mc[1]||"").split(";").filter(Boolean).map(function(en){
        var f=en.split(".");
        return {x:Number(f[0])/1000,y:Number(f[1])/1000,r:Number(f[2]),c:"#"+(f[3]||"ff2e88")};
      });
      state.mesh={on:mc[0]==="1",points:mpts};
      if(state.mesh.on)state.photoOn=false;
    }else{
      /* older links restore exactly: no layer, default text style, no mesh */
      state.layer={on:false,type:"dots",opacity:38,scale:50,blend:"screen",colorIdx:3};
      state.textStyle={font:"serif",size:100,weight:600,spacing:0,stroke:0,glow:35,arc:0,
                       y:state.textPos==="top"?13:(state.textPos==="center"?50:87),align:"center"};
      state.mesh={on:false,points:state.mesh?state.mesh.points:[]};
    }
    ensureState();
  }else if(state.palette==="custom"&&parts[9]){
    var cols1=parts[9].split(",");
    if(cols1.length===4&&cols1.every(function(x){return /^#[0-9a-fA-F]{6}$/.test(x)}))state.custom=cols1.slice(0,6);
  }
  if(state.palette!=="custom"){
    var p=paletteObj(state.palette);
    state.custom=[p.colors[0],p.colors[1],p.colors[2],p.colors[3]];
  }
  syncAll(); pushHistory();
  return true;
}

/* Darken an accent until white text on it reaches WCAG AA (4.5:1). */
function readableOnWhite(x){
  var n=parseInt(x.slice(1),16),c=[n>>16,n>>8&255,n&255];
  function lum(v){v=v.map(function(k){k/=255;return k<=.04045?k/12.92:Math.pow((k+.055)/1.055,2.4)});return .2126*v[0]+.7152*v[1]+.0722*v[2]}
  while(1.05/(lum(c)+.05)<4.5)c=c.map(function(k){return Math.floor(k*.95)});
  return "rgb("+c.join(",")+")";
}

/* ============================== UI builders ============================== */
function svgIcon(paths){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths+'</svg>'}
function buildPresets(){
  var grid=$("presetGrid"); grid.innerHTML="";
  PRESETS.forEach(function(pr){
    var pal=paletteObj(pr.palette);
    var b=document.createElement("button");
    b.type="button"; b.className="preset";
    b.setAttribute("aria-label",pr[lang]+" — "+styleObj(pr.style)[lang]);
    b.innerHTML='<span class="pname">'+pr[lang]+'</span>';
    b.insertBefore(getPresetThumb(pr),b.firstChild);
    b.addEventListener("click",function(){
      pushUndo("actPreset");
      state.style=pr.style; state.palette=pr.palette; state.seed=pr.seed;
      state.complexity=pr.complexity; state.glow=pr.glow;
      state.grain=pr.grain; state.vignette=pr.vignette;
      state.custom=[pal.colors[0],pal.colors[1],pal.colors[2],pal.colors[3]];
      ensureState();
      state.mesh.on=false; state.layer.on=false;
      state.engineParams[pr.style]=(ENGINE_PARAMS[pr.style]||[]).map(function(){return 50});
      syncAll(); pushHistory(); toast(t("toastPreset"));
    });
    grid.appendChild(b);
  });
}
function getStyleThumb(st){
  var key=st.id+"|"+state.palette+"|"+state.custom.join(",");
  var snapshot=clone(state);
  var cv=document.createElement("canvas");
  cv.className="thumb"; cv.width=216; cv.height=130;
  cv.setAttribute("aria-hidden","true");
  lazyRender(cv,function(){
    if(!styleThumbCache[key]){
      if(Object.keys(styleThumbCache).length>72)styleThumbCache={};
      var off=document.createElement("canvas");
      off.width=216; off.height=130;
      var temp=clone(snapshot);
      temp.engineParams=clone(snapshot.engineParams||{});
      temp.style=st.id; temp.seed="WALLORA-THUMB";
      temp.complexity=62; temp.glow=62; temp.grain=0; temp.vignette=18;
      temp.photoOn=false; temp.text=""; temp.layer={on:false}; temp.mesh={on:false,points:[]};
      withState(temp,function(){ render(off.getContext("2d"),off.width,off.height); });
      styleThumbCache[key]=off;
    }
    cv.getContext("2d").drawImage(styleThumbCache[key],0,0);
  });
  return cv;
}
function buildStyles(){
  ensureState();
  var seg=$("catSeg"); seg.innerHTML="";
  [["all","catAll"],["nature","catNature"],["geometric","catGeometric"],
   ["abstract","catAbstract"],["neon","catNeon"]].forEach(function(pair){
    var b=document.createElement("button");
    b.type="button"; b.textContent=t(pair[1]);
    b.setAttribute("aria-pressed",String(styleFilter===pair[0]));
    b.addEventListener("click",function(){ styleFilter=pair[0]; buildStyles(); });
    seg.appendChild(b);
  });
  var grid=$("styleGrid"); grid.innerHTML="";
  var q=styleQuery.trim().toLowerCase();
  var shown=STYLES.filter(function(st){
    if(styleFilter!=="all"&&st.cat!==styleFilter)return false;
    if(!q)return true;
    return (st.en+" "+st.ar+" "+st.enSub+" "+st.arSub).toLowerCase().indexOf(q)>=0;
  });
  $("styleCount").textContent="\u00b7 "+shown.length;
  if(!shown.length){
    var empty=document.createElement("p");
    empty.className="strip-empty"; empty.textContent=t("noStyles");
    grid.appendChild(empty);
    return;
  }
  shown.forEach(function(st){
    var b=document.createElement("button");
    b.type="button"; b.className="pick";
    b.setAttribute("aria-pressed",String(state.style===st.id));
    b.setAttribute("aria-label",st[lang]+" — "+st[lang+"Sub"]);
    b.appendChild(getStyleThumb(st));
    var label=document.createElement("span");
    label.className="pick-label";
    label.innerHTML=svgIcon(st.icon)+"<span>"+st[lang]+"<small>"+st[lang+"Sub"]+"</small></span>";
    b.appendChild(label);
    b.addEventListener("click",function(){
      if(state.style===st.id)return;
      pushUndo("actStyle");
      state.style=st.id; buildStyles(); buildEngineSliders(); renderPreview(); markBatchStale();
    });
    grid.appendChild(b);
  });
}
function buildEngineSliders(){
  ensureState();
  $("engineTuneName").textContent=styleObj(state.style)[lang];
  var box=$("engineSliders"); box.innerHTML="";
  (ENGINE_PARAMS[state.style]||[]).forEach(function(def,idx){
    var row=document.createElement("div"); row.className="slider-row";
    var label=document.createElement("label");
    label.textContent=def[lang];
    label.htmlFor="engine-slider-"+idx;
    var input=document.createElement("input");
    input.type="range"; input.min=0; input.max=100;
    input.value=state.engineParams[state.style][idx];
    input.id="engine-slider-"+idx;
    var out=document.createElement("output");
    out.textContent=input.value;
    input.addEventListener("input",function(){
      if(!input.dataset.ck){ input.dataset.ck="1"; pushUndo("actEdit"); }
      state.engineParams[state.style][idx]=Number(input.value);
      out.textContent=input.value;
      renderPreview();
    });
    input.addEventListener("change",function(){ delete input.dataset.ck; });
    row.appendChild(label); row.appendChild(input); row.appendChild(out);
    box.appendChild(row);
  });
}
function effectiveSS(size){
  if(state.exportSS!==2)return 1;
  return (size.w*size.h*4<=16777216)?2:1;
}
function buildExportQuality(){
  ensureState();
  var seg=$("ssSeg"); seg.innerHTML="";
  [[1,"ss1"],[2,"ss2"]].forEach(function(pair){
    var b=document.createElement("button");
    b.type="button"; b.textContent=t(pair[1]);
    b.setAttribute("aria-pressed",String(state.exportSS===pair[0]));
    b.addEventListener("click",function(){
      if(state.exportSS===pair[0])return;
      state.exportSS=pair[0];
      buildExportQuality(); updateQualityInfo(); scheduleHash();
      toast(t("toastSs"));
    });
    seg.appendChild(b);
  });
  var db=$("ditherBtn");
  db.setAttribute("aria-pressed",String(!!state.dither));
  db.classList.toggle("toggle-on",!!state.dither);
  updateQualityInfo();
}
function updateQualityInfo(){
  var size=sizeObj(state.size);
  var ss=effectiveSS(size);
  var ssText=state.exportSS===2?(ss===2?t("qSs2"):t("qSsCap")):t("qSs1");
  $("qualityInfo").textContent=t("qualityLine")
    .replace("{dims}",size.w+"\u00d7"+size.h)
    .replace("{mp}",(size.w*size.h/1000000).toFixed(1))
    .replace("{ss}",ssText)
    .replace("{dither}",state.dither?t("qDitherOn"):t("qDitherOff"))
    .replace("{fmt}",state.format.toUpperCase());
}
function buildPalettes(){
  var list=$("paletteList"); list.innerHTML="";
  $("paletteCount").textContent="· "+PALETTES.length;
  PALETTES.forEach(function(p){
    var b=document.createElement("button");
    b.type="button"; b.className="swatch";
    b.setAttribute("aria-pressed",String(state.palette===p.id));
    var dots=p.colors.map(function(col){return '<i style="background:'+col+'"></i>'}).join("");
    b.innerHTML='<span class="dots" aria-hidden="true">'+dots+"</span><span>"+p[lang]+"</span>";
    b.addEventListener("click",function(){
      if(state.palette!==p.id)pushUndo("actPalette");
      state.palette=p.id;
      state.custom=[p.colors[0],p.colors[1],p.colors[2],p.colors[3]];
      buildPalettes(); buildCustom(); buildLayer(); renderPreview(); markBatchStale();
    });
    list.appendChild(b);
  });
}
function buildCustom(){
  var row=$("customRow"); row.innerHTML="";
  var bar=document.createElement("div");
  bar.className="gradient-bar"; bar.setAttribute("aria-hidden","true");
  function paintBar(){
    bar.style.background="linear-gradient(90deg,"+state.custom.filter(function(x){return /^#[0-9a-fA-F]{6}$/.test(x)}).join(",")+")";
  }
  paintBar(); row.appendChild(bar);
  state.custom.forEach(function(col,idx){
    var line=document.createElement("div"); line.className="stop-row";
    var input=document.createElement("input");
    input.type="color"; input.value=col;
    input.setAttribute("aria-label",t("colorStop")+" "+(idx+1));
    var hex=document.createElement("span");
    hex.className="hex"; hex.textContent=col;
    input.addEventListener("input",function(){
      state.custom[idx]=input.value;
      hex.textContent=input.value;
      if(state.palette!=="custom"){ state.palette="custom"; buildPalettes(); }
      paintBar(); renderPreview(); markBatchStale();
    });
    function miniBtn(label,path,disabled,fn){
      var b=document.createElement("button");
      b.type="button"; b.className="icon-btn mini";
      b.setAttribute("aria-label",label); b.title=label; b.disabled=disabled;
      b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
      b.addEventListener("click",fn);
      return b;
    }
    var up=miniBtn(t("moveUp"),'<path d="M12 19V5m0 0-6 6m6-6 6 6"/>',idx===0,function(){
      var tmp=state.custom[idx-1]; state.custom[idx-1]=state.custom[idx]; state.custom[idx]=tmp;
      state.palette="custom"; buildPalettes(); buildCustom(); renderPreview(); markBatchStale();
    });
    var down=miniBtn(t("moveDown"),'<path d="M12 5v14m0 0 6-6m-6 6-6-6"/>',idx===state.custom.length-1,function(){
      var tmp=state.custom[idx+1]; state.custom[idx+1]=state.custom[idx]; state.custom[idx]=tmp;
      state.palette="custom"; buildPalettes(); buildCustom(); renderPreview(); markBatchStale();
    });
    var del=miniBtn(t("remove"),'<path d="M5 5l14 14M19 5L5 19"/>',state.custom.length<=2,function(){
      state.custom.splice(idx,1);
      state.palette="custom"; buildPalettes(); buildCustom(); renderPreview(); markBatchStale();
    });
    line.appendChild(input); line.appendChild(hex);
    line.appendChild(up); line.appendChild(down); line.appendChild(del);
    row.appendChild(line);
  });
}
function buildSliders(){
  var box=$("sliders"); box.innerHTML="";
  SLIDERS.forEach(function(s){
    var row=document.createElement("div"); row.className="slider-row";
    var label=document.createElement("label");
    label.textContent=s[lang]; label.htmlFor="slider-"+s.id;
    var input=document.createElement("input");
    input.type="range"; input.min=0; input.max=100; input.value=state[s.id];
    input.id="slider-"+s.id;
    var out=document.createElement("output");
    out.textContent=state[s.id];
    input.addEventListener("input",function(){
      if(!input.dataset.ck){ input.dataset.ck="1"; pushUndo("actEdit"); }
      state[s.id]=Number(input.value);
      out.textContent=input.value;
      renderPreview();
    });
    input.addEventListener("change",function(){ delete input.dataset.ck; });
    row.appendChild(label); row.appendChild(input); row.appendChild(out);
    box.appendChild(row);
  });
}
function buildTextPos(){
  ensureState();
  var seg=$("textPosSeg"); seg.innerHTML="";
  [["top","posTop",13],["center","posCenter",50],["bottom","posBottom",87]].forEach(function(tr){
    var b=document.createElement("button");
    b.type="button"; b.textContent=t(tr[1]);
    b.setAttribute("aria-pressed",String(state.textStyle.y===tr[2]));
    b.addEventListener("click",function(){
      pushUndo("actText");
      state.textPos=tr[0]; state.textStyle.y=tr[2];
      buildTextPos(); buildTextStudio(); renderPreview();
    });
    seg.appendChild(b);
  });
}
/* ---------- Phase 4: layers, mesh, text studio, palette library ---------- */
function makeSeg(el,options,current,onPick){
  el.innerHTML="";
  options.forEach(function(opt){
    var b=document.createElement("button");
    b.type="button"; b.textContent=opt[1];
    if(opt[2])b.style.fontFamily=opt[2];
    b.setAttribute("aria-pressed",String(String(current)===String(opt[0])));
    b.addEventListener("click",function(){ onPick(opt[0]); });
    el.appendChild(b);
  });
}
function makeSliderRow(box,id,label,min,max,val,onInput,checkpoint){
  var row=document.createElement("div"); row.className="slider-row";
  var lab=document.createElement("label");
  lab.textContent=label; lab.htmlFor=id;
  var input=document.createElement("input");
  input.type="range"; input.min=min; input.max=max; input.value=val; input.id=id;
  var out=document.createElement("output");
  out.textContent=val;
  input.addEventListener("input",function(){
    if(checkpoint&&!input.dataset.ck){ input.dataset.ck="1"; pushUndo(checkpoint); }
    out.textContent=input.value;
    onInput(Number(input.value));
  });
  input.addEventListener("change",function(){ delete input.dataset.ck; });
  row.appendChild(lab); row.appendChild(input); row.appendChild(out);
  box.appendChild(row);
  return input;
}
var LAYER_TYPES=[
  ["dots","layDots",'<circle cx="6" cy="6" r="1.6" fill="currentColor"/><circle cx="12" cy="6" r="1.6" fill="currentColor"/><circle cx="18" cy="6" r="1.6" fill="currentColor"/><circle cx="6" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="18" cy="12" r="1.6" fill="currentColor"/><circle cx="6" cy="18" r="1.6" fill="currentColor"/><circle cx="12" cy="18" r="1.6" fill="currentColor"/><circle cx="18" cy="18" r="1.6" fill="currentColor"/>'],
  ["grid","layGrid",'<path d="M4 4h16v16H4zM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16"/>'],
  ["diag","layDiag",'<path d="M4 20 20 4M4 14 14 4M10 20 20 10M4 8l4-4M16 20l4-4"/>'],
  ["star","layStar",'<rect x="7" y="7" width="10" height="10"/><rect x="7" y="7" width="10" height="10" transform="rotate(45 12 12)"/>'],
  ["noise","layNoise",'<circle cx="5" cy="7" r="1" fill="currentColor"/><circle cx="11" cy="4" r="1" fill="currentColor"/><circle cx="17" cy="8" r="1" fill="currentColor"/><circle cx="8" cy="13" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/><circle cx="5" cy="19" r="1" fill="currentColor"/><circle cx="12" cy="20" r="1" fill="currentColor"/><circle cx="20" cy="19" r="1" fill="currentColor"/>'],
  ["frame","layVignette",'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="12" cy="12" r="4.5"/>'],
  ["arches","layArches",'<path d="M5 21V11a3.5 3.5 0 0 1 7 0v10M12 21V8a3.5 3.5 0 0 1 7 0v13"/>']
];
function buildLayer(){
  ensureState();
  var L=state.layer;
  var tb=$("layerToggleBtn");
  tb.setAttribute("aria-pressed",String(L.on));
  tb.classList.toggle("toggle-on",L.on);
  $("layerToggleLabel").textContent=L.on?t("layerOn"):t("layerOff");
  var grid=$("layerGrid"); grid.innerHTML="";
  LAYER_TYPES.forEach(function(lt){
    var b=document.createElement("button");
    b.type="button"; b.className="pick";
    b.setAttribute("aria-pressed",String(L.type===lt[0]));
    b.innerHTML=svgIcon(lt[2])+"<span>"+t(lt[1])+"</span>";
    b.addEventListener("click",function(){
      pushUndo("actLayer");
      state.layer.type=lt[0]; state.layer.on=true;
      buildLayer(); renderPreview();
    });
    grid.appendChild(b);
  });
  var box=$("layerSliders"); box.innerHTML="";
  function layerOnUI(){
    var tb=$("layerToggleBtn");
    tb.setAttribute("aria-pressed","true"); tb.classList.add("toggle-on");
    $("layerToggleLabel").textContent=t("layerOn");
  }
  makeSliderRow(box,"layer-opacity",t("layerOpacity"),0,100,L.opacity,function(v){
    state.layer.opacity=v; if(v>0){ state.layer.on=true; layerOnUI(); } renderPreview();
  },"actLayer");
  makeSliderRow(box,"layer-scale",t("layerScale"),0,100,L.scale,function(v){
    state.layer.scale=v; state.layer.on=true; layerOnUI(); renderPreview();
  },"actLayer");
  makeSeg($("layerBlendSeg"),
    [["normal",t("blendNormal")],["multiply",t("blendMultiply")],
     ["screen",t("blendScreen")],["overlay",t("blendOverlay")]],
    L.blend,function(v){
      pushUndo("actLayer"); state.layer.blend=v; state.layer.on=true;
      buildLayer(); renderPreview();
    });
  var dots=$("layerColorDots"); dots.innerHTML="";
  colors().forEach(function(col,idx){
    var b=document.createElement("button");
    b.type="button"; b.className="color-dot";
    b.style.background=col;
    b.setAttribute("aria-pressed",String(L.colorIdx===idx));
    b.setAttribute("aria-label",t("layerColor")+" "+(idx+1)+" "+col);
    b.title=col;
    b.addEventListener("click",function(){
      pushUndo("actLayer"); state.layer.colorIdx=idx; state.layer.on=true;
      buildLayer(); renderPreview();
    });
    dots.appendChild(b);
  });
}
function buildMeshHandles(){
  ensureState();
  var wrap=$("meshHandles");
  wrap.innerHTML="";
  wrap.hidden=!state.mesh.on;
  if(!state.mesh.on)return;
  state.mesh.points.forEach(function(pt,idx){
    var b=document.createElement("button");
    b.type="button";
    b.className="mesh-point"+(idx===meshSel?" sel":"");
    b.style.left=(pt.x*100)+"%";
    b.style.top=(pt.y*100)+"%";
    b.style.background=pt.c;
    b.setAttribute("aria-label",t("meshPoint")+" "+(idx+1)+" "+pt.c);
    b.addEventListener("click",function(){
      if(meshSel!==idx){ meshSel=idx; buildMesh(); }
    });
    b.addEventListener("keydown",function(e){
      var p=state.mesh.points[idx]; if(!p)return;
      var step=e.shiftKey?.05:.01, moved=true;
      if(e.key==="ArrowLeft")p.x=Math.max(0,p.x-step);
      else if(e.key==="ArrowRight")p.x=Math.min(1,p.x+step);
      else if(e.key==="ArrowUp")p.y=Math.max(0,p.y-step);
      else if(e.key==="ArrowDown")p.y=Math.min(1,p.y+step);
      else moved=false;
      if(moved){
        e.preventDefault();
        if(!b.dataset.ck){ b.dataset.ck="1"; pushUndo("actMesh"); }
        b.style.left=(p.x*100)+"%"; b.style.top=(p.y*100)+"%";
        renderPreview();
      }
    });
    b.addEventListener("keyup",function(){ delete b.dataset.ck; });
    b.addEventListener("pointerdown",function(e){
      if(e.button!==undefined&&e.button>0)return;
      e.preventDefault();
      var p=state.mesh.points[idx]; if(!p)return;
      meshSel=idx;
      pushUndo("actMesh");
      /* Select in place — rebuilding handles here would destroy the
         element being dragged (and its pointer capture). Full buildMesh
         sync (radius slider etc.) happens on release. */
      Array.prototype.forEach.call(wrap.children,function(el,i){
        el.classList.toggle("sel",i===idx);
      });
      $("meshPointColor").value=p.c;
      $("meshPointHex").textContent=p.c.toUpperCase();
      b.focus();
      /* Grab offset: point follows the finger without jumping to it. */
      var rect=$("canvasWrap").getBoundingClientRect();
      var offX=p.x-(e.clientX-rect.left)/rect.width;
      var offY=p.y-(e.clientY-rect.top)/rect.height;
      try{ b.setPointerCapture(e.pointerId); }catch(err){}
      function move(ev){
        var cur=state.mesh.points[idx]; if(!cur)return;
        var r=$("canvasWrap").getBoundingClientRect(); /* fresh: scroll/layout safe */
        cur.x=Math.max(0,Math.min(1,(ev.clientX-r.left)/r.width+offX));
        cur.y=Math.max(0,Math.min(1,(ev.clientY-r.top)/r.height+offY));
        b.style.left=(cur.x*100)+"%"; b.style.top=(cur.y*100)+"%";
        renderPreview(); /* rAF-queued; anim base key includes meshCode */
      }
      function done(){
        b.removeEventListener("pointermove",move);
        b.removeEventListener("pointerup",done);
        b.removeEventListener("pointercancel",done);
        buildMesh();
      }
      b.addEventListener("pointermove",move);
      b.addEventListener("pointerup",done);
      b.addEventListener("pointercancel",done);
    });
    wrap.appendChild(b);
  });
}
function buildMesh(){
  ensureState();
  var M=state.mesh;
  var tb=$("meshToggleBtn");
  tb.setAttribute("aria-pressed",String(M.on));
  tb.classList.toggle("toggle-on",M.on);
  $("meshToggleLabel").textContent=M.on?t("meshOn"):t("meshOff");
  $("addPointBtn").disabled=M.points.length>=8;
  $("removePointBtn").disabled=M.points.length<=2;
  var pt=M.points[meshSel];
  var ci=$("meshPointColor");
  ci.value=pt.c;
  $("meshPointHex").textContent=pt.c.toUpperCase();
  var box=$("meshSliders"); box.innerHTML="";
  makeSliderRow(box,"mesh-radius",t("pointRadius"),18,130,pt.r,function(v){
    state.mesh.points[meshSel].r=v; renderPreview();
  },"actMesh");
  buildMeshHandles();
}
function buildTextStudio(){
  ensureState();
  var T=state.textStyle;
  makeSeg($("textFontSeg"),
    [["serif",t("fontSerif"),TEXT_FONTS.serif],["sans",t("fontSans"),TEXT_FONTS.sans],
     ["display",t("fontDisplay"),TEXT_FONTS.display]],
    T.font==="cairo"?"sans":T.font==="amiri"?"serif":T.font,function(v){
      pushUndo("actText"); state.textStyle.font=v; buildTextStudio(); renderPreview();
    });
  var box=$("textSliders"); box.innerHTML="";
  makeSliderRow(box,"text-size",t("textSize"),40,220,T.size,function(v){
    state.textStyle.size=v; renderPreview();
  },"actText");
  makeSliderRow(box,"text-spacing",t("textSpacing"),0,40,T.spacing,function(v){
    state.textStyle.spacing=v; renderPreview();
  },"actText");
  makeSliderRow(box,"text-stroke",t("textStroke"),0,100,T.stroke,function(v){
    state.textStyle.stroke=v; renderPreview();
  },"actText");
  makeSliderRow(box,"text-glow",t("textGlow"),0,100,T.glow,function(v){
    state.textStyle.glow=v; renderPreview();
  },"actText");
  makeSliderRow(box,"text-arc",t("textArc"),-70,70,T.arc,function(v){
    state.textStyle.arc=v; renderPreview();
  },"actText");
  makeSliderRow(box,"text-y",t("textY"),4,96,T.y,function(v){
    state.textStyle.y=v; buildTextPos(); renderPreview();
  },"actText");
  makeSeg($("textWeightSeg"),
    [[400,"400"],[600,"600"],[800,"800"]],T.weight,function(v){
      pushUndo("actText"); state.textStyle.weight=Number(v); buildTextStudio(); renderPreview();
    });
  makeSeg($("textAlignSeg"),
    [["left",t("alignLeft")],["center",t("alignCenter")],["right",t("alignRight")]],
    T.align,function(v){
      pushUndo("actText"); state.textStyle.align=v; buildTextStudio(); renderPreview();
    });
}
function validSavedPalette(en){
  return en&&typeof en.name==="string"&&Array.isArray(en.colors)&&
    en.colors.length>=2&&en.colors.length<=6&&
    en.colors.every(function(x){return typeof x==="string"&&/^#[0-9a-fA-F]{6}$/.test(x)});
}
function buildSavedPalettes(){
  var box=$("savedPalettes");
  if(!box)return;
  box.innerHTML="";
  if(!savedPalettes.length){
    var p=document.createElement("p");
    p.className="strip-empty"; p.textContent=t("savedEmpty");
    box.appendChild(p); return;
  }
  savedPalettes.forEach(function(sp,idx){
    var row=document.createElement("div"); row.className="saved-pal";
    var apply=document.createElement("button");
    apply.type="button"; apply.className="apply";
    var dots=sp.colors.map(function(col){return '<i style="background:'+col+'"></i>'}).join("");
    apply.innerHTML='<span class="dots" aria-hidden="true">'+dots+"</span><span></span>";
    apply.lastChild.textContent=sp.name;
    apply.setAttribute("aria-label",t("toastPaletteApplied")+": "+sp.name);
    apply.addEventListener("click",function(){
      pushUndo("actPalette");
      state.custom=sp.colors.slice(0,6);
      state.palette="custom";
      buildPalettes(); buildCustom(); buildLayer(); renderPreview();
      toast(t("toastPaletteApplied"));
    });
    var del=document.createElement("button");
    del.type="button"; del.className="icon-btn mini";
    del.style.width="2.4rem"; del.style.height="2.4rem";
    del.setAttribute("aria-label",t("remove")+" "+sp.name);
    del.title=t("remove");
    del.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
    del.addEventListener("click",function(){
      savedPalettes.splice(idx,1);
      buildSavedPalettes(); persist(); toast(t("toastPaletteDeleted"));
    });
    row.appendChild(apply); row.appendChild(del);
    box.appendChild(row);
  });
}
function buildSizeCats(){
  var seg=$("sizeCatSeg"); seg.innerHTML="";
  [["all","catAll"]].concat(SIZE_CATS.map(function(c){return [c.id,null,c]}))
  .forEach(function(row){
    var b=document.createElement("button");
    b.type="button";
    b.textContent=row[2]?row[2][lang]:t(row[1]);
    b.setAttribute("aria-pressed",String(sizeFilter===row[0]));
    b.addEventListener("click",function(){
      sizeFilter=row[0]; buildSizeCats(); buildSizes();
    });
    seg.appendChild(b);
  });
}
function buildSizes(){
  buildSizeCats();
  var grid=$("sizeGrid"); grid.innerHTML="";
  var q=sizeQuery.trim().toLowerCase();
  var shown=0;
  if(!q&&(sizeFilter==="all"||sizeFilter==="phones")&&matchMedia("(pointer: coarse)").matches){
    var dpr=window.devicePixelRatio||1,dw=Math.round(screen.width*dpr),dh=Math.round(screen.height*dpr),w=Math.min(dw,dh),h=Math.max(dw,dh);
    var near=SIZES.filter(function(s){return s.cat==="phones"&&Math.abs(s.w-w)<=4&&Math.abs(s.h-h)<=4})[0];
    var me=document.createElement("button");me.type="button";me.className="pick this-device";
    me.setAttribute("aria-pressed",String(near?state.size===near.id:state.size==="custom"&&state.customW===w&&state.customH===h));
    me.innerHTML=svgIcon(ICON_PHONE)+"<span>"+(lang==="ar"?"هذا الجهاز":"This device")+"</span><span class='dims'>"+(near?near.w+"×"+near.h:w+"×"+h)+"</span>";
    me.addEventListener("click",function(){pushUndo("actSize");
      if(near)state.size=near.id;else{state.size="custom";state.customW=w;state.customH=h}
      buildSizes();renderPreview();updateFilenamePreview();});
    grid.appendChild(me);
  }
  SIZE_CATS.concat([{id:"custom",en:"Custom",ar:"مخصّص"}]).forEach(function(cat){
    if(sizeFilter!=="all"&&sizeFilter!==cat.id)return;
    var items=SIZES.filter(function(s){
      if(s.cat!==cat.id)return false;
      if(!q)return true;
      var dims=(s.id==="custom"?state.customW+"x"+state.customH:s.w+"x"+s.h);
      return (s.en+" "+s.ar+" "+dims+" "+s.w+"×"+s.h).toLowerCase().indexOf(q)>=0;
    });
    if(!items.length)return;
    var head=document.createElement("div");
    head.className="device-cat"; head.textContent=cat[lang];
    grid.appendChild(head);
    items.forEach(function(s){
      shown++;
      var row=document.createElement("div"); row.className="device-row";
      var b=document.createElement("button");
      b.type="button"; b.className="pick";
      b.setAttribute("aria-pressed",String(state.size===s.id));
      var dims=s.id==="custom"?(state.customW+"×"+state.customH):(s.w+"×"+s.h);
      b.innerHTML=svgIcon(s.icon)+"<span>"+s[lang]+(s.ratio?"<small>"+s.ratio+"</small>":"")+
        "</span><span class='dims'>"+dims+"</span>";
      b.addEventListener("click",function(){
        if(state.size!==s.id)pushUndo("actSize");
        state.size=s.id; buildSizes(); renderPreview(); updateFilenamePreview();
      });
      var lab=document.createElement("label");
      lab.className="pack-check";
      lab.title=t("includeInPack").replace("{name}",s[lang]);
      var cb=document.createElement("input");
      cb.type="checkbox";
      cb.checked=packSel.indexOf(s.id)>=0;
      cb.setAttribute("aria-label",t("includeInPack").replace("{name}",s[lang]+" "+dims));
      cb.addEventListener("change",function(){
        if(cb.checked){ if(packSel.indexOf(s.id)<0)packSel.push(s.id); }
        else packSel=packSel.filter(function(id){return id!==s.id});
        updatePackUI(); persist();
      });
      lab.appendChild(cb);
      row.appendChild(b); row.appendChild(lab);
      grid.appendChild(row);
    });
  });
  if(!shown){
    var empty=document.createElement("p");
    empty.className="strip-empty"; empty.textContent=t("noSizes");
    grid.appendChild(empty);
  }
  $("sizeCount").textContent="· "+SIZES.length;
  $("customW").value=state.customW;
  $("customH").value=state.customH;
  updatePackUI();
}
function updatePackUI(){
  var n=packSel.length;
  var pc=$("packCount"); if(pc)pc.textContent=n?"· "+t("packCount").replace("{n}",n):"";
  var btn=$("packBtn"); if(!btn)return;
  btn.disabled=n===0;
  $("packBtnLabel").textContent=n===0?t("packBtnNone"):(n===1?t("packBtnOne"):t("packBtn").replace("{n}",n));
}
function buildAnimatedExport(){
  var dseg=$("animDurSeg"); dseg.innerHTML="";
  [2,4,6,10].forEach(function(d){
    var b=document.createElement("button");
    b.type="button"; b.textContent=t("seconds").replace("{n}",d);
    b.setAttribute("aria-pressed",String(animDuration===d));
    b.addEventListener("click",function(){
      animDuration=d; buildAnimatedExport(); persist();
    });
    dseg.appendChild(b);
  });
  var fseg=$("animFpsSeg"); fseg.innerHTML="";
  [24,30,60].forEach(function(f){
    var b=document.createElement("button");
    b.type="button"; b.textContent=t("fpsUnit").replace("{n}",f);
    b.setAttribute("aria-pressed",String(animFps===f));
    b.addEventListener("click",function(){
      animFps=f; buildAnimatedExport(); persist();
    });
    fseg.appendChild(b);
  });
  var lb=$("loopBtn");
  lb.setAttribute("aria-pressed",String(!!animLoop));
  lb.classList.toggle("toggle-on",!!animLoop);
}
function buildFormat(){
  var seg=$("formatSeg"); seg.innerHTML="";
  [["png","PNG"],["jpg","JPG"],["webp","WebP"]].forEach(function(pair){
    var b=document.createElement("button");
    b.type="button"; b.textContent=pair[1];
    b.setAttribute("aria-pressed",String(state.format===pair[0]));
    b.setAttribute("aria-label",t("format")+" "+pair[1]);
    b.addEventListener("click",function(){
      state.format=pair[0]; buildFormat(); updateDownloadLabel(); updateQualityInfo(); persist();
    });
    seg.appendChild(b);
  });
}
function updateDownloadLabel(){
  $("downloadLabel").textContent=t("download")+" "+state.format.toUpperCase();
}
function thumbStrip(box,entries,emptyText,removable,onRemove){
  box.innerHTML="";
  if(!entries.length){
    var p=document.createElement("p");
    p.className="strip-empty"; p.textContent=emptyText;
    box.appendChild(p); return;
  }
  entries.forEach(function(entry,idx){
    var wrap=document.createElement("div"); wrap.className="thumb-wrap";
    var b=document.createElement("button");
    b.type="button"; b.className="main";
    var label=styleObj(entry.state.style)[lang]+" · "+entry.state.seed+
      (entry.at?" · "+new Date(entry.at).toLocaleTimeString(lang==="ar"?"ar":"en",{hour:"numeric",minute:"2-digit"}):"");
    b.setAttribute("aria-label",label); b.title=label;
    var img=document.createElement("img");
    img.src=entry.thumb; img.alt=""; img.loading="lazy";
    b.appendChild(img);
    b.addEventListener("click",function(){
      pushUndo("actRoll");
      state=Object.assign(clone(state),clone(entry.state));
      syncAll(); toast(t("toastRoll"));
    });
    wrap.appendChild(b);
    if(removable){
      var rm=document.createElement("button");
      rm.type="button"; rm.className="thumb-remove";
      rm.setAttribute("aria-label",t("remove")+" "+label);
      rm.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
      rm.addEventListener("click",function(){ onRemove(idx); });
      wrap.appendChild(rm);
    }
    box.appendChild(wrap);
  });
}
function buildHistory(){
  buildCollection();
  $("recentCount").textContent=rollHistory.length?"· "+rollHistory.length:"";
  thumbStrip($("rollHistory"),rollHistory,t("recentEmpty"),false,null);
}
function buildFavorites(){
  buildCollection();
  $("favCount").textContent=favorites.length?"· "+favorites.length:"";
  thumbStrip($("favStrip"),favorites,t("favEmpty"),true,function(idx){
    favorites.splice(idx,1);
    buildFavorites(); updateMeta(); persist(); toast(t("toastUnfav"));
  });
}
function snapshotThumb(){
  var canvas=$("preview");
  var thumb=document.createElement("canvas");
  var scale=160/Math.max(canvas.width,canvas.height);
  thumb.width=Math.max(1,Math.round(canvas.width*scale));
  thumb.height=Math.max(1,Math.round(canvas.height*scale));
  thumb.getContext("2d").drawImage(canvas,0,0,thumb.width,thumb.height);
  return thumb.toDataURL("image/jpeg",.72);
}
function pushHistory(){
  requestAnimationFrame(function(){
    if(previewQueued){ pushHistory(); return; }
    var code=settingsCode();
    if(rollHistory.length&&rollHistory[0].code===code)return;
    rollHistory.unshift({state:clone(state),code:code,thumb:snapshotThumb(),at:Date.now()});
    rollHistory=rollHistory.slice(0,10);
    buildHistory(); persist();
  });
}
function isFavorite(){
  var code=settingsCode();
  return favorites.some(function(f){return f.code===code});
}
function toggleFavorite(){
  var code=settingsCode();
  var idx=-1;
  favorites.forEach(function(f,i){ if(f.code===code)idx=i; });
  if(idx>=0){
    favorites.splice(idx,1);
    toast(t("toastUnfav"));
  }else{
    favorites.unshift({state:clone(state),code:code,thumb:snapshotThumb()});
    favorites=favorites.slice(0,24);
    toast(t("toastFav"));
  }
  buildFavorites(); updateMeta(); persist();
}
function updateUndoUI(){
  $("undoBtn").disabled=undoStack.length===0;
  $("redoBtn").disabled=redoStack.length===0;
}
function pushUndo(name){
  ensureState();
  undoStack.push({state:clone(state),name:currentName,at:Date.now()});
  if(undoStack.length>40)undoStack.shift();
  redoStack=[];
  currentName=name||"actEdit";
  updateUndoUI(); buildEditHistory();
}
function undo(silent){
  if(!undoStack.length)return;
  var entry=undoStack.pop();
  redoStack.push({state:clone(state),name:currentName,at:Date.now()});
  state=clone(entry.state);
  currentName=entry.name;
  syncAll();
  if(!silent)toast(t("toastUndo"));
}
function redo(silent){
  if(!redoStack.length)return;
  var entry=redoStack.pop();
  undoStack.push({state:clone(state),name:entry.name,at:Date.now()});
  state=clone(entry.state);
  currentName=entry.name;
  syncAll();
  if(!silent)toast(t("toastRedo"));
}
function buildEditHistory(){
  var box=$("editHistoryList");
  if(!box)return;
  box.innerHTML="";
  var total=undoStack.length+redoStack.length;
  $("editHistoryCount").textContent=total?"\u00b7 "+total:"";
  if(!total){
    var p=document.createElement("p");
    p.className="strip-empty"; p.textContent=t("historyEmpty");
    box.appendChild(p); return;
  }
  function fmtTime(at){
    try{ return new Date(at).toLocaleTimeString(lang==="ar"?"ar":"en",{hour:"numeric",minute:"2-digit"}); }
    catch(e){ return ""; }
  }
  /* oldest undoable state first, then current, then redoable states */
  undoStack.forEach(function(entry,idx){
    var b=document.createElement("button");
    b.type="button"; b.className="hist-item";
    b.innerHTML="<span></span><span class='when'></span>";
    b.firstChild.textContent=t(entry.name)||entry.name;
    b.lastChild.textContent=fmtTime(entry.at);
    b.setAttribute("aria-label",(t("undo"))+": "+(t(entry.name)||entry.name));
    b.addEventListener("click",function(){
      while(undoStack.length>idx)undo(true);
      toast(t("toastUndo"));
    });
    box.appendChild(b);
  });
  var cur=document.createElement("div");
  cur.className="hist-item current";
  cur.setAttribute("aria-current","true");
  cur.innerHTML="<span></span><span class='tag'></span>";
  cur.firstChild.textContent=t(currentName)||currentName;
  cur.lastChild.textContent=t("currentState");
  box.appendChild(cur);
  redoStack.slice().reverse().forEach(function(entry,ri){
    var idx=redoStack.length-1-ri;
    var b=document.createElement("button");
    b.type="button"; b.className="hist-item";
    b.innerHTML="<span></span><span class='when'></span>";
    b.firstChild.textContent=t(entry.name)||entry.name;
    b.lastChild.textContent=fmtTime(entry.at);
    b.setAttribute("aria-label",(t("redo"))+": "+(t(entry.name)||entry.name));
    b.addEventListener("click",function(){
      while(redoStack.length>idx)redo(true);
      toast(t("toastRedo"));
    });
    box.appendChild(b);
  });
}
function syncAll(){
  ensureState();
  $("seedInput").value=state.seed;
  $("textInput").value=state.text||"";
  buildPresets(); buildStyles(); buildPalettes(); buildCustom();
  buildEngineSliders(); buildSliders(); buildTextPos(); buildSizes(); buildFormat(); buildExportQuality();
  buildLayer(); buildMesh(); buildTextStudio(); buildSavedPalettes(); buildEditHistory(); updateUndoUI();
  buildAnimatedExport(); syncExportInputs();
  buildPhotoSeg(); syncPhotoUI(); updateMotionUI(); updateLockUI();
  updateDownloadLabel();
  renderPreview();
}

/* ============================== actions ============================== */
var toastTimer=null;
function toast(msg,urgent){
  var box=$("toast");
  box.setAttribute("aria-live",urgent?"assertive":"polite");
  box.classList.toggle("error",!!urgent);
  $("toastText").textContent=msg;
  box.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){$("toast").classList.remove("show")},2600);
}
function newSeed(){
  var word=SEED_WORDS[Math.floor(Math.random()*SEED_WORDS.length)];
  return word+"-"+Math.floor(1000+Math.random()*9000);
}
/* Roll fresh overlay-layer params (daily-style ranges). Caller decides
   on/off; avoidType forces a visibly different pattern than current,
   and opacity/scale are forced to move visibly from prev when given. */
function rollLayerParams(avoidType,prev){
  var types=LAYER_TYPES.map(function(lt){return lt[0]})
    .filter(function(id){return id!==avoidType});
  var blends=["screen","screen","overlay","normal"];
  state.layer.type=types[Math.floor(Math.random()*types.length)];
  for(var i=0;i<8;i++){
    state.layer.opacity=Math.round(18+Math.random()*38);
    state.layer.scale=Math.round(30+Math.random()*55);
    if(!prev||Math.abs(state.layer.opacity-prev.opacity)>=6||
       Math.abs(state.layer.scale-prev.scale)>=8)break;
  }
  state.layer.blend=blends[Math.floor(Math.random()*blends.length)];
  state.layer.colorIdx=1+Math.floor(Math.random()*4);
}
function randomize(){
  pushUndo("actRandom");
  state.seed=newSeed();
  ensureState();
  if(state.mesh.on){
    state.mesh.points=state.mesh.points.map(function(pt){
      return {x:.12+Math.random()*.76,y:.12+Math.random()*.76,c:pt.c,
              r:clampNum(pt.r+(Math.random()*2-1)*22,pt.r,18,130)};
    });
    buildMesh();
  }
  /* Seed-focused, but a live layer re-rolls with the seed so the design
     actually feels fresh. Never toggles the layer on/off. buildLayer()
     rebuilds the opacity/scale sliders from state, so UI stays in sync. */
  if(state.layer.on){
    rollLayerParams(state.layer.type,
      {opacity:state.layer.opacity,scale:state.layer.scale});
    buildLayer();
  }
  $("seedInput").value=state.seed;
  renderPreview(); pushHistory(); markBatchStale();
}

/* ============================== surprise engine ==============================
   Surprise is a recipe system, not uniform random. Each archetype is a
   designed composition: engine family + palette mood that harmonize,
   slider/param ranges tuned to the mood, layer probability/types/opacity
   correlated with engine busyness, occasional gradient-mesh composition.
   Weighted pick, never repeats the last archetype, ~10% wild card crosses
   one archetype's engine with another's palette inside the same guardrails.
   Fields: w weight · eng/pal weighted [id,weight] · cx/glow/grain/vig and
   prm (3 engine-param ranges) · lp layer probability · lay types ·
   lop/lsc layer opacity/scale ranges · lbl blends · lci colorIdx choices ·
   mp mesh probability · seed flavor words. */
var ENGINE_BUSY={vice:2,aurora:1,islamic:3,waves:1,dunes:1,geometric:3,
  facets:2,bloom:2,particles:2,topo:3,synthcity:3,marble:2,bauhaus:2,
  fractal:3,borealis:1,calligraphy:2};
var SURPRISE_ARCHETYPES=[
 {id:"neon-noir",en:"Neon Noir",ar:"نيون ليلي",w:10,
  eng:[["vice",3],["synthcity",2]],pal:[["vice",3],["violet",2],["crimson",1]],
  cx:[60,78],glow:[70,88],grain:[10,20],vig:[28,42],
  prm:[[55,85],[45,80],[30,75]],lp:.35,lay:["dots","diag","grid"],
  lop:[14,30],lsc:[35,70],lbl:["screen","overlay"],lci:[2,3,4],mp:0,
  seed:["LEONIDA","NEON","MIRAGE","ECHO"]},
 {id:"polar-calm",en:"Polar Calm",ar:"هدوء قطبي",w:10,
  eng:[["borealis",3],["aurora",2]],pal:[["aurora",3],["ocean",2]],
  cx:[45,65],glow:[65,85],grain:[4,12],vig:[20,34],
  prm:[[50,80],[45,75],[40,75]],lp:.25,lay:["noise","frame","dots"],
  lop:[10,24],lsc:[40,75],lbl:["screen"],lci:[3,4],mp:.1,
  seed:["LUNAR","NOOR","ZEPHYR","TIDE"]},
 {id:"eightfold-gold",en:"Eightfold Gold",ar:"ذهب ثماني",w:10,
  eng:[["islamic",3],["calligraphy",1]],pal:[["emerald",3],["desert",2]],
  cx:[55,72],glow:[48,68],grain:[4,12],vig:[26,40],
  prm:[[45,75],[55,85],[45,80]],lp:.55,lay:["star","arches"],
  lop:[18,36],lsc:[40,70],lbl:["screen","overlay"],lci:[3],mp:0,
  seed:["OASIS","NOOR","ATLAS","SAHRA"]},
 {id:"sahra-dawn",en:"Sahra Dawn",ar:"فجر الصحراء",w:9,
  eng:[["dunes",3],["bloom",1]],pal:[["desert",3],["peach",2]],
  cx:[48,66],glow:[45,65],grain:[12,24],vig:[30,46],
  prm:[[50,78],[55,82],[35,65]],lp:.3,lay:["arches","dots","noise"],
  lop:[16,32],lsc:[45,80],lbl:["screen","overlay"],lci:[2,3],mp:.12,
  seed:["DUNE","SAHRA","SOLAR","EMBER"]},
 {id:"moon-tide",en:"Moon Tide",ar:"مدّ القمر",w:9,
  eng:[["waves",3],["topo",1]],pal:[["ocean",3],["aurora",1]],
  cx:[55,75],glow:[40,62],grain:[6,16],vig:[24,38],
  prm:[[55,82],[45,72],[45,78]],lp:.35,lay:["dots","grid","noise"],
  lop:[12,28],lsc:[40,75],lbl:["screen"],lci:[3,4],mp:.08,
  seed:["TIDE","LUNAR","WAVE","ECHO"]},
 {id:"poster-pop",en:"Poster Pop",ar:"ملصق صارخ",w:8,
  eng:[["bauhaus",3],["geometric",2]],pal:[["crimson",2],["peach",2],["cyber",1]],
  cx:[42,60],glow:[30,52],grain:[14,26],vig:[14,28],
  prm:[[50,82],[35,70],[25,70]],lp:.45,lay:["grid","diag","frame"],
  lop:[20,40],lsc:[40,80],lbl:["normal","overlay"],lci:[2,3,4],mp:0,
  seed:["PRISM","ORBIT","ECHO","ATLAS"]},
 {id:"ink-flow",en:"Ink Flow",ar:"انسياب الحبر",w:9,
  eng:[["marble",3],["calligraphy",2]],pal:[["sakura",2],["mono",2],["emerald",1]],
  cx:[58,78],glow:[38,60],grain:[8,18],vig:[24,38],
  prm:[[55,82],[50,80],[45,85]],lp:.2,lay:["noise","frame"],
  lop:[10,22],lsc:[45,85],lbl:["screen","overlay"],lci:[3,4],mp:.08,
  seed:["VELVET","NOOR","MIRAGE","WAVE"]},
 {id:"ember-bloom",en:"Ember Bloom",ar:"تفتّح الجمر",w:9,
  eng:[["fractal",3],["bloom",2]],pal:[["crimson",3],["desert",2],["vice",1]],
  cx:[62,82],glow:[65,88],grain:[6,16],vig:[30,46],
  prm:[[55,85],[45,75],[40,75]],lp:.15,lay:["noise","dots"],
  lop:[8,18],lsc:[35,70],lbl:["screen"],lci:[3,4],mp:0,
  seed:["EMBER","SOLAR","PRISM","VELVET"]},
 {id:"nebula-deep",en:"Nebula Deep",ar:"عمق السديم",w:9,
  eng:[["particles",3],["borealis",1]],pal:[["violet",3],["aurora",2],["mono",1]],
  cx:[55,78],glow:[60,85],grain:[4,12],vig:[30,48],
  prm:[[55,88],[50,85],[30,68]],lp:.3,lay:["dots","noise"],
  lop:[12,26],lsc:[30,65],lbl:["screen"],lci:[3,4],mp:.08,
  seed:["COMET","LUNAR","ORBIT","ECHO"]},
 {id:"contour-country",en:"Contour Country",ar:"بلاد الكنتور",w:8,
  eng:[["topo",3],["facets",1]],pal:[["forest",3],["desert",2],["ocean",1]],
  cx:[60,80],glow:[35,58],grain:[8,18],vig:[22,36],
  prm:[[55,85],[50,80],[35,70]],lp:.25,lay:["grid","frame"],
  lop:[10,24],lsc:[45,85],lbl:["screen","overlay"],lci:[3,4],mp:0,
  seed:["ATLAS","DUNE","TIDE","ORBIT"]},
 {id:"sakura-soft",en:"Sakura Soft",ar:"ساكورا ناعمة",w:9,
  eng:[["bloom",3],["aurora",2],["facets",1]],pal:[["sakura",3],["peach",2]],
  cx:[45,65],glow:[45,68],grain:[6,16],vig:[18,32],
  prm:[[48,75],[48,78],[40,75]],lp:.4,lay:["dots","arches","noise"],
  lop:[16,34],lsc:[45,85],lbl:["screen","overlay"],lci:[2,3,4],mp:.18,
  seed:["VELVET","ZEPHYR","NOOR","WAVE"]},
 {id:"mono-minimal",en:"Mono Minimal",ar:"أحادي بسيط",w:7,
  eng:[["geometric",2],["facets",2],["topo",1]],pal:[["mono",3]],
  cx:[38,58],glow:[25,48],grain:[10,22],vig:[16,30],
  prm:[[40,70],[40,75],[30,65]],lp:.5,lay:["grid","frame","dots"],
  lop:[16,36],lsc:[45,90],lbl:["normal","screen"],lci:[3,4],mp:.1,
  seed:["ECHO","ORBIT","ATLAS","PRISM"]},
 {id:"cyber-grid",en:"Cyber Grid",ar:"شبكة سيبرانية",w:8,
  eng:[["synthcity",2],["geometric",2]],pal:[["cyber",3],["violet",1]],
  cx:[58,78],glow:[60,85],grain:[8,18],vig:[26,40],
  prm:[[50,82],[50,88],[35,70]],lp:.4,lay:["grid","diag"],
  lop:[14,30],lsc:[35,70],lbl:["screen","overlay"],lci:[2,3],mp:0,
  seed:["NEON","GRID","PRISM","ECHO"]},
 {id:"forest-mist",en:"Forest Mist",ar:"ضباب الغابة",w:8,
  eng:[["waves",2],["borealis",2],["topo",1]],pal:[["forest",3],["emerald",2]],
  cx:[48,68],glow:[42,66],grain:[8,20],vig:[28,44],
  prm:[[50,78],[45,75],[40,72]],lp:.3,lay:["noise","arches","dots"],
  lop:[12,28],lsc:[45,85],lbl:["screen"],lci:[3,4],mp:.15,
  seed:["OASIS","ZEPHYR","TIDE","NOOR"]},
 {id:"mesh-dream",en:"Mesh Dream",ar:"حلم التدرّج",w:7,
  eng:[["aurora",2],["waves",1]],pal:[["violet",2],["sakura",2],["ocean",2],["peach",1],["aurora",1]],
  cx:[40,60],glow:[55,80],grain:[6,16],vig:[20,36],
  prm:[[45,75],[45,75],[40,70]],lp:.5,lay:["dots","frame","noise"],
  lop:[14,32],lsc:[45,90],lbl:["screen","overlay"],lci:[3,4],mp:.85,
  seed:["MIRAGE","VELVET","ZEPHYR","NOOR"]},
 {id:"calligraphy-noor",en:"Calligraphy Noor",ar:"نور الخط",w:9,
  eng:[["calligraphy",3],["islamic",1]],pal:[["emerald",2],["violet",2],["desert",1]],
  cx:[52,72],glow:[52,75],grain:[6,14],vig:[28,42],
  prm:[[52,80],[55,85],[40,75]],lp:.4,lay:["star","arches","dots"],
  lop:[16,32],lsc:[40,75],lbl:["screen","overlay"],lci:[3,4],mp:.06,
  seed:["NOOR","OASIS","SAHRA","VELVET"]}
];
var lastSurprise={arch:"",style:"",palette:""};
function pickWeighted(pairs,excludeId){
  var pool=pairs.filter(function(p){return p[0]!==excludeId});
  if(!pool.length)pool=pairs;
  var total=0,i; for(i=0;i<pool.length;i++)total+=pool[i][1];
  var r=Math.random()*total;
  for(i=0;i<pool.length;i++){ r-=pool[i][1]; if(r<=0)return pool[i][0]; }
  return pool[pool.length-1][0];
}
function rollRange(range){ return Math.round(range[0]+Math.random()*(range[1]-range[0])); }
function pickOne(list){ return list[Math.floor(Math.random()*list.length)]; }
;[["silk","Silk Calm","حرير هادئ"],["ridge","Dune Hush","سكون الكثبان"],["nebula","Nebula Night","ليل السديم"]].forEach(function(e,i){
  ENGINE_BUSY[e[0]]=1;
  SURPRISE_ARCHETYPES.push({id:"q2-"+e[0],en:e[1],ar:e[2],w:9,eng:[[e[0],1]],pal:[[["violet",2],["ocean",2]],[["desert",2],["sakura",1]],[["violet",2],["aurora",1]]][i],
  cx:[35,60],glow:[35,55],grain:[6,12],vig:[24,34],prm:[[35,75]],lp:0,lay:["dots"],lop:[10,14],lsc:[40,60],lbl:["overlay"],lci:[2],mp:0,seed:["CALM","HUSH","DRIFT"]});
});
;[["chrome","Chrome Tide","مدّ الكروم","violet","ocean"],["mist","Misty Pines","صنوبر الضباب","emerald","ocean"],["rings","Ring World","عالم الحلقات","violet","desert"],
 ["paper","Paper Hills","تلال ورقية","sakura","desert"],["goldvein","Gilded Stone","حجر مذهّب","emerald","desert"],["ocean","Deep Blue","الأزرق العميق","ocean","aurora"]].forEach(function(e){
  ENGINE_BUSY[e[0]]=1;SURPRISE_ARCHETYPES.push({id:"v25-"+e[0],en:e[1],ar:e[2],w:9,eng:[[e[0],1]],pal:[[e[3],2],[e[4],1]],cx:[40,60],glow:[35,55],grain:[6,12],vig:[24,32],prm:[[30,75]],lp:0,lay:["dots"],lop:[10,14],lsc:[40,60],lbl:["overlay"],lci:[2],mp:0,seed:["CALM","HUSH","TIDE","ATLAS"]});
});
function surprise(showToast){
  pushUndo("actSurprise");
  /* Weighted archetype, never the same one twice in a row. */
  var archId=pickWeighted(
    SURPRISE_ARCHETYPES.map(function(a){return [a.id,a.w]}),lastSurprise.arch);
  var arch=SURPRISE_ARCHETYPES.filter(function(a){return a.id===archId})[0];
  /* ~10% wild card: this archetype's composition, another's palette.
     Guardrails (ranges, layer rules, busyness cap) still apply. */
  var wild=false, palArch=arch;
  if(wild){
    var otherId=pickWeighted(
      SURPRISE_ARCHETYPES.map(function(a){return [a.id,a.w]}),arch.id);
    palArch=SURPRISE_ARCHETYPES.filter(function(a){return a.id===otherId})[0];
  }
  state.style=pickWeighted(arch.eng,
    arch.eng.length>1?lastSurprise.style:"");
  var palId=pickWeighted(palArch.pal,
    palArch.pal.length>1?lastSurprise.palette:"");
  var p=paletteObj(palId)||PALETTES[0];
  state.palette=p.id;
  state.custom=[p.colors[0],p.colors[1],p.colors[2],p.colors[3]];
  state.seed=pickOne(arch.seed)+"-"+Math.floor(1000+Math.random()*9000);
  state.complexity=rollRange(arch.cx);
  state.glow=rollRange(arch.glow);
  state.grain=Math.round(rollRange(arch.grain)*.65);
  state.vignette=Math.max(24,rollRange(arch.vig));
  ensureState();
  state.engineParams[state.style]=(ENGINE_PARAMS[state.style]||[])
    .map(function(_,i){ return rollRange(arch.prm[i]||[35,80]); });
  /* Photo base would hide the new composition entirely; undo restores it.
     User text is kept — surprise changes the wallpaper, not their words. */
  state.photoOn=false;
  /* Gradient mesh is its own composition (it replaces the engine base),
     so it only appears where the recipe calls for it, colored from the
     palette so it harmonizes instead of clashing. */
  if(Math.random()<arch.mp*.5){
    state.mesh.on=true;
    state.mesh.points=[0,1,2,3].map(function(i){
      return {x:.14+Math.random()*.72,y:.14+Math.random()*.72,
              c:p.colors[1+(i%4)],r:Math.round(48+Math.random()*52)};
    });
  }else{
    state.mesh.on=false;
  }
  /* Layer correlated with busyness: busy engine + high complexity gets a
     rarer, subtler layer; calm compositions can carry a bolder one. */
  var busy=(ENGINE_BUSY[state.style]||2)+(state.complexity>70?1:0);
  var lp=arch.lp*.4, lopHi=Math.min(arch.lop[1],24);
  if(busy>=4){ lp*=.45; lopHi=Math.min(lopHi,22); }
  else if(busy<=1){ lp=Math.min(.3,lp*1.25); }
  if(Math.random()<lp){
    state.layer.on=true;
    state.layer.type=pickOne(arch.lay);
    state.layer.opacity=rollRange([arch.lop[0],Math.max(arch.lop[0],lopHi)]);
    state.layer.scale=rollRange(arch.lsc);
    state.layer.blend=pickOne(arch.lbl);
    state.layer.colorIdx=pickOne(arch.lci);
  }else{
    state.layer.on=false; /* params kept for toggle-back */
  }
  lastSurprise={arch:arch.id,style:state.style,palette:state.palette};
  syncAll(); pushHistory(); clearRemix(); markBatchStale();
  if(showToast!==false)
    toast(t(wild?"toastWild":"toastSurprise")
      .replace("{name}",arch[lang]||arch.en));
}
function copyText(text,msg){
  function done(){toast(msg)}
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done,function(){fallback()});
  }else fallback();
  function fallback(){
    var ta=document.createElement("textarea");
    ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
    document.body.appendChild(ta); ta.select();
    try{if(document.execCommand("copy"))done();else toast(t("toastCopyFail"),true);}catch(e){toast(t("toastCopyFail"),true)}
    document.body.removeChild(ta);
  }
}
var BAYER4=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
function applyDither(canvas){
  /* ordered Bayer dithering: breaks gradient banding at exact export size */
  if(canvas.width*canvas.height>24000000)return;
  var ctx=canvas.getContext("2d");
  var img;
  try{ img=ctx.getImageData(0,0,canvas.width,canvas.height); }catch(e){ return; }
  var data=img.data, w=canvas.width;
  for(var y=0;y<canvas.height;y++){
    var row=BAYER4[y&3];
    var base=y*w*4;
    for(var x=0;x<w;x++){
      var n=(row[x&3]/15-.5)*5;
      var i=base+x*4;
      data[i]+=n; data[i+1]+=n; data[i+2]+=n;
    }
  }
  ctx.putImageData(img,0,0);
}
function renderExportCanvas(sizeOverride){
  ensureState();
  var size=sizeOverride||sizeObj(state.size);
  var ss=effectiveSS(size);
  var canvas=document.createElement("canvas");
  canvas.width=size.w; canvas.height=size.h;
  if(ss===2){
    var big=document.createElement("canvas");
    big.width=size.w*2; big.height=size.h*2;
    render(big.getContext("2d"),big.width,big.height);
    var ctx=canvas.getContext("2d");
    ctx.imageSmoothingEnabled=true;
    ctx.imageSmoothingQuality="high";
    ctx.drawImage(big,0,0,size.w,size.h);
  }else{
    render(canvas.getContext("2d"),size.w,size.h);
  }
  if(state.dither)applyDither(canvas);
  return canvas;
}
function renderFullCanvas(){ return renderExportCanvas(); }
/* ============================== Phase 5: filename, queue, ZIP, pack ============================== */
function slugify(str){
  return String(str||"").trim().toLowerCase()
    .replace(/[\\/:*?"<>|]+/g,"-").replace(/\s+/g,"-")
    .replace(/-+/g,"-").replace(/^-+|-+$/g,"").slice(0,64);
}
function fileNameFor(st,size,ext){
  var name=slugify(designName)||slugify(styleObj(st.style).en)||st.style;
  var out=String(filenameTemplate||"wallora-{name}-{seed}-{size}")
    .replace(/\{name\}/gi,name)
    .replace(/\{style\}/gi,slugify(styleObj(st.style).en)||st.style)
    .replace(/\{seed\}/gi,slugify(st.seed))
    .replace(/\{size\}/gi,size.w+"x"+size.h)
    .replace(/\{device\}/gi,slugify(size.en||size.id))
    .replace(/\{format\}/gi,ext);
  out=slugify(out.replace(/\.[a-z0-9]{2,5}$/i,""))||("wallora-"+st.seed.toLowerCase());
  return out+"."+ext;
}
function syncExportInputs(){
  var dn=$("designNameInput"), fn=$("filenameInput");
  if(dn&&document.activeElement!==dn)dn.value=designName;
  if(fn&&document.activeElement!==fn)fn.value=filenameTemplate;
  updateFilenamePreview();
}
function updateFilenamePreview(){
  var el=$("filenamePreview"); if(!el)return;
  var size=sizeObj(state.size);
  el.innerHTML="";
  el.appendChild(document.createTextNode(t("filenamePreview")));
  var b=document.createElement("b");
  b.textContent=fileNameFor(state,size,state.format);
  el.appendChild(b);
}
var queueHideTimer=null;
function showQueue(label,done,total){
  clearTimeout(queueHideTimer);
  var box=$("queueBox"); box.hidden=false;
  var pct=total>0?Math.min(100,Math.round(done/total*100)):0;
  $("queueLabel").textContent=t("queueItem")
    .replace("{label}",label).replace("{done}",done).replace("{total}",total);
  $("queuePct").textContent=pct+"%";
  $("queueBar").style.width=pct+"%";
  $("queueTrack").setAttribute("aria-valuenow",String(pct));
  $("queueTrack").setAttribute("aria-label",label);
}
function hideQueue(delay){
  clearTimeout(queueHideTimer);
  queueHideTimer=setTimeout(function(){$("queueBox").hidden=true;},delay||900);
}
function saveBlob(blob,filename){
  var url=URL.createObjectURL(blob);
  var a=document.createElement("a");
  a.href=url; a.download=filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){URL.revokeObjectURL(url)},5000);
}
/* Minimal ZIP writer (store method, no compression, no external library).
   Images are already compressed, so storing is the right trade-off. */
var CRC_TABLE=null;
function crc32(bytes){
  if(!CRC_TABLE){
    CRC_TABLE=[];
    for(var n=0;n<256;n++){
      var c=n;
      for(var k=0;k<8;k++)c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1);
      CRC_TABLE[n]=c>>>0;
    }
  }
  var crc=0xFFFFFFFF;
  for(var i=0;i<bytes.length;i++)crc=CRC_TABLE[(crc^bytes[i])&0xFF]^(crc>>>8);
  return (crc^0xFFFFFFFF)>>>0;
}
function makeZip(files){ /* files: [{name, data:Uint8Array}] -> Blob */
  var enc=new TextEncoder();
  var chunks=[], central=[], offset=0;
  var now=new Date();
  var dosTime=((now.getHours()&31)<<11)|((now.getMinutes()&63)<<5)|((Math.floor(now.getSeconds()/2))&31);
  var dosDate=(((Math.max(1980,now.getFullYear())-1980)&127)<<9)|(((now.getMonth()+1)&15)<<5)|(now.getDate()&31);
  files.forEach(function(f){
    var nameBytes=enc.encode(f.name);
    var crc=crc32(f.data), size=f.data.length;
    var local=new DataView(new ArrayBuffer(30));
    local.setUint32(0,0x04034b50,true);      /* local file header */
    local.setUint16(4,20,true);              /* version needed */
    local.setUint16(6,0x0800,true);          /* UTF-8 filename flag */
    local.setUint16(8,0,true);               /* method: store */
    local.setUint16(10,dosTime,true);
    local.setUint16(12,dosDate,true);
    local.setUint32(14,crc,true);
    local.setUint32(18,size,true);           /* compressed = stored size */
    local.setUint32(22,size,true);
    local.setUint16(26,nameBytes.length,true);
    local.setUint16(28,0,true);              /* extra length */
    chunks.push(new Uint8Array(local.buffer),nameBytes,f.data);
    var cen=new DataView(new ArrayBuffer(46));
    cen.setUint32(0,0x02014b50,true);        /* central directory */
    cen.setUint16(4,20,true); cen.setUint16(6,20,true);
    cen.setUint16(8,0x0800,true); cen.setUint16(10,0,true);
    cen.setUint16(12,dosTime,true); cen.setUint16(14,dosDate,true);
    cen.setUint32(16,crc,true);
    cen.setUint32(20,size,true); cen.setUint32(24,size,true);
    cen.setUint16(28,nameBytes.length,true);
    cen.setUint32(42,offset,true);           /* local header offset */
    central.push(new Uint8Array(cen.buffer),nameBytes);
    offset+=30+nameBytes.length+size;
  });
  var centralSize=central.reduce(function(a,c){return a+c.length},0);
  var end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);          /* end of central directory */
  end.setUint16(8,files.length,true);
  end.setUint16(10,files.length,true);
  end.setUint32(12,centralSize,true);
  end.setUint32(16,offset,true);
  return new Blob(chunks.concat(central,[new Uint8Array(end.buffer)]),{type:"application/zip"});
}
function canvasBlob(canvas,mime){
  return new Promise(function(resolve){
    canvas.toBlob(function(blob){resolve(blob)},mime,.95);
  });
}
function mimeFor(fmt){return fmt==="jpg"?"image/jpeg":(fmt==="webp"?"image/webp":"image/png");}
function yieldFrame(){return new Promise(function(r){setTimeout(r,30)});}
var packBusy=false;
function downloadPack(){
  if(packBusy)return;
  var ids=packSel.filter(function(id){return !!sizeObj(id)});
  if(!ids.length){ toast(t("toastPackNone")); return; }
  packBusy=true;
  var btn=$("packBtn"); btn.disabled=true; setBusy(btn,true);
  var fmt=state.format, files=[], used={};
  showQueue(t("queuePack"),0,ids.length);
  var chain=Promise.resolve();
  ids.forEach(function(id,idx){
    chain=chain.then(function(){
      var size=sizeObj(id);
      var st=clone(state); st.size=id;
      var canvas=withState(st,function(){return renderExportCanvas(size)});
      return canvasBlob(canvas,mimeFor(fmt)).then(function(blob){
        if(!blob)throw new Error("encode failed");
        return blob.arrayBuffer();
      }).then(function(buf){
        var name=fileNameFor(st,size,fmt);
        if(used[name])name=name.replace(/(\.[a-z0-9]+)$/i,"-"+slugify(size.en||id)+"$1");
        used[name]=true;
        files.push({name:name,data:new Uint8Array(buf)});
        showQueue(t("queuePack"),idx+1,ids.length);
        return yieldFrame();
      });
    });
  });
  chain.then(function(){
    var zipName=fileNameFor(state,sizeObj(state.size),"zip")
      .replace(/(\.zip)$/i,"-pack$1");
    saveBlob(makeZip(files),zipName);
    toast(t("toastPackDone").replace("{n}",files.length));
  }).catch(function(){
    toast(t("toastPackFail"),true);
  }).then(function(){
    packBusy=false; setBusy($("packBtn"),false); updatePackUI(); hideQueue(1200);
  });
}
function download(){
  var btn=$("downloadBtn");
  if(btn.disabled)return;
  btn.disabled=true; setBusy(btn,true);
  var old=$("downloadLabel").textContent;
  $("downloadLabel").textContent=t("rendering");
  setTimeout(function(){
    try{
      var size=sizeObj(state.size);
      var canvas=renderFullCanvas();
      var mime=state.format==="jpg"?"image/jpeg":(state.format==="webp"?"image/webp":"image/png");
      canvas.toBlob(function(blob){
        btn.disabled=false; setBusy(btn,false); $("downloadLabel").textContent=old;
        if(!blob){ toast(t("toastDownloadFail"),true); return; }
        saveBlob(blob,fileNameFor(state,size,state.format));
        toast(t("toastDownload"));
      },mime,.92);
    }catch(e){
      btn.disabled=false; setBusy(btn,false); $("downloadLabel").textContent=old;
      toast(t("toastDownloadFail"),true);
    }
  },30);
}
function copyImage(){
  if(!navigator.clipboard||!window.ClipboardItem){
    toast(t("toastImageFail"),true); return;
  }
  var canvas=renderFullCanvas();
  canvas.toBlob(function(blob){
    if(!blob){ toast(t("toastImageFail"),true); return; }
    var item={}; item["image/png"]=blob;
    navigator.clipboard.write([new ClipboardItem(item)])
      .then(function(){toast(t("toastImage"))})
      .catch(function(){toast(t("toastImageFail"),true)});
  },"image/png");
}

/* ============================== language + theme ============================== */
function currentTheme(){return document.documentElement.getAttribute("data-theme")}
function setTheme(theme){
  theme=(theme==="dark")?"dark":"light";
  document.documentElement.setAttribute("data-theme",theme);
  document.documentElement.style.colorScheme=theme;
  document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){
    m.removeAttribute("media");
    m.setAttribute("content",theme==="dark"?"#0d0918":"#f4f1fa");
  });
  updateThemeLabel();
}
function updateThemeLabel(){
  var dark=currentTheme()==="dark";
  $("themeLabel").textContent=dark?t("light"):t("dark");
  $("themeBtn").setAttribute("aria-label",t("themeAria"));
  $("themeBtn").setAttribute("aria-pressed",String(dark));
  $("themeIcon").innerHTML=dark
    ? '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3 19 19M19 5l-1.7 1.7M6.7 17.3 5 19"/>'
    : '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>';
}
function buildKeys(){
  $("shortcutsTitle").textContent=t("shortcuts");
  var box=$("keysList"); box.innerHTML="";
  t("keys").forEach(function(row){
    var k=document.createElement("span"); k.className="k";
    row[0].split(" / ").forEach(function(part,i){
      if(i>0)k.appendChild(document.createTextNode(" / "));
      var kb=document.createElement("kbd"); kb.textContent=part; k.appendChild(kb);
    });
    var d=document.createElement("span"); d.textContent=row[1];
    box.appendChild(k); box.appendChild(d);
  });
}
function applyLang(){
  [["shareWa","WhatsApp"],["shareX","X"],["shareTg","Telegram"]].forEach(function(s){var el=$(s[0]);if(el)el.setAttribute("aria-label",(lang==="ar"?"مشاركة عبر ":"Share on ")+s[1]);});
  document.documentElement.lang=lang;
  document.documentElement.dir=(lang==="ar")?"rtl":"ltr";
  $("brand").textContent=t("brand");
  $("headline").innerHTML=t("headline");
  $("subtitle").textContent=t("subtitle");
  $("shortcutHint").innerHTML=t("hint");
  $("skipLink").textContent=t("skip");
  $("langLabel").textContent=(lang==="en")?"العربية":"English";
  $("textInput").placeholder=t("textPlaceholder");
  $("paletteNameInput").placeholder=t("paletteNamePlaceholder");
  $("paletteNameInput").setAttribute("aria-label",t("paletteLibrary"));
  $("styleSearch").placeholder=t("searchStyles");
  $("styleSearch").setAttribute("aria-label",t("searchStyles"));
  $("sizeSearch").placeholder=t("searchSizes");
  $("sizeSearch").setAttribute("aria-label",t("searchSizes"));
  $("designNameInput").placeholder=t("designNamePlaceholder");
  $("collectionSearch").placeholder=t("searchCollection");
  $("collectionSearch").setAttribute("aria-label",t("searchCollection"));
  $("textInput").setAttribute("aria-label",t("textOverlay"));
  $("seedInput").setAttribute("aria-label",t("seedGroup"));
  $("applyDimsBtn").setAttribute("aria-label",t("applyDims"));
  $("applyDimsBtn").title=t("applyDims");
  $("applySeedBtn").setAttribute("aria-label",t("applySeed"));
  $("copySeedBtn").setAttribute("aria-label",t("copySeed"));
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    el.textContent=t(el.getAttribute("data-i18n"));
  });
  $("footer").innerHTML=
    '<span class="credit">'+t("brand")+'</span> v2.8.0 · '+t("builtBy")+' Ahmed Rade · '+
    '<a href="https://ahmed-rade.github.io/portfolio/" target="_blank" rel="noopener">'+t("portfolio")+'</a> · '+
    '<a href="https://github.com/Ahmed-Rade/wallora" target="_blank" rel="noopener">'+t("source")+'</a> · '+
    '<button class="footer-link" id="footerWhatsNew" type="button">'+t("whatsNew")+'</button><br>'+
    t("footerNote");
  var fw=$("footerWhatsNew");
  if(fw)fw.addEventListener("click",function(){ openWhatsNew(); });
  updateThemeLabel();
  buildKeys(); buildWhatsNew(); updateOnboarding();
  syncAll(); buildHistory(); buildFavorites();
  buildDaily(); buildGallery(); buildCollection(); updateRemixBanner(); updateShareLinks();
  refreshBatchLabels(); updateBatchStaleUI();
}

/* ============================== wiring ============================== */
$("randomBtn").addEventListener("click",randomize);
var lastTap=0;
$("surpriseBtn").addEventListener("click",function(){
  if(Date.now()-lastTap<450)return;
  lastTap=Date.now(); surprise();
});
$("downloadBtn").addEventListener("click",download);
$("sizeSearch").addEventListener("input",debounce(function(){
  sizeQuery=this.value; buildSizes();
}));
$("designNameInput").addEventListener("input",function(){
  designName=this.value.slice(0,48); updateFilenamePreview(); persist();
});
$("filenameInput").addEventListener("input",function(){
  filenameTemplate=this.value.slice(0,90); updateFilenamePreview(); persist();
});
$("packBtn").addEventListener("click",downloadPack);
$("packClearBtn").addEventListener("click",function(){
  packSel=[]; buildSizes(); persist();
});
$("loopBtn").addEventListener("click",function(){
  animLoop=!animLoop; buildAnimatedExport(); persist();
  toast(animLoop?t("toastLoopOn"):t("toastLoopOff"));
});
$("favBtn").addEventListener("click",toggleFavorite);
$("undoBtn").addEventListener("click",function(){undo();});
$("redoBtn").addEventListener("click",function(){redo();});
$("layerToggleBtn").addEventListener("click",function(){
  pushUndo("actLayer");
  state.layer.on=!state.layer.on;
  buildLayer(); renderPreview();
});
$("meshToggleBtn").addEventListener("click",function(){
  pushUndo("actMesh");
  state.mesh.on=!state.mesh.on;
  if(state.mesh.on){ state.photoOn=false; syncPhotoUI(); }
  buildMesh(); renderPreview();
  toast(state.mesh.on?t("toastMeshOn"):t("toastMeshOff"));
});
$("addPointBtn").addEventListener("click",function(){
  ensureState();
  if(state.mesh.points.length>=8){ toast(t("toastMaxPoints")); return; }
  pushUndo("actMesh");
  var c=colors();
  state.mesh.points.push({
    x:.3+Math.random()*.4, y:.3+Math.random()*.4,
    c:c[state.mesh.points.length%c.length], r:64
  });
  meshSel=state.mesh.points.length-1;
  state.mesh.on=true; state.photoOn=false; syncPhotoUI();
  buildMesh(); renderPreview();
});
$("removePointBtn").addEventListener("click",function(){
  ensureState();
  if(state.mesh.points.length<=2){ toast(t("toastMinPoints")); return; }
  pushUndo("actMesh");
  state.mesh.points.splice(meshSel,1);
  meshSel=Math.max(0,meshSel-1);
  state.mesh.on=true; state.photoOn=false; syncPhotoUI();
  buildMesh(); renderPreview();
});
$("resetMeshBtn").addEventListener("click",function(){
  pushUndo("actMesh");
  var c=colors();
  state.mesh.points=[
    {x:.22,y:.24,c:c[1],r:72},{x:.82,y:.30,c:c[2],r:66},
    {x:.30,y:.82,c:c[4]||c[3],r:78},{x:.85,y:.85,c:c[3],r:54}];
  meshSel=0;
  state.mesh.on=true; state.photoOn=false; syncPhotoUI();
  buildMesh(); renderPreview();
});
$("meshPointColor").addEventListener("input",function(){
  ensureState();
  if(!this.dataset.ck){ this.dataset.ck="1"; pushUndo("actMesh"); }
  state.mesh.points[meshSel].c=this.value;
  $("meshPointHex").textContent=this.value.toUpperCase();
  buildMeshHandles(); renderPreview();
});
$("meshPointColor").addEventListener("change",function(){ delete this.dataset.ck; });
$("savePaletteBtn").addEventListener("click",function(){
  var name=$("paletteNameInput").value.trim().slice(0,40);
  if(!name)name=t("myPalette")+" "+(savedPalettes.length+1);
  var cols=state.palette==="custom"?state.custom.slice(0,6):paletteObj(state.palette).colors.slice(0,5);
  savedPalettes.unshift({name:name,colors:cols});
  savedPalettes=savedPalettes.slice(0,30);
  $("paletteNameInput").value="";
  buildSavedPalettes(); persist(); toast(t("toastPaletteSaved"));
});
$("paletteNameInput").addEventListener("keydown",function(e){
  if(e.key==="Enter"){ e.preventDefault(); $("savePaletteBtn").click(); }
});
$("copyBtn").addEventListener("click",function(){copyText(settingsCode(),t("toastCopy"))});
$("copyLinkBtn").addEventListener("click",function(){copyText(shareLink(),t("toastLink"))});
$("copyImageBtn").addEventListener("click",copyImage);
$("copySeedBtn").addEventListener("click",function(){copyText(state.seed,t("toastSeed"))});
$("styleSearch").addEventListener("input",debounce(function(){
  styleQuery=this.value; buildStyles();
}));
$("resetParamsBtn").addEventListener("click",function(){
  ensureState();
  state.engineParams[state.style]=(ENGINE_PARAMS[state.style]||[]).map(function(){return 50});
  buildEngineSliders(); renderPreview(); toast(t("toastParamsReset"));
});
$("ditherBtn").addEventListener("click",function(){
  state.dither=!state.dither;
  buildExportQuality(); scheduleHash();
  toast(state.dither?t("toastDitherOn"):t("toastDitherOff"));
});
function applySeedInput(){
  var v=$("seedInput").value.trim();
  if(!v)return;
  if(v.indexOf("WF1|")===0||v.indexOf("WF2|")===0||v.indexOf("WF3|")===0||v.indexOf("WF4|")===0||v.indexOf("#w=")>=0){
    if(applyCode(v))toast(t("toastRestored")); else toast(t("toastBadCode"));
    return;
  }
  pushUndo("actSeed");
  state.seed=v.replace(/[|\s]+/g,"-").toUpperCase().slice(0,40);
  $("seedInput").value=state.seed;
  renderPreview(); pushHistory();
}
$("applySeedBtn").addEventListener("click",applySeedInput);
$("seedInput").addEventListener("keydown",function(e){
  if(e.key==="Enter"){e.preventDefault();applySeedInput();}
});
$("textInput").addEventListener("input",function(){
  if(!this.dataset.ck){ this.dataset.ck="1"; pushUndo("actText"); }
  state.text=$("textInput").value.slice(0,60);
  renderPreview();
});
$("textInput").addEventListener("blur",function(){ delete this.dataset.ck; });
function applyDims(){
  state.customW=clampNum($("customW").value,state.customW,200,8000);
  state.customH=clampNum($("customH").value,state.customH,200,8000);
  state.size="custom";
  buildSizes(); renderPreview(); toast(t("toastDims"));
}
$("applyDimsBtn").addEventListener("click",applyDims);
[$("customW"),$("customH")].forEach(function(inp){
  inp.addEventListener("keydown",function(e){
    if(e.key==="Enter"){e.preventDefault();applyDims();}
  });
});
$("langBtn").addEventListener("click",function(){
  lang=(lang==="en")?"ar":"en";
  applyLang(); persist();
});
$("themeBtn").addEventListener("click",function(){
  setTheme(currentTheme()==="dark"?"light":"dark");
  persist();
});
var dialog=$("shortcutsDialog");
function openShortcuts(){ openModal("shortcutsDialog",$("closeDialogBtn")); }
function closeShortcuts(){ closeModal("shortcutsDialog"); }
$("shortcutsBtn").addEventListener("click",openShortcuts);
$("closeDialogBtn").addEventListener("click",closeShortcuts);
dialog.addEventListener("click",function(e){
  if(e.target===dialog)closeShortcuts();
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&!dialog.hidden)closeShortcuts();
});
document.addEventListener("keydown",function(e){
  var tag=(e.target&&e.target.tagName)||"";
  var typing=(tag==="INPUT"||tag==="TEXTAREA"||tag==="SELECT");
  if(document.querySelector(".modal-backdrop:not([hidden])"))return;
  if((e.ctrlKey||e.metaKey)&&(e.key==="z"||e.key==="Z")){
    if(!typing){ e.preventDefault(); if(e.shiftKey)redo(); else undo(); }
    return;
  }
  if((e.ctrlKey||e.metaKey)&&(e.key==="y"||e.key==="Y")){
    if(!typing){ e.preventDefault(); redo(); }
    return;
  }
  if(typing||e.metaKey||e.ctrlKey||e.altKey)return;
  var k=e.key;
  if(k===" "||k==="r"||k==="R"){
    if(tag==="BUTTON"&&k===" ")return;
    e.preventDefault(); randomize();
  }
  else if(k==="s"||k==="S")surprise();
  else if(k==="d"||k==="D")download();
  else if(k==="f"||k==="F")toggleFavorite();
  else if(k==="c"||k==="C")copyText(shareLink(),t("toastLink"));
  else if(k==="u")undo();
  else if(k==="U")redo();
  else if(k==="l"||k==="L")$("langBtn").click();
  else if(k==="t"||k==="T")$("themeBtn").click();
  else if(k==="a"||k==="A")toggleAnimate();
  else if(k==="b"||k==="B"){ generateBatch(true); }
  else if(k==="g"||k==="G"){ state.guides=!state.guides; updateLockUI(); }
  else if(k==="?")openShortcuts();
});


/* ============================== wallora: animation, photo, batch, studio ============================== */
var photoImg=null, photoName="";
var animating=false, animActive=false, animT=0, animRaf=0, animStart=0, lastFrame=0;
var batchEntries=[], presetThumbCache={};

function withState(temp,fn){
  var keep=state, keepAnim=animActive;
  state=temp; animActive=false;
  try{ return fn(); }finally{ state=keep; animActive=keepAnim; }
}
function getPresetThumb(pr){
  var pal=paletteObj(pr.palette);
  var c=document.createElement("canvas");
  c.className="thumb"; c.width=264; c.height=165;
  c.setAttribute("aria-hidden","true");
  lazyRender(c,function(){
    if(!presetThumbCache[pr.seed]){
      var off=document.createElement("canvas");
      off.width=264; off.height=165;
      var temp=clone(state);
      temp.style=pr.style; temp.palette=pr.palette; temp.seed=pr.seed;
      temp.complexity=pr.complexity; temp.glow=pr.glow;
      temp.grain=pr.grain; temp.vignette=pr.vignette;
      temp.photoOn=false; temp.text=""; temp.layer={on:false}; temp.mesh={on:false,points:[]};
      temp.custom=[pal.colors[0],pal.colors[1],pal.colors[2],pal.colors[3]];
      withState(temp,function(){ render(off.getContext("2d"),off.width,off.height); });
      presetThumbCache[pr.seed]=off;
    }
    c.getContext("2d").drawImage(presetThumbCache[pr.seed],0,0);
  });
  return c;
}

/* ---------- animated overlay: every engine breathes ---------- */
function drawAnimOverlay(ctx,w,h,c,t){
  var min=Math.min(w,h);
  /* Loop-perfect: quantize every motion frequency to a whole number of
     cycles per loop duration, so frame(D) === frame(0) exactly. */
  var D=animDuration||4;
  var phase=animLoop?Math.PI*2*(((t%D)+D)%D)/D:0;
  function harm(f){return Math.max(1,Math.round(f*D/(Math.PI*2)))}
  function S(f,off){return animLoop?Math.sin(harm(f)*phase+(off||0)):Math.sin(f*t+(off||0))}
  function C(f,off){return animLoop?Math.cos(harm(f)*phase+(off||0)):Math.cos(f*t+(off||0))}
  function ST(f,spatial,off){
    return animLoop?Math.sin(spatial+harm(f)*phase+(off||0))
                   :Math.sin(spatial+f*t+(off||0));
  }
  ctx.save();
  ctx.globalCompositeOperation="screen";
  /* drifting aurora glow, all styles */
  for(var i=0;i<3;i++){
    var bx=w*(.5+.38*S(.22,i*2.1));
    var by=h*(.42+.34*C(.17,i*1.7));
    blob(ctx,bx,by,min*(.42+.08*S(.4,i)),[c[1],c[2],c[3]][i],.10+.05*S(.6,i*2));
  }
  if(state.style==="aurora"||state.style==="particles"||state.style==="bloom"||state.style==="borealis"||state.style==="marble"){
    for(var r=0;r<2;r++){
      var baseY=h*(.3+.4*r), amp=min*.07;
      var grad=ctx.createLinearGradient(0,0,w,0);
      grad.addColorStop(0,rgba(c[1],0));
      grad.addColorStop(.5,rgba(r?c[3]:c[2],.34));
      grad.addColorStop(1,rgba(c[1],0));
      ctx.strokeStyle=grad; ctx.lineWidth=min*.035; ctx.lineCap="round";
      ctx.shadowColor=rgba(c[2],.8); ctx.shadowBlur=min*.03;
      ctx.beginPath();
      for(var x=0;x<=w;x+=w/48){
        var y=baseY+ST(.9,x/w*Math.PI*2*1.2,r*2)*amp;
        if(x===0)ctx.moveTo(x,y); else ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
    ctx.shadowBlur=0;
  }
  if(state.style==="waves"||state.style==="dunes"||state.style==="topo"||state.style==="calligraphy"){
    ctx.lineWidth=Math.max(1.2,min*.003);
    for(var li=0;li<3;li++){
      ctx.strokeStyle=rgba(c[4],.20+.1*S(1,li));
      ctx.beginPath();
      for(var x2=0;x2<=w;x2+=w/56){
        var y2=h*(.55+.14*li)+ST(1.1,x2/w*Math.PI*2*2,li*1.4)*min*.018;
        if(x2===0)ctx.moveTo(x2,y2); else ctx.lineTo(x2,y2);
      }
      ctx.stroke();
    }
  }
  if(state.style==="vice"||state.style==="synthcity"){
    /* sun shimmer: travelling light bands over the lower sky */
    for(var b=0;b<4;b++){
      var yy=h*(.30+.11*b)+S(1.3,b*1.6)*min*.008;
      var g2=ctx.createLinearGradient(0,yy-min*.02,0,yy+min*.02);
      g2.addColorStop(0,rgba(c[3],0));
      g2.addColorStop(.5,rgba(c[3],.10+.06*S(2,b)));
      g2.addColorStop(1,rgba(c[3],0));
      ctx.fillStyle=g2; ctx.fillRect(0,yy-min*.02,w,min*.04);
    }
  }
  if(state.style==="islamic"||state.style==="bloom"||state.style==="geometric"||state.style==="facets"||state.style==="fractal"||state.style==="bauhaus"){
    ctx.strokeStyle=rgba(c[3],.35);
    ctx.lineWidth=Math.max(1.2,min*.0035);
    ctx.setLineDash([min*.02,min*.016]);
    ctx.lineDashOffset=animLoop?-(phase/(Math.PI*2))*(min*.036)*Math.max(1,Math.round(D*.03/.036)):-t*min*.03;
    ctx.beginPath(); ctx.arc(w/2,h/2,min*(.34+.015*S(.8,0)),0,Math.PI*2); ctx.stroke();
    ctx.setLineDash([]);
  }
  /* twinkles everywhere */
  var rng=makeRng(state.seed+"::twinkle");
  for(var s2=0;s2<42;s2++){
    var tx=rng()*w, ty=rng()*h*.85, ph=rng()*Math.PI*2, tr=min*rr(rng,.0018,.0042);
    var a=.18+.62*Math.abs(S(1.4,ph));
    ctx.fillStyle="rgba(255,255,255,"+a.toFixed(2)+")";
    ctx.beginPath(); ctx.arc(tx,ty,tr,0,Math.PI*2); ctx.fill();
  }
  ctx.restore();
}
function drawPreviewFrame(){
  var size=sizeObj(state.size);
  var scale=Math.min(1,(window.innerWidth<640?620:760)/Math.max(size.w,size.h));
  var canvas=$("preview");
  var cw=Math.round(size.w*scale), ch=Math.round(size.h*scale);
  if(canvas.width!==cw||canvas.height!==ch){ canvas.width=cw; canvas.height=ch; }
  animActive=true;
  render(canvas.getContext("2d"),cw,ch);
}
function animLoop(now){
  if(!animating)return;
  if(now-lastFrame>=33){
    lastFrame=now;
    animT=(now-animStart)/1000;
    drawPreviewFrame();
  }
  animRaf=requestAnimationFrame(animLoop);
}
function updateMotionUI(){
  var btn=$("animateBtn");
  btn.setAttribute("aria-pressed",String(animating));
  btn.classList.toggle("toggle-on",animating);
  $("animateLabel").textContent=animating?t("pause"):t("animate");
  $("animateIcon").innerHTML=animating
    ? '<path d="M8 5v14M16 5v14"/>'
    : '<path d="M7 4.5v15l13-7.5-13-7.5z"/>';
}
var previewVisible=true;
function syncAnimLoop(){
  cancelAnimationFrame(animRaf);
  if(animating&&!document.hidden&&previewVisible){
    animStart=performance.now()-animT*1000; lastFrame=0;
    animRaf=requestAnimationFrame(animLoop);
  }
}
function toggleAnimate(){
  animating=!animating;
  updateMotionUI();
  if(animating){
    syncAnimLoop();
    toast(t("toastAnimOn"));
  }else{
    cancelAnimationFrame(animRaf);
    animActive=false;
    renderPreview();
    toast(t("toastAnimOff"));
  }
}
document.addEventListener("visibilitychange",syncAnimLoop);
if("IntersectionObserver" in window){
  new IntersectionObserver(function(entries){
    previewVisible=entries[0].isIntersecting;
    syncAnimLoop();
  },{threshold:.05}).observe($("preview"));
}
$("animateBtn").addEventListener("click",toggleAnimate);

/* ---------- WebM video wallpaper export ---------- */
var webmBusy=false;
function exportWebM(){
  if(webmBusy)return;
  var btns=[$("webmBtn"),$("webmBtn2")];
  var probe=document.createElement("canvas");
  var mime="";
  if(window.MediaRecorder&&probe.captureStream){
    ["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].forEach(function(m){
      if(!mime&&MediaRecorder.isTypeSupported(m))mime=m;
    });
  }
  if(!mime){ toast(t("toastWebmFail"),true); return; }
  webmBusy=true;
  var wasAnimating=animating;
  if(animating)toggleAnimate();
  var size=sizeObj(state.size);
  var scale=Math.min(1,1600/Math.max(size.w,size.h));
  var canvas=document.createElement("canvas");
  canvas.width=Math.max(2,Math.round(size.w*scale/2)*2);
  canvas.height=Math.max(2,Math.round(size.h*scale/2)*2);
  var ctx=canvas.getContext("2d");
  var stream=canvas.captureStream(animFps);
  var bitrate=Math.round(Math.min(24000000,Math.max(4000000,
    canvas.width*canvas.height*animFps*.55)));
  var rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:bitrate});
  var chunks=[];
  rec.ondataavailable=function(e){ if(e.data.size)chunks.push(e.data); };
  rec.onstop=function(){
    animActive=false; webmBusy=false;
    btns.forEach(function(b){
      b.disabled=false; setBusy(b,false); b.classList.remove("recording");
      var sp=b.querySelector("span"); if(sp)sp.textContent=t("exportWebm");
    });
    hideQueue(1200);
    var blob=new Blob(chunks,{type:"video/webm"});
    saveBlob(blob,fileNameFor(state,size,"webm").replace(/(\.webm)$/i,"-animated$1"));
    renderPreview();
    if(wasAnimating)toggleAnimate();
    toast(t("toastWebm"));
  };
  btns.forEach(function(b){ b.disabled=true; setBusy(b,true); b.classList.add("recording"); });
  toast(t("toastRecording"));
  var DURATION=animDuration*1000, start=performance.now();
  var frameMs=1000/animFps, lastDraw=-Infinity, totalFrames=Math.round(animDuration*animFps);
  showQueue(t("queueWebm"),0,totalFrames);
  rec.start(200);
  (function frame(now){
    var elapsed=now-start;
    if(elapsed-lastDraw>=frameMs-1||elapsed>=DURATION){
      lastDraw=elapsed;
      /* loop-perfect: sample the final instant as t=D, which the overlay
         wraps to exactly frame 0 */
      animT=Math.min(elapsed,DURATION)/1000; animActive=true;
      render(ctx,canvas.width,canvas.height);
      var done=Math.min(totalFrames,Math.round(elapsed/1000*animFps));
      showQueue(t("queueWebm"),done,totalFrames);
      btns.forEach(function(b){
        var sp=b.querySelector("span");
        if(sp)sp.textContent=Math.min(100,Math.round(elapsed/DURATION*100))+"%";
      });
    }
    if(elapsed<DURATION)requestAnimationFrame(frame);
    else rec.stop();
  })(start);
}
$("webmBtn").addEventListener("click",exportWebM);
$("webmBtn2").addEventListener("click",exportWebM);

/* ---------- lock-screen mockup + safe-area guides ---------- */
function updateClock(){
  if($("lockOverlay").hidden)return;
  var now=new Date(), loc=lang==="ar"?"ar":"en";
  try{
    $("lockTime").textContent=now.toLocaleTimeString(loc,{hour:"numeric",minute:"2-digit"}).replace(/\s?[AP]M/i,"");
    $("lockDate").textContent=now.toLocaleDateString(loc,{weekday:"long",month:"long",day:"numeric"});
  }catch(e){
    $("lockTime").textContent=now.getHours()+":"+String(now.getMinutes()).padStart(2,"0");
    $("lockDate").textContent=now.toDateString();
  }
}
function startClock(){ updateClock(); setInterval(updateClock,15000); }
function updateLockUI(){
  var overlay=$("lockOverlay");
  overlay.hidden=!(state.lockPreview||state.guides);
  overlay.classList.toggle("guides-on",!!state.guides);
  overlay.classList.toggle("guides-only",!!state.guides&&!state.lockPreview);
  var lb=$("lockBtn"), gb=$("guidesBtn");
  lb.setAttribute("aria-pressed",String(!!state.lockPreview));
  lb.classList.toggle("toggle-on",!!state.lockPreview);
  gb.setAttribute("aria-pressed",String(!!state.guides));
  gb.classList.toggle("toggle-on",!!state.guides);
  updateClock();
}
$("lockBtn").addEventListener("click",function(){
  state.lockPreview=!state.lockPreview; updateLockUI();
});
$("guidesBtn").addEventListener("click",function(){
  state.guides=!state.guides; updateLockUI();
});

/* ---------- photo mode ---------- */
function drawPhoto(ctx,w,h,c){
  var img=photoImg, min=Math.min(w,h);
  var scale=Math.max(w/img.naturalWidth,h/img.naturalHeight);
  var dw=img.naturalWidth*scale, dh=img.naturalHeight*scale;
  var blurPx=state.photoBlur/30*min*.045;
  var grow=1+blurPx/Math.max(1,min)*2.2;
  ctx.save();
  ctx.fillStyle=c[0]; ctx.fillRect(0,0,w,h);
  var filter="";
  if(blurPx>0.2)filter+="blur("+blurPx.toFixed(1)+"px) ";
  if(state.photoMode==="duotone")filter+="grayscale(1) contrast(1.06) brightness(1.02)";
  else if(state.photoMode==="overlay")filter+="saturate(1.08)";
  else filter+="saturate(1.05)";
  try{ ctx.filter=filter; }catch(e){}
  ctx.drawImage(img,(w-dw*grow)/2,(h-dh*grow)/2,dw*grow,dh*grow);
  try{ ctx.filter="none"; }catch(e){}
  var tint=state.photoTint/100;
  if(state.photoMode!=="clean"&&tint>0){
    var grad=ctx.createLinearGradient(0,0,w*.4,h);
    grad.addColorStop(0,c[1]); grad.addColorStop(.55,c[2]); grad.addColorStop(1,c[3]);
    if(state.photoMode==="duotone"){
      ctx.globalCompositeOperation="color";
      ctx.globalAlpha=Math.min(1,tint*1.15);
      ctx.fillStyle=grad; ctx.fillRect(0,0,w,h);
      ctx.globalCompositeOperation="overlay";
      ctx.globalAlpha=tint*.45;
      ctx.fillStyle=grad; ctx.fillRect(0,0,w,h);
    }else{
      ctx.globalCompositeOperation="soft-light";
      ctx.globalAlpha=Math.min(1,tint*1.2);
      ctx.fillStyle=grad; ctx.fillRect(0,0,w,h);
      ctx.globalCompositeOperation="source-over";
      ctx.globalAlpha=tint*.28;
      ctx.fillStyle=grad; ctx.fillRect(0,0,w,h);
    }
    ctx.globalAlpha=1; ctx.globalCompositeOperation="source-over";
  }
  ctx.restore();
}
function buildPhotoSeg(){
  var seg=$("photoModeSeg"); seg.innerHTML="";
  [["duotone","modeDuotone"],["overlay","modeOverlay"],["clean","modeClean"]].forEach(function(pair){
    var b=document.createElement("button");
    b.type="button"; b.textContent=t(pair[1]);
    b.setAttribute("aria-pressed",String(state.photoMode===pair[0]));
    b.addEventListener("click",function(){
      state.photoMode=pair[0]; buildPhotoSeg(); renderPreview();
    });
    seg.appendChild(b);
  });
}
function syncPhotoUI(){
  $("photoBlur").value=state.photoBlur;
  $("photoBlurOut").textContent=state.photoBlur;
  $("photoTint").value=state.photoTint;
  $("photoTintOut").textContent=state.photoTint;
  var has=!!photoImg;
  $("removePhotoBtn").disabled=!has;
  $("photoColorsBtn").disabled=!has;
  $("photoStatus").textContent=has?(photoName+" — "+t("photoLoaded")):t("photoNote");
}
var photoUrl=null;
function loadImageFile(file,cb){
  if(!file)return;
  if(file.type&&file.type.indexOf("image/")!==0){ toast(t("toastBadCode"),true); return; }
  var url=URL.createObjectURL(file);
  var img=new Image();
  img.onload=function(){
    var k=4096/Math.max(img.naturalWidth,img.naturalHeight), out=img;
    if(k<1){ out=document.createElement("canvas"); out.width=Math.round(img.naturalWidth*k); out.height=Math.round(img.naturalHeight*k);
      out.getContext("2d").drawImage(img,0,0,out.width,out.height); out.naturalWidth=out.width; out.naturalHeight=out.height; }
    cb(out,file.name,url);
  };
  img.onerror=function(){ URL.revokeObjectURL(url); toast(t("toastBadCode")); };
  img.src=url;
}
$("photoInput").addEventListener("change",function(e){
  loadImageFile(e.target.files[0],function(img,name,url){
    if(photoUrl)URL.revokeObjectURL(photoUrl);
    photoImg=img; photoName=name||""; photoUrl=url;
    state.photoOn=true; ensureState(); state.mesh.on=false; buildMesh();
    syncPhotoUI(); renderPreview(); pushHistory();
    toast(t("toastPhoto"));
  });
  e.target.value="";
});
$("removePhotoBtn").addEventListener("click",function(){
  photoImg=null; photoName=""; state.photoOn=false;
  if(photoUrl){ URL.revokeObjectURL(photoUrl); photoUrl=null; }
  syncPhotoUI(); renderPreview(); toast(t("toastPhotoOff"));
});
$("photoColorsBtn").addEventListener("click",function(){
  if(photoImg)extractPalette(photoImg);
});
$("photoBlur").addEventListener("input",function(){
  state.photoBlur=Number(this.value);
  $("photoBlurOut").textContent=this.value;
  if(state.photoOn)renderPreview();
});
$("photoTint").addEventListener("input",function(){
  state.photoTint=Number(this.value);
  $("photoTintOut").textContent=this.value;
  if(state.photoOn)renderPreview();
});

/* ---------- palette studio: harmonious random + extract ---------- */
function hslToHex(h,s,l){
  h=((h%360)+360)%360; s/=100; l/=100;
  var k=function(n){ return (n+h/30)%12; };
  var a=s*Math.min(l,1-l);
  var f=function(n){ return l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1))); };
  return "#"+[f(0),f(8),f(4)].map(function(v){
    return Math.round(v*255).toString(16).padStart(2,"0");
  }).join("");
}
$("addStopBtn").addEventListener("click",function(){
  if(state.custom.length>=6){ toast(t("toastMaxStops")); return; }
  state.custom.push(mix(state.custom[state.custom.length-1],"#ffffff",.3));
  state.palette="custom";
  buildPalettes(); buildCustom(); renderPreview();
});
$("randomPaletteBtn").addEventListener("click",function(){
  var schemes=[[0,40,80],[0,150,210],[0,30,180],[0,90,180],[0,60,300],[0,120,240]];
  var scheme=schemes[Math.floor(Math.random()*schemes.length)];
  var base=Math.floor(Math.random()*360);
  state.custom=[
    hslToHex(base,52,9),
    hslToHex(base+scheme[0],86,56),
    hslToHex(base+scheme[1],88,60),
    hslToHex(base+scheme[2],92,68),
    hslToHex(base+scheme[2],95,86)
  ];
  state.palette="custom";
  buildPalettes(); buildCustom(); buildLayer(); renderPreview();
  toast(t("toastPalette"));
});
function extractPalette(img){
  var S=72, cv=document.createElement("canvas");
  cv.width=S; cv.height=S;
  var ctx=cv.getContext("2d");
  ctx.drawImage(img,0,0,S,S);
  var data;
  try{ data=ctx.getImageData(0,0,S,S).data; }
  catch(e){ toast(t("toastBadCode")); return; }
  var buckets={};
  for(var i=0;i<data.length;i+=16){
    var r=data[i],g=data[i+1],b=data[i+2];
    var key=(r>>4)+","+(g>>4)+","+(b>>4);
    if(!buckets[key])buckets[key]={n:0,r:0,g:0,b:0};
    var bk=buckets[key]; bk.n++; bk.r+=r; bk.g+=g; bk.b+=b;
  }
  var list=Object.keys(buckets).map(function(k){
    var bk=buckets[k];
    return {n:bk.n,r:bk.r/bk.n,g:bk.g/bk.n,b:bk.b/bk.n};
  }).sort(function(a,b){return b.n-a.n});
  var picked=[];
  list.forEach(function(col){
    if(picked.length>=5)return;
    var far=picked.every(function(p2){
      var d=Math.hypot(col.r-p2.r,col.g-p2.g,col.b-p2.b);
      return d>62;
    });
    if(far)picked.push(col);
  });
  list.forEach(function(col){
    if(picked.length<5&&picked.indexOf(col)<0)picked.push(col);
  });
  picked.sort(function(a,b){
    return (a.r*.3+a.g*.59+a.b*.11)-(b.r*.3+b.g*.59+b.b*.11);
  });
  state.custom=picked.slice(0,5).map(function(col){
    return "#"+[col.r,col.g,col.b].map(function(v){
      return Math.round(v).toString(16).padStart(2,"0");
    }).join("");
  });
  /* deepen the darkest stop so engines keep their night-sky base */
  state.custom[0]=mix(state.custom[0],"#000000",.35);
  state.palette="custom";
  buildPalettes(); buildCustom(); buildLayer(); renderPreview();
  toast(t("toastExtract"));
}
$("extractInput").addEventListener("change",function(e){
  loadImageFile(e.target.files[0],function(img,name,url){ extractPalette(img); if(url)URL.revokeObjectURL(url); });
  e.target.value="";
});

/* ---------- batch variations ---------- */
function jitter(v,amt){ return clampNum(v+(Math.random()*2-1)*amt,v,0,100); }
function blobState(st){
  var size=withState(st,function(){ return sizeObj(st.size); });
  var canvas=withState(st,function(){ return renderExportCanvas(size); });
  var fmt=st.format||"png";
  return canvasBlob(canvas,mimeFor(fmt)).then(function(blob){
    return {blob:blob,name:fileNameFor(st,size,fmt),size:size,fmt:fmt};
  });
}
function downloadState(st){
  return blobState(st).then(function(out){
    if(out.blob)saveBlob(out.blob,out.name);
    else toast(t("toastDownloadFail"),true);
  }).catch(function(){ toast(t("toastDownloadFail"),true); });
}
var batchStale=false, batchRegenTimer=null, batchObserver=null;
function updateBatchStaleUI(){
  var grid=$("batchGrid"); if(!grid)return;
  grid.classList.toggle("stale",!!batchStale);
  grid.setAttribute("aria-busy",String(!!batchStale));
  var hint=$("batchHint"); if(hint)hint.textContent=t(batchStale?"batchStale":"batchHint");
}
function batchNearViewport(){
  var grid=$("batchGrid"); if(!grid)return false;
  var r=grid.getBoundingClientRect();
  return r.top<window.innerHeight+400 && r.bottom>-400;
}
function markBatchStale(){
  if(!batchEntries.length)return;
  batchStale=true; updateBatchStaleUI();
  if(!batchObserver && "IntersectionObserver" in window){
    batchObserver=new IntersectionObserver(function(entries){
      if(batchStale && entries.some(function(e){return e.isIntersecting}))generateBatch(false);
    },{rootMargin:"400px 0px"});
    var grid=$("batchGrid"); if(grid)batchObserver.observe(grid);
  }
  /* Visible batch: regenerate (debounced, coalesces color-picker input).
     Off-screen: stay stale-marked, observer regenerates when scrolled near —
     no off-screen rendering, preserving the true-lazy perf fix. */
  if(batchNearViewport()){
    clearTimeout(batchRegenTimer);
    batchRegenTimer=setTimeout(function(){ if(batchStale)generateBatch(false); },450);
  }
}
function refreshBatchLabels(){
  var grid=$("batchGrid"); if(!grid)return;
  Array.prototype.forEach.call(grid.children,function(item,idx){
    var entry=batchEntries[idx]; if(!entry)return;
    var load=item.querySelector(".load"), dl=item.querySelector(".batch-dl");
    if(load)load.setAttribute("aria-label",t("loadVariation")+" "+(idx+1)+": "+styleObj(entry.style)[lang]+" · "+entry.seed);
    if(dl){ dl.setAttribute("aria-label",t("downloadOne")+" "+(idx+1)); dl.title=t("downloadOne"); }
    var meta=item.querySelector(".batch-meta .batch-name")||item.querySelector(".batch-meta span");
    var st=styleObj(entry.style);
    if(meta&&st)meta.textContent=st[lang];
  });
}
function generateBatch(announce){
  batchStale=false; clearTimeout(batchRegenTimer);
  batchEntries=[];
  var grid=$("batchGrid"); grid.innerHTML="";
  for(var i=0;i<9;i++){
    var st=clone(state);
    st.photoOn=false;
    st.seed=newSeed();
    st.complexity=jitter(state.complexity,16);
    st.glow=jitter(state.glow,16);
    st.grain=jitter(state.grain,8);
    st.vignette=jitter(state.vignette,12);
    ensureState();
    if(!st.engineParams)st.engineParams=clone(state.engineParams);
    if(i>=6){ /* wildcards */
      st.style=STYLES[Math.floor(Math.random()*STYLES.length)].id;
      var p=PALETTES[Math.floor(Math.random()*PALETTES.length)];
      st.palette=p.id;
      st.custom=[p.colors[0],p.colors[1],p.colors[2],p.colors[3]];
    }
    if(st.mesh&&st.mesh.on){
      st.mesh.points=st.mesh.points.map(function(pt){
        return {x:Math.max(0,Math.min(1,pt.x+(Math.random()*2-1)*.16)),
                y:Math.max(0,Math.min(1,pt.y+(Math.random()*2-1)*.16)),
                c:pt.c, r:clampNum(pt.r+(Math.random()*2-1)*18,pt.r,18,130)};
      });
    }
    st.engineParams[st.style]=(ENGINE_PARAMS[st.style]||[]).map(function(_,pi){
      var cur=(state.engineParams[st.style]||[])[pi];
      return jitter(typeof cur==="number"?cur:50,22);
    });
    batchEntries.push(st);
    (function(entry,idx){
      var item=document.createElement("div"); item.className="batch-item";
      var load=document.createElement("button");
      load.type="button"; load.className="load";
      load.setAttribute("aria-label",t("loadVariation")+" "+(idx+1)+": "+styleObj(entry.style)[lang]+" · "+entry.seed);
      var size=withState(entry,function(){ return sizeObj(entry.size); });
      var tw=360, th=Math.round(tw*size.h/size.w);
      th=Math.max(180,Math.min(520,th));
      var cv=document.createElement("canvas");
      cv.width=tw; cv.height=th; cv.setAttribute("aria-hidden","true");
      lazyRender(cv,function(){
        withState(entry,function(){ render(cv.getContext("2d"),tw,th); });
      });
      var meta=document.createElement("div"); meta.className="batch-meta";
      var mName=document.createElement("span"); mName.className="batch-name"; mName.textContent=styleObj(entry.style)[lang];
      var mSeed=document.createElement("span"); mSeed.className="seed"; mSeed.textContent=entry.seed;
      meta.appendChild(mName); meta.appendChild(mSeed);
      load.appendChild(cv); load.appendChild(meta);
      load.addEventListener("click",function(){
        pushUndo("actRoll");
        var keepLock=state.lockPreview, keepGuides=state.guides;
        state=clone(entry);
        state.lockPreview=keepLock; state.guides=keepGuides;
        syncAll(); pushHistory(); toast(t("toastRoll")); clearRemix(); markBatchStale();
        if(window.innerWidth<900){
          document.querySelector(".preview-card").scrollIntoView({behavior:scrollBehavior(),block:"start"});
        }
      });
      var dl=document.createElement("button");
      dl.type="button"; dl.className="batch-dl";
      dl.setAttribute("aria-label",t("downloadOne")+" "+(idx+1));
      dl.title=t("downloadOne");
      dl.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5M4 19h16"/></svg>';
      dl.addEventListener("click",function(){
        downloadState(entry).then(function(){ toast(t("toastDownload")); });
      });
      item.appendChild(load); item.appendChild(dl);
      grid.appendChild(item);
    })(st,i);
  }
  updateBatchStaleUI();
  if(announce)toast(t("toastBatch"));
}
$("generateBatchBtn").addEventListener("click",function(){ generateBatch(true); });
var batchBusy=false;
$("downloadAllBtn").addEventListener("click",function(){
  if(batchBusy)return;
  if(!batchEntries.length||batchStale)generateBatch(false);
  batchBusy=true;
  var btn=$("downloadAllBtn"); btn.disabled=true; setBusy(btn,true);
  var files=[], used={};
  showQueue(t("queueBatch"),0,batchEntries.length);
  var chain=Promise.resolve();
  batchEntries.forEach(function(entry,idx){
    chain=chain.then(function(){
      return blobState(entry).then(function(out){
        if(!out.blob)throw new Error("encode failed");
        return out.blob.arrayBuffer().then(function(buf){
          var name=out.name;
          if(used[name])name=name.replace(/(\.[a-z0-9]+)$/i,"-"+(idx+1)+"$1");
          used[name]=true;
          files.push({name:name,data:new Uint8Array(buf)});
          showQueue(t("queueBatch"),idx+1,batchEntries.length);
          return yieldFrame();
        });
      });
    });
  });
  chain.then(function(){
    var zipName=fileNameFor(state,sizeObj(state.size),"zip")
      .replace(/(\.zip)$/i,"-batch$1");
    saveBlob(makeZip(files),zipName);
    toast(t("toastBatchDone"));
  }).catch(function(){
    toast(t("toastPackFail"),true);
  }).then(function(){
    batchBusy=false; btn.disabled=false; setBusy(btn,false); hideQueue(1200);
  });
});

/* ---------- library: JSON backup, install, clear ---------- */
$("exportJsonBtn").addEventListener("click",function(){
  var payload={
    app:"wallora", version:3, appVersion:"2.8.0", exportedAt:new Date().toISOString(),
    lang:lang, state:clone(state),
    favorites:favorites, history:rollHistory, savedPalettes:savedPalettes,
    dailyStreak:dailyStreak
  };
  var blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
  var url=URL.createObjectURL(blob);
  var a=document.createElement("a");
  a.href=url; a.download="wallora-backup.json";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){URL.revokeObjectURL(url)},4000);
  toast(t("toastExport"));
});
$("importJsonInput").addEventListener("change",function(e){
  var file=e.target.files[0];
  e.target.value="";
  if(!file)return;
  if(file.size>5*1024*1024){ toast(t("toastImportFail"),true); return; }
  var reader=new FileReader();
  reader.onload=function(){
    try{
      var data=JSON.parse(reader.result);
      if(!data||(data.app!=="wallora"&&data.app!=="wallpaper-forge")||!data.state||!styleObj(data.state.style)){
        toast(t("toastImportFail"),true); return;
      }
      pushUndo("actImport");
      state=Object.assign(clone(state),data.state);
      /* sanitize imported state: only known ids, hex colors, clamped numbers */
      if(state.palette!=="custom"&&!paletteObj(state.palette))state.palette="vice";
      if(!sizeObj(state.size))state.size="phone";
      var hexOk=function(x){return typeof x==="string"&&/^#[0-9a-fA-F]{6}$/.test(x)};
      state.custom=(Array.isArray(state.custom)?state.custom.filter(hexOk):[]).slice(0,6);
      if(state.custom.length<2){
        var pal0=paletteObj(state.palette==="custom"?"vice":state.palette);
        state.custom=[pal0.colors[0],pal0.colors[1],pal0.colors[2],pal0.colors[3]];
        if(state.palette==="custom")state.palette="vice";
      }
      ["complexity","glow","grain","vignette","photoTint"].forEach(function(k){
        state[k]=clampNum(state[k],50,0,100);
      });
      state.photoBlur=clampNum(state.photoBlur,0,0,30);
      state.customW=clampNum(state.customW,1600,200,8000);
      state.customH=clampNum(state.customH,1200,200,8000);
      state.seed=String(state.seed||"LEONIDA-4821").replace(/[|\s]+/g,"-").slice(0,40);
      state.text=String(state.text||"").slice(0,60);
      if(["top","center","bottom"].indexOf(state.textPos)<0)state.textPos="bottom";
      if(["duotone","overlay","clean"].indexOf(state.photoMode)<0)state.photoMode="duotone";
      if(!photoImg)state.photoOn=false;
      ensureState();
      if(Array.isArray(data.favorites)){
        favorites=data.favorites.filter(function(en){
          return en&&en.state&&styleObj(en.state.style)&&(en.thumb||"").length<400000&&/^data:image\/(jpeg|png|webp);base64,/.test(en.thumb||"");
        }).slice(0,24);
      }
      if(Array.isArray(data.history)){
        rollHistory=data.history.filter(function(en){
          return en&&en.state&&styleObj(en.state.style)&&(en.thumb||"").length<400000&&/^data:image\/(jpeg|png|webp);base64,/.test(en.thumb||"");
        }).slice(0,10);
      }
      if(Array.isArray(data.savedPalettes)){
        savedPalettes=data.savedPalettes.filter(validSavedPalette).slice(0,30)
          .map(function(en){return {name:String(en.name).slice(0,40),colors:en.colors.slice(0,6)}});
      }
      if(data.dailyStreak&&typeof data.dailyStreak.last==="string")dailyStreak={last:data.dailyStreak.last.slice(0,10),count:clampNum(data.dailyStreak.count,0,0,10000)};
      if(data.lang==="ar"||data.lang==="en"){ lang=data.lang; applyLang(); }
      else syncAll();
      buildHistory(); buildFavorites(); persist();
      toast(t("toastImport"));
    }catch(err){ toast(t("toastImportFail"),true); }
  };
  reader.readAsText(file);
});
var deferredInstall=null;
window.addEventListener("beforeinstallprompt",function(e){
  e.preventDefault(); deferredInstall=e;
});
window.addEventListener("appinstalled",function(){ deferredInstall=null; });
$("installBtn").addEventListener("click",function(){
  if(deferredInstall){
    var promptEvent=deferredInstall; deferredInstall=null;
    promptEvent.prompt();
    if(promptEvent.userChoice)promptEvent.userChoice.catch(function(){});
  }else toast(t("toastInstall"));
});
$("clearHistoryBtn").addEventListener("click",function(){
  rollHistory=[];
  buildHistory(); persist(); toast(t("toastCleared"));
});


/* ============================== Phase 6: daily, gallery, remix, share, collection ============================== */
var dailyOffset=0, dailyThumbCache={}, galleryFilter="all", galleryThumbCache={};
var collectionFilter="all", collectionQuery="";
var dailyStreak={last:"",count:0};
var remixSource=null; /* {name, style, seed} when remixing someone else's design */

function baseDesignState(){
  return {
    style:"vice", palette:"vice",
    custom:["#1a0533","#ff2e88","#ff7a18","#ffd166"],
    seed:"LEONIDA-4821", complexity:62, glow:60, grain:12, vignette:30,
    size:"phone", customW:1600, customH:1200,
    format:"png", text:"", textPos:"bottom",
    photoOn:false, photoMode:"duotone", photoBlur:0, photoTint:55,
    lockPreview:false, guides:false,
    engineParams:{}, exportSS:1, dither:true,
    layer:{on:false,type:"dots",opacity:38,scale:50,blend:"screen",colorIdx:3},
    textStyle:{font:"serif",size:100,weight:600,spacing:0,stroke:0,glow:35,arc:0,y:87,align:"center"},
    mesh:{on:false,points:[
      {x:.22,y:.24,c:"#ff2e88",r:72},{x:.82,y:.30,c:"#ff7a18",r:66},
      {x:.30,y:.82,c:"#7c4dff",r:78},{x:.85,y:.85,c:"#ffd166",r:54}]}
  };
}
function designState(spec){
  var st=baseDesignState();
  st.style=spec.style; st.palette=spec.palette; st.seed=spec.seed;
  st.complexity=spec.complexity; st.glow=spec.glow;
  st.grain=spec.grain; st.vignette=spec.vignette;
  var pal=paletteObj(spec.palette);
  if(pal)st.custom=[pal.colors[0],pal.colors[1],pal.colors[2],pal.colors[3]];
  if(spec.custom)st.custom=spec.custom.slice();
  if(spec.params)st.engineParams[spec.style]=spec.params.slice();
  if(spec.layer)st.layer=Object.assign({},st.layer,spec.layer);
  if(spec.text)st.text=spec.text;
  if(spec.textStyle)st.textStyle=Object.assign({},st.textStyle,spec.textStyle);
  if(spec.mesh)st.mesh=clone(spec.mesh);
  return st;
}
function renderDesignThumb(st,w,h){
  var cv=document.createElement("canvas");
  cv.width=w; cv.height=h; cv.setAttribute("aria-hidden","true");
  var temp=clone(st); temp.photoOn=false;
  withState(temp,function(){ render(cv.getContext("2d"),w,h); });
  return cv;
}
function clearRemix(){ if(remixSource){ remixSource=null; updateRemixBanner(); } }
function loadDesign(st,actName,toastMsg,keepRemix){
  pushUndo(actName||"actRemix");
  var keep={size:state.size,customW:state.customW,customH:state.customH,
            format:state.format,lockPreview:state.lockPreview,guides:state.guides,
            exportSS:state.exportSS,dither:state.dither};
  state=clone(st);
  Object.assign(state,keep);
  state.photoOn=false;
  if(!keepRemix)clearRemix();
  syncAll(); pushHistory(); markBatchStale();
  if(toastMsg)toast(toastMsg);
}
function scrollToPreview(){
  var el=document.querySelector(".preview-card");
  if(el)el.scrollIntoView({behavior:scrollBehavior(),block:"start"});
}
function downloadDesign(st){
  var entry=clone(st);
  entry.size=state.size; entry.customW=state.customW; entry.customH=state.customH;
  entry.format=state.format; entry.exportSS=state.exportSS; entry.dither=state.dither;
  entry.photoOn=false;
  return downloadState(entry).then(function(){ toast(t("toastDownload")); });
}

/* ---------- remix banner ---------- */
function updateRemixBanner(){
  var banner=$("remixBanner"); if(!banner)return;
  if(!remixSource){ banner.hidden=true; return; }
  banner.hidden=false;
  $("remixText").textContent=remixSource.name
    ? t("remixBannerNamed").replace("{name}",remixSource.name)
    : t("remixBanner");
  var st=styleObj(remixSource.style);
  $("remixSeed").textContent=t("remixSeedLine")
    .replace("{style}",st?st[lang]:remixSource.style)
    .replace("{seed}",remixSource.seed||"");
}
function startRemix(st,name){
  remixSource={name:name||"",style:st.style,seed:st.seed};
  loadDesign(st,"actRemix",t("toastRemix"),true);
  updateRemixBanner();
  scrollToPreview();
}
$("remixCloseBtn").addEventListener("click",function(){
  remixSource=null; updateRemixBanner();
});
$("startFreshBtn").addEventListener("click",function(){
  remixSource=null; updateRemixBanner();
  surprise(false); toast(t("toastFresh")); scrollToPreview();
});

/* ---------- daily wallpaper: same design for everyone, seeded by UTC date ---------- */
function dailyDate(offset){
  var now=new Date();
  return new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()+offset));
}
function dateKey(d){
  return d.getUTCFullYear()+"-"+String(d.getUTCMonth()+1).padStart(2,"0")+"-"+
         String(d.getUTCDate()).padStart(2,"0");
}
function dailyDesign(offset){
  var key=dateKey(dailyDate(offset));
  var rng=makeRng("wallora-daily-"+key);
  var style=STYLES[Math.floor(rng()*STYLES.length)];
  var pal=PALETTES[Math.floor(rng()*PALETTES.length)];
  var word=SEED_WORDS[Math.floor(rng()*SEED_WORDS.length)];
  var spec={
    style:style.id, palette:pal.id,
    seed:word+"-"+Math.floor(1000+rng()*9000),
    complexity:Math.round(45+rng()*45), glow:Math.round(40+rng()*50),
    grain:Math.round(rng()*24), vignette:Math.round(15+rng()*35),
    params:(ENGINE_PARAMS[style.id]||[]).map(function(){return Math.round(25+rng()*60)})
  };
  if(rng()<.38){
    spec.layer={on:true,
      type:["dots","grid","diag","star","arches"][Math.floor(rng()*5)],
      opacity:Math.round(22+rng()*30), scale:Math.round(35+rng()*45),
      blend:["screen","overlay","normal"][Math.floor(rng()*3)],
      colorIdx:2+Math.floor(rng()*3)};
  }
  if(rng()<.14){
    spec.mesh={on:true,points:[0,1,2,3].map(function(i){
      return {x:.15+rng()*.7,y:.15+rng()*.7,
              c:pal.colors[1+(i%4)],r:Math.round(50+rng()*45)};
    })};
  }
  return {key:key,state:designState(spec)};
}
function markDailyDone(){
  var today=dateKey(dailyDate(0));
  if(dailyStreak.last===today)return;
  var yesterday=dateKey(dailyDate(-1));
  dailyStreak={last:today,count:(dailyStreak.last===yesterday?dailyStreak.count+1:1)};
  persist(); buildDaily();
}
function buildDaily(){
  var box=$("dailyThumb"); if(!box)return;
  var d=dailyDesign(dailyOffset), st=d.state;
  if(!dailyThumbCache[d.key]){
    if(Object.keys(dailyThumbCache).length>14)dailyThumbCache={};
    dailyThumbCache[d.key]=renderDesignThumb(st,420,525);
  }
  box.innerHTML="";
  var cv=document.createElement("canvas");
  cv.width=420; cv.height=525; cv.setAttribute("aria-hidden","true");
  cv.getContext("2d").drawImage(dailyThumbCache[d.key],0,0);
  box.appendChild(cv);
  var loc=lang==="ar"?"ar":"en";
  try{
    $("dailyDate").textContent=dailyDate(dailyOffset)
      .toLocaleDateString(loc,{weekday:"long",year:"numeric",month:"long",day:"numeric",timeZone:"UTC"});
  }catch(e){ $("dailyDate").textContent=d.key; }
  $("dailyMeta").innerHTML="";
  var b=document.createElement("b");
  b.textContent=styleObj(st.style)[lang];
  $("dailyMeta").appendChild(b);
  $("dailyMeta").appendChild(document.createTextNode(
    " · "+paletteObj(st.palette)[lang]+" · "+t("seed")+" "+st.seed));
  $("dailyDayLabel").textContent=dailyOffset===0?t("dailyToday")
    :(dailyOffset===-1?t("dailyYesterday")
      :t("dailyDaysAgo").replace("{n}",String(-dailyOffset)));
  $("dailyPrevBtn").setAttribute("aria-label",t("prevDay"));
  $("dailyPrevBtn").title=t("prevDay");
  $("dailyNextBtn").setAttribute("aria-label",t("nextDay"));
  $("dailyNextBtn").title=t("nextDay");
  $("dailyNextBtn").disabled=dailyOffset>=0;
  $("dailyTodayBtn").disabled=dailyOffset===0;
  $("useDailyBtn").querySelector("span").textContent=
    dailyOffset===0?t("useDaily"):t("useThisDay");
  var today=dateKey(dailyDate(0)), yesterday=dateKey(dailyDate(-1));
  var chip=$("streakChip");
  if(dailyStreak.last===today&&dailyStreak.count>0)
    chip.textContent=t("streakDone").replace("{n}",String(dailyStreak.count));
  else if((dailyStreak.last===yesterday)&&dailyStreak.count>0)
    chip.textContent=t("streakKeep").replace("{n}",String(dailyStreak.count));
  else chip.textContent=t("streakStart");
}
$("dailyPrevBtn").addEventListener("click",function(){
  if(dailyOffset>-365){ dailyOffset--; buildDaily(); }
});
$("dailyNextBtn").addEventListener("click",function(){
  if(dailyOffset<0){ dailyOffset++; buildDaily(); }
});
$("dailyTodayBtn").addEventListener("click",function(){
  dailyOffset=0; buildDaily();
});
$("useDailyBtn").addEventListener("click",function(){
  var d=dailyDesign(dailyOffset);
  loadDesign(d.state,"actDaily",t(dailyOffset===0?"toastDaily":"toastDailyPast"));
  if(dailyOffset===0)markDailyDone();
  scrollToPreview();
});
$("downloadDailyBtn").addEventListener("click",function(){
  var d=dailyDesign(dailyOffset);
  downloadDesign(d.state);
  if(dailyOffset===0)markDailyDone();
});
$("remixDailyBtn").addEventListener("click",function(){
  var d=dailyDesign(dailyOffset);
  startRemix(d.state,t("daily"));
  if(dailyOffset===0)markDailyDone();
});

/* ---------- community gallery: curated showcase, rendered live ---------- */
var GALLERY=[
  {id:"afterglow",en:"Leonida Afterglow",ar:"وهج ليونيدا",authorEn:"Ahmed Rade",authorAr:"Ahmed Rade",
   style:"vice",palette:"vice",seed:"AFTERGLOW-77",complexity:68,glow:76,grain:14,vignette:34,
   params:[72,60,55],layer:{on:true,type:"dots",opacity:26,scale:55,blend:"screen",colorIdx:3}},
  {id:"neonrain",en:"Neon Rain District",ar:"حيّ المطر النيوني",authorEn:"Wallora Studio",authorAr:"استوديو والورا",
   style:"synthcity",palette:"violet",seed:"GRID-2077",complexity:72,glow:82,grain:12,vignette:30,params:[70,80,55]},
  {id:"polar",en:"Polar Silence",ar:"صمت قطبي",authorEn:"Community pick",authorAr:"اختيار المجتمع",
   style:"borealis",palette:"aurora",seed:"POLAR-1109",complexity:60,glow:74,grain:8,vignette:26,params:[68,62,70]},
  {id:"sahra",en:"Sahra First Light",ar:"أول ضوء على الصحراء",authorEn:"Ahmed Rade",authorAr:"Ahmed Rade",
   style:"dunes",palette:"desert",seed:"SAHRA-0512",complexity:58,glow:55,grain:16,vignette:38,params:[62,70,48]},
  {id:"moontide",en:"Moon Tide",ar:"مدّ القمر",authorEn:"Wallora Studio",authorAr:"استوديو والورا",
   style:"waves",palette:"ocean",seed:"TIDE-8840",complexity:66,glow:52,grain:10,vignette:32,params:[68,58,64]},
  {id:"eightfold",en:"Eightfold Garden",ar:"حديقة ثمانية",authorEn:"Community pick",authorAr:"اختيار المجتمع",
   style:"islamic",palette:"emerald",seed:"OASIS-7741",complexity:64,glow:58,grain:8,vignette:30,
   params:[60,72,66],layer:{on:true,type:"star",opacity:30,scale:50,blend:"screen",colorIdx:3}},
  {id:"poster9",en:"Poster No. 9",ar:"ملصق رقم 9",authorEn:"Wallora Studio",authorAr:"استوديو والورا",
   style:"bauhaus",palette:"crimson",seed:"POSTER-0909",complexity:52,glow:42,grain:18,vignette:22,params:[66,55,40]},
  {id:"inkmotion",en:"Ink in Motion",ar:"حبر في حركة",authorEn:"Ahmed Rade",authorAr:"Ahmed Rade",
   style:"calligraphy",palette:"emerald",seed:"NOOR-3141",complexity:62,glow:60,grain:10,vignette:34,params:[66,72,58]},
  {id:"inkpetals",en:"Ink & Petals",ar:"حبر وبتلات",authorEn:"Community pick",authorAr:"اختيار المجتمع",
   style:"marble",palette:"sakura",seed:"VELVET-5512",complexity:70,glow:48,grain:12,vignette:28,params:[68,64,72]},
  {id:"emberbloom",en:"Ember Bloom",ar:"تفتّح الجمر",authorEn:"Wallora Studio",authorAr:"استوديو والورا",
   style:"fractal",palette:"crimson",seed:"EMBER-2600",complexity:74,glow:78,grain:10,vignette:36,params:[72,62,58]},
  {id:"velvetribbons",en:"Velvet Ribbons",ar:"أشرطة مخملية",authorEn:"Ahmed Rade",authorAr:"Ahmed Rade",
   style:"aurora",palette:"violet",seed:"VELVET-2210",complexity:56,glow:80,grain:8,vignette:28,params:[64,70,60]},
  {id:"contours",en:"Contour Country",ar:"بلاد الكنتور",authorEn:"Community pick",authorAr:"اختيار المجتمع",
   style:"topo",palette:"forest",seed:"ATLAS-4410",complexity:72,glow:46,grain:12,vignette:30,params:[70,62,55]}
];
function galleryCard(g){
  var st=designState(g);
  var card=document.createElement("div"); card.className="gcard";
  var load=document.createElement("button");
  load.type="button"; load.className="gload";
  load.setAttribute("aria-label",g[lang]+" — "+styleObj(g.style)[lang]+" · "+g.seed);
  var cv=document.createElement("canvas");
  cv.width=360; cv.height=450; cv.setAttribute("aria-hidden","true");
  lazyRender(cv,function(){
    if(!galleryThumbCache[g.id])galleryThumbCache[g.id]=renderDesignThumb(st,360,450);
    cv.getContext("2d").drawImage(galleryThumbCache[g.id],0,0);
  });
  load.appendChild(cv);
  load.addEventListener("click",function(){
    loadDesign(st,"actGallery",t("toastGallery"));
    scrollToPreview();
  });
  card.appendChild(load);
  var body=document.createElement("div"); body.className="gbody";
  var name=document.createElement("div"); name.className="gname"; name.textContent=g[lang];
  var author=document.createElement("div"); author.className="gauthor";
  author.textContent=t("byAuthor").replace("{name}",lang==="ar"?g.authorAr:g.authorEn);
  var meta=document.createElement("div"); meta.className="gmeta";
  meta.textContent=styleObj(g.style)[lang]+" · "+paletteObj(g.palette)[lang]+" · "+g.seed;
  body.appendChild(name); body.appendChild(author); body.appendChild(meta);
  var actions=document.createElement("div"); actions.className="gactions";
  var remixBtn=document.createElement("button");
  remixBtn.type="button"; remixBtn.className="btn small";
  remixBtn.textContent=t("remix");
  remixBtn.setAttribute("aria-label",t("remix")+": "+g[lang]);
  remixBtn.addEventListener("click",function(){ startRemix(st,g[lang]); });
  var dlBtn=document.createElement("button");
  dlBtn.type="button"; dlBtn.className="btn small";
  dlBtn.textContent=t("download");
  dlBtn.setAttribute("aria-label",t("downloadOne")+": "+g[lang]);
  dlBtn.addEventListener("click",function(){ downloadDesign(st); });
  actions.appendChild(remixBtn); actions.appendChild(dlBtn);
  body.appendChild(actions);
  card.appendChild(body);
  return card;
}
function buildGallery(){
  var seg=$("galleryCatSeg"), grid=$("galleryGrid");
  if(!seg||!grid)return;
  seg.innerHTML="";
  [["all","catAll"],["nature","catNature"],["geometric","catGeometric"],
   ["abstract","catAbstract"],["neon","catNeon"]].forEach(function(pair){
    var b=document.createElement("button");
    b.type="button"; b.textContent=t(pair[1]);
    b.setAttribute("aria-pressed",String(galleryFilter===pair[0]));
    b.addEventListener("click",function(){ galleryFilter=pair[0]; buildGallery(); });
    seg.appendChild(b);
  });
  grid.innerHTML="";
  var shown=GALLERY.filter(function(g){
    return galleryFilter==="all"||STYLE_CATS[g.style]===galleryFilter;
  });
  if(!shown.length){
    var empty=document.createElement("p");
    empty.className="empty-card"; empty.textContent=t("galleryEmpty");
    grid.appendChild(empty);
  }
  shown.forEach(function(g){ grid.appendChild(galleryCard(g)); });
  $("galleryCount").textContent="· "+shown.length+" / "+GALLERY.length;
}

/* ---------- my collection: favorites + recent, unified ---------- */
function collectionEntries(){
  var byCode={}, order=[];
  function add(entry,tag){
    if(!entry||!entry.state||!styleObj(entry.state.style))return;
    var code=entry.code||"";
    if(!byCode[code]){
      byCode[code]={state:entry.state,code:code,thumb:entry.thumb,at:entry.at||0,tags:{}};
      order.push(byCode[code]);
    }
    byCode[code].tags[tag]=true;
    if(entry.at&&entry.at>byCode[code].at)byCode[code].at=entry.at;
  }
  favorites.forEach(function(en){ add(en,"fav"); });
  rollHistory.forEach(function(en){ add(en,"recent"); });
  return order;
}
function buildCollection(){
  var grid=$("collectionGrid"), seg=$("collectionSeg");
  if(!grid||!seg)return;
  seg.innerHTML="";
  [["all","colAll"],["fav","colFav"],["recent","colRecent"]].forEach(function(pair){
    var b=document.createElement("button");
    b.type="button"; b.textContent=t(pair[1]);
    b.setAttribute("aria-pressed",String(collectionFilter===pair[0]));
    b.addEventListener("click",function(){ collectionFilter=pair[0]; buildCollection(); });
    seg.appendChild(b);
  });
  var all=collectionEntries();
  var q=collectionQuery.trim().toLowerCase();
  var shown=all.filter(function(en){
    if(collectionFilter!=="all"&&!en.tags[collectionFilter])return false;
    if(!q)return true;
    var st=en.state, so=styleObj(st.style);
    var pal=st.palette==="custom"?null:paletteObj(st.palette);
    var hay=(so.en+" "+so.ar+" "+(pal?pal.en+" "+pal.ar:"")+" "+st.seed+" "+(st.text||"")).toLowerCase();
    return hay.indexOf(q)>=0;
  });
  $("collectionCount").textContent=all.length?"· "+all.length:"";
  var favN=favorites.length;
  $("bulkFavLabel").textContent=favN===0?t("bulkFavNone")
    :(favN===1?t("bulkFavOne"):t("bulkFavZip").replace("{n}",String(favN)));
  $("bulkFavBtn").disabled=favN===0;
  grid.innerHTML="";
  if(!shown.length){
    var empty=document.createElement("p");
    empty.className="empty-card";
    empty.textContent=all.length?t("collectionNoMatch"):t("collectionEmpty");
    grid.appendChild(empty);
    return;
  }
  shown.forEach(function(en){
    var st=en.state;
    var card=document.createElement("div"); card.className="gcard";
    var load=document.createElement("button");
    load.type="button"; load.className="gload";
    var label=styleObj(st.style)[lang]+" · "+st.seed;
    load.setAttribute("aria-label",label);
    var img=document.createElement("img");
    img.className="gthumb"; img.src=en.thumb; img.alt=""; img.loading="lazy";
    load.appendChild(img);
    load.addEventListener("click",function(){
      loadDesign(st,"actCollection",t("toastRoll"));
      scrollToPreview();
    });
    card.appendChild(load);
    var body=document.createElement("div"); body.className="gbody";
    var name=document.createElement("div"); name.className="gname";
    name.textContent=styleObj(st.style)[lang];
    var meta=document.createElement("div"); meta.className="gmeta";
    var palName=st.palette==="custom"?t("custom"):(paletteObj(st.palette)?paletteObj(st.palette)[lang]:"");
    meta.textContent=palName+" · "+st.seed+
      (en.at?" · "+new Date(en.at).toLocaleDateString(lang==="ar"?"ar":"en",
        {month:"short",day:"numeric"}):"");
    body.appendChild(name); body.appendChild(meta);
    var tags=document.createElement("div"); tags.className="gtags";
    if(en.tags.fav){
      var tf=document.createElement("span"); tf.className="gtag"; tf.textContent=t("favTag");
      tags.appendChild(tf);
    }
    if(en.tags.recent){
      var tr=document.createElement("span"); tr.className="gtag"; tr.textContent=t("recentTag");
      tags.appendChild(tr);
    }
    body.appendChild(tags);
    var actions=document.createElement("div"); actions.className="gactions";
    var remixBtn=document.createElement("button");
    remixBtn.type="button"; remixBtn.className="btn small";
    remixBtn.textContent=t("remix");
    remixBtn.setAttribute("aria-label",t("remix")+": "+label);
    remixBtn.addEventListener("click",function(){
      startRemix(st,styleObj(st.style)[lang]+" · "+st.seed);
    });
    var dlBtn=document.createElement("button");
    dlBtn.type="button"; dlBtn.className="btn small";
    dlBtn.textContent=t("download");
    dlBtn.setAttribute("aria-label",t("downloadOne")+": "+label);
    dlBtn.addEventListener("click",function(){ downloadDesign(st); });
    var rmBtn=document.createElement("button");
    rmBtn.type="button"; rmBtn.className="btn small";
    rmBtn.textContent=t("remove");
    rmBtn.setAttribute("aria-label",t("removeDesign")+": "+label);
    rmBtn.addEventListener("click",function(){
      favorites=favorites.filter(function(f){return f.code!==en.code});
      rollHistory=rollHistory.filter(function(f){return f.code!==en.code});
      buildFavorites(); buildHistory(); updateMeta(); persist();
      toast(t("toastCollectionRemoved"));
    });
    actions.appendChild(remixBtn); actions.appendChild(dlBtn); actions.appendChild(rmBtn);
    body.appendChild(actions);
    card.appendChild(body);
    grid.appendChild(card);
  });
}
$("collectionSearch").addEventListener("input",debounce(function(){
  collectionQuery=this.value; buildCollection();
}));
var bulkBusy=false;
$("bulkFavBtn").addEventListener("click",function(){
  if(bulkBusy)return;
  if(!favorites.length){ toast(t("toastBulkNone")); return; }
  bulkBusy=true;
  var btn=$("bulkFavBtn"); btn.disabled=true; setBusy(btn,true);
  var files=[], used={};
  showQueue(t("queueCollection"),0,favorites.length);
  var chain=Promise.resolve();
  favorites.forEach(function(entry,idx){
    chain=chain.then(function(){
      var st=clone(entry.state); st.photoOn=false;
      return blobState(st).then(function(out){
        if(!out.blob)throw new Error("encode failed");
        return out.blob.arrayBuffer().then(function(buf){
          var name=out.name;
          if(used[name])name=name.replace(/(\.[a-z0-9]+)$/i,"-"+(idx+1)+"$1");
          used[name]=true;
          files.push({name:name,data:new Uint8Array(buf)});
          showQueue(t("queueCollection"),idx+1,favorites.length);
          return yieldFrame();
        });
      });
    });
  });
  chain.then(function(){
    saveBlob(makeZip(files),"wallora-favorites.zip");
    toast(t("toastBulkDone").replace("{n}",String(files.length)));
  }).catch(function(){
    toast(t("toastPackFail"),true);
  }).then(function(){
    bulkBusy=false; setBusy($("bulkFavBtn"),false); buildCollection(); hideQueue(1200);
  });
});

/* ---------- share upgrades: WhatsApp / X / Telegram + QR ---------- */
function shareText(){
  return t("shareText")
    .replace("{style}",styleObj(state.style)[lang])
    .replace("{seed}",state.seed);
}
function updateShareLinks(){
  var wa=$("shareWa"); if(!wa)return;
  var link=shareLink(), text=shareText();
  wa.href="https://wa.me/?text="+encodeURIComponent(text+" "+link);
  $("shareX").href="https://x.com/intent/post?text="+
    encodeURIComponent(text)+"&url="+encodeURIComponent(link);
  $("shareTg").href="https://t.me/share/url?url="+
    encodeURIComponent(link)+"&text="+encodeURIComponent(text);
}
/* Compact QR encoder (byte mode, error-correction level L, versions 1-20,
   fixed mask 0). Written from the QR specification: Reed-Solomon over
   GF(256), block interleaving, format/version BCH codes. Returns
   {size, modules} or null when the text is too long. */
var QR_EC_PER_BLOCK=[0,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,30];
var QR_NUM_BLOCKS=[0,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8];
function qrRawBits(ver){
  var result=(16*ver+128)*ver+64;
  if(ver>=2){
    var numAlign=Math.floor(ver/7)+2;
    result-=(25*numAlign-10)*numAlign-55;
    if(ver>=7)result-=36;
  }
  return result;
}
function qrDataCodewords(ver){
  return Math.floor(qrRawBits(ver)/8)-QR_EC_PER_BLOCK[ver]*QR_NUM_BLOCKS[ver];
}
function qrGfMultiply(x,y){
  var z=0;
  for(var i=7;i>=0;i--){
    z=(z<<1)^((z>>>7)*0x11D);
    if(((y>>>i)&1)!==0)z^=x;
  }
  return z;
}
function qrRsDivisor(degree){
  var result=[];
  for(var i=0;i<degree-1;i++)result.push(0);
  result.push(1);
  var root=1;
  for(var j=0;j<degree;j++){
    for(var k=0;k<result.length;k++){
      result[k]=qrGfMultiply(result[k],root);
      if(k+1<result.length)result[k]^=result[k+1];
    }
    root=qrGfMultiply(root,0x02);
  }
  return result;
}
function qrRsRemainder(data,divisor){
  var result=divisor.map(function(){return 0});
  data.forEach(function(b){
    var factor=b^result.shift();
    result.push(0);
    divisor.forEach(function(coef,i){
      result[i]^=qrGfMultiply(coef,factor);
    });
  });
  return result;
}
function qrEncode(text){
  var bytes=Array.from(new TextEncoder().encode(text));
  var ver=0;
  for(var v=1;v<=20;v++){
    var countBits=v<=9?8:16;
    if(4+countBits+bytes.length*8<=qrDataCodewords(v)*8){ ver=v; break; }
  }
  if(!ver)return null;
  /* bitstream: mode 0100, length, data, terminator, byte-align, pad */
  var bits=[];
  function pushBits(val,len){
    for(var i=len-1;i>=0;i--)bits.push((val>>>i)&1);
  }
  pushBits(0x4,4);
  pushBits(bytes.length,ver<=9?8:16);
  bytes.forEach(function(b){ pushBits(b,8); });
  var capacity=qrDataCodewords(ver)*8;
  pushBits(0,Math.min(4,capacity-bits.length));
  pushBits(0,(8-bits.length%8)%8);
  for(var pad=0xEC;bits.length<capacity;pad^=0xEC^0x11)pushBits(pad,8);
  var dataCw=[];
  for(var i=0;i<bits.length;i+=8){
    var byte=0;
    for(var j=0;j<8;j++)byte=(byte<<1)|bits[i+j];
    dataCw.push(byte);
  }
  /* split into blocks, compute ECC, interleave */
  var numBlocks=QR_NUM_BLOCKS[ver], ecLen=QR_EC_PER_BLOCK[ver];
  var rawCw=Math.floor(qrRawBits(ver)/8);
  var numShort=numBlocks-rawCw%numBlocks;
  var shortLen=Math.floor(rawCw/numBlocks);
  var divisor=qrRsDivisor(ecLen);
  var blocks=[], k=0;
  for(var bi=0;bi<numBlocks;bi++){
    var datLen=shortLen-ecLen+(bi>=numShort?1:0);
    var dat=dataCw.slice(k,k+datLen); k+=datLen;
    blocks.push({dat:dat,ecc:qrRsRemainder(dat,divisor)});
  }
  var resultBits=[];
  function pushByte(b){ for(var i2=7;i2>=0;i2--)resultBits.push((b>>>i2)&1); }
  var maxDat=Math.max.apply(null,blocks.map(function(b){return b.dat.length}));
  for(var di=0;di<maxDat;di++)
    blocks.forEach(function(b){ if(di<b.dat.length)pushByte(b.dat[di]); });
  for(var ei=0;ei<ecLen;ei++)
    blocks.forEach(function(b){ pushByte(b.ecc[ei]); });
  /* draw function patterns */
  var size=ver*4+17;
  var modules=[], isFunc=[];
  for(var y=0;y<size;y++){
    modules.push(new Array(size).fill(0));
    isFunc.push(new Array(size).fill(false));
  }
  function set(x,y,dark){
    if(0<=x&&x<size&&0<=y&&y<size){
      modules[y][x]=dark?1:0; isFunc[y][x]=true;
    }
  }
  function getBit(x,i){ return ((x>>>i)&1)!==0; }
  for(var ti=0;ti<size;ti++){
    set(6,ti,ti%2===0); set(ti,6,ti%2===0);
  }
  function finder(cx,cy){
    for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){
      var dist=Math.max(Math.abs(dx),Math.abs(dy));
      set(cx+dx,cy+dy,dist!==2&&dist!==4);
    }
  }
  finder(3,3); finder(size-4,3); finder(3,size-4);
  if(ver>=2){
    var numAlign=Math.floor(ver/7)+2;
    var step=ver===32?26:Math.floor((ver*4+numAlign*2+1)/(numAlign*2-2))*2;
    var pos=[6];
    for(var ai=0,pp=size-7;ai<numAlign-1;ai++,pp-=step)pos.splice(1,0,pp);
    pos.forEach(function(ax){
      pos.forEach(function(ay){
        var corner=(ax===pos[0]&&ay===pos[0])||
                   (ax===pos[0]&&ay===pos[pos.length-1])||
                   (ax===pos[pos.length-1]&&ay===pos[0]);
        if(corner)return;
        for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)
          set(ax+dx,ay+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
      });
    });
  }
  function drawFormat(mask){
    var data=(1<<3)|mask; /* level L format bits = 1 */
    var rem=data;
    for(var i=0;i<10;i++)rem=(rem<<1)^((rem>>>9)*0x537);
    var fbits=((data<<10)|rem)^0x5412;
    for(var i2=0;i2<=5;i2++)set(8,i2,getBit(fbits,i2));
    set(8,7,getBit(fbits,6));
    set(8,8,getBit(fbits,7));
    set(7,8,getBit(fbits,8));
    for(var i3=9;i3<15;i3++)set(14-i3,8,getBit(fbits,i3));
    for(var i4=0;i4<8;i4++)set(size-1-i4,8,getBit(fbits,i4));
    for(var i5=8;i5<15;i5++)set(8,size-15+i5,getBit(fbits,i5));
    set(8,size-8,true);
  }
  drawFormat(0);
  if(ver>=7){
    var vrem=ver;
    for(var vi=0;vi<12;vi++)vrem=(vrem<<1)^((vrem>>>11)*0x1F25);
    var vbits=(ver<<12)|vrem;
    for(var vj=0;vj<18;vj++){
      var bit=getBit(vbits,vj);
      set(size-11+vj%3,Math.floor(vj/3),bit);
      set(Math.floor(vj/3),size-11+vj%3,bit);
    }
  }
  /* place data bits in zigzag, mask 0: flip when (x+y) even */
  var bitIdx=0;
  for(var right=size-1;right>=1;right-=2){
    if(right===6)right=5;
    for(var vert=0;vert<size;vert++){
      for(var jj=0;jj<2;jj++){
        var x=right-jj;
        var upward=((right+1)&2)===0;
        var yy=upward?size-1-vert:vert;
        if(!isFunc[yy][x]){
          var bit2=bitIdx<resultBits.length?resultBits[bitIdx]:0;
          bitIdx++;
          if((x+yy)%2===0)bit2^=1;
          modules[yy][x]=bit2;
        }
      }
    }
  }
  return {size:size,modules:modules,version:ver};
}
function openQr(){
  var link=SITE_URL+"#w="+settingsCode();
  var qr=qrEncode(link);
  if(!qr){ toast(t("qrTooLong"),true); return; }
  var canvas=$("qrCanvas"), quiet=4;
  var scale=Math.max(2,Math.floor(288/(qr.size+quiet*2)));
  canvas.width=canvas.height=(qr.size+quiet*2)*scale;
  var ctx=canvas.getContext("2d");
  ctx.fillStyle="#ffffff";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="#14092b";
  for(var y=0;y<qr.size;y++)for(var x=0;x<qr.size;x++){
    if(qr.modules[y][x])
      ctx.fillRect((x+quiet)*scale,(y+quiet)*scale,scale,scale);
  }
  canvas.setAttribute("aria-label",t("qrTitle")+" — "+state.seed);
  $("qrLink").textContent=link;
  openModal("qrDialog",$("qrCloseBtn"));
}
$("qrBtn").addEventListener("click",openQr);
$("qrCloseBtn").addEventListener("click",function(){ closeModal("qrDialog"); });
$("qrDialog").addEventListener("click",function(e){
  if(e.target===this)closeModal("qrDialog");
});
$("qrCopyBtn").addEventListener("click",function(){
  copyText(shareLink(),t("toastLink"));
});
$("qrDownloadBtn").addEventListener("click",function(){
  $("qrCanvas").toBlob(function(blob){
    if(blob){ saveBlob(blob,"wallora-qr-"+slugify(state.seed)+".png"); toast(t("toastDownload")); }
    else toast(t("toastDownloadFail"),true);
  },"image/png");
});


/* ============================== Phase 7: modals, onboarding, what's new ============================== */
var lastFocused=null;
function openModal(id,focusEl){
  var box=$(id); if(!box)return;
  lastFocused=document.activeElement;
  box.hidden=false;
  (focusEl||box.querySelector("button,a[href],input,[tabindex]")||box).focus({preventScroll:true});
}
function closeModal(id){
  var box=$(id); if(!box||box.hidden)return;
  box.hidden=true;
  if(lastFocused&&document.contains(lastFocused))lastFocused.focus();
  lastFocused=null;
}
document.addEventListener("keydown",function(e){
  var open=document.querySelector(".modal-backdrop:not([hidden])");
  if(!open)return;
  if(e.key==="Escape"){ if(open.id==="whatsNewDialog"){ seenVersion="2.0.0"; persist(); } closeModal(open.id); return; }
  if(e.key!=="Tab")return;
  var focusables=Array.prototype.filter.call(
    open.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),[tabindex]:not([tabindex="-1"])'),
    function(el){ return el.getClientRects().length>0; });
  if(!focusables.length)return;
  var first=focusables[0], last=focusables[focusables.length-1];
  if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus(); }
  else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus(); }
});
function buildWhatsNew(){
  $("whatsNewTitle").textContent=t("whatsNewTitle");
  $("whatsNewIntro").textContent=t("whatsNewIntro");
  var list=$("whatsNewList"); list.innerHTML="";
  (t("whatsNewItems")||[]).forEach(function(item){
    var li=document.createElement("li"); li.textContent=item; list.appendChild(li);
  });
}
function openWhatsNew(){
  buildWhatsNew();
  openModal("whatsNewDialog",$("whatsNewCloseBtn"));
}
function dismissOnboarding(){
  onboardVisible=false; onboarded=true; seenVersion="2.0.0";
  updateOnboarding(); persist();
}
function updateOnboarding(){
  var banner=$("onboardBanner"); if(!banner)return;
  banner.hidden=!onboardVisible;
  $("onboardTitle").textContent=t("onboardTitle");
  $("onboardText").textContent=t("onboardText");
  var steps=$("onboardSteps"); steps.innerHTML="";
  (t("onboardSteps")||[]).forEach(function(step){
    var li=document.createElement("li"); li.textContent=step; steps.appendChild(li);
  });
}
$("whatsNewBtn").addEventListener("click",openWhatsNew);
$("onboardWhatsBtn").addEventListener("click",openWhatsNew);
$("gotItBtn").addEventListener("click",dismissOnboarding);
$("whatsNewCloseBtn").addEventListener("click",function(){
  seenVersion="2.0.0"; persist(); closeModal("whatsNewDialog");
});
$("whatsNewDialog").addEventListener("click",function(e){
  if(e.target===this){ seenVersion="2.0.0"; persist(); closeModal("whatsNewDialog"); }
});
/* Upload labels wrap hidden file inputs: make them keyboard-operable. */
document.querySelectorAll("label.btn[for]").forEach(function(label){
  label.tabIndex=0;
  label.setAttribute("role","button");
  label.addEventListener("keydown",function(e){
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      var input=$(label.getAttribute("for"));
      if(input)input.click();
    }
  });
});

/* ============================== init ============================== */
(function init(){
  var saved=storeGet();
  if(saved){
    if(saved.lang==="ar"||saved.lang==="en")lang=saved.lang;
    if(["png","jpg","webp"].indexOf(saved.format)>=0)state.format=saved.format;
    if(Array.isArray(saved.favorites))favorites=saved.favorites.filter(validEntry);
    if(Array.isArray(saved.history))rollHistory=saved.history.filter(validEntry);
    if(Array.isArray(saved.savedPalettes))savedPalettes=saved.savedPalettes.filter(validSavedPalette).slice(0,30);
    if(Array.isArray(saved.packSel))packSel=saved.packSel.filter(function(id){return !!sizeObj(id)}).slice(0,25);
    if(typeof saved.designName==="string")designName=saved.designName.slice(0,48);
    if(typeof saved.filenameTemplate==="string"&&saved.filenameTemplate.trim())
      filenameTemplate=saved.filenameTemplate.slice(0,90);
    if([2,4,6,10].indexOf(saved.animDuration)>=0)animDuration=saved.animDuration;
    if([24,30,60].indexOf(saved.animFps)>=0)animFps=saved.animFps;
    if(typeof saved.animLoop==="boolean")animLoop=saved.animLoop;
    if(saved.dailyStreak&&typeof saved.dailyStreak.last==="string")dailyStreak={last:saved.dailyStreak.last.slice(0,10),count:clampNum(saved.dailyStreak.count,0,0,10000)};
    if(typeof saved.onboarded==="boolean")onboarded=saved.onboarded;
    if(typeof saved.seenVersion==="string")seenVersion=saved.seenVersion;
    if(saved.theme==="dark"||saved.theme==="light")setTheme(saved.theme);
  }
  if(!currentTheme()){
    var dark=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(dark?"dark":"light");
  } else setTheme(currentTheme());
  function validEntry(en){
    return en&&en.state&&styleObj(en.state.style)&&typeof en.code==="string"&&(en.thumb||"").length<400000&&/^data:image\/(jpeg|png|webp);base64,/.test(en.thumb||"");
  }
  /* a shared link wins over defaults */
  var restored=false;
  if(window.location.hash.indexOf("#w=")===0){
    try{
      var code=decodeURIComponent(window.location.hash.slice(3));
      /* apply without pushing undo/history noise on first paint */
      var keepUndo=undoStack, keepRedo=redoStack;
      restored=applyCode(code);
      undoStack=keepUndo; redoStack=keepRedo;
    }catch(e){ restored=false; }
  }
  if(restored)remixSource={name:"",style:state.style,seed:state.seed};
  if(!restored){
    var d=window.devicePixelRatio||1, a=Math.round(screen.width*d), b=Math.round(screen.height*d);
    if(window.matchMedia("(pointer:coarse)").matches){
      var w=Math.min(a,b), hh=Math.max(a,b);
      var hit=SIZES.filter(function(s){return s.cat==="phones"&&Math.abs(s.w-w)<=4&&Math.abs(s.h-hh)<=4})[0];
      a=w; b=hh; if(hit)state.size=hit.id;
      else{state.size="custom";state.customW=a;state.customH=b;}
    }else{state.size="custom";state.customW=a;state.customH=b;}
  }
  applyLang();
  startClock();
  if(document.fonts&&document.fonts.ready)
    document.fonts.ready.then(function(){ renderPreview(); });
  if(restored)toast(t("toastRestored"));
  else if(!rollHistory.length)pushHistory();
})();

/* ---- v2.3 Roll colors: palette only; seed, engine and layout untouched ---- */
I18N.en.roll="Roll colors";I18N.ar.roll="ألوان جديدة";I18N.en.actRoll="Roll colors";I18N.ar.actRoll="تغيير الألوان";
var rollRecent=[];
function hsl(x){var n=parseInt(x.slice(1),16),r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255,M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2,h=0;
  if(d)h=60*(M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4);return[h,d?d/(1-Math.abs(2*l-1)):0,l]}
function hex(h,s,l){function f(n){var k=(n+h/30)%12,v=l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1));return("0"+Math.round(v*255).toString(16)).slice(-2)}return"#"+f(0)+f(8)+f(4)}
function rollPool(){var out=[];PALETTES.forEach(function(p){
  [0,30,-30,60,-60,150,180,210].forEach(function(turn){
    var muddy=false,col=p.colors.slice(0,4).map(function(x,i){var v=hsl(x),h=(v[0]+turn+360)%360;
      if(turn&&i&&v[1]>.3&&h>45&&h<105&&v[2]<.6)muddy=true;
      return turn?hex(h,v[1],i?v[2]:Math.min(v[2],.1)):x});
    if(!muddy&&hsl(col[0])[2]<=.2)out.push({id:turn?"custom":p.id,key:p.id+turn,c:col});
  })});return out}
function rollColors(){
  var cur=colors(),a=hsl(cur[1]);
  var pool=rollPool().filter(function(q){var b=hsl(q.c[1]),d=Math.abs(a[0]-b[0]);return rollRecent.indexOf(q.key)<0&&Math.min(d,360-d)>25});
  if(!pool.length)return;
  var q=pickOne(pool);rollRecent=[q.key].concat(rollRecent).slice(0,8);
  var cv=$("preview"),old=null;
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    var prev=$("rollFade");if(prev)prev.remove();
    old=document.createElement("canvas");old.id="rollFade";old.width=cv.width;old.height=cv.height;old.getContext("2d").drawImage(cv,0,0);
    old.style.cssText="position:absolute;pointer-events:none;transition:opacity .3s;left:"+cv.offsetLeft+"px;top:"+cv.offsetTop+"px;width:"+cv.offsetWidth+"px;height:"+cv.offsetHeight+"px;border-radius:"+getComputedStyle(cv).borderRadius;
    cv.parentNode.insertBefore(old,cv.nextSibling);
  }
  pushUndo("actRoll");
  state.palette=q.id;state.custom=q.c.slice();
  if(state.mesh&&state.mesh.points)state.mesh.points.forEach(function(p,i){p.color=q.c[(i+1)%4]});
  syncAll();pushHistory();clearRemix();markBatchStale();
  if(old)setTimeout(function(){old.style.opacity=0;setTimeout(function(){old.remove()},350)},60);
  if(window.WalloraBridge&&window.WalloraBridge.haptic)window.WalloraBridge.haptic();
}
$("rollBtn").querySelector("span").textContent=t("roll");
$("rollBtn").addEventListener("click",rollColors);
document.addEventListener("keydown",function(e){
  if((e.key==="p"||e.key==="P")&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&!document.querySelector("dialog[open]"))rollColors();
});

/* ---- v2.2 Set wallpaper ---- */
(function(){
var T={en:{btn:"Set wallpaper",save:"Save image",share:"Share / Set via…",close:"Close",home:"Home",lock:"Lock",both:"Both",fail:"Couldn’t do that. Try Save image.",
 android:"1. Save the image.\n2. Open it in Gallery or Photos.\n3. Tap ⋮, then Set as wallpaper (names vary by phone).",
 ios:"1. Tap Share, then Save Image.\n2. In Photos, open it and tap Share.\n3. Choose Use as Wallpaper.",
 mac:"Save, then right-click the file in Finder and choose Set Desktop Picture.",win:"Save, then right-click the file and choose Set as desktop background.",other:"Save, then choose the image in your system’s wallpaper settings."},
ar:{btn:"تعيين كخلفية",save:"حفظ الصورة",share:"مشاركة / تعيين عبر…",close:"إغلاق",home:"الرئيسية",lock:"القفل",both:"كلاهما",fail:"تعذّر ذلك. جرّب حفظ الصورة.",
 android:"١. احفظ الصورة.\n٢. افتحها في المعرض أو الصور.\n٣. اضغط ⋮ ثم «تعيين كخلفية» (تختلف التسمية حسب الهاتف).",
 ios:"١. اضغط مشاركة ثم «حفظ الصورة».\n٢. افتحها في تطبيق الصور واضغط مشاركة.\n٣. اختر «استخدام كخلفية».",
 mac:"احفظ الملف ثم انقر عليه بالزر الأيمن في Finder واختر تعيينه كصورة لسطح المكتب.",win:"احفظ الملف ثم انقر عليه بالزر الأيمن واختر تعيينه كخلفية لسطح المكتب.",other:"احفظ الصورة ثم اخترها من إعدادات الخلفية في جهازك."}};
var dl=$("downloadBtn"),b=document.createElement("button");b.type="button";b.className="btn primary";b.id="setWallBtn";
dl.parentNode.insertBefore(b,dl);dl.classList.remove("primary");
function label(){b.textContent=T[lang].btn}
label();new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
var d=document.createElement("dialog");d.id="wallSheet";document.body.appendChild(d);
function os(){var u=navigator.userAgent;return /iPhone|iPad|iPod/.test(u)||(/Mac/.test(u)&&navigator.maxTouchPoints>1)?"ios":/Android/.test(u)?"android":/Mac/.test(u)?"mac":/Win/.test(u)?"win":"other"}
function add(txt,fn){var x=document.createElement("button");x.type="button";x.className="btn";x.textContent=txt;x.onclick=fn;d.appendChild(x);return x}
b.onclick=function(){
  var L=T[lang],size=sizeObj(state.size),cv;
  try{cv=renderFullCanvas()}catch(e){toast(L.fail,true);return}
  var br=window.WalloraBridge&&typeof window.WalloraBridge.setWallpaper==="function";
  d.innerHTML="";d.dir=lang==="ar"?"rtl":"ltr";
  var h=document.createElement("h2");h.textContent=L.btn;d.appendChild(h);
  if(br){["home","lock","both"].forEach(function(k){add(L[k],function(){var me=this;me.disabled=true;me.classList.add("working");setTimeout(function(){try{window.WalloraBridge.setWallpaper(cv.toDataURL("image/png"),k);d.close()}catch(e){me.disabled=false;toast(L.fail,true)}},50)})})}
  else{var p=document.createElement("p");p.style.whiteSpace="pre-line";p.textContent=L[os()];d.appendChild(p);
    var name=fileNameFor(state,size,"png");
    cv.toBlob(function(blob){if(!blob){toast(L.fail,true);return}
      saveBlob(blob,name);
      add(L.save,function(){saveBlob(blob,name)});
      var f=window.File&&new File([blob],name,{type:"image/png"});
      if(f&&navigator.canShare&&navigator.canShare({files:[f]}))add(L.share,function(){navigator.share({files:[f]}).catch(function(e){if(e.name!=="AbortError")toast(L.fail,true)})});
      add(L.close,function(){d.close()});
    },"image/png")}
  if(br)add(L.close,function(){d.close()});
  d.showModal();
};
})();

/* ---- Android shell (bundled copy only) ---- */
(function(){
var N=window.WalloraBridge;if(!N)return;
var M={en:{set:"Wallpaper set",saved:"Saved to gallery",permission:"Allow storage access, then tap again",blocked:"This device doesn’t allow changing the wallpaper",error:"That didn’t work",save:"Save to gallery",share:"Share",file:"Not available in the app"},
ar:{set:"تم تعيين الخلفية",saved:"حُفظت في المعرض",permission:"اسمح بالوصول للتخزين ثم أعد المحاولة",blocked:"هذا الجهاز لا يسمح بتغيير الخلفية",error:"لم تنجح العملية",save:"حفظ في المعرض",share:"مشاركة",file:"غير متاح في التطبيق"}};
window.WalloraBridgeResult=function(ok,msg){if(msg==="shared")return;toast(M[lang][msg]||M[lang].error,!ok);if(ok)N.haptic()};
window.saveBlob=saveBlob=function(blob,name){if(!/^image\//.test(blob.type)){toast(M[lang].file,true);return}
  var r=new FileReader();r.onload=function(){N.saveToGallery(r.result,name)};r.readAsDataURL(blob)};
var b=$("setWallBtn"),open=b.onclick;
b.onclick=function(){open.call(b);var d=$("wallSheet"),png=function(){return renderFullCanvas().toDataURL("image/png")};
  [["save",function(){N.saveToGallery(png(),fileNameFor(state,sizeObj(state.size),"png"))}],["share",function(){N.shareImage(png())}]].forEach(function(a){
    var x=document.createElement("button");x.type="button";x.className="btn";x.textContent=M[lang][a[0]];x.onclick=function(){try{a[1]()}catch(e){toast(M[lang].error,true)}};d.insertBefore(x,d.lastChild)})};
function theme(){N.setTheme(document.documentElement.getAttribute("data-theme")!=="light")}
new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});theme();
})();

/* ---- v2.3 tap feedback + Surprise crossfade ---- */
(function(){
if(window.WalloraBridge||matchMedia("(pointer: coarse)").matches)document.documentElement.classList.add("lite");
var run=surprise,pending=false;
surprise=function(show){
  if(pending)return;pending=true;
  var btn=$("surpriseBtn"),cv=$("preview"),old=null;btn.classList.add("working");
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
    old=document.createElement("canvas");old.width=cv.width;old.height=cv.height;old.getContext("2d").drawImage(cv,0,0);
    old.style.cssText="position:absolute;pointer-events:none;transition:opacity .22s;left:"+cv.offsetLeft+"px;top:"+cv.offsetTop+"px;width:"+cv.offsetWidth+"px;height:"+cv.offsetHeight+"px;border-radius:"+getComputedStyle(cv).borderRadius;
    cv.parentNode.insertBefore(old,cv.nextSibling)}
  setTimeout(function(){
    try{run(show)}finally{pending=false;btn.classList.remove("working");
      if(old)setTimeout(function(){old.style.opacity=0;setTimeout(function(){old.remove()},260)},60)}
  },40);
};
document.addEventListener("click",function(e){var x=e.target.closest("button");
  if(x&&x.id!=="rollBtn"&&window.WalloraBridge&&window.WalloraBridge.haptic)window.WalloraBridge.haptic()},true);
})();

/* ---- v2.7.0: no keyboard-shortcut UI on touch devices or in the app ---- */
(function(){
var touch=window.matchMedia("(pointer: coarse)"),open=openShortcuts;
function none(){return !!window.WalloraBridge||touch.matches}
function apply(){document.documentElement.classList.toggle("no-keys",none())}
openShortcuts=function(){if(!none())open.apply(this,arguments)};
if(touch.addEventListener)touch.addEventListener("change",apply);
apply();
})();

/* ---- v2.8: Arabic accessible names for static controls ---- */
(function(){
var AR={"Wallpaper preview":"معاينة الخلفية","Generated wallpaper preview":"معاينة الخلفية المولّدة","Download format":"صيغة التنزيل","Supersampling":"تنعيم فائق","Share on WhatsApp":"مشاركة عبر واتساب","Share on X":"مشاركة عبر X","Share on Telegram":"مشاركة عبر تيليجرام","Wallpaper controls":"عناصر التحكم بالخلفية","Engine category":"فئة المحرّك","Style":"الأسلوب","Palette":"لوحة الألوان","Device category":"فئة الجهاز","Size":"المقاس","Layer pattern":"نقش الطبقة","Blend mode":"وضع المزج","Layer color":"لون الطبقة","Photo mode":"وضع الصورة","Font":"الخط","Weight":"وزن الخط","Alignment":"المحاذاة","Text position":"موضع النص","Duration":"المدة","Frames per second":"إطارات في الثانية","Seed":"البذرة","Gallery category":"فئة المعرض","Collection filter":"تصفية المجموعة","QR code":"رمز QR"};
var els=[].filter.call(document.querySelectorAll("[aria-label]"),function(e){var v=e.getAttribute("aria-label");if(!AR[v])return false;e.dataset.enLabel=v;return true});
function apply(){els.forEach(function(e){var en=e.dataset.enLabel;e.setAttribute("aria-label",lang==="ar"?AR[en]:en)})}
new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});apply();
})();
