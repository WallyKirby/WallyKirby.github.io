const CACHE = 'mon-previsionnel-679c892c453a', FICHIERS = ["./assets/index-BpRfsXVU.js","./assets/index-CViMqPV1.css","./icone-180.png","./icone-192.png","./icone-512.png","./index.html","./manifest.webmanifest"]
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' }))))))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('mon-previsionnel-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())))
self.addEventListener('message', e => { if (e.data === 'activer') self.skipWaiting() })
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  e.respondWith(caches.open(CACHE).then(async c => (await c.match(e.request.mode === 'navigate' ? './index.html' : e.request, { ignoreSearch: true })) || fetch(e.request)))
})
