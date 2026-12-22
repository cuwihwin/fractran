// Uso offline: tiene una copia della pagina e la aggiorna quando c'e' rete.
const PREFIX = 'fractran-', CACHE = PREFIX + '4f02d418fa', PAGE = './';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.add(new Request(PAGE, { cache: 'reload' })))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(PAGE, k))); } return r; }).catch(() => caches.match(PAGE)));
});
