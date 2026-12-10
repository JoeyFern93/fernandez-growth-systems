// Keep the previous scope and cache alive for saved offline launches.
const home = '/tools/gymnastics/';
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(home)) return;
  const navigation = request.mode === 'navigate';
  if (navigation && ![home, home + 'index.html'].includes(url.pathname)) return;
  event.respondWith((async () => {
    const saved = async () => {
      for (const key of await caches.keys()) {
        if (!key.startsWith('fgs-gymnastics-pov-')) continue;
        const response = await (await caches.open(key)).match(navigation ? home : url.pathname);
        if (response) return response;
      }
    };
    if (!navigation) return (await saved()) || fetch(request);
    try { return await fetch(request, {cache:'no-store'}); }
    catch { return (await saved()) || Response.error(); }
  })());
});
