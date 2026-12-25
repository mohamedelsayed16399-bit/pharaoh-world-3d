// service worker — pharaoh-world-3d
// كل شيء محلي الآن (Three.js مضمّن في vendor/) — اللعبة تعمل أوفلاين بالكامل
// من أول تحميل، بدون أي CDN.
const CACHE = 'pharaoh-world-3d-v6';
const PREFIX = 'pharaoh-world-3d-';
const CORE = ['./', './index.html', './README.md', './game.js', './style.css',
  './manifest.json', './icon.svg', './install.js', './perf.js',
  './vendor/three.module.js', './vendor/BufferGeometryUtils.js'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE)
      .map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => {
    if (hit) return hit;
    return fetch(e.request).then((res) => {
      if (res && res.ok && new URL(e.request.url).origin === self.location.origin) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html'));
  }));
});
