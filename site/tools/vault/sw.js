const version='vault-pov-20261208-4';
const shell=['./','./gym.bin','./mark.svg','./gym.js','./app.js?build=4','./style.css?build=4','./app.webmanifest','./icon-192.png','./icon-180.png','./icon-512.png','../../assets/brand/fonts/Nunito-Variable.woff2'];
shell.push('./judge.js','./poses.js','./left.webp','./right.webp');
const local=new Set(shell.map(x=>new URL(x,self.location.href).pathname));
self.addEventListener('install',e=>e.waitUntil((async()=>{let cache=await caches.open(version);await cache.addAll(shell.map(x=>new Request(new URL(x,self.location.href),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith('vault-pov-')&&k!==version)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{let u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!local.has(u.pathname))return;e.respondWith(caches.open(version).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))})
