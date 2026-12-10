// Keep this exact script URL for previously installed /tools/vault/ apps.
// Never overwrite a working legacy shell with the redirected root document.
const home = '/tools/vault/';
const starts = new Set([home, home + 'index.html', home + 'update', home + 'update.html']);
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

// Use only a cache with an actual previous Vault home, including older builds.
async function legacy() {
  const keys = (await caches.keys()).filter(k => k.startsWith('vault-pov-')).sort().reverse();
  for (const name of keys) {
    const cache = await caches.open(name);
    const page = await cache.match(home);
    if (page && !page.redirected) return {name, cache, page};
  }
}
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    if (!starts.has(url.pathname)) return;
    // Forward the browser's original request, including its query, to Pages.
    // Offline, relative imports must still resolve under the old address.
    event.respondWith(fetch(request, {cache: "no-store"}).catch(async () => {
      const old = await legacy();
      if (!old) return Response.error();
      return url.pathname.startsWith(home + 'update') ?
        Response.redirect(new URL(home + url.search, url), 302) : old.page;
    }));
    return;
  }
  if (!url.pathname.startsWith(home) && !url.pathname.startsWith('/assets/brand/icons/')) return;
  event.respondWith((async () => {
    const old = await legacy();
    return (old && await old.cache.match(request)) || fetch(request);
  })());
});
self.addEventListener('message', event => {
  if (event.data !== 'check-vault' || !event.ports[0]) return;
  event.waitUntil((async () => {
    const old = await legacy();
    // Build 16 checks all 24 shell entries before reporting offline readiness.
    const complete = old && (await old.cache.keys()).length >= 24;
    event.ports[0].postMessage(complete ? old.name : false);
  })());
});
