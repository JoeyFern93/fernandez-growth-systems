const version='vault-pov-20261209-11';
const shell=['./','./gym.bin','./mark.svg','./motion.js?build=10','./gym.js?build=11','./app.js?build=11','./style.css?build=10','./app.webmanifest','./icon-192.png','./icon-180.png','./icon-512.png','../../assets/brand/fonts/Nunito-Variable.woff2'];
shell.push('./turns.js?build=10','./turn-left.webp?build=10','./turn-right.webp?build=10','./judge.js?build=11','./poses.js?build=6','./left.webp?build=6','./right.webp?build=6');
const local=new Set(shell.map(x=>new URL(x,self.location.href).pathname));
self.addEventListener('install',e=>e.waitUntil((async()=>{let cache=await caches.open(version);await cache.addAll(shell.map(x=>new Request(new URL(x,self.location.href),{cache:'reload'})));
 // A rolling deploy can briefly mix the previous HTML and the new scripts.
 // Keep the installed copy intact until the offline shell is consistent.
 const entry=await cache.match(new URL('./',self.location.href));
 if(!entry||!(await entry.text()).includes('app.js?build=11'))throw Error('Vault release is still updating');
 await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith('vault-pov-')&&k!==version)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{let u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!local.has(u.pathname))return;e.respondWith(caches.open(version).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))})
