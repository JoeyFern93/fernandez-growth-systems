// This uncached entry is also reachable under a previous cache-first worker.
function enter(){if(typeof vaultIntro!=='undefined')vaultIntro.next();location.replace('./'+location.search+location.hash)}
(async()=>{
 if(!('serviceWorker' in navigator)){enter();return}
 const url=new URL('./sw.js?build=17',location.href).href;
 const register=()=>navigator.serviceWorker.register(url,{scope:'./',updateViaCache:'none'});
 let reg=await register();
 const active=()=>reg.active?.scriptURL===url&&reg.active.state==='activated'&&navigator.serviceWorker.controller?.scriptURL===url;
 for(let i=0;i<200;i++){
   if(active()&&(await caches.keys()).includes("fgs-vault-root-20261210-17")){enter();return}
   // The CDN may still be rolling out one of the offline files.
   if(i&&i%35===0&&!reg.installing&&!reg.waiting)reg=await register();
   await new Promise(done=>setTimeout(done,100))
 }
 throw Error('offline update')
})().catch(()=>{document.querySelector('.recovery').classList.add('failed');document.getElementById('status').textContent='The update could not finish. Check your connection and reload this page.'})
