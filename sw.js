// Offline cache for Minamo Heartbeat. The whole game is one file (index.html).
// Launches serve the cached copy at once and fetch any update in the background,
// so the app opens instantly even on a slow connection; updates apply next launch.
const CACHE = 'minamo-v2';
const GAME = './index.html';
const FILES = [GAME, './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const isPage = req.mode === 'navigate';
  const key = isPage ? GAME : req;
  e.respondWith(caches.open(CACHE).then(c => c.match(key).then(hit => {
    const net = fetch(req).then(r => { if (r && r.ok) c.put(key, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => { })); return hit; }
    return net.catch(() => c.match(GAME));
  })));
});
