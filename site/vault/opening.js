// Carry one zoom across the updater's navigation. A normal launch starts fresh.
const vaultIntro=(()=>{
 const key='vault.opening.15';
 let start=0,skip=false;
 try{
   const saved=Number(sessionStorage.getItem(key));
   sessionStorage.removeItem(key);
   if(saved>0&&Date.now()-saved>=0&&Date.now()-saved<30000)start=saved
 }catch{}
 let resolve;
 const visible=new Promise(done=>resolve=done);
 function show(img){
   if(!img.matches('#splash img')||img.parentElement.classList.contains('ready'))return;
   if(!start)start=Date.now();
   const elapsed=Math.min(1600,Math.max(0,Date.now()-start));
   img.parentElement.style.setProperty('--intro-offset',-elapsed+'ms');
   img.parentElement.classList.add('ready');
   resolve()
 }
 document.addEventListener('load',event=>{if(event.target.tagName==='IMG')show(event.target)},true);
 document.addEventListener('DOMContentLoaded',()=>{
   const img=document.querySelector('#splash img');
   if(img?.complete)show(img)
 },{once:true});
 document.addEventListener('error',event=>{
   if(event.target.matches?.('#splash img')){skip=true;resolve()}
 },true);
 document.addEventListener('click',e=>{if(e.target.closest('#splash')&&!e.target.closest('a'))skip=true});
 return {
   next(){try{sessionStorage.setItem(key,String(skip?Date.now()-1600:start||Date.now()))}catch{}},
   async fadeWhenReady(fade){
     await visible;
     const delay=skip||matchMedia('(prefers-reduced-motion:reduce)').matches?0:Math.max(0,1260-(Date.now()-start));
     setTimeout(fade,delay)
   }
 }
})();
