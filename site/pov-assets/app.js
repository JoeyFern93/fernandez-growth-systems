import {profile} from './profile.js';
import {makeGym} from './gym.js';
import {skills,sequence,names,pose,clamp,programs} from './motion.js';
import {Practice,replayCue} from './practice.js';
const $=id=>document.getElementById(id),stage=$('stage'),canvas=$('gym'),dialog=$('sheet');
const vaultDemo=location.pathname.startsWith('/vault/demo/');
const station=({vault:0,bars:1,floor:2})[location.pathname.split('/')[1]]??null;
const first=station===null?0:skills.findIndex(s=>s.event===station);
const defaults={mode:'Guided',input:'Gestures',window:5,entry:1,dir:1,grip:0,stable:false,quality:'Auto',framing:.8,tips:false,sound:false,holdMs:230,reach:1,catchSec:2.5,side:0,shapeControl:'Auto',giantFlow:false};
const individual=['entry','dir','grip','reach','holdMs','catchSec','side','shapeControl','giantFlow'];
function read(key){try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}}
const original=read(station===null?'gym-pov-1':'solo-pov-'+station+'-1'),common=read('solo-pov-'+station+'-2');
let prefs={...defaults,...original,...common};
function preferences(ev){
 const saved=read((station===null?'combined-event-':'solo-pov-event-')+ev);
 for(const key of individual)prefs[key]=saved[key]??original[key]??defaults[key]
}
function save(){
 try{
   const data={},shared={};
   for(const k in defaults)(individual.includes(k)?data:shared)[k]=tutorialBefore?.[k]??prefs[k];
   localStorage.setItem((station===null?'combined-event-':'solo-pov-event-')+skill.event,JSON.stringify(data));
   localStorage.setItem('solo-pov-'+station+'-2',JSON.stringify(shared))
 }catch{}
}
let engine,skill=skills[first],game=new Practice(skill,prefs),pointer=matchMedia('(pointer:coarse)').matches?'touch':'mouse';
let points=[],zones=[],hits=[false,false],touches=new Map(),beat=-1,lastFrame=0,stamp='',oldGate='',pending='',messageUntil=0,shown='',dirty=true,offline=false,sound;
const inset=profile(stage,$('profile'),$('figure'),$('angle'),$('zoom'),(side,expand)=>{
   if(expand&&game.active)pause();
   prefs.side=side;save();update(true)
});
const left='Left',right='Right',dname=d=>d===1?right:left;
const glyph='<svg viewBox="0 0 28 28"><path d="M8 25C4 21 4 17 4 14V7Q6 5 7 7V14V4Q9 1 10 4V12V3Q12 0 13 3V12V4Q15 2 16 4V13V7Q18 5 19 7V16L23 12Q27 11 25 15L19 23L18 25Z"/></svg>';
const prompts={
 salute:['Salute with both hands','Raise both hands to acknowledge the judge.','An opening and a closing salute bracket the vault.'],
 run:['Build your approach','Alternate left and right to move down the runway.','The approach builds speed. Keep a steady rhythm.'],
 circle:['Circle into the hurdle','Draw a circle before the marker.','The avatar carries the run into the takeoff. Stay still.'],
 plant:['Place both hands','Touch the two handprints.','Hand support comes before repulsion.'],
 block:['Push away','Slide up from the handprints.','Block is a separate checkpoint. Force is never measured.'],
 wrap:['Wrap into the twist','Sweep toward your twist side.','The selected skill determines the amount of twist.'],
 stick:['Arms forward for balance','Set both arms any time the rings appear.','You can prepare before your feet meet the mat.'],
 judge:['Find a judge','Choose either side to turn.','Turn the view with a control. Keep your feet still.'],
 press:['Begin the downswing','Slide both hands down.','The high bar stays in both hands throughout a giant.'],
 lift:['Lift through the swing','Slide up.','Respond to the phase while the athlete performs the motion.'],
 line:['Hold the line','Hold both marks still.','Keep the same grip width as the avatar lengthens.'],
 hold:['Maintain the shape','Hold the two marks.','The second rotation continues in the same flight.'],
 load:['Shift over the rail','Sweep down from the grips.','Watch the shoulders travel forward while the hands stay fixed.'],
 settle:['Return to support','Guide the marks down.','Watch the hips return toward the rail.'],
 shift:['Roll the grip forward','Brush up over the rail.','The wrists shift over the bar while the hands keep contact.'],
 returnGrip:['Start the counterswing','Sweep back down.','The forward swing reverses before handstand.'],
 punch:['Rebound from the board','Sweep up with both fingers.','The round-off places the feet on the board facing the runway.'],
 cast:['Lift into the cast','Sweep upward.','The hips move away from the bar as the heels rise.'],
 pull:['Pull toward the hips','Draw down together.','The hands stay on the same rail through the circle.'],
 close:['Close into shape','Draw inward.','The pike and tuck have different knee positions.'],
 release:['Release the high bar','Touch the marks, then release.','The forward swing leads into the release.'],
 catch:['Catch the same bar','Meet both grip marks.','A piked Gienger returns to the same high bar.']
};
function tone(){
 if(!prefs.sound)return;
 try{sound??=new AudioContext();if(sound.state==='suspended')sound.resume();let osc=sound.createOscillator(),vol=sound.createGain();osc.frequency.value=632;
 vol.gain.setValueAtTime(.035,sound.currentTime);vol.gain.exponentialRampToValueAtTime(.001,sound.currentTime+.11);
 osc.connect(vol).connect(sound.destination);osc.start();osc.stop(sound.currentTime+.13)}catch{}
}
function tell(t,ms=1450){pending=t;messageUntil=performance.now()+ms;dirty=true}
const ink=$('trace'),pen=ink.getContext('2d');
let waitHold=0,releaseReady=false,releaseAt=0,finishedTrace=[],traceUntil=0;
function resetHold(){waitHold=0;releaseReady=false;releaseAt=0}
function paintTrace(){
 const linger=game.active&&game.held&&performance.now()<traceUntil;
 if(game.action!=='circle'||(!game.available&&!linger)||prefs.input!=='Gestures'){
   ink.hidden=true;return
 }
 ink.hidden=false;
 const w=stage.clientWidth,h=stage.clientHeight,dpr=Math.min(2,window.devicePixelRatio||1);
 if(ink.width!==Math.round(w*dpr)||ink.height!==Math.round(h*dpr)){ink.width=Math.round(w*dpr);ink.height=Math.round(h*dpr)}
 pen.setTransform(dpr,0,0,dpr,0,0);pen.clearRect(0,0,w,h);
 pen.lineCap=pen.lineJoin='round';
 if(!linger)zones.forEach(({x,y,d},i)=>{
   if([...touches.values()].some(q=>q.idx===i))return;
   const a=game.age*4.8*(i?1:-1),r=d*.415;
   pen.strokeStyle=i?'#ffd177':'#74ffce';pen.lineWidth=4;
   pen.beginPath();pen.arc(x,y,r,a-(i?1:-1)*1.45,a,!i);pen.stroke();
   pen.beginPath();pen.arc(x+r*Math.cos(a),y+r*Math.sin(a),5,0,Math.PI*2);pen.fillStyle=pen.strokeStyle;pen.fill()
 });
 for(const q of linger?finishedTrace:touches.values()){
   if(q.a!=='circle')continue;
   const color=q.idx?'#ffd177':'#74ffce';
   pen.beginPath();for(const [x,y] of q.trace)pen.lineTo(x,y);
   pen.lineWidth=8;pen.strokeStyle='#05232cc9';pen.stroke();
   pen.lineWidth=4;pen.strokeStyle=color;pen.stroke();
   pen.beginPath();pen.arc(q.x,q.y,6,0,2*Math.PI);pen.fillStyle=color;pen.fill();
 }
}
function gripTick(dt){
 if(!game.available)return;
 if(game.action==='release'&&releaseAt&&game.age-releaseAt>.52){
    clean();tell('Lift both fingers together. Try again.');return
 }
 if(!['line','hold'].includes(game.action)||!hits.every(Boolean))return;
 waitHold+=dt*1000;dirty=true;
 if(waitHold>=prefs.holdMs&&game.accept(game.action)){clean();confirmCue('Hold accepted')}
}

// A separate thumb control. Never feed it to a rail, release or catch recognizer.
const swingPlans=['giant','pair','gienger','tap','tuckOut','layOut','connected','fullOut','doubleOut'];
const lever=document.createElement('div');
lever.id='bodyShape';lever.hidden=true;lever.tabIndex=0;
lever.setAttribute('role','slider');lever.setAttribute('aria-label','Leg shape. Hold up for hollow or down for arch. Release to straighten.');
lever.setAttribute('aria-orientation','vertical');lever.setAttribute('aria-valuemin','-100');lever.setAttribute('aria-valuemax','100');
lever.innerHTML='<span>Hollow</span><i></i><b></b><span>Arch</span>';
stage.append(lever);
let shapeId=null,shapeKey='',wanted=0,shape=0;
const shaping=()=>game.active&&skill.event===1&&prefs.shapeControl==='Manual'&&['giant','tap','return'].includes(game.seg.key)&&game.action!=='release';
function letGo(){
 const id=shapeId;shapeId=null;shapeKey='';wanted=0;
 if(id!==null&&lever.hasPointerCapture(id))lever.releasePointerCapture(id)
}
function resetShape(){letGo();shape=0;delete lever.dataset.ready;lever.hidden=true;dirty=true}
function bend(e){
 const b=lever.getBoundingClientRect(),u=((b.top+b.bottom)/2-e.clientY)/(b.height*.28);
 wanted=Math.sign(u)*clamp((Math.abs(u)-.09)/.91)
}
lever.addEventListener('pointerdown',e=>{
 e.stopPropagation();e.preventDefault();
 if(!shaping()||shapeId!==null||e.button!==0)return;
 shapeId=e.pointerId;lever.setPointerCapture(shapeId);bend(e)
});
lever.addEventListener('pointermove',e=>{if(e.pointerId===shapeId){e.stopPropagation();bend(e)}});
for(const type of ['pointerup','pointercancel','lostpointercapture'])lever.addEventListener(type,e=>{
 e.stopPropagation();if(e.pointerId===shapeId)letGo()
});
window.addEventListener('keydown',e=>{
 if(!shaping()||!['ArrowUp','ArrowDown'].includes(e.key)||dialog.open||e.target.closest?.('select,input,textarea'))return;
 e.preventDefault();if(shapeId===null){shapeKey=e.key;wanted=e.key==='ArrowUp'?1:-1}
});
window.addEventListener('keyup',e=>{if(e.key===shapeKey)letGo()});
window.addEventListener('blur',resetShape);
function drawLever(dt){
 if(!shaping()){if(!lever.hidden||shape)resetShape();return}
 lever.hidden=false;
 if(Math.abs(wanted-shape)<.001&&shape===wanted&&lever.dataset.ready)return;
 shape+=(wanted-shape)*(1-Math.exp(-dt*14));
 if(Math.abs(wanted-shape)<.001)shape=wanted;
 const v=Math.round(shape*100);
 lever.style.setProperty('--lift',(-v*.244)+'%');
 lever.setAttribute('aria-valuenow',v);lever.setAttribute('aria-valuetext',v>10?'Hollow':v<-10?'Arch':'Straight');
 lever.dataset.pose=v>10?'up':v<-10?'down':'middle';lever.dataset.ready='1';dirty=true
}

let wrapInFlight=false;
function clean(){pending='';wrapInFlight=false;game.origin=null;resetHold();touches.clear();hits=[false,false];zones=[];stamp='';dirty=true}
function start(kind='ready',at=0,byCue=false){
 clearConfirmation();
 // A fast start must never render the first action behind a fading logo.
 if(kind!=='ready')$('splash')?.remove();
 resetShape();
 if(kind!=='play'&&tutorial)finishLesson();
 $('firstLesson').hidden=kind!=='play'||!tutorial;
 preferences(skill.event);
 const replaySide=game.kind==='done'&&kind==='watch'?game.side:0;
 clean();pending='';game=new Practice(skill,prefs,kind,byCue||tutorial||at>0);game.byCue=byCue;game.side=replaySide;if(at)game.select(at);
 game.from=at;game.untimedLesson=tutorial&&kind==='play';
 if(at&&game.action==='stick')game.time=game.seg.seconds*(skill.twist?.88:.57);
 oldGate='';beat=-1;lastFrame=performance.now();if(kind==='watch'){
   game.rate=.5;let time=0;$('chapter').replaceChildren();$('marks').replaceChildren();
   game.path.forEach((seg,i)=>{const option=new Option(seg.name,String(i));option.dataset.start=String(time);$('chapter').add(option);
      const mark=new Option(seg.name,String(Math.round(1000*time/game.total)));$('marks').append(mark);time+=seg.seconds})
 }
 $('progress').replaceChildren(...game.path.map(()=>document.createElement('i')));
 $('skill').textContent=skill.name;document.querySelector('[data-share-tool]').dataset.lesson=String(skills.indexOf(skill));
 document.querySelectorAll('nav button').forEach((b,i)=>b.setAttribute('aria-pressed',i===skill.event));
 if(dialog.open)dialog.close();
 update(true)
}
let tutorial = false;
let tutorialBefore, feedbackTimer;
const tutorialKey = ()=>'gym-first-rep-'+(station??'combined')+'-'+skill.event;
function seenLesson() { try { return localStorage.getItem(tutorialKey())==='done' } catch {return false} }
function finishLesson() {
 if(tutorialBefore) Object.assign(prefs,tutorialBefore);
 tutorialBefore=null;tutorial=false;
 try {localStorage.setItem(tutorialKey(),'done')} catch {}
 $('firstLesson').hidden=true;
}
function launch(kind, teach=false) {
 if(kind==='play' && game.kind==='play' && !game.paused)return;
 try {
   if(!engine)throw Error('Scene still loading. Wait a moment and retry.');
   if(tutorial)finishLesson();
   tutorial=kind==='play'&&(teach||!seenLesson()&&!(prefs.giantFlow&&hasGiants()));
   if(tutorial){tutorialBefore={mode:prefs.mode,tips:prefs.tips};prefs.mode='Guided';prefs.tips=true}
   start(kind);
   game.untimedLesson=tutorial;
   $('firstLesson').hidden=!tutorial;
   tell(kind==='watch'?'Demo playing':game.seg.name+' · Rep started',850);
   if(!history.state?.practice)history.pushState({lesson:skills.indexOf(skill),practice:true},'',location.href);
   update(true)
 } catch(error) {
   if(tutorial)finishLesson();
   $('cue').textContent='Could not start this rep';
   $('hint').textContent=String(error.message||'Try this checkpoint again.');
   buttons('Retry',()=>launch(kind,teach),'Choose skill',()=>picker());
 }
}
$('firstLesson').onclick=()=>{finishLesson();game.untimedLesson=false;update(true)};
function lessonNumber() {
 const match=/^#(\d+)$/.exec(location.hash);
 const id=match?Number(match[1]):first;
 return skills[id]&&(station===null||skills[id].event===station)?id:first
}
function choose(i,remember=true) {
 if(!skills[i]||(station!==null&&skills[i].event!==station))return;
 if(tutorial)finishLesson();
 skill=skills[i];start();
 const hash='#'+i;
 if(remember&&location.hash!==hash){
   try{history.pushState({lesson:i},'',hash)}catch{location.hash=hash}
 }
}
function reflectRoute(){choose(lessonNumber(),false)}
window.addEventListener('popstate',reflectRoute);
window.addEventListener('hashchange',reflectRoute);
function clearConfirmation(){clearTimeout(feedbackTimer);$('accepted').textContent=''}
function confirmCue(label) {
 const node=$('accepted'),timing=label==='Early'||label==='Late';
 node.classList.toggle('timing',timing);node.textContent=(timing?'':'✓ ')+label;clearTimeout(feedbackTimer);
 feedbackTimer=setTimeout(()=>{node.textContent=''},680)
}
function pause(){clearConfirmation();resetShape();if(!['play','watch'].includes(game.kind))return;game.paused=true;game.resetInput();clean();update(true)}
function resume(){game.paused=false;lastFrame=performance.now();clean();update(true)}
function assist(side=0){
 if(!game.available)return;
 const cue=game.seg.name;if(game.accept(game.action,true,side)){clean();confirmCue(game.mark||cue);update(true)}
}
function retry(){clearConfirmation();game.paused=false;game.retry();clean();oldGate='';pending='';lastFrame=performance.now();update(true)}
function openSheet(title,html){
 pause();$('heading').textContent=title;$('content').innerHTML=html;
 dialog.classList.toggle('settings-panel',!!$('save'));
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
let barFilter='all',floorFilter='all';
function picker(event=skill.event){
 event=station??event;
 const tabs=names.map((n,i)=>'<button data-group-event="'+i+'" class="'+(event===i?'active':'')+'">'+n+'</button>').join('');
 const options=event===1?['all',...programs]:['all','Forward','Backward','Twists','Doubles'];
 const current=event===1?barFilter:floorFilter;
 const filter=event?'<label class="line">'+(event===1?'Practice group':'Pass type')+'<select id="filter">'+options.map(l=>'<option '+(current===l?'selected ':'')+'value="'+l+'">'+(l==='all'?'All skills':event===2?l:isNaN(+l)?'Xcel '+l:'Level '+l)+'</option>').join('')+'</select></label>':'';
 const rows=skills.map((s,i)=>{
    if(s.event!==event)return '';
    if(current!=='all'&&event===1&&!s.levels.includes(current))return '';
    if(current!=='all'&&event===2&&!(current==='Twists'?s.twist:current==='Doubles'?s.turns===2||s.twist===720:current===(s.pass.includes('round')?'Backward':'Forward')))return '';
    let info=s===skill?'Selected':event===1?s.low?'Low bar':s.advanced?'Advanced':'High bar':s.twist?s.twist+'°':s.tuck||s.advanced?'Advanced':'›';
    return '<button class="choice" data-id="'+i+'" aria-pressed="'+(s===skill)+'"><span>'+s.name+'</span><small>'+info+'</small></button>'
 }).join('');
 const intro=event===1?'Practice groups show progressions. Check competition eligibility with your coach.':event===2?'RO means round-off. BHS means back handspring. Advanced passes are coach previews.':'Choose an entry and finish.';
 openSheet('Choose a skill',(station===null?'<div class="group">'+tabs+'</div>':'')+filter+'<p class="subtle">'+intro+'</p>'+rows);
 $('content').querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>choose(+b.dataset.id));
 $('content').querySelectorAll('[data-group-event]').forEach(b=>b.onclick=()=>picker(+b.dataset.groupEvent));
 if($('filter'))$('filter').onchange=e=>{if(event===1)barFilter=e.target.value;else floorFilter=e.target.value;picker(event)}
}
function select(label,k,opts){
 return '<label class="line">'+label+'<select id="set-'+k+'">'+opts.map(([v,n])=>'<option value="'+v+'" '+(v===prefs[k]?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'
}
function hasGiants(){return skill.event===1&&game.path.some(seg=>seg.key==='giant')}
function settings(){
 const onoff=[[false,'Off'],[true,'On']],lr=[[-1,left],[1,right]],ev=skill.event;
 let specific=select('Athlete view','side',[[0,'Left side'],[1,'Right side'],[2,'Rear ¾'],[3,'Front ¾'],[4,'Off']]);
 if(ev===0&&skill.turn&&!skill.ro)specific+=select('Entry turn','entry',lr);
 if(ev===0&&skill.i>=1&&skill.i<=3)specific+=select('Half-on hands','grip',[[0,'Toward runway'],[1,'Sideways 90°'],[2,'One sideways']]);
 if(skill.ro||skill.pass?.includes('round'))specific+=select('Round-off side','entry',lr);
 if(skill.twist||skill.plan==='gienger')specific+=select(skill.plan==='gienger'?'Gienger turn':'Twist direction','dir',lr);
 if(skill.plan==='gienger')specific+=select('Guided catch','catchSec',[[1.5,'1.5 seconds'],[2.5,'2.5 seconds'],[4,'4 seconds']]);
 if(hasGiants())specific+=select('Giants','giantFlow',[[false,'Pause at cues'],[true,'Keep swinging']])+
 '<p>Keep swinging lets you tap once at each low point. The wrists roll automatically. Releases and catches still need your input.</p>';
 if(ev===1&&swingPlans.includes(skill.plan))specific+=select('Leg shape','shapeControl',[['Auto','Automatic'],['Manual','Thumb control']])+
 '<p>With thumb control, hold high for hollow or low for arch. Let go for straight. Use the rest of the scene for the cues. Arrow keys ↑ and ↓ also work.</p>';
 if(ev===1||ev===2)specific+=select('Hold time','holdMs',[[140,'Brief · 0.14 s'],[230,'Normal · 0.23 s'],[400,'Long · 0.4 s']]);
 specific+=select('Gesture distance','reach',[[.7,'Small'],[1,'Standard'],[1.35,'Longer']]);
 openSheet('Practice settings','<div class="preferences"><h3>'+names[ev]+' · '+skill.name+'</h3>'+specific+
 '<h3>Practice</h3>'+select('Practice','mode',['Guided','Timed','Continuous'].map(v=>[v,v]))+
 select('Input','input',[['Gestures','Gestures'],['Buttons','Buttons']])+
 select('POV','stable',[[false,'Body rotation'],[true,'Steadier view']])+
 select('Graphics','quality',[['Auto','Standard'],['Low','Lower resolution']])+
 select('View width','framing',[[.6,'0.6× · Widest'],[.8,'0.8× · Wide'],[1,'1× · Original']])+
 select('Timed window','window',[3,5,7,10].map(n=>[n,n+' seconds']))+
 select('Learning tips','tips',onoff)+select('Audio cues','sound',onoff)+
 '<p>Body rotation follows the athlete through inversions. Choose Steadier view to reduce rotation. Stay still and stop if uncomfortable.</p></div><button class="primary full" id="save">Apply settings</button>');
 $('save').onclick=()=>{
    for(let k in defaults){
      let control=$('set-'+k);if(!control)continue;
      let val=control.value;prefs[k]=typeof defaults[k]==='number'?+val:typeof defaults[k]==='boolean'?val==='true':val
    }
    save();start();tone()
 }
}
function focusPoint(){
 if(skill.event===0)return skill.ro?'Find the hand mat first, then watch for the separate table contact.':skill.twist?'Watch the hands leave the table before the twist begins.':'Compare the approach, hand support and landing direction.';
 if(skill.event===2)return skill.turns===2?'Count two rotations during one flight. Watch the shape open before landing.':skill.twist?'Watch the takeoff, the wrap and the return of the mat.':'Follow the order of hand and foot contacts into the finish.';
 return ({
   cast:'Follow the shoulder shift. Compare the heel line with the dashed horizontal guide.',
   handstand:'Watch the heels rise above the rail and the shoulders come back over the hands.',
   kip:'Watch the glide reverse before the feet approach the low bar.',
   long:'Watch the feet rise as the swing returns to the high bar.',
   hip:'Follow the return from the cast and the close path of the hips around the bar.',
   hips:'Notice the return to support between the two circles.',
   clear:'Compare the hip clearance with a back hip circle and watch the opening angle.',
   free:'Track the gap between the hips and the bar through the opening to handstand.',
   tap:'Find the bottom of the swing and the point where travel reverses.',
   giant:'The swing accelerates under the rail. Watch the wrists roll over on the rise.',
   pair:'Look for a continuous grip through the shared handstand.',
   gienger:'Watch for the same high bar after the half turn. Both rings must be caught in time.',
   tuckOut:'Watch the release, knee bend and opening before landing.',
   layOut:'Compare the extended shape with a tucked flyaway.',
   connected:'Follow the cast through handstand. Find the separate release swing after the giant.',
   fullOut:'Watch for the release before the wrap and the mat as the arms reopen.',
   doubleOut:'Count two backward rotations after the hands leave the bar.'
 })[skill.plan]
}
function help(){
 const eventTip=[
   'At the judge’s signal, swipe up to salute. Alternate left and right to run. Draw a loop when the hurdle cue appears.',
   'Follow the hands on the rail. Try the cue as the swing reaches its mark. For a release, hold then lift. For a catch, tap when the rail comes back within reach.',
   'Follow each contact through the pass. Alternate sides on a running entry. On the landing cue, tap to reach forward as the mat approaches.'
 ][skill.event];
 openSheet('Try '+names[skill.event],'<h3>'+skill.name+'</h3><p>'+eventTip+'</p><p>Practice anywhere in the practice area. A check confirms each action. Use buttons or Space for single-input practice.</p><button class="primary full" id="coach">Try an untimed guided rep</button><button class="soft full" id="learn">Watch the POV demo</button>');
 $('learn').onclick=()=>launch('watch');
 $('coach').onclick=()=>{start();launch('play',true)}
}
// Start the demonstration just before the relevant action. Let the gymnast
// try the same connection without hunting for the marker on a small display.
function focusCue(g){
 if(g.lastMissed!==undefined)return g.lastMissed;
 if(g.kind==='play'||g.watch){
   if(g.action)return g.index;
   for(let i=g.index-1;i>=0;i--)if(g.path[i].action)return i;
 }
 if(g.from)return g.from;
 let at;
 if(skill.event===1){
   at=g.path.findIndex(p=>p.action==='release');
   if(at<0)at=g.path.findIndex(p=>p.action==='shift'||p.action==='pull'||p.action==='cast'||p.action==='returnGrip')
 }else if(skill.event===2){
   at=g.path.findIndex(p=>p.action==='wrap'||p.action==='hold');
   if(at<0)at=g.path.map(p=>p.action).lastIndexOf('lift');
 }else at=g.path.findIndex(p=>p.action==='plant');
 return at>=0?at:g.path.findIndex(p=>p.action==='stick')
}
function cueFocus(seg){
 const a=seg.action;
 if(skill.event===1){
   if(a==='release')return skill.plan==='gienger'?'Find the same high bar after the half turn.':'Watch the hands leave the bar before the landing opens.';
   if(a==='catch')return 'Find the high bar again as the hands open to catch.';
   if(a==='shift')return 'Watch the hands stay on the bar through the grip shift.';
   if(a==='lift'&&seg.key!=='kip')return 'Mark the bottom of the swing as the bar passes overhead.';
   if(a==='returnGrip')return 'Watch where the forward swing changes direction.'
 }
 if(skill.event===2){
   if(a==='plant')return 'Find the hand contact. Follow the feet back to the floor.';
   if(a==='lift')return seg.key==='punch'?'Spot the two-foot takeoff before the tuck.':'Watch the feet return together before the next takeoff.';
   if(a==='wrap')return 'Watch for the wrap after takeoff and the opening before the feet land.';
   if(a==='stick')return 'Spot the mat and the arms coming forward to land.'
 }
 return focusPoint()
}
function watchCue(index){
 const at=game.path.slice(0,index).reduce((sum,seg)=>sum+seg.seconds,0);
 const instruction=cueFocus(game.path[index]);
 start('watch');
 game.focusIndex=index;
 game.focusInstruction=instruction;
 game.seek(Math.max(0,at-.55));
 game.rate=.5;
 update(true)
}
function drill(){
 const focus=focusCue(game);
 const recommended=game.path[focus];
 const nameAt=i=>game.path[i].name==='Snap down'?game.path[i-2].name+' · Snap down':game.path[i].name;
 const review=recommended&&!vaultDemo?'<div class="cue-focus"><small>'+(game.lastMissed===focus?'Last missed cue':'Focus on this cue')+'</small><h3>'+nameAt(focus)+'</h3><p>'+cueFocus(recommended)+'</p><button id="watchCue" class="soft full">Watch at half speed</button><button id="tryCue" class="primary full">Try this cue</button></div>':'';
 const picks=game.path.map((seg,i)=>{
   if(!seg.action)return '';
   const name=nameAt(i);
   const copy=seg.action==='lift'&&skill.event===2?(seg.key==='punch'?'Two-foot punch':'Two-foot rebound'):
     seg.action==='lift'&&seg.key==='kip'?'Lift feet toward the rail':
     seg.action==='plant'&&skill.twist&&skill.event===0?'Contact, block and wrap':
     seg.action==='release'?(skill.plan==='gienger'?'Release and catch':'Release to flyaway'):
     seg.key==='giant'&&seg.action==='lift'?'Mark the bottom of the swing':
     seg.action==='line'?'Hold the marks still':
     seg.action==='press'&&['hip','kip'].includes(seg.key)?'Press to front support':prompts[seg.action][0];
   return '<button class="choice" data-start="'+i+'"><span>'+name+'</span><small>'+copy+'</small></button>'
 }).join('');
 openSheet('Practice from a cue',review+'<p>'+skill.name+' · Pick a starting point and continue to the finish.</p>'+picks+'<button id="exit" class="soft full">Exit to start</button>');
 if(review){
   $('watchCue').onclick=()=>watchCue(focus);
   $('tryCue').onclick=()=>start('play',focus,true)
 }
 $('content').querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>start('play',+b.dataset.start,true));
 $('exit').onclick=()=>start()
}
$('drill').onclick=drill;
const act=$('action'),other=$('secondary');
function buttons(a,fn,b,fn2){act.hidden=!a;act.textContent=a||'';act.onclick=fn||null;other.hidden=!b;other.textContent=b||'';other.onclick=fn2||null;$('actions').hidden=!a&&!b}
function prompt(){
 let a=game.action,touch=pointer==='touch',both=touch?'both fingers':'the mouse',label=prompts[a]?.[0]||game.seg.name;
 let detail=prompts[a]?.[1]||'Follow the view through the movement.';
 if(a==='run'){label=skill.event===2?'Start your pass':'Build speed';detail=touch?'Tap left, right, left, right.':'Alternate left and right mouse clicks.'}
 if(a==='circle'){label=skill.ro||skill.pass?.[0]==='round'?'Circle into the round-off':'Circle into the hurdle';detail=touch?'Trace a circle on each side at the same time.':'Hold the mouse button and draw one circle.'}
 if(game.seg.board&&a==='plant')label='Hands on the round-off mat';
 if(game.seg.board&&a==='block')label='Push from the hand mat';
 if(skill.ro&&game.seg.key==='entry')label='Place both hands on the table';
 if(a==='plant')detail=touch?'Touch both prints. Keep your fingers there for the push.':'Press and hold on either handprint.';
 if(a==='block')detail=touch?'Push both fingers up from the handprints.':'Drag up from either handprint.';
 if(a==='salute'||a==='stick'||a==='catch')detail=touch?(a==='stick'?'Tap both circles now or before landing.':'Tap both marked hands together.'):'Click either hand to move both arms.';
 if(a==='wrap'){label='Wrap '+dname(prefs.dir).toLowerCase();detail=touch?'Slide both hands '+dname(prefs.dir).toLowerCase()+' and slightly inward.':'Drag '+dname(prefs.dir).toLowerCase()+'.'}
 if(a==='lift')label=skill.event===1?'Lift through the swing':game.seg.key==='punch'?'Punch from both feet':'Rebound from both feet';
 if(a==='close')label=game.seg.key==='pike'?'Fold into the pike':'Close into the tuck';
 if(a==='line'||a==='hold'){
    label=a==='hold'?(game.seg.key==='pike'?'Keep the pike':'Keep the tuck'):
       skill.event!==1||game.seg.key==='dismount'?'Hold the layout':
       game.seg.key==='tap'?'Finish the forward swing':game.seg.key==='cast'&&game.seg.to===90?'Steady the cast':game.seg.key==='hip'?'Open from the circle':'Steady the handstand';
    detail=touch?'Hold both marks still until the rings fill.':'Hold either mark until the ring fills.'
 }
 if(a==='press'){
   if(game.seg.key==='kip'||game.seg.key==='hip')label='Press to front support';
   detail=touch?'Swipe both fingers down together.':'Drag down to press.'
 }
 if(a==='pull'){
   label=game.seg.key==='kip'?'Draw the rail toward the hips':'Circle around the rail';
   detail=touch?'Pull both marks down toward you.':'Drag down toward you.'
 }
 if(a==='cast'||a==='lift'){
    if(a==='lift'&&game.seg.key==='kip')label='Lift feet toward the rail';
    if(a==='cast')label='Lift into the cast';
    detail=touch?'Sweep both fingers up together.':'Drag up in one sweep.'
 }
 if(a==='close')detail=touch?'Slide both marks inward together.':'Drag toward the center.';
 if(a==='load'||a==='settle'||a==='cast'){
   const up=a==='cast';
   label=a==='load'?'Shift shoulders over the bar':up?(game.seg.to===90?'Drive heels to horizontal':'Drive heels to handstand'):'Control the return';
   detail=touch?(up?'Slide both grips up. Watch the hip line rise.':a==='load'?'Start on both grips and draw down a little.':'Slide both grips down smoothly to front support.'):
     (up?'Drag a grip up to lift the legs.':a==='load'?'Drag a grip down to shift the shoulders forward.':'Drag a grip down to return the hips to the bar.')
 }
 if(a==='shift'){
    label='Roll the wrists over the bar';
    detail=touch?'Brush both grips up. Keep the bar in both hands.':'Drag a grip up. The hands stay on the bar.'
 }
 if(a==='returnGrip')detail=touch?'Sweep both fingers down to reverse the swing.':'Drag down to reverse the swing.';
 if(a==='punch')detail=touch?'Sweep both fingers up as the feet meet the board.':'Drag up as the feet meet the board.';
 if(a==='lift'&&game.seg.key==='giant')label='Tap through the bottom';
 if(skill.event===1&&['press','lift','pull','returnGrip'].includes(a)){
   const direction=a==='lift'?'up':'down';
   detail=touch?'Sweep '+direction+' from both grip marks.':'Drag '+direction+' from either grip mark.'
 }
 if(game.railBeat){
   label=a==='press'?'Take the rail':a==='lift'?'Mark the tap':'Mark the return';
   const when=a==='lift'?'at the bottom':a==='press'?'to start the swing':'as the swing reverses';
   detail=(touch?'Tap both grips ':'Click either grip ')+when+'.'
 }
 if(a==='catch'){label='Catch the high bar';detail='Touch both rings on the bar before they close.'}
 if(a==='release'){
    label=releaseReady?'Let go now':'Prepare to release';
    detail=touch?'Touch both grip marks, then lift both fingers.':'Press either grip mark, then release the mouse.'
 }
 if(a==='catch'&&!touch)detail='Click either ring on the rail before it closes.';
 if(a==='judge')detail='Choose the left or right judge. The view turns only after your choice.';
 const tool=touch?'two fingers':'the mouse';
 if(a==='salute')detail='Swipe up with '+tool+' anywhere in the practice area.';
 if(game.railBeat)detail=prefs.shapeControl==='Manual'?'Tap beside the slider. Up for hollow, down for arch.':'Tap anywhere in the practice area when the swing cue appears.';
 if(a==='catch')detail='Tap anywhere as both hands meet the high bar.';
 if(a==='stick')detail='Tap anywhere to reach forward and land.';
 if(a==='release')detail=releaseReady?'Let go now.':touch?'Hold one finger on each side, then lift both.':'Hold the mouse button, then let go.';
 if(a==='shift')detail=touch?'Brush up on both sides to mark the shift.':'Drag up to mark the shift. Both hands stay on the rail.';
 if(a==='lift'&&skill.event===2)label=game.seg.key==='punch'?'Mark the two-foot punch':'Rebound into the next skill';
 if(a==='plant')detail='Hold '+tool+' anywhere in the practice area to place both virtual hands.';
 if(a==='block')detail='Keep contact and swipe up to block.';
 if(a==='block'&&!skill.event&&skill.twist){
    const side=dname(prefs.dir).toLowerCase();
    detail=touch?'Push up, then slide '+side+' and slightly together.':'Drag up, then '+side+' without lifting.'
 }
 if(a==='line'||a==='hold')detail='Hold '+tool+' still anywhere in the practice area.';
 if(game.manual||['pull','press','returnGrip','shift','cast'].includes(a)&&!game.railBeat)detail=detail.replace(/both grip marks|the grips|both marks|either grip mark|a grip|the grip marks/gi,'the scene');
 if(prefs.input==='Buttons'&&a!=='judge')detail=game.manual?'Buttons move the cast for you. Choose Gestures to guide it.':a==='catch'?'Press Catch the high bar before the rings close.':'Press the action button or Space.';
 return [label,detail]
}
function ui(){
 let g=game,k=g.kind,seg=g.seg,a=g.action,available=g.available;
 let tag=names[skill.event]+'  /  '+prefs.mode+'  /  '+(prefs.stable?'Steady POV':'Body POV'),cue='',hint='';
 $('pause').disabled=!['play','watch'].includes(k);$('pause').setAttribute('aria-label',g.paused?'Resume':'Pause');
 $('pause').innerHTML=g.paused?'▶':'<svg viewBox="0 0 24 24"><path d="M9 5V19M15 5V19" stroke-width="3.5"/></svg>';
 $('transport').hidden=!g.watch;$('cueTools').hidden=k!=='play'||g.paused;
 $('useButtons').textContent=prefs.input==='Buttons'?'Use gestures':'Use buttons';
 if(k==='ready'){
   cue=skill.event===1?(skill.low?'Start at the low bar':'Start at the high bar'):skill.event===2?'Ready for your pass?':'Ready on the runway?';
   hint=(prefs.stable?'Reduced rotation. ':'Includes inversions. ')+'Stay still. '+(offline?'Ready offline.':'Open settings for comfort options.');
   if(prefs.tips)hint=focusPoint()+(offline?' Ready offline.':'');
   if(hasGiants()&&prefs.giantFlow)hint='Keep swinging · Tap once at each low point.'+(offline?' Ready offline.':'');
   buttons('Start rep',()=>{tone();launch('play')},'▶ Watch demo',()=>launch('watch'))
 }else if(g.watch){
   tag=names[skill.event]+'  /  First-person demo';cue=replayCue(g);
   hint=g.paused?'Drag the timeline or step through one frame at a time.':'Follow the movement from the athlete’s eyes.';
   if(g.focusIndex!==undefined)hint=g.focusInstruction;
   buttons(vaultDemo?'Back to Vault':g.focusIndex!==undefined?'Try this cue':'Practice',()=>vaultDemo?location.assign('../#'+skills.indexOf(skill)):start('play',g.focusIndex??0,g.focusIndex!==undefined),'Choose skill',()=>picker());$('toggle').textContent=g.paused?'Play':'Pause';$('rate').textContent=g.rate+'×'
 }else if(g.paused){
   cue='Practice paused';hint='Resume or retry this checkpoint. Use the skill menu to exit.';
   buttons('Resume',resume,'Retry checkpoint',()=>{resume();retry()})
 }else if(k==='done'){
   tag=(g.from?'Drill complete':'Rep complete')+'  /  '+(g.assisted?'Button assisted':'Gestures');cue=skill.name;
   hint=g.accepted.length+' cues completed · '+g.misses+' retries'+(g.side?' · '+dname(g.side)+' judge':'');
   const caught=g.accepted.find(item=>item.action==='catch');
   if(caught)hint='Caught '+caught.age.toFixed(2)+' s into the window · '+g.misses+' retries';
   if(skill.plan==='cast'&&!g.from)hint='Support → horizontal → support · '+g.misses+' retries';
   if(g.flow&&g.rhythmSummary){
      const taps=g.rhythmSummary.split(' · ').map((mark,i)=>(i+1)+' '+mark.replace('Near bottom','Near'));
      hint=taps.join('  ·  ')+(caught?'  ·  Catch '+caught.age.toFixed(2)+' s':'')
   }
   buttons('Repeat',()=>start('play',g.from,g.byCue),'Replay',()=>start('watch'))
 }else if(k==='miss'){
   cue='Missed · '+seg.name;hint=g.problem+' '+prompt()[1];buttons('Retry checkpoint',retry,'Restart',()=>start('play'))
 }else{
   tag=seg.name+'  /  '+(g.index+1)+' of '+g.path.length;
   if(available){
      [cue,hint]=prompt();
      if(g.marking){cue='Mark the low point';hint=prefs.input==='Buttons'?'Press once as you pass under the bar.':'Tap once as you pass under the bar.'}
      if(a==='judge')buttons('Left judge',()=>assist(-1),'Right judge',()=>assist(1));
      else if(prefs.input==='Buttons')buttons(a==='run'?'Tap to run':cue,()=>assist());else buttons()
   }else{
      cue=g.commit?(a==='judge'?'Turning to your judge':'Both arms raised'):g.held?(a==='stick'?'Arms set · Landing':a==='catch'?'Grip set · Closing on rail':'Got it'):seg.name;
      hint=g.held?'Follow the movement.':a?'Next · '+prompt()[0]:'Watch the movement.';
      if(g.held&&g.railBeat)cue=a==='lift'?'Follow the rise':a==='press'?'Gripping the rail':'Return marked';
      if(g.held&&a==='shift')cue='Grip shifted';
      if(g.marking){
         cue=g.mark||'Watch for the bottom';hint=g.mark?'Follow the swing.':'Get ready to mark the low point.'
      }else if(g.flow&&seg.key==='giant'&&seg.action==='shift'){
         cue='Watch the wrists roll';hint='Both hands stay on the bar.'
      }else if(g.flow&&seg.key==='giant'&&a==='release'&&!g.held){
         cue='Get ready to release';hint='Wait for the release cue.'
      }
      if(g.held&&a==='block'){
         cue='Block registered';
         if(g.origin)hint='Now wrap '+dname(prefs.dir).toLowerCase()+(pointer==='touch'?' and slightly inward.':'.')
      }
      if(g.held&&a==='release')cue='Ready to release';
      if(g.held&&a==='catch')hint='Keep watching until both hands meet the rail.';
      if(g.held&&a==='stick')hint='Arms forward. Watch for foot contact.';
      if(seg.key==='hang'&&g.accepted.some(step=>step.action==='catch')){
         cue='Caught · Same high bar';hint='Both hands met the rail.'
      }
      if(a==='catch'&&!g.held){cue='Look for the high bar';hint='Wait for the two catch rings.'}
      if(seg.key==='salute'&&!g.commit)hint='Wait for the judge to raise an arm.';
      buttons()
   }
 }
 $('tag').textContent=tag;$('cue').textContent=cue;$('hint').textContent=hint
}
function setPads(){
 const g=game,a=g.action,closing=a==='catch'&&g.held,visible=closing||g.available&&(prefs.input==='Gestures'||a==='judge'||a==='catch');
 const w=stage.clientWidth,h=stage.clientHeight;
 if(!visible){if(zones.length||$('targets').children.length)$('targets').replaceChildren();zones=[];return}
 const followsRail=skill.event===1&&['giant','tap'].includes(g.seg.key)&&['press','lift','returnGrip','shift','release'].includes(a);
 const isAnchor=['plant','block','catch'].includes(a)||followsRail&&points.length===2&&points.every(([x,y,z])=>z>.1&&x>0&&x<w&&y>0&&y<h)||(['release','line','press','lift','cast','pull','load','settle','shift','returnGrip'].includes(a)&&skill.event===1&&g.seg.key!=='dismount'&&points.length===2&&points.every(([x,y,z])=>z>.1&&x>w*.1&&x<w*.9&&y>h*.21&&y<h*.84)),size=Math.min(98,Math.max(52,Math.min(h*.165,w*.185)));

 const radius=clamp(g.remaining/(g.window||1));
 zones=[-1,1].map((s,i)=>{
   let x=w*(.5+s*(w>800?.31:.272)),y=h*.72,d=size;
   if(isAnchor&&points[i]){
     [x,y]=points[i];d=Math.min(d,Math.max(46,Math.abs(points[1][0]-points[0][0])*.75));
     x=Math.max(d/2+5,Math.min(w-d/2-5,x));y=Math.max(d/2+3,Math.min(h-d/2-6,y))
   }else if(a==='circle'){y=h*(h<350&&w<420?.55:.62);d=Math.min(h*.40,w*.35,154)}
   if(closing)d*=.71;
   if(a==='stick')d*=.63+.37*(Number.isFinite(radius)?radius:1-(g.u-.64)*2.1);
   if(a==='judge')y=h*.61;
   if(a==='wrap'&&g.origin){
      const gap=(g.origin[1][0]-g.origin[0][0])*w;
      d=Math.min(d,Math.max(38,Math.abs(gap)*.78),w*.38,h*.38);
      const centre=(g.origin[0][0]+g.origin[1][0])*w/2, half=Math.max(d*.56,gap/2);
      const mid=Math.min(w-d/2-4-half,Math.max(half+d/2+4,centre));
      x=gap>0?Math.max(d/2+4,Math.min(w-d/2-4,mid+s*half)):Math.max(d/2+4,Math.min(w-d/2-4,centre));
      y=Math.min(h-d/2-5,Math.max(d/2+5,g.origin[i][1]*h))
   }
   return {x,y,d,sign:s,hit:Math.max(38,d*.75)}
 });
 if($('targets').children.length!==2)$('targets').innerHTML='<div></div><div></div>';
 zones.forEach((pt,i)=>{
    const node=$('targets').children[i],sign=pt.sign;
    const arrow=g.railBeat?'':({load:'↓',settle:'↓',shift:'↑',punch:'↑',returnGrip:'↓',circle:i?'↻':'↺',block:'↑',press:'↓',pull:'↓',cast:'↑',lift:'↑',wrap:prefs.dir===1?'→':'←',close:i?'←':'→',run:i?'R':'L',judge:i?'→':'←'})[a];
    const text=g.railBeat?(a==='press'?'Grip':a==='lift'?'Tap':'Turn'):a==='release'?(releaseReady?'Lift':'Touch'):a==='line'||a==='hold'?'Hold':a==='judge'?'Judge':a==='run'?'Tap':a==='circle'?'Circle':a==='stick'?'Set':a==='plant'?'':a==='catch'?(closing?'Set':'Catch'):a==='salute'?'Raise':'';
    const title=arrow?'<strong>'+arrow+'</strong>':glyph;
    const html=title+(text?'<span>'+text+'</span>':'');
    if(node.innerHTML!==html)node.innerHTML=html;
    node.hidden=!!(a==='wrap'&&g.origin&&g.origin[0][0]===g.origin[1][0]&&i);
    node.className='pad '+a+(i?' r':'')+(closing||hits[i]||a==='run'&&beat===i?' on':'');
    node.style.cssText='left:'+pt.x+'px;top:'+pt.y+'px;--d:'+pt.d+'px';
    if(a==='line'||a==='hold')node.style.setProperty('--held',Math.min(1,waitHold/prefs.holdMs)*360+'deg');
    if(a==='catch'||g.manual){
       node.style.setProperty('--held',(a==='catch'?radius:g.drive)*360+'deg');
       if(a==='catch')node.classList.toggle('urgent',!closing&&radius<.34)
    }
    if(a==='plant'&&points[i]){
       const yaw=points[i][3];
       node.firstElementChild.style.transform='rotate('+yaw+'deg) scaleX('+(i?-1:1)+')'
    }
 })
}
function learningTip(g){
 const k=g.seg.key,a=g.action;
 if(g.seg.board)return a==='plant'?'Hand mat first. The table comes after the springboard.':'The feet meet the board facing back down the runway.';
 if(a==='catch'||a==='release'||skill.event===2&&['plant','stick','wrap'].includes(a))return cueFocus(g.seg);
 if(a==='hold'&&skill.turns===2)return 'Watch for the second rotation before the body opens.';
 if(a==='lift'&&skill.event===2)return k==='punch'?'Both feet leave the floor together.':'The feet connect the two elements of this pass.';
 if(k==='kip')return ({lift:'The feet rise as the glide reverses.',pull:'Watch the legs approach the same rail.',press:'The kip finishes in front support.'})[a];
 if(k==='hip')return skill.plan==='clear'||skill.plan==='free'?'The hips stay clear of the rail.':'The hips stay close to the rail during the circle.';
 if(game.railBeat&&a==='lift')return 'The avatar changes shape through the bottom. Your tap marks that moment.';
 if(k==='tap'||k==='return')return 'The swing passes under the rail and reverses before handstand.';
 if(a==='shift')return 'The wrists move over the bar without a release.';
 if(k==='giant')return 'Both hands stay on the rail. The swing speeds up under the bar.';
 if(a==='line'&&skill.event===2)return 'The layout keeps an extended body shape.';
 if(a==='close')return k==='pike'?'The avatar folds at the hips with straight knees.':'The avatar bends at both hips and knees.';
 return prompts[a]?.[2]||''
}
function update(force=false){
 if(!engine)return;
 const g=game;if(document.documentElement.dataset.practice!==g.kind)document.documentElement.dataset.practice=g.kind;
 if(g.kind==='done'&&tutorial)finishLesson();
 const key=[g.kind,g.index,g.action,g.mark,g.paused,g.available,g.held,!!g.commit,pointer,g.rate,offline,g.watch?replayCue(g):''].join('/');
 if(key!==stamp||force){
   stamp=key;ui();dirty=true;
   if(g.available&&oldGate!==g.index){oldGate=g.index;tone()}
 }
 if(!dirty&&!force&&performance.now()>=messageUntil&&!pending)return;
 const v=g.frame(hits,shape);points=engine(v,skill,stage.clientWidth,stage.clientHeight,prefs.framing,prefs.quality);
 setPads();paintTrace();dirty=false;
 const a=g.action;
 $('timer').textContent=g.available&&a==='catch'?(Number.isFinite(g.remaining)?'Catch now  '+g.remaining.toFixed(1)+' s':'Catch now'):g.available&&g.manual?(a==='cast'?Math.round(v.angle)+'° / '+g.seg.to+'°':a==='load'?'Shift forward':Math.round(v.angle)+'° · Return to support'):g.available&&a==='circle'?(g.u<1?'Circle now  '+((1-g.u)*(prefs.mode==='Continuous'?1.55:2.8)).toFixed(1)+' s':'Circle to continue'):
 g.available&&a==='stick'&&g.u<1?'Set arms now':g.available&&Number.isFinite(g.remaining)?g.remaining.toFixed(1)+' s':'';
 if(performance.now()>messageUntil)pending='';
 $('note').textContent=pending||(prefs.tips&&g.available?learningTip(g):'');
 inset(v,g,prefs.side,zones);
 if(g.watch){$('seek').value=1000*g.progress/g.total;$('chapter').value=String(g.index);$('seek').setAttribute('aria-valuetext',g.seg.name+' · '+g.progress.toFixed(1)+' seconds')}
 Array.from($('progress').children).forEach((e,i)=>e.style.setProperty('--f',(i<g.index?100:i===g.index?100*g.u:0)+'%'))
}
function tick(now){
 const dt=Math.max(0,Math.min(.07,(now-lastFrame)/1000));lastFrame=now;
 if(!game.paused&&!game.over&&game.kind!=='ready'){
   let i=game.index,t=game.time,point=game.swingPoint;gripTick(dt);game.tick(dt);
   if(point>=0&&game.swingPoint!==point&&!game.marks.has(point))tell('No tap · Keep watching',620);
   if(i!==game.index&&!(point>=0&&point===game.swingPoint)){
     if(game.manual&&touches.size){
       hits=[false,false];stamp='';dirty=true;
       touches.forEach(q=>{q.a=game.action;q.sx=q.x;q.sy=q.y;q.dx=q.dy=0})
     }else if(game.action==='wrap'&&game.origin){
       hits=[false,false];stamp='';dirty=true;
       touches.forEach(q=>{q.a='wrap';q.sx=q.wrapX??q.x;q.sy=q.wrapY??q.y;q.dx=q.x-q.sx;q.dy=q.y-q.sy});
       const distance=prefs.reach*Math.min(32,Math.max(13,stage.clientHeight*.047));
       const wrappedNow=wrapInFlight||wrapped([...touches.values()],distance);
       wrapInFlight=false;
       if(wrappedNow&&game.accept('wrap')){confirmCue('Wrap');clean()}
     }else clean()
   }
   placeHeld();
   dirty||=t!==game.time||game.available&&(Number.isFinite(game.window)||game.action==='circle')||!!game.commit;
 }
 drawLever(dt);update();requestAnimationFrame(tick)
}

function local(e){
 const r=stage.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]
}
function down(e){
 if(e.target.closest('#bodyShape,button,input,select,a,dialog,#transport,[role="button"]')||!game.active||touches.has(e.pointerId))return;
 const mouse=e.pointerType==='mouse',a=game.action;
 if(mouse&&e.button!==0&&!(e.button===2&&a==='run'))return;
 e.preventDefault();pointer=mouse?'mouse':'touch';dirty=true;
 const approach=a==='plant'&&game.u>=.72&&!game.held&&!game.commit;
 if(!game.available&&!approach){if(!game.held&&!game.commit)tell('Wait for the cue',620);return}
 if(prefs.input==='Buttons'&&a!=='judge')return;
 const [x,y]=local(e),side=x>=stage.clientWidth/2?1:0;
 let idx=side;
 if(mouse&&a==='run')idx=e.button===2?1:0;
 if(a==='run'||a==='judge'){
   if(touches.size){for(const t of touches.values())t.cancelled=true;return}
 }else{
   if(touches.size>=2)return;
   if([...touches.values()].some(t=>t.idx===idx))return
 }
 stage.setPointerCapture(e.pointerId);
 const touch={x,y,sx:x,sy:y,idx,mouse,a,turn:0,length:0,trace:[[x,y]],dx:0,dy:0,began:performance.now()};
 touches.set(e.pointerId,touch);
 if(['hold','line','plant','release'].includes(a)){
    hits[idx]=true;if(mouse)hits=[true,true];
    if(a==='release'){releaseReady=hits.every(Boolean);stamp='';return}
    if(a==='plant')placeHeld();
 }
}
function placeHeld(){
 if(game.action!=='plant'||!game.available||!hits.every(Boolean)||!touches.size)return;
 if(!game.accept('plant'))return;
 confirmCue('Hands placed · Push up');
 touches.forEach(q=>{q.a='block';q.sx=q.x;q.sy=q.y;q.dx=q.dy=0});
 hits=[false,false];stamp='';dirty=true;
}
function wrapped(arr,threshold){
 if(!arr.length)return false;
 if(arr.length===1)return arr[0].mouse&&arr[0].dx*prefs.dir>threshold;
 const l=arr.find(q=>q.idx===0),r=arr.find(q=>q.idx===1);
 return l&&r&&Math.hypot(l.dx,l.dy)>4&&Math.hypot(r.dx,r.dy)>4&&
   (l.dx+r.dx)*prefs.dir>threshold*.52&&l.dx-r.dx>Math.min(9,threshold*.36);
}
function trace(q,x,y){
 const dx=x-q.x,dy=y-q.y,d=Math.hypot(dx,dy);if(d<1.5)return;
 q.x=x;q.y=y;q.dx=x-q.sx;q.dy=y-q.sy;
 q.length+=d;q.trace.push([x,y]);if(q.trace.length>160)q.trace.shift();
 let angle=Math.atan2(dy,dx);
 if(q.angle!==undefined)q.turn+=Math.atan2(Math.sin(angle-q.angle),Math.cos(angle-q.angle));q.angle=angle;
}
function move(e){
 let q=touches.get(e.pointerId);if(!q)return;
 if(!game.available||q.a!==game.action){
   if(q.a==='block'&&game.origin&&game.action==='block'&&game.held){
     // The lift is complete. Only a distinct second motion by the same hands
     // can queue the wrap during the last frames of the block animation.
     [q.x,q.y]=local(e);q.dx=q.x-q.wrapX;q.dy=q.y-q.wrapY;
     const threshold=prefs.reach*Math.min(32,Math.max(13,stage.clientHeight*.047));
     if(!wrapInFlight&&wrapped([...touches.values()],threshold)){
       wrapInFlight=true;confirmCue('Block + wrap')
     }
   }else if(q.a==='plant'||game.manual)[q.x,q.y]=local(e);
   return
 }
 e.preventDefault();trace(q,...local(e));
 let a=q.a,threshold=prefs.reach*Math.min(32,Math.max(13,stage.clientHeight*.047)),arr=[...touches.values()];
 if(game.manual){
    const travel=Math.min(95,Math.max(38,Math.min(stage.clientHeight,stage.clientWidth)*.20))*prefs.reach*(a==='load'?.48:1);
    game.drive=arr.length===2||q.mouse?clamp(Math.min(...arr.map(p=>(p.y-p.sy)*(a==='cast'?-1:1)/travel))):0;
    dirty=true;
    if(game.drive>=1&&game.accept(a)){hits=[true,true];stamp=''}
    return
 }
 for(let p of arr){
    let dx=p.dx,dy=p.dy,side=p.idx===0?-1:1,ok=false;
    if(a==='circle'){
       const xs=p.trace.map(v=>v[0]),ys=p.trace.map(v=>v[1]),min=Math.min(28,stage.clientWidth*.047);
       const width=Math.max(...xs)-Math.min(...xs),height=Math.max(...ys)-Math.min(...ys);
       // A diagonal scrub can turn sharply too. Require a loop with enclosed area.
       let area=0;
       for(let n=1;n<p.trace.length;n++){
         const [x0,y0]=p.trace[n-1],[x1,y1]=p.trace[n];
         area+=(x0-p.sx)*(y1-p.sy)-(x1-p.sx)*(y0-p.sy)
       }
       ok=width>min&&height>min&&p.length>min*3&&Math.abs(p.turn)>3.75&&Math.abs(area)>.76*width*height;
    }else if(a==='salute')ok=dy<-threshold*.72&&Math.abs(dx)<-dy*1.4;
    else if(a==='shift')ok=dy<-Math.max(7,threshold*.48)&&Math.abs(dx)<Math.abs(dy)*2;
    else if(a==='block'||a==='lift'||a==='punch')ok=dy<-threshold*.72;
    else if(a==='pull'||a==='press'||a==='returnGrip')ok=dy>threshold;
    else if(a==='close')ok=-dx*side>threshold*.64;
    else if((a==='line'||a==='hold'||a==='release')&&Math.hypot(dx,dy)>Math.max(24,threshold)){
      clean();tell('Keep contact steady and try again.');return
    }
    else if(a==='wrap'){
       ok=wrapped(arr,threshold);
    }
    if(ok){hits[p.idx]=true;if(p.mouse)hits=[true,true]}
 }
 if(game.railBeat||['line','hold','release','run','judge','catch','stick'].includes(a)){dirty=true;return}
 if(hits.every(Boolean)&&game.accept(a)){
    confirmCue(game.seg.name==='Judge signal'?'Salute accepted':({circle:'Hurdle',block:'Block',wrap:'Wrap',salute:'Salute accepted',shift:'Grip shifted'})[a]||'Cue accepted');
    if(a==='circle'){finishedTrace=arr;traceUntil=performance.now()+220}
    if(a==='block'&&skill.event===0&&skill.twist){
       arr.sort((a,b)=>a.idx-b.idx);
       arr.forEach(p=>{p.wrapX=p.x;p.wrapY=p.y;p.dx=p.dy=0});
       game.origin=arr.map(p=>[p.x/stage.clientWidth,p.y/stage.clientHeight]);
       if(game.origin.length===1)game.origin.push([...game.origin[0]]);
       hits=[false,false];stamp=''
    }else clean()
 }
 dirty=true
}
function up(e){
 const q=touches.get(e.pointerId);if(!q)return;
 move(e);
 if(!touches.has(e.pointerId))return;
 const a=q.a;
 if(a==='run'||a==='judge'||game.railBeat||a==='catch'||a==='stick'){
   const moved=Math.hypot(q.x-q.sx,q.y-q.sy)>22;
   const isTap=!moved&&!q.cancelled&&performance.now()-q.began<650&&game.available&&a===game.action;
   touches.delete(e.pointerId);
   if(!isTap){hits=[false,false];return}
   if(a==='run'){
      if(game.beat(q.idx?1:-1)){beat=q.idx;confirmCue(q.idx?'Right':'Left')}else tell('Alternate sides',650)
   }else if(a==='judge'){
      if(game.accept(a,false,q.idx?1:-1)){clean();confirmCue(q.idx?'Right judge':'Left judge')}
   }else{
      const swing=a==='lift'&&game.railBeat?(Math.abs(game.frame().angle)<=12?'Near bottom':'Before bottom'):a==='press'?'On the rail':'Swing marked';
      if(game.accept(a)){clean();confirmCue(game.mark||(a==='catch'?'Grip set':a==='stick'?'Landing set':swing))}
   }
   dirty=true;return
 }
 touches.delete(e.pointerId);hits[q.idx]=false;waitHold=0;dirty=true;
 if(game.manual&&!game.held){game.drive=0;if(!touches.size)tell('Start a fresh stroke in the scene.',700)}
 if(a==='release'&&releaseReady&&game.available){
   if(!touches.size){if(game.accept('release'))confirmCue('Released');clean()}else releaseAt=game.age
 }else if(q.mouse)hits=[false,false];
 if(!touches.size&&game.available&&a==='circle')tell(q.mouse?'Draw a complete loop.':'Draw a loop with each finger.',900)
}
stage.oncontextmenu=e=>e.preventDefault();
stage.addEventListener('pointerdown',down);stage.addEventListener('pointermove',move);
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',e=>{if(touches.has(e.pointerId)){clean();if(game.active)pause()}});
stage.addEventListener('lostpointercapture',e=>{if(touches.has(e.pointerId)){touches.delete(e.pointerId);clean()}});
window.addEventListener('keydown',e=>{
 if(!engine)return;
 if(document.querySelector('dialog[open]')||e.repeat||e.target.closest?.('input,select,textarea')||(e.target.closest?.('button')&&[' ','Enter'].includes(e.key)))return;
 const key=e.key.toLowerCase();
 if([' ','arrowleft','arrowright','p','r','escape'].includes(key))e.preventDefault();else return;
 if(key==='p'||key==='escape'){game.paused?resume():pause();return}
 if(key==='r'){start('play');return}
 if(key===' '){
    if(game.watch){$('toggle').click();return}
    if(game.paused){resume();return}
    if(game.kind==='ready'||game.kind==='done'){launch('play');return}
    if(game.kind==='miss'){retry();return}
    if(game.action==='judge'){tell('Choose ← or →');return}
    if(game.available)assist();else if(!game.held)tell('Wait for the cue',650);return
 }
 let d=key==='arrowleft'?-1:1;
 if(game.available&&game.action==='judge')assist(d);
 else if(game.available&&game.action==='run')game.beat(d);
 else if(game.watch){game.paused=true;game.seek(game.progress+d/60);update(true)}
});
$('info').onclick=help;$('home').onclick=$('pick').onclick=()=>picker();$('settings').onclick=settings;
$('close').onclick=()=>dialog.close();$('reset').onclick=()=>start(game.kind==='ready'?'ready':game.watch?'watch':'play');
$('pause').onclick=()=>game.paused?resume():pause();
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.event;
  if(i===skill.event)picker(i);else choose(skills.findIndex(s=>s.event===i))
});
$('toggle').onclick=()=>{if(game.progress>=game.total-.0001)game.seek(0);game.paused?resume():pause()};
$('rate').onclick=()=>{game.rate=game.rate===1?.25:game.rate===.25?.5:1;update(true)};
$('useButtons').onclick=()=>{clean();prefs.input=prefs.input==='Buttons'?'Gestures':'Buttons';save();update(true)};
$('retryCue').onclick=retry;
$('chapter').onchange=e=>{game.paused=true;game.seek(Number(e.target.selectedOptions[0].dataset.start)+.00001);update(true)};
$('seek').oninput=e=>{game.paused=true;game.seek(game.total*+e.target.value/1000);update(true)};
for(let k of ['back','next'])$(k).onclick=()=>{game.paused=true;game.seek(game.progress+(k==='back'?-1:1)/60);update(true)};
window.addEventListener('blur',pause);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('pagehide',pause);
let width=0;
new ResizeObserver(()=>{
 if(width&&Math.abs(stage.clientWidth-width)>5&&(touches.size||wrapInFlight))pause();
 width=stage.clientWidth;update(true)
}).observe(stage);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();pause();tell('Graphics paused. Waiting for the scene to reload.',60000)});
canvas.addEventListener('webglcontextrestored',async()=>{engine=await makeGym(canvas);pending='';update(true)});
async function init(){
 try{
    engine=await makeGym(canvas);
    skill=skills[lessonNumber()];$('action').disabled=false;start(vaultDemo?'watch':'ready');requestAnimationFrame(tick)
 }catch(e){$('action').disabled=false;$('cue').textContent='The scene could not open';$('hint').textContent=e.message;buttons('Try again',()=>location.reload());return}
 if(!vaultDemo)prepareOffline()
}
async function prepareOffline(){
 if(!('serviceWorker' in navigator))return;
 const url=new URL('sw.js',location.href);const api=navigator.serviceWorker;
 async function verify(){
   const worker=api.controller;
   if(!worker||new URL(worker.scriptURL).pathname!==url.pathname){offline=false;return}
   const channel=new MessageChannel();
   const answer=await new Promise(resolve=>{
     const timer=setTimeout(()=>{channel.port1.close();resolve(false)},4200);
     channel.port1.onmessage=e=>{clearTimeout(timer);channel.port1.close();resolve(e.data==='20261218-2')};
     worker.postMessage('practice-ready',[channel.port2]);
   });
   offline=!!answer;update(true);
 }
 api.addEventListener('controllerchange',verify);
 try{await api.register(url,{scope:'./',updateViaCache:'none'});await api.ready;await verify()}
 catch{offline=false;tell('Offline copy incomplete. Reopen online once.',3000)}
}

init();

// Keep the rehearsal paused while the user shares or installs the tool.
for (const control of document.querySelectorAll('[data-share-tool],[data-tool-install]')) {
 control.addEventListener('click',pause);
}
