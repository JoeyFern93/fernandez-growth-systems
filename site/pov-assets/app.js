import {profile} from './profile.js';
import {makeGym} from './gym.js';
import {skills,sequence,names,pose,clamp,programs} from './motion.js';
import {Practice} from './practice.js';
const $=id=>document.getElementById(id),stage=$('stage'),canvas=$('gym'),dialog=$('sheet');
const station=location.pathname.split('/')[1]==='bars'?1:2;
const first=skills.findIndex(s=>s.event===station);
const defaults={mode:'Guided',input:'Gestures',window:5,entry:1,dir:1,grip:0,stable:false,framing:.8,tips:false,sound:false,holdMs:230,reach:1,catchSec:2.5,side:0};
const individual=['entry','dir','grip','reach','holdMs','catchSec','side'];
function read(key){try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}}
const original=read('solo-pov-'+station+'-1'),common=read('solo-pov-'+station+'-2');
let prefs={...defaults,...original,...common};
function preferences(ev){
 const saved=read('solo-pov-event-'+ev);
 for(const key of individual)prefs[key]=saved[key]??original[key]??defaults[key]
}
function save(){
 try{
   const data={},shared={};
   for(const k in defaults)(individual.includes(k)?data:shared)[k]=prefs[k];
   localStorage.setItem('solo-pov-event-'+skill.event,JSON.stringify(data));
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
 lift:['Lift through the swing','Slide up.','Respond to the phase while the gymnast performs the motion.'],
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
 if(waitHold>=prefs.holdMs&&game.accept(game.action))clean()
}

function clean(){pending='';resetHold();touches.clear();hits=[false,false];zones=[];stamp='';dirty=true}
function start(kind='ready',at=0){
 preferences(skill.event);
 const replaySide=game.kind==='done'&&kind==='watch'?game.side:0;
 clean();pending='';game=new Practice(skill,prefs,kind);game.side=replaySide;if(at)game.select(at);
 game.from=at;
 if(at&&game.action==='stick')game.time=game.seg.seconds*(skill.twist?.88:.57);
 oldGate='';beat=-1;lastFrame=performance.now();if(kind==='watch')game.rate=.5;
 $('progress').replaceChildren(...game.path.map(()=>document.createElement('i')));
 $('skill').textContent=skill.name;
 document.querySelectorAll('nav button').forEach((b,i)=>b.setAttribute('aria-pressed',i===skill.event));
 if(dialog.open)dialog.close();
 update(true)
}
function choose(i){if(skills[i]?.event!==station)return;skill=skills[i];start();if(location.hash!=='#'+i){try{history.replaceState(null,'','#'+i)}catch{/* Rapid skill changes can hit WebKit's history rate limit. */}}}
function pause(){if(!['play','watch'].includes(game.kind))return;game.paused=true;game.resetInput();clean();update(true)}
function resume(){game.paused=false;lastFrame=performance.now();clean();update(true)}
function assist(side=0){
 if(game.action==='circle'&&game.index!==game.from&&game.age<.2)return;
 if(game.accept(game.action,true,side))clean()
}
function retry(){game.retry();clean();pending='';lastFrame=performance.now();update(true)}
function openSheet(title,html){
 pause();$('heading').textContent=title;$('content').innerHTML=html;
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
let barFilter='all',floorFilter='all';
function picker(event=station){
 event=station;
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
 openSheet('Choose a skill',filter+'<p class="subtle">'+intro+'</p>'+rows);
 $('content').querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>choose(+b.dataset.id));
 $('content').querySelectorAll('[data-group-event]').forEach(b=>b.onclick=()=>picker(+b.dataset.groupEvent));
 if($('filter'))$('filter').onchange=e=>{if(event===1)barFilter=e.target.value;else floorFilter=e.target.value;picker(event)}
}
function select(label,k,opts){
 return '<label class="line">'+label+'<select id="set-'+k+'">'+opts.map(([v,n])=>'<option value="'+v+'" '+(v===prefs[k]?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'
}
function settings(){
 const onoff=[[false,'Off'],[true,'On']],lr=[[-1,left],[1,right]],ev=skill.event;
 let specific=select('Gymnast view','side',[[0,'Left side'],[1,'Right side'],[2,'Rear ¾'],[3,'Front ¾'],[4,'Off']]);
 if(ev===0&&skill.turn&&!skill.ro)specific+=select('Entry turn','entry',lr);
 if(ev===0&&skill.i>=1&&skill.i<=3)specific+=select('Half-on hands','grip',[[0,'Toward runway'],[1,'Sideways 90°'],[2,'One sideways']]);
 if(skill.ro||skill.pass?.includes('round'))specific+=select('Round-off side','entry',lr);
 if(skill.twist||skill.plan==='gienger')specific+=select(skill.plan==='gienger'?'Gienger turn':'Twist direction','dir',lr);
 if(skill.plan==='gienger')specific+=select('Guided catch','catchSec',[[1.5,'1.5 seconds'],[2.5,'2.5 seconds'],[4,'4 seconds']]);
 if(ev===1||ev===2)specific+=select('Hold time','holdMs',[[140,'Brief · 0.14 s'],[230,'Normal · 0.23 s'],[400,'Long · 0.4 s']]);
 specific+=select('Gesture distance','reach',[[.7,'Small'],[1,'Standard'],[1.35,'Longer']]);
 openSheet('Practice settings','<h3>'+names[ev]+' · '+skill.name+'</h3>'+specific+
 '<h3>Practice</h3>'+select('Practice','mode',['Guided','Timed','Continuous'].map(v=>[v,v]))+
 select('Input','input',[['Gestures','Gestures'],['Buttons','Buttons']])+
 select('POV','stable',[[false,'Body rotation'],[true,'Steadier view']])+
 select('View width','framing',[[.6,'0.6× · Widest'],[.8,'0.8× · Wide'],[1,'1× · Original']])+
 select('Timed window','window',[3,5,7,10].map(n=>[n,n+' seconds']))+
 select('Learning tips','tips',onoff)+select('Audio cues','sound',onoff)+
 '<p>Body rotation follows the gymnast through inversions. Choose Steadier view to reduce rotation. Stay still and stop if uncomfortable.</p><button class="primary full" id="save">Apply and return to start</button>');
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
 const lesson=skill.event===0?'Wait for the judge. Salute, alternate taps, circle, place both hands and push up. On twisting vaults, wrap after the push. Reach forward to land, choose a judge and salute again.':
 skill.event===1?'Use the grips to guide the movement. For casts, drag down a little, sweep up to lift the legs, then guide the return. For giants, touch the grip marks. Tap them again as the swing passes underneath. Brush a short way up to shift without letting go of the virtual rail. Only release at a release cue. The Gienger has a timed catch in every mode. Flyaways end on the mat.':
 'Alternate taps and draw the hurdle circle. Push up from the handprints. Sweep up at takeoff. Draw inward to tuck or pike. Hold still for a layout. Set both arms as soon as the landing rings appear.';
 const touchHelp=skill.event===1?'Use a finger on each grip. Lift both fingers together to release. For a hold, keep both fingers still until both rings fill.':
   'Use one finger per side. Trace both circles together. Start a push on the handprints.';
 const wrapHelp=skill.twist?' At Wrap, sweep both fingers toward the chosen side. Let the trailing finger travel farther to narrow the gap.':'';
 const mouseHelp=skill.event===1?'Hold either grip mark for both hands. Release the button to let go.':
   'Alternate left and right clicks to run. Hold and draw one circle. One click handles a pair of targets.';
 openSheet('How to practice','<p><b>'+skill.name+'</b></p><p>'+focusPoint()+'</p><p>'+lesson+'</p><p>Tap the inset title to change angles. Tap the gymnast to enlarge and pause practice. You can turn the inset off in Settings.</p><p><b>Phone or tablet</b></p><p>'+touchHelp+wrapHelp+' Use Buttons in settings for a single-tap alternative.</p><p><b>Mouse or keyboard</b></p><p>'+mouseHelp+' Drag in the indicated direction. Space assists one cue. '+(skill.event===0?'Use ← or → to pick a judge. ':'')+'Press P to pause and R to restart.</p><p><b>Practice safely</b></p><p>Use a stationary screen. Watch the POV demo first if rotations feel unfamiliar. These previews rehearse timing and sequence only. They cannot evaluate physical technique or readiness.</p><p>'+(offline?'Saved for offline practice on this device.':'Open once online and wait for the offline-ready status.')+' Use your browser’s Add to Home Screen option to launch again. The list button beside Restart lets you practice from a cue.</p><button class="primary full" id="learn">Watch this skill</button><button class="soft full" id="coach">Practice with guided pauses</button>');
 $('learn').onclick=()=>start('watch');$('coach').onclick=()=>{prefs.mode='Guided';save();start('play')}
}
function drill(){
 const picks=game.path.map((seg,i)=>{
   if(!seg.action||['block','wrap','judge','catch'].includes(seg.action)||seg.key==='finish')return '';
   const name=seg.name==='Snap down'?game.path[i-2].name+' · Snap down':seg.name;
   const copy=seg.action==='lift'&&skill.event===2?(seg.key==='punch'?'Two-foot punch':'Two-foot rebound'):
     seg.action==='lift'&&seg.key==='kip'?'Lift feet toward the rail':
     seg.action==='plant'&&skill.twist&&skill.event===0?'Contact, block and wrap':
     seg.action==='release'?(skill.plan==='gienger'?'Release and catch':'Release to flyaway'):
     seg.action==='line'?'Hold the marks still':
     seg.action==='press'&&['hip','kip'].includes(seg.key)?'Press to front support':prompts[seg.action][0];
   return '<button class="choice" data-start="'+i+'"><span>'+name+'</span><small>'+copy+'</small></button>'
 }).join('');
 openSheet('Practice from a cue','<p>'+skill.name+' · Pick a starting point and continue to the finish.</p>'+picks+'<button id="exit" class="soft full">Exit to start</button>');
 $('content').querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>start('play',+b.dataset.start));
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
 if(prefs.input==='Buttons'&&a!=='judge')detail=game.manual?'Buttons move the cast for you. Choose Gestures to guide it.':a==='catch'?'Press Catch the high bar before the rings close.':'Press the action button or Space.';
 return [label,detail]
}
function ui(){
 let g=game,k=g.kind,seg=g.seg,a=g.action,available=g.available;
 let tag=names[skill.event]+'  /  '+prefs.mode+'  /  '+(prefs.stable?'Steady POV':'Body POV'),cue='',hint='';
 $('pause').disabled=!['play','watch'].includes(k);$('pause').setAttribute('aria-label',g.paused?'Resume':'Pause');
 $('pause').innerHTML=g.paused?'▶':'<svg viewBox="0 0 24 24"><path d="M9 5V19M15 5V19" stroke-width="3.5"/></svg>';
 $('transport').hidden=!g.watch;
 if(k==='ready'){
   cue=skill.event===1?(skill.low?'Start at the low bar':'Start at the high bar'):skill.event===2?'Ready for your pass?':'Ready on the runway?';
   hint=(prefs.stable?'Reduced rotation. ':'Includes inversions. ')+'Stay still. '+(offline?'Ready offline.':'Open settings for comfort options.');
   if(prefs.tips)hint=focusPoint()+(offline?' Ready offline.':'');
   buttons('Start rep',()=>{tone();start('play')},'Watch demo',()=>start('watch'))
 }else if(g.watch){
   tag=names[skill.event]+'  /  First-person demo';cue=seg.name;
   hint=g.paused?'Drag the timeline or step through one frame at a time.':'Follow the movement from the gymnast’s eyes.';
   buttons('Practice',()=>start('play'),'Choose skill',()=>picker());$('toggle').textContent=g.paused?'Play':'Pause';$('rate').textContent=g.rate+'×'
 }else if(g.paused){
   cue='Practice paused';hint='Resume or retry this checkpoint. Use the skill menu to exit.';
   buttons('Resume',resume,'Retry checkpoint',()=>{resume();retry()})
 }else if(k==='done'){
   tag=(g.from?'Drill complete':'Rep complete')+'  /  '+(g.assisted?'Button assisted':'Gestures');cue=skill.name;
   hint=g.accepted.length+' cues completed · '+g.misses+' retries'+(g.side?' · '+dname(g.side)+' judge':'');
   const caught=g.accepted.find(item=>item.action==='catch');
   if(caught)hint='Caught '+caught.age.toFixed(2)+' s into the window · '+g.misses+' retries';
   if(skill.plan==='cast'&&!g.from)hint='Support → horizontal → support · '+g.misses+' retries';
   buttons('Repeat',()=>start('play',g.from),'Replay',()=>start('watch'))
 }else if(k==='miss'){
   cue='Missed · '+seg.name;hint=g.problem+' '+prompt()[1];buttons('Retry checkpoint',retry,'Restart',()=>start('play'))
 }else{
   tag=seg.name+'  /  '+(g.index+1)+' of '+g.path.length;
   if(available){
      [cue,hint]=prompt();
      if(a==='judge')buttons('Left judge',()=>assist(-1),'Right judge',()=>assist(1));
      else if(prefs.input==='Buttons')buttons(a==='run'?'Tap to run':cue,()=>assist());else buttons()
   }else{
      cue=g.commit?(a==='judge'?'Turning to your judge':'Both arms raised'):g.held?(a==='stick'?'Arms set · Landing':a==='catch'?'Grip confirmed':'Got it'):seg.name;
      hint=g.held?'Follow the movement.':a?'Next · '+prompt()[0]:'Watch the movement.';
      if(g.held&&g.railBeat)cue=a==='lift'?'Tap marked':a==='press'?'Gripping the rail':'Return marked';
      if(g.held&&a==='shift')cue='Grip shifted';
      if(g.held&&a==='release')cue='Released';
      if(a==='catch'&&!g.held){cue='Look for the high bar';hint='Wait for the two catch rings.'}
      if(seg.key==='salute'&&!g.commit)hint='Wait for the judge to raise an arm.';
      buttons()
   }
 }
 $('tag').textContent=tag;$('cue').textContent=cue;$('hint').textContent=hint
}
function setPads(){
 const g=game,a=g.action,visible=g.available&&(prefs.input==='Gestures'||a==='judge'||a==='catch');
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
   if(a==='stick')d*=.63+.37*(Number.isFinite(radius)?radius:1-(g.u-.64)*2.1);
   if(a==='judge')y=h*.61;
   if(a==='wrap'&&g.origin){x=g.origin[i][0]*w;y=g.origin[i][1]*h;d=Math.min(d,Math.max(46,Math.abs(g.origin[0][0]-g.origin[1][0])*w*.78))}
   return {x,y,d,sign:s,hit:Math.max(38,d*.75)}
 });
 if($('targets').children.length!==2)$('targets').innerHTML='<div></div><div></div>';
 zones.forEach((pt,i)=>{
    const node=$('targets').children[i],sign=pt.sign;
    const arrow=g.railBeat?'':({load:'↓',settle:'↓',shift:'↑',punch:'↑',returnGrip:'↓',circle:i?'↻':'↺',block:'↑',press:'↓',pull:'↓',cast:'↑',lift:'↑',wrap:prefs.dir===1?'→':'←',close:i?'←':'→',run:i?'R':'L',judge:i?'→':'←'})[a];
    const text=g.railBeat?(a==='press'?'Grip':a==='lift'?'Tap':'Turn'):a==='release'?(releaseReady?'Lift':'Touch'):a==='line'||a==='hold'?'Hold':a==='judge'?'Judge':a==='run'?'Tap':a==='circle'?'Circle':a==='stick'?'Set':a==='plant'?'':a==='catch'?'Catch':a==='salute'?'Raise':'';
    const title=arrow?'<strong>'+arrow+'</strong>':glyph;
    const html=title+(text?'<span>'+text+'</span>':'');
    if(node.innerHTML!==html)node.innerHTML=html;
    node.className='pad '+a+(i?' r':'')+(hits[i]||a==='run'&&beat===i?' on':'');
    node.style.cssText='left:'+pt.x+'px;top:'+pt.y+'px;--d:'+pt.d+'px';
    if(a==='line'||a==='hold')node.style.setProperty('--held',Math.min(1,waitHold/prefs.holdMs)*360+'deg');
    if(a==='catch'||g.manual){
       node.style.setProperty('--held',(a==='catch'?radius:g.drive)*360+'deg');
       if(a==='catch')node.classList.toggle('urgent',radius<.34)
    }
    if(a==='plant'&&points[i]){
       const yaw=points[i][3];
       node.firstElementChild.style.transform='rotate('+yaw+'deg) scaleX('+(i?-1:1)+')'
    }
 })
}
function learningTip(g){
 const k=g.seg.key,a=g.action;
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
 const g=game,key=[g.kind,g.index,g.paused,g.available,g.held,!!g.commit,pointer,g.rate,offline].join('/');
 if(key!==stamp||force){
   stamp=key;ui();dirty=true;
   if(g.available&&oldGate!==key){oldGate=key;tone()}
 }
 if(!dirty&&!force&&performance.now()>=messageUntil&&!pending)return;
 const v=g.frame(hits);points=engine(v,skill,stage.clientWidth,stage.clientHeight,prefs.framing);
 setPads();paintTrace();dirty=false;
 const a=g.action;
 $('timer').textContent=g.available&&a==='catch'?'Catch now  '+g.remaining.toFixed(1)+' s':g.available&&g.manual?(a==='cast'?Math.round(v.angle)+'° / '+g.seg.to+'°':a==='load'?'Shift forward':Math.round(v.angle)+'° · Return to support'):g.available&&a==='circle'?(g.u<1?'Circle now  '+((1-g.u)*(prefs.mode==='Continuous'?1.55:2.8)).toFixed(1)+' s':'Circle to continue'):
 g.available&&a==='stick'&&g.u<1?'Set arms now':g.available&&Number.isFinite(g.remaining)?g.remaining.toFixed(1)+' s':'';
 if(performance.now()>messageUntil)pending='';
 $('note').textContent=pending||(prefs.tips&&g.available?learningTip(g):'');
 inset(v,g,prefs.side,zones);
 if(g.watch)$('seek').value=1000*g.progress/g.total;
 Array.from($('progress').children).forEach((e,i)=>e.style.setProperty('--f',(i<g.index?100:i===g.index?100*g.u:0)+'%'))
}
function tick(now){
 const dt=Math.max(0,Math.min(.07,(now-lastFrame)/1000));lastFrame=now;
 if(!game.paused&&!game.over&&game.kind!=='ready'){
   let i=game.index,t=game.time;gripTick(dt);game.tick(dt);
   if(i!==game.index){
     if(game.manual&&touches.size){
       hits=[false,false];stamp='';dirty=true;
       touches.forEach(q=>{q.a=game.action;q.sx=q.x;q.sy=q.y;q.dx=q.dy=0})
     }else if(game.action==='wrap'&&game.origin){
       hits=[false,false];stamp='';dirty=true;
       touches.forEach(q=>{q.a='wrap';q.sx=q.x;q.sy=q.y;q.dx=q.dy=0})
     }else clean()
   }
   dirty||=t!==game.time||game.available&&(Number.isFinite(game.window)||game.action==='circle')||!!game.commit;
 }
 update();requestAnimationFrame(tick)
}

function local(e){
 const r=stage.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]
}
function down(e){
 if(e.target.closest('button,input,#transport')||!game.active)return;
 e.preventDefault();
 pointer=e.pointerType==='mouse'?'mouse':'touch';dirty=true;
 const [x,y]=local(e),mouse=pointer==='mouse',a=game.action;
 if(!game.available){if(!game.held&&!game.commit)tell(a==='catch'?'Early. Wait for both rings on the bar.':game.railBeat&&a==='lift'?'Early. Wait for the bottom of the swing.':a==='release'?'Early. Wait for the release marks.':'Wait for the cue',750);return}
 if(prefs.input==='Buttons'&&a!=='judge')return;
 let idx=mouse&&a==='run'?(e.button===2?1:0):x>stage.clientWidth/2?1:0;
 if(a==='run'){
    if(game.beat(idx?1:-1))beat=idx;else if(game.lastSide===(idx?1:-1))tell('Alternate left and right',650);
    return
 }
 if(a==='judge'){game.accept(a,false,idx?1:-1);clean();return}
 if(!zones.length)return;
 const railStroke=skill.event===1&&!game.railBeat&&['press','pull','returnGrip','shift','lift'].includes(a);
 const spot=game.railBeat||game.manual||railStroke||['shift','salute','stick','plant','block','catch','line','hold','release'].includes(a);
 if(spot){
   idx=zones.map((p,i)=>[i,Math.hypot(p.x-x,p.y-y)]).sort((x,y)=>x[1]-y[1])[0][0];
   let p=zones[idx];
   if(Math.hypot(x-p.x,y-p.y)>p.hit+(a==='block'?20:8)){tell('Start on a marked hand',900);return}
 }
 if([...touches.values()].some(v=>v.idx===idx))return;
 stage.setPointerCapture(e.pointerId);
 touches.set(e.pointerId,{x,y,sx:x,sy:y,idx,mouse,a,turn:0,length:0,trace:[[x,y]],dx:0,dy:0});
 if(spot&&a!=='block'&&!game.manual&&!railStroke){
    hits[idx]=true;if(mouse)hits=[true,true];
    if(a==='line'||a==='hold')return;
 if(a==='release'){releaseReady=hits.every(Boolean);stamp='';return}
    if(hits.every(Boolean)&&game.accept(a)){
       if(a==='plant'){
          touches.forEach(q=>{q.a='block';q.sx=q.x;q.sy=q.y});hits=[false,false];stamp='';update(true)
       }else clean()
    }
 }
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
   if((q.a==='block'&&game.origin)||game.manual)[q.x,q.y]=local(e);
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
    }else if(a==='shift')ok=dy<-Math.max(7,threshold*.48)&&Math.abs(dx)<Math.abs(dy)*2;
    else if(a==='block'||a==='lift'||a==='punch')ok=dy<-threshold*.72;
    else if(a==='pull'||a==='press'||a==='returnGrip')ok=dy>threshold;
    else if(a==='close')ok=-dx*side>threshold*.64;
    else if((a==='line'||a==='hold'||a==='release')&&Math.hypot(dx,dy)>Math.max(24,threshold)){
      clean();tell('Keep contact steady and try again.');return
    }
    else if(a==='wrap'){
       if(p.mouse)ok=dx*prefs.dir>threshold;
       else if(arr.length===2){
         const l=arr.find(v=>v.idx===0),r=arr.find(v=>v.idx===1);
         ok=Math.hypot(l.dx,l.dy)>4&&Math.hypot(r.dx,r.dy)>4&&(l.dx+r.dx)*prefs.dir>threshold*.52&&l.dx-r.dx>Math.min(9,threshold*.36);
       }
    }
    if(ok){hits[p.idx]=true;if(p.mouse)hits=[true,true]}
 }
 if(['line','hold','release'].includes(a)){dirty=true;return}
 if(hits.every(Boolean)&&game.accept(a)){
    if(a==='circle'){finishedTrace=arr;traceUntil=performance.now()+220}
    if(a==='block'&&skill.event===0&&skill.twist){
       game.origin=zones.map(p=>[p.x/stage.clientWidth,p.y/stage.clientHeight]);
       hits=[false,false];stamp=''
    }else clean()
 }
 dirty=true
}
function up(e){
 const q=touches.get(e.pointerId);if(!q)return;
 if(e.type==='pointerup')move(e);
 if(touches.has(e.pointerId)){
   touches.delete(e.pointerId);hits[q.idx]=false;waitHold=0;dirty=true;
   if(game.manual&&!game.held){game.drive=0;if(!touches.size)tell('Start on the grips and follow the arrows.',800)}
   if(q.a==='release'&&releaseReady&&game.available){
      if(!touches.size){game.accept('release');clean()}else releaseAt=game.age
   }else if(q.mouse)hits=[false,false];
   if(!touches.size&&game.available&&q.a==='wrap')tell(q.mouse?'Drag farther '+dname(prefs.dir).toLowerCase()+'.':'Move '+dname(prefs.dir).toLowerCase()+' together and narrow the gap.',1050);
   if(!touches.size&&game.available&&q.a==='circle')tell(q.mouse?'Trace one round loop.':'Trace a round loop on each side.',900)
 }
}
stage.oncontextmenu=e=>e.preventDefault();
stage.addEventListener('pointerdown',down);stage.addEventListener('pointermove',move);
stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',()=>{clean();if(game.active)pause()});
stage.addEventListener('lostpointercapture',e=>{if(touches.has(e.pointerId)){touches.delete(e.pointerId);clean()}});
window.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||e.repeat||e.target.tagName==='SELECT')return;
 const key=e.key.toLowerCase();
 if([' ','arrowleft','arrowright','p','r','escape'].includes(key))e.preventDefault();else return;
 if(key==='p'||key==='escape'){game.paused?resume():pause();return}
 if(key==='r'){start('play');return}
 if(key===' '){
    if(game.watch){$('toggle').click();return}
    if(game.paused){resume();return}
    if(game.kind==='ready'||game.kind==='done'){start('play');return}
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
$('close').onclick=()=>dialog.close();$('reset').onclick=()=>start(game.kind==='ready'?'ready':'play');
$('pause').onclick=()=>game.paused?resume():pause();
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.event;
  if(i===skill.event)picker(i);else choose(skills.findIndex(s=>s.event===i))
});
$('toggle').onclick=()=>{if(game.progress>=game.total-.0001)game.seek(0);game.paused?resume():pause()};
$('rate').onclick=()=>{game.rate=game.rate===1?.25:game.rate===.25?.5:1;update(true)};
$('seek').oninput=e=>{game.paused=true;game.seek(game.total*+e.target.value/1000);update(true)};
for(let k of ['back','next'])$(k).onclick=()=>{game.paused=true;game.seek(game.progress+(k==='back'?-1:1)/60);update(true)};
window.addEventListener('blur',pause);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
window.addEventListener('pagehide',pause);
let width=0;
new ResizeObserver(()=>{
 if(width&&Math.abs(stage.clientWidth-width)>5&&touches.size)pause();
 width=stage.clientWidth;update(true)
}).observe(stage);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();pause();tell('Graphics paused. Waiting for the gym to reload.',60000)});
canvas.addEventListener('webglcontextrestored',async()=>{engine=await makeGym(canvas);pending='';update(true)});
async function init(){
 try{
    engine=await makeGym(canvas);
    const requested=skills[Number(location.hash.slice(1))];
    skill=requested?.event===station?requested:skills[first];start();requestAnimationFrame(tick)
 }catch(e){$('cue').textContent='The gym could not open';$('hint').textContent=e.message;buttons('Try again',()=>location.reload());return}
 if('serviceWorker' in navigator){
   try{
     const reg=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
     if(!reg.active){
        const w=reg.installing||reg.waiting;
        if(w)await new Promise((ok,fail)=>{
          function change(){if(w.state==='activated')ok();if(w.state==='redundant')fail()}
          w.addEventListener('statechange',change);change()
        })
     }
     offline=!!reg.active;update(true)
   }
   catch{tell('Offline save unavailable. Keep this tab open.',4200)}
 }
}
init();

// Keep the rehearsal paused while the user shares or installs the tool.
for (const control of document.querySelectorAll('[data-share-tool],[data-tool-install]')) {
 control.addEventListener('click',pause);
}
