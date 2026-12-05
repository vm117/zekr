const CACHE = 'zekr-shell-v413';
const SHELL = new URL('./index.html', self.location.href).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(['./index.html','./manifest.json','./icon-192.png','./icon-512.png'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('zekr-shell-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate' && [new URL('./', self.location.href).pathname, new URL(SHELL).pathname].includes(new URL(req.url).pathname)) {
    event.respondWith(fetch(req, {cache: "no-store"}).then(async response => { if (response.ok) { const cache = await caches.open(CACHE); await cache.put(SHELL, response.clone()); } return response; }).catch(() => caches.match(SHELL)));
  }
});
