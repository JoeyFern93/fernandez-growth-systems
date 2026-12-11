// One prompt can be used once, from a real click. The header always offers a manual guide.
(() => {
 const button=document.querySelector('[data-tool-install]');
 if(!button)return;
 const mode=matchMedia('(display-mode: standalone)');
 const key='pov-install-dismissed:'+location.pathname.replace(/\/$/,'');
 let offer=null, asking=false, installed=mode.matches||navigator.standalone===true;
 let dismissed=false;try{dismissed=!!localStorage.getItem(key)}catch{}
 const banner=document.createElement('div');
 banner.id='installOffer';banner.hidden=true;
 banner.innerHTML='<span>Use a home-screen shortcut?</span><button type="button" class="accept-offer">Install</button><button class="dismiss-offer" type="button" aria-label="Dismiss install offer">×</button>';
 const footer=document.querySelector('main footer');footer.append(banner);
 const help=document.createElement('dialog');
 help.className='tool-install-dialog';help.setAttribute('aria-label','Home screen instructions');
 help.innerHTML='<div class="tool-install-dialog-inner"><h2>Add to Home Screen</h2><p></p><button type="button" class="tool-install-close" autofocus>Close</button></div>';
 document.body.append(help);
 function dismiss(){dismissed=true;try{localStorage.setItem(key,'1')}catch{};sync()}
 function active(){
   const phase=document.querySelector('#stage')?.dataset.phase||document.documentElement.dataset.practice;
   return phase && !['ready','done'].includes(phase)
 }
 function sync(){
   installed=installed||mode.matches||navigator.standalone===true;
   banner.hidden=!offer||asking||installed||dismissed||active()||document.querySelector('dialog[open]')!==null;
   button.hidden=installed;
   button.setAttribute('aria-label',offer?'Install app':'Home screen instructions');
   button.title=offer?'Install app':'Home screen instructions';
   button.textContent=offer?'Install':'How to add';
 }
 function showGuide(message=''){
   const ua=navigator.userAgent;
   const ios=/iPhone|iPod|iPad/.test(ua)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
   let steps=ios?'In Safari, tap Share, then Add to Home Screen. Keep Open as Web App on and tap Add.':/SamsungBrowser/.test(ua)?'Open the Samsung Internet menu, then Add page to → Home screen.':/Android/.test(ua)?'Open the browser menu and choose Add to Home screen if available.':/Safari/.test(ua)&&!/Chrome|Chromium|Edg/.test(ua)?'In Safari, choose File → Add to Dock if available.':'Look for Install in the browser menu or address bar. You can also bookmark this lesson.';
   help.querySelector('p').textContent=message||steps;
   if(!help.open)help.showModal();
 }
 async function request(){
   if(asking||installed)return;
   if(!offer){showGuide();return}
   const prompt=offer;offer=null;asking=true;sync();
   try{await prompt.prompt();const result=await prompt.userChoice;
     if(result?.outcome==='accepted')installed=true;
     dismiss()
   }catch{showGuide('The install dialog could not open. Use the browser menu or try again later.')}
   finally{asking=false;sync()}
 }
 button.onclick=request;banner.querySelector('.accept-offer').onclick=request;
 banner.querySelector('.dismiss-offer').onclick=dismiss;
 help.querySelector('button').onclick=()=>help.close();
 addEventListener('beforeinstallprompt',event=>{event.preventDefault();offer=event;sync()});
 addEventListener('appinstalled',()=>{installed=true;offer=null;sync()});
 mode.addEventListener?.('change',sync);
 new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-practice']});
 new MutationObserver(sync).observe(document.getElementById('stage'),{attributes:true,attributeFilter:['data-phase']});
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['open'],subtree:true});
 sync();
})();