// Network first, cache fallback: siempre la última versión con conexión, y funciona sin conexión.
// Un solo service worker para toda la web (pantalla de inicio y todas las certificaciones).
const CACHE = 'practica-certs-v3';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'apple-touch-icon.png', 'icon.svg', 'app/app.css', 'app/app.js',
  'data-engineer/', 'data-engineer/icon.svg', 'data-engineer/exams/index.json', 'az-104/', 'az-104/icon.svg', 'az-104/exams/index.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // los archivos de la app se revalidan siempre con el servidor para no ver una versión vieja
  const same = new URL(e.request.url).origin === location.origin;
  e.respondWith(fetch(same ? new Request(e.request, {cache: 'no-cache'}) : e.request).then(r => {
    if (r.ok && (same || e.request.url.includes('fonts.g'))) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
