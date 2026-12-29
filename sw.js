const CACHE = 'wallora-v5102';
const ASSETS = ['./', 'index.html', 'assets/css/style.css', 'assets/js/app.js', 'assets/js/real.js', 'assets/js/font-arabic.js', 'assets/js/preview.js', 'assets/js/tour.js', 'assets/photos/photos-data.js',
  'manifest.webmanifest', 'assets/images/favicon.svg',
  'assets/images/icon-192.png', 'assets/images/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // fonts etc: browser cache handles it
  if (e.request.mode === 'navigate' || /\.(?:js|css)$/.test(url.pathname)) {
    // network-first for page/JS/CSS so updates land immediately, cache fallback offline
    e.respondWith(fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request.mode === 'navigate' ? 'index.html' : e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request.mode === 'navigate' ? 'index.html' : e.request)));
    return;
  }
  // cache-first for static assets (versioned by CACHE bump), refresh in background
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
