'use strict';
const root = new URL('./', self.registration.scope);
const prefix = 'fgs-practice:' + root.pathname + ':';
const release = '20261214-1';
const version = prefix + release;
const assets = ['./','app.webmanifest','/pov-assets/boot.js','/pov-assets/viewport.js','/pov-assets/press.js','/pov-assets/app.js','/pov-assets/style.css','/pov-assets/layout.css','/pov-assets/gym.js','/pov-assets/finishes.js','/pov-assets/motion.js','/pov-assets/practice.js','/pov-assets/profile.js','/pov-assets/gym.bin','/pov-assets/install.js','/pov-assets/leaf.svg','/pov-assets/icon.png','/pov-assets/qrcode-generator.js','/assets/share-tool.js','/assets/share-tool.css','/assets/tool-install-v1.css','/assets/brand/icons/FGS-JF-Leaf-192-v3.png','/assets/brand/icons/FGS-JF-Leaf-512-v3.png'];
const urls = [...new Set(assets.map(path=>new URL(path,root).href))];
const home = root.href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await Promise.all(urls.map(async url=>{
   const response=await fetch(new Request(url,{cache:'reload'}));
   if(!response.ok||response.type==='opaque')throw Error('Missing offline asset');
   if(url===home){if(!(await response.clone().text()).includes('data-pov-release="'+release+'"'))throw Error('Deployment in progress')}
   else if((response.headers.get('Content-Type')||'').includes('text/html'))throw Error('Unexpected HTML asset');
   await cache.put(url,response)
 }));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))
})()));
self.addEventListener('message',e=>{
 if(e.data!=='practice-ready'||!e.ports[0])return;
 e.waitUntil((async()=>{const c=await caches.open(version);const keys=new Set((await c.keys()).map(r=>r.url));e.ports[0].postMessage(urls.every(k=>keys.has(k))?release:false)})())
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);if(url.origin!==root.origin)return;
 const key=e.request.mode==='navigate'&&[root.pathname,root.pathname+'index.html'].includes(url.pathname)?home:url.origin+url.pathname;
 if(!urls.includes(key))return;
 e.respondWith((async()=>{const c=await caches.open(version);const saved=await c.match(key);return saved||fetch(e.request)})())
});
