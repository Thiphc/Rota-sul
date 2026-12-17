// Rota Sul — guarda o app no celular para funcionar sem sinal
const V = 'rota-sul-v5';
const SHELL = ['./', './index.html', './app.css', './db.js', './app.js', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== 'tiles').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.includes('nominatim') || url.hostname.includes('open-meteo')) return; // dados ao vivo: só online
  if (url.origin === location.origin) { // arquivos do app: rede primeiro (atualizações), cache sem sinal
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(V).then(k => k.put(req, c)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
    return;
  }
  const store = url.hostname.includes('tile.openstreetmap') ? 'tiles' : V; // mapa, fontes e bibliotecas: cache e guarda o que for vendo
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(store).then(k => k.put(req, c)); }
    return r;
  }).catch(() => hit)));
});
