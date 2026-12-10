// The old home-screen route must follow the server redirect when connected.
// Leave its existing offline copy intact. The new scope has its own cache.
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  const home = '/tools/room-measure';
  const navigation = request.mode === 'navigate';
  if (navigation && ![home, home + '/', home + '.html'].includes(url.pathname)) return;
  event.respondWith(fetch(request, navigation ? {cache: "no-store"} : {}).catch(async () => {
    for (const name of await caches.keys()) {
      if (!name.startsWith('fgs-room-measure-')) continue;
      const cache = await caches.open(name);
      const saved = await cache.match(navigation ? home : url.pathname);
      if (saved) return saved;
    }
    return Response.error();
  }));
});
