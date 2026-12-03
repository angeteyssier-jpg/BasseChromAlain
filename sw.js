/* Service worker de bassechromalain.html
   Réseau d'abord (tes mises à jour sur GitHub arrivent tout de suite),
   copie en cache pour jouer sans connexion. */
const CACHE = 'bassechromalain-v1';
const FILES = ['bassechromalain.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'icon-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  e.respondWith(
    fetch(r).then(resp => {
      if (resp && (resp.ok || resp.type === 'opaque')) {
        const copie = resp.clone();
        caches.open(CACHE).then(c => c.put(r, copie));
      }
      return resp;
    }).catch(() => caches.match(r, { ignoreSearch: true }))
  );
});
