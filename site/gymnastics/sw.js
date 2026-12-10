'use strict';
const prefix='fgs-root-gymnastics-pov-',version=prefix+'20261210-5';
const shell=['./','app.js','motion.js','profile.js','gym.js','practice.js','gym.bin','style.css','icon.png','leaf.svg','app.webmanifest',
 '/assets/tool-install-v1.css','/assets/tool-install-v1.js','/assets/share-tool.css',
 '/assets/share-tool.js','/qr-code/qrcode-generator.js'];
const files=new Set(shell.map(name=>new URL(name,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version);
 await c.addAll([...files].map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);url.search='';url.hash='';
 const key=url.href===self.registration.scope+'index.html'?self.registration.scope:url.href;
 if(files.has(key))e.respondWith(caches.open(version).then(c=>c.match(key)).then(r=>r||fetch(e.request)));
});
