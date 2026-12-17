// The old /tools/vault/ worker removes other vault-pov-* caches on this origin.
const version='fgs-vault-root-20261217-28';
const shell=['./','./gym.bin','./wrap.js?build=16','./mark.svg','./motion.js?build=22','./gym.js?build=25','./app.js?build=28','./style.css?build=28','./app.webmanifest?build=17','./opening.css?build=15','./opening.js?build=15','./score.js?build=25','./meet.js?build=25','./icon-192.png','./icon-180.png','./icon-512.png','/assets/brand/icons/FGS-JF-Leaf-512-v3.png','/assets/brand/icons/FGS-JF-Leaf-192-v3.png'];
shell.push('./turns.js?build=10','./turn-left.webp?build=10','./turn-right.webp?build=10','./judge.js?build=25','./poses.js?build=6','./left.webp?build=6','./right.webp?build=6');
shell.push('/pov-assets/install.js','/assets/tool-install-v1.css','./qrcode-generator.js', '/assets/share-tool.js', '/assets/share-tool.css');
shell.push('./demo/','/pov-assets/boot.js','/pov-assets/viewport.js','/pov-assets/press.js','/pov-assets/app.js','/pov-assets/style.css','/pov-assets/layout.css','/pov-assets/gym.js','/pov-assets/finishes.js','/pov-assets/motion.js','/pov-assets/practice.js','/pov-assets/profile.js','/pov-assets/gym.bin','/pov-assets/install.js','/pov-assets/leaf.svg','/pov-assets/icon.png','/pov-assets/qrcode-generator.js');
const url=path=>new URL(path,self.location.href);
const files=new Map(shell.map(path=>[url(path).pathname,url(path).href]));
const home=url('./').href;
async function download(key){
 const response=await fetch(key,{cache:'reload'});
 if(!response.ok||response.type==='opaque')throw Error('Unavailable file');
 if(key===home){
   if(!(await response.clone().text()).includes('app.js?build=28'))throw Error('Release still updating');
 }else if(key===url('./demo/').href){if(!(await response.clone().text()).includes('data-pov-release'))throw Error('Missing demo')}else if((response.headers.get('content-type')||'').includes('text/html'))throw Error('Unexpected web page');
 return response
}
// Never replace a working version until this release is complete.
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await Promise.all([...files.values()].map(async key=>cache.put(key,await download(key))));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('fgs-vault-root-')&&k!==version)await caches.delete(k);
 await self.clients.claim()
})()));
let repair=null;
async function verify(){
 const cache=await caches.open(version);
 const saved=new Set((await cache.keys()).map(r=>r.url));
 const missing=[...files.values()].filter(k=>!saved.has(k));
 await Promise.all(missing.map(async k=>cache.put(k,await download(k))));
 return version
}
self.addEventListener('message',e=>{
 if(e.data!=='check-vault'||!e.ports[0])return;
 if(!repair)repair=verify().finally(()=>{repair=null});
 e.waitUntil(repair.then(v=>e.ports[0].postMessage(v),()=>e.ports[0].postMessage(false)))
});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 // An update bookmark should still open the installed copy in a gym with no Wi-Fi.
 if(e.request.mode==='navigate'&&[url('./update').pathname,url('./update.html').pathname].includes(u.pathname)){
   e.respondWith(fetch(e.request).then(r=>r.ok?r:Response.redirect(home,302),()=>Response.redirect(home,302)));
   return
 }
 const key=files.get(u.pathname)||(u.pathname===url('./index.html').pathname?home:null);
 if(!key)return;
 e.respondWith((async()=>{
   const cache=await caches.open(version);
   const saved=await cache.match(key);
   if(saved)return saved;
   const response=await download(key);
   try{await cache.put(key,response.clone())}catch{}
   return response
 })())
});
