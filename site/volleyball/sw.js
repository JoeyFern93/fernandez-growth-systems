'use strict';

const CACHE_PREFIX = 'fgs-volleyball-shell-';
const CACHE = CACHE_PREFIX + 'v1';
const HOME = '/volleyball/';
const SHELL = [
  HOME,
  'volleyball.css', 'court.js', 'tracker.js', 'director.js',
  'analysis-runner.js', 'analysis-worker.js', 'player.js', 'manifest.webmanifest'
].map(path => new URL(path, self.location).pathname).concat([
  '/assets/tool-install-v1.css',
  '/assets/tool-install-v1.js',
  '/assets/brand/fonts/Nunito-Variable.woff2',
  '/assets/brand/icons/FGS-JF-Leaf-192-v3.png',
  '/assets/brand/icons/FGS-JF-Leaf-512-v3.png'
]);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(SHELL.map(path => new Request(path, { cache: 'reload' })))
  ));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' && url.pathname === HOME) {
    event.respondWith(fetch(request).catch(async () => (await caches.open(CACHE)).match(HOME)));
  } else if (SHELL.includes(url.pathname) && !url.search) {
    event.respondWith((async () => {
      const cached = await (await caches.open(CACHE)).match(url.pathname);
      return cached || fetch(request);
    })());
  }
});
