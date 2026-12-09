// This uncached entry is also reachable under a previous cache-first worker.
function enter(){if(typeof vaultIntro!=='undefined')vaultIntro.next();location.replace('./')}
(async()=>{
 if(!('serviceWorker' in navigator)){enter();return}
 const url=new URL('./sw.js?build=15',location.href).href;
 const reg=await navigator.serviceWorker.register(url,{scope:'./',updateViaCache:'none'});
 const active=()=>reg.active?.scriptURL===url&&reg.active.state==='activated'&&navigator.serviceWorker.controller?.scriptURL===url;
 for(let i=0;i<200;i++){
   if(active()&&(await caches.keys()).includes("vault-pov-20261209-15")){enter();return}
   await new Promise(done=>setTimeout(done,100))
 }
 throw Error('offline update')
})().catch(()=>{document.querySelector('.recovery').classList.add('failed');document.getElementById('status').textContent='The update could not finish. Check your connection and reload this page.'})
