// This uncached entry is also reachable under a previous cache-first worker.
function enter(){if(typeof vaultIntro!=='undefined')vaultIntro.next();location.replace('./'+location.search+location.hash)}
(async()=>{
 if(!('serviceWorker' in navigator)){enter();return}
 const url=new URL('./sw.js',location.href);
 const register=()=>navigator.serviceWorker.register(url.href,{scope:'./',updateViaCache:'none'});
 let reg=await register();
 async function ready(){
   const worker=reg.active;
   if(worker?.state!=='activated'||navigator.serviceWorker.controller!==worker||
      new URL(worker.scriptURL).pathname!==url.pathname)return false;
   return new Promise(resolve=>{
     const channel=new MessageChannel();
     const done=value=>{clearTimeout(timer);channel.port1.close();resolve(value)};
     const timer=setTimeout(()=>done(false),800);
     channel.port1.onmessage=e=>done(e.data==='fgs-vault-root-20261210-21');
     worker.postMessage('check-vault',[channel.port2]);
   })
 }
 for(let i=0;i<200;i++){
   if(await ready()){enter();return}
   // The CDN may still be rolling out one of the offline files.
   if(i&&i%35===0&&!reg.installing&&!reg.waiting)reg=await register();
   await new Promise(done=>setTimeout(done,100))
 }
 throw Error('offline update')
})().catch(()=>{document.querySelector('.recovery').classList.add('failed');document.getElementById('status').textContent='The update could not finish. Check your connection and reload this page.'})
