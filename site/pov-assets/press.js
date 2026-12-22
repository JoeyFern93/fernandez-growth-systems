// Some touch browsers suppress the compatibility click after a multi-finger stroke.
// Activate rehearsal controls on one completed tap. Keyboard, mouse and OS dialogs retain native click behavior.
const controls='button:is(#action,#secondary,#settings,#pause,#reset,#home,#info,#drill,#pick,#firstLesson,#retryCue,#useButtons,#angle,#zoom,#watchDemo,#assistMode,#againCue,#menu,#restart,#switchJudge),nav button';
let tap=null,handled=null;
document.addEventListener('pointerdown',event=>{
 handled=null;
 if(event.pointerType!=='touch'||!event.isPrimary){tap=null;return}
 const button=event.target.closest(controls);
 tap=button&&!button.disabled?{id:event.pointerId,button,x:event.clientX,y:event.clientY}:null;
},true);
document.addEventListener('pointermove',e=>{
 if(tap?.id===e.pointerId&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>12)tap=null;
},true);
document.addEventListener('pointercancel',e=>{if(tap?.id===e.pointerId)tap=null},true);
document.addEventListener('pointerup',e=>{
 if(tap?.id!==e.pointerId)return;
 const {button}=tap;tap=null;
 if(button.disabled||document.elementFromPoint(e.clientX,e.clientY)?.closest('button')!==button)return;
 handled={id:e.pointerId,button,time:performance.now(),x:e.clientX,y:e.clientY};e.preventDefault();button.click();
},true);
document.addEventListener('click',e=>{
 // WebKit can retarget the compatibility mouse click to a newly painted
 // button under the same finger. A new pointerdown always starts a new tap.
 if(!handled||!e.isTrusted||e.detail===0||performance.now()-handled.time>=650)return;
 const samePlace=Math.hypot(e.clientX-handled.x,e.clientY-handled.y)<18;
 if(e.pointerId===handled.id||e.target.closest('button')===handled.button||samePlace){
   e.preventDefault();e.stopImmediatePropagation();handled=null
 }
},true);
