// Uso offline: tiene una copia dell'app e la aggiorna quando c'e' rete.
const PREFIX = 'fractran-', CACHE = PREFIX + '85c16de05e', PAGE = './', EXTRA = ['manifest.webmanifest', 'icon.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(async c => { await c.add(new Request(PAGE, { cache: 'reload' })); await Promise.allSettled(EXTRA.map(f => c.add(f))); })); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? PAGE : e.request;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, k))); } return r; }).catch(async () => (await caches.match(key)) || Response.error()));
});
