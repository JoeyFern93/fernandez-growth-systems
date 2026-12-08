import {mark,leadMark,flightAt,flightSeconds,boardSeconds,runIn,joinBoard} from './motion.js?build=8';
import {makeGym,contact,handIcon,map,clamp,ease,mix} from './gym.js?build=8';
import {judgeDraw,loaded} from './judge.js?build=8';
const $=id=>document.getElementById(id), stage=$('stage'), hud=$('guide'), ctx=hud.getContext('2d'), modal=$('sheet'), body=$('sheetBody'), pads=$('pads'),action=$('action');
const vaults=['Front Handspring','Half-On / No Twist Off','Half-On / Half Twist Off','Half-On / Full Twist Off'];
const patterns=['Both toward the runway','Both sideways · 90°','One sideways, one back · T'];
const names={ready:'Coach preview',signal:'Judge signal',salute:'Return salute',run:'Approach',circle:'Hurdle',board:'Board & reach',contact:'Table contact',block:'Block',wrap:'Wrap',flight:'Flight',stick:'Stick the landing',turn:'Find a judge',finish:'Final salute',done:'Rep complete'};
const order=['signal','salute','run','circle','board','contact','block','wrap','flight','stick','turn','finish'];
const opts={id:0,grip:0,turn:1,dir:1,judge:-1,buttons:true,twistRate:.2,runWindow:3,full:false,assist:false,speed:1,level:0};
try{const saved=JSON.parse(localStorage.getItem('vault.pov.settings')||'{}');for(const k of ['full','speed','assist','level','dir','judge','buttons','twistRate','runWindow'])if(typeof saved[k]===typeof opts[k])opts[k]=saved[k]}catch{}
let gym,W=0,H=0,phase='ready',age=0,distance=0,speed=0,lastBeat=-10,lastSide=0,beats=0,paused=false,miss=false,misses=0,assisted=false,angle=0,desk=0,aim=0,timer=0,offset=0,startAt='signal',frozen=false,installed=false,promptInstall,feedback='',timeTip=0,accepted=[false,false],points=[],fingers=new Map(),discard=new Set(),pairStart=-5,contactAt=[0,0],blockTime=0,wrapTime=0,stuck=0,drawn=false;
const rates=[[.125,'⅛ speed'],[.2,'⅕ speed'],[.35,'0.35×'],[.5,'½ speed'],[1,'Normal']];
if(!rates.some(([r])=>r===opts.twistRate))opts.twistRate=.2;
if(![0,2,3,5].includes(opts.runWindow))opts.runWindow=3;
let flightClock=0,expanded=false,incoming=0,lead=null,cadence=0,arcMotion=0;
const windowTime=()=>opts.level?Math.min(opts.runWindow,opts.level):opts.runWindow;
const rateLabel=()=>opts.twistRate+'×';
const half=()=>opts.id!==0,off=()=>[0,0,180,360][opts.id],entry=()=>half()?(opts.grip?90:180)*opts.turn:0,landing=()=>[0,180,0,180][opts.id],progress=()=>order.filter(k=>k!=='wrap'||off());
const help={signal:'Watch the judge on the left raise the green paddle.',salute:'Swipe both fingers up, one on each side.',run:'Tap left and right in turn to run.',circle:'Trace a circle with each finger at the same time.',board:'Arms by the head. Reach toward the table.',contact:'Tap both handprints on the table together.',block:'Lift your fingers. Swipe both up to block.',wrap:'Swipe both fingers together ',flight:'Spot the mat. Bring both arms forward.',stick:'Arms straight forward at chest height. Hold both sides.',turn:'Tap either side to turn toward that judge.',finish:'Swipe both fingers up to salute the judge.',ready:'Stay still. Use only your fingers to rehearse.',done:'Both salutes complete.'};
// One real mouse pointer drives both arms. Touch still needs two independent pointers.
let mouse=matchMedia('(pointer: fine)').matches;
const used=new Set();
const mouseHelp={
 ready:'Use the mouse in the gym. One drag moves both arms.',
 salute:'Hold the left button and drag up to salute with both arms.',
 circle:'Hold the left button and trace the ring once in either direction.',
 contact:'Left-click each handprint, one at a time.',
 block:'Start a new left-button drag upward to block.',
 wrap:'Hold the left button and drag ',
 stick:'Hold the left button for half a second to stick with both arms forward.',
 turn:'Left-click the left or right half of the gym to turn.',
 finish:'Drag up with the left button to salute the judge.'
};
function runHint(){
 return opts.buttons?'Alternate left and right mouse buttons anywhere in the gym.':'Left-click alternate sides of the gym to run.';
}
function pointerMode(e){
 if(!e.pointerType||paused||fingers.size)return;
 const next=e.pointerType==='mouse';
 if(next!==mouse){clear();mouse=next;labels();drawn=false}
}
const padText={salute:['Raise ↑','Raise ↑'],run:['Tap','Tap'],circle:['Circle','Circle'],block:['Block ↑','Block ↑'],stick:['Hold','Hold'],turn:['Turn left','Turn right'],finish:['Salute ↑','Salute ↑']};
function store(){try{const {full,assist,speed,level,dir,judge,buttons,twistRate,runWindow}=opts;localStorage.setItem('vault.pov.settings',JSON.stringify({full,assist,speed,level,dir,judge,buttons,twistRate,runWindow}))}catch{}}
const sideText=d=>d<0?'Left':'Right';
function displayJudge(){
 if(![-1,0,1].includes(opts.judge))opts.judge=-1;
 $('judge').hidden=!opts.judge;
 $('sideName').textContent=sideText(opts.judge)+' judge';
 $('switchJudge').setAttribute('aria-label',sideText(opts.judge)+' judge view. Switch to '+sideText(-opts.judge).toLowerCase()+' judge');
 drawn=false
}
displayJudge();
loaded.then(()=>{drawn=false}).catch(()=>{$('judge').hidden=true});
$('switchJudge').addEventListener('pointerdown',e=>e.stopPropagation());
$('switchJudge').onclick=()=>{opts.judge*=-1;displayJudge();store()};
function say(s){feedback=s;timeTip=1.8;$('tip').textContent=s}
function clear(){if(mouse&&phase==='contact')$('hint').textContent=mouseHelp.contact;for(const k of fingers.keys())discard.add(k);fingers.clear();accepted=[false,false];pairStart=-5;stuck=0}
function go(p){
 clear();age=0;phase=p;stage.dataset.phase=p;drawn=false;miss=false;timeTip=0;feedback='';$('tip').textContent='';
 if(p==='contact')contactAt=[-5,-5];
 if(p==='circle'){
   incoming=speed*opts.speed||4.1;
   distance=opts.runWindow?leadMark:mark;
   arcMotion=0
 }
 if(p==='flight'){flightClock=0;expanded=opts.full}
 if(p==='run'){cadence=0;lead=null}
 $('count').hidden=true;$('spinPanel').hidden=p!=='flight'||!off();
 if(p==='flight'&&off())syncFlightPanel();
 if(p==='turn'){angle=landing();aim=angle;desk=0}
 if(p==='done')summary();
 labels()
}
function labels(){
 $('title').textContent=vaults[opts.id];$('phase').textContent=names[phase];
 stage.dataset.input=mouse?'mouse':'touch';
 $('badge').textContent=(opts.full?'Body view':'Stable view')+' · '+(mouse?'Mouse': 'Touch')+(opts.assist?' · Assist':'');
 const cues=mouse?mouseHelp:help;
 $('hint').textContent=phase==='wrap'?off()+'° '+sideText(opts.dir).toLowerCase()+' twist · '+cues.wrap+(opts.dir===1?'to the right →':'to the left ←'):mouse&&phase==='run'?runHint():cues[phase]||help[phase];
 if(phase==='flight'&&off())$('hint').textContent='Follow the turn. Get ready to reach forward as the mat comes into view.';
 let pad=phase==='wrap'?Array(2).fill(opts.dir===1?'Wrap →':'← Wrap'):padText[phase];
 if(mouse){
   if(phase==='run')pad=opts.buttons?['Left click','Right click']:['Click left','Click right'];
   else if(phase!=='turn')pad=null
 }
 pads.hidden=!pad;Array.from(pads.children).forEach((el,i)=>el.lastElementChild.textContent=pad?.[i]||'');
 let can=opts.assist&&['salute','circle','contact','block','wrap','stick','finish','run'].includes(phase);
 action.hidden=!can&&phase!=='ready'&&phase!=='done';
 action.textContent=phase==='ready'?(half()?'Choose hands':'Start rep'):phase==='done'?'Repeat':phase==='run'?'Pump':'Assist';
 $('pause').disabled=['ready','done'].includes(phase);$('pause').style.opacity=$('pause').disabled?.45:1;
 let steps=progress(),pos=steps.indexOf(phase);$('progress').innerHTML=steps.map((q,i)=>'<i class="'+(q===phase?'active':i<pos||phase==='done'?'done':'')+'"></i>').join('')
}
function begin(p='signal',ask=true){
 if(half()&&ask){choose(p);return}
 close();startAt=p;distance=0;lead=null;arcMotion=cadence=0;speed=0;beats=0;lastBeat=-10;lastSide=0;angle=0;aim=0;desk=0;misses=0;assisted=false;used.clear();blockTime=wrapTime=0;go(p)
}
function show(html){paused=true;clear();body.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function close(){modal.close();paused=false;clear();if(phase==='run'){lastBeat=-10;speed=0;lastSide=0}}
function btn(id,label,primary=false){return '<button type="button" id="'+id+'" class="'+(primary?'solid':'')+'">'+label+'</button>'}
function select(k,title,items,value=opts[k]){
 return '<label class="row">'+title+'<select id="set-'+k+'">'+items.map(([v,n])=>'<option value="'+v+'" '+(value===v?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'
}
const directions=[[1,'Right'],[-1,'Left']];
function choose(p){
 let direction=opts.turn,spin=opts.dir;
 const twist=off()?'<div class="row twist"><span>Twist off · '+off()+'°</span><div role="group" aria-label="Twist off direction"><button type="button" data-spin="-1">← Left</button><button type="button" data-spin="1">Right →</button></div></div>':'';
 show('<small>'+vaults[opts.id]+'</small><h2>How do you place your hands?</h2><p>Choose your entry for this rep. Each picture looks down from the runway, with the landing mat at the top.</p>'+select('turn','Turn onto table',directions)+twist+(off()?select('repRate','Twist speed',rates,opts.twistRate):'')+'<div class="grips">'+patterns.map((name,i)=>'<button type="button" data-grip="'+i+'"><canvas></canvas><span>'+name+'</span></button>').join('')+'</div><p class="note">Mint is your left hand. Gold is your right. These are options to review with your coach. Each target checks position only.</p><div class="foot">'+btn('back','Back')+'</div>');
 function draw(){body.querySelectorAll('.grips canvas').forEach((c,i)=>map(c,{...opts,turn:direction,grip:i}))}
 function pickSpin(d){spin=d;body.querySelectorAll('[data-spin]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.spin===d)))}
 body.querySelectorAll('[data-spin]').forEach(el=>el.onclick=()=>pickSpin(+el.dataset.spin));pickSpin(spin);
 draw();$('set-turn').onchange=e=>{direction=+e.target.value;draw()};
 body.querySelectorAll('[data-grip]').forEach(el=>el.onclick=()=>{opts.grip=+el.dataset.grip;opts.turn=direction;opts.dir=spin;if(off())opts.twistRate=+$('set-repRate').value;store();begin(p,false)});
 $('back').onclick=()=>settings(opts.id)
}
function settings(id=opts.id){
 const temp={...opts,id};
 show('<small>Vault POV · Coach preview</small><h2>Choose a vault</h2><div class="vaults">'+vaults.map((v,i)=>'<button type="button" data-vault="'+i+'" aria-pressed="'+(id===i)+'">'+v+'</button>').join('')+'</div><p id="placement" class="note"></p>'+select('part','Practice', [['signal','Full rep'],['circle','Hurdle & board'],['contact','Contact & block'],['stick','Landing & salute']],'signal')+select('full','Camera',[[false,'Stable + twist window'],[true,'Full rotation']])+select('runWindow','Hurdle cue',[[3,'Moving · 3 seconds'],[5,'Moving · 5 seconds'],[2,'Moving · 2 seconds'],[0,'Pause at marker']])+select('twistRate','Twist speed',rates)+select('speed','Other playback',[[.65,'Slow'],[1,'Standard'],[1.25,'Quick']])+select('level','Response time',[[0,'No timer'],[5,'5 seconds'],[3,'3 seconds']])+select('buttons','Mouse run',[[true,'Left / right buttons'],[false,'Click opposite sides']])+select('assist','Controls',[[false,'Mouse or touch'],[true,'Allow assist']])+select('judge','Judge view',[[-1,'Left judge'],[1,'Right judge'],[0,'Off']])+'<p class="note">For stationary rehearsal with a coach. Never run or jump with a device. Full rotation can cause discomfort. No camera, account or athlete information required.</p><div class="foot">'+btn('back','Cancel')+btn('play','Start rep',true)+'</div><div class="foot"><a href="/tools">FGS Tools</a>'+btn('how','Control guide')+'</div>');
 function pick(i){temp.id=i;body.querySelectorAll('[data-vault]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.vault===i));$('placement').textContent=i?'You’ll choose your hand placement before each rep.':'Both palms point down the runway toward the landing mat.';$('play').textContent=i?'Choose hands':'Start rep';if(i>=2)$('placement').textContent='Choose your entry, twist direction and hands on the next screen.'}
 pick(id);body.querySelectorAll('[data-vault]').forEach(el=>el.onclick=()=>pick(+el.dataset.vault));
 $('play').onclick=()=>{for(let k of ['full','speed','level','assist','judge','buttons','twistRate','runWindow'])temp[k]=JSON.parse($('set-'+k).value);Object.assign(opts,temp);displayJudge();store();let p=$('set-part').value;go('ready');begin(p)};
 $('back').onclick=()=>miss?stop(true):close();$('how').onclick=()=>instructions(false)
}
function instructions(install=true){
 show('<small>Vault POV</small><h2>'+(install?'Add to Home Screen':'Control guide')+'</h2>'+(install?'<p><b>iPhone or iPad</b> · Open this page in Safari. Tap Share, then Add to Home Screen. Choose Open as Web App if shown, then Add.</p><p class="note"><b>Android</b> · Use the Chrome menu and choose Install app or Add to Home screen.</p><p class="note" id="offline">'+($('app').dataset.cached==='yes'?'Ready offline on this browser.':'Open once online and let the app finish saving before going offline.')+'</p>':'')+'<p><b>Moving hurdle</b> · Keep running until Circle now. Trace while the runway moves. The countdown shows time to the marker. With No timer, a missed circle waits there. Choose Pause at marker for the original drill.</p><p><b>Twists</b> · The turn starts at one-fifth speed by default. Use the speed button during flight to change it. Expand the turning POV for a rotating view or keep the stable camera and watch the window.</p><p>Click or tap the judge label to switch views. Choose Off in the vault menu to hide it.</p><h3>Mouse</h3><ol><li>Once the judge signals, hold the left button and drag up. Release after every gesture.</li><li>Alternate left and right clicks in the gym. For a trackpad, choose Mouse run → Click opposite sides and left-click the two halves in turn.</li><li>Hold the left button and trace one loop around the center ring.</li><li>Click each handprint separately. Start a new upward drag to block. For a twist, drag in the indicated direction.</li><li>Hold the left button for half a second to stick. Click either half of the gym to turn, then drag up to salute.</li></ol><h3>Touch</h3><ol><li>Swipe up on both sides to salute after the judge signals.</li><li>Alternate left and right taps. Trace one circle per side simultaneously at the marker.</li><li>Tap the two palm targets together. Lift, then swipe up with both fingers for the block.</li><li>For a twist, lift and swipe both fingers in the indicated direction.</li><li>Hold both sides to balance with straight arms forward. Tap a side to turn, then swipe up with both fingers to salute.</li></ol><p>Choose Allow assist to practice with a single finger. Assisted actions are marked in the recap.</p><div class="foot">'+btn('back','Done',true)+(promptInstall?btn('add','Install app'):'')+'</div>');
 $('back').onclick=()=>install?close():settings();if($('add'))$('add').onclick=()=>{promptInstall.prompt();promptInstall=null}
}
function stop(failed=false){
 if(phase==='ready'||phase==='done')return;
 miss=failed;
 show('<small>'+vaults[opts.id]+'</small><h2>'+(failed?'Missed · '+names[phase]:'Paused')+'</h2><p>'+(failed?'Time ran out. ':'')+$('hint').textContent+'</p><div class="foot">'+btn('resume',failed?'Retry stage':'Resume',true)+btn('reset','Restart')+btn('change','Change vault')+'</div>');
 $('resume').onclick=()=>{close();if(failed)go(phase)};$('reset').onclick=()=>begin(startAt);$('change').onclick=()=>settings()
}
function summary(){
 let side=desk<0?'Left':'Right';
 show('<small>'+(assisted?'Button assisted':used.size>1?'Mouse + touch':used.has('mouse')?'Mouse gestures':'Touch gestures')+' · '+misses+' missed</small><h2>'+(startAt==='signal'?'Rep':'Practice')+' complete</h2><p>'+vaults[opts.id]+'</p><div class="map"><canvas id="recap"></canvas><p>'+(half()?sideText(opts.turn)+' entry · '+patterns[opts.grip]:'Hands toward the mat')+'<br>'+beats+' alternating beats<br>'+side+' judge · Final salute</p></div><p>'+(blockTime?'Block after '+blockTime.toFixed(1)+' s. ':'')+(wrapTime?'Wrap after '+wrapTime.toFixed(1)+' s. '+off()+'° '+sideText(opts.dir).toLowerCase()+' twist.':'')+'</p><div class="foot">'+btn('repeat','Repeat',true)+btn('change','Choose vault')+'</div>');
 map($('recap'),opts);$('repeat').onclick=()=>begin(startAt);$('change').onclick=()=>settings()
}
function beat(i){
 if(age-lastBeat>1.15)lastSide=0;
 if(i===lastSide||age-lastBeat<.095){say(mouse&&opts.buttons?'Alternate buttons, one click at a time':'Alternate sides');return}
 if(feedback){feedback='';$('tip').textContent=''}
 if(lastSide){beats++;speed=Math.min(4.75,speed+.69)}
 lastSide=i;lastBeat=age
}
function pass(){
 if(phase==='salute')go('run');
 else if(phase==='circle'){
   const now=runIn(age,windowTime(),incoming);
   lead=joinBoard(now.z,now.speed,opts.speed,opts.id);
   go('board')
 }
 else if(phase==='contact'){go('block')}
 else if(phase==='block'){blockTime=age;go(off()?'wrap':'flight')}
 else if(phase==='wrap'){wrapTime=age;go('flight')}
 else if(phase==='stick')go('turn');
 else if(phase==='finish')go('done')
}
action.onclick=()=>{if(phase==='ready'||phase==='done')begin(phase==='done'?startAt:'signal');else if(opts.assist){if(phase==='stick'&&age<.44){say('Let the feet settle first');return}assisted=true;if(phase==='run')beat(lastSide===-1?1:-1);else pass()}};
$('install').onclick=()=>instructions();$('menu').onclick=()=>settings();$('pause').onclick=()=>stop();$('restart').onclick=()=>begin(startAt);
modal.addEventListener('cancel',e=>{e.preventDefault();if(miss)stop(true);else close()});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptInstall=e});
addEventListener('visibilitychange',()=>{if(document.hidden&&!paused)stop()});addEventListener('pagehide',()=>{if(!paused)stop()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!paused)stop()});
function measure(){
 let r=stage.getBoundingClientRect();W=r.width;H=r.height;let d=Math.min(2,devicePixelRatio||1);
 hud.width=Math.round(W*d);hud.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);clear();drawn=false
}
new ResizeObserver(measure).observe(stage);
function xy(e){let b=stage.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
function ringRadius(){return Math.min(67,W*.121,H*.21)}
function center(i){return mouse?[W*.5,H*.47]:[W*(i?.74:.26),H*.52]}
function spotRadius(){return Math.max(27,Math.min(64,W*.101,H*.145))}
stage.addEventListener('pointerenter',pointerMode);
action.addEventListener('pointerdown',pointerMode);
function register(e){
 if(paused||phase==='ready'||phase==='done'||miss)return;
 e.preventDefault();
 pointerMode(e);
 if(mouse!==(e.pointerType==='mouse'))return;
 if(mouse&&e.button!==0&&!(phase==='run'&&opts.buttons&&e.button===2))return;
 if(!['salute','run','circle','contact','block','wrap','stick','turn','finish'].includes(phase))return;
 discard.delete(e.pointerId);stage.setPointerCapture(e.pointerId);
 used.add(mouse?'mouse':'touch');
 let [x,y]=xy(e),i=x<W/2?0:1;
 if(mouse&&phase==='run'&&opts.buttons)i=e.button===2?1:0;
 if(mouse&&['circle','stick'].includes(phase))i=0;
 if(phase==='turn'){if(!desk){const side=i?1:-1;desk=(landing()===180?-1:1)*side;aim=angle+side*90;labels()}return}
 if(phase==='contact'){
   i=points.findIndex(p=>Math.hypot(p.x-x,p.y-y)<spotRadius()*1.13);
   if(i<0){say(mouse?'Click inside a handprint':'Tap inside both prints');return}
 }
 if([...fingers.values()].some(t=>t.i===i))return;
 let t={i,x,y,button:e.button,sx:x,sy:y,trace:[],invalid:false,sum:0,angle:null,start:age};fingers.set(e.pointerId,t);
 if(phase==='run'&&fingers.size>1){for(let q of fingers.values())q.invalid=true;say('One side at a time');return}
 if(!mouse&&phase==='contact'){accepted[i]=true;contactAt[i]=age}
 if(fingers.size===2){
   pairStart=age;
   if(phase==='circle'){accepted=[false,false];for(const q of fingers.values()){q.sum=0;q.trace=[]}}
 }
 drag(e)
}
function drag(e){
 let t=fingers.get(e.pointerId);if(!t||paused)return;
 if(mouse&&e.buttons!==(t.button===2?2:1)){clear();say('Use one mouse button at a time');return}
 let [x,y]=xy(e);t.x=x;t.y=y;
 let dx=x-t.sx,dy=y-t.sy,threshold=Math.max(26,Math.min(68,H*.112,W*.105));
 if(phase==='circle'){
   let [a,b]=center(t.i),m=Math.hypot(x-a,y-b),r=ringRadius();
   if(m<r*.32||m>r*1.95){t.angle=null;return}
   let ang=Math.atan2(y-b,x-a);
   if(t.angle!==null){let delta=Math.atan2(Math.sin(ang-t.angle),Math.cos(ang-t.angle));if(Math.abs(delta)<1.35)t.sum+=delta}
   t.angle=ang;t.trace.push([x,y]);if(t.trace.length>100)t.trace.shift();accepted[t.i]=Math.abs(t.sum)>Math.PI*1.65
 }else if(['block','salute','finish'].includes(phase))accepted[t.i]=-dy>threshold&&Math.abs(dx)<-dy*1.35;
 else if(phase==='wrap')accepted[t.i]=dx*opts.dir>threshold&&Math.abs(dy)<Math.abs(dx)*1.2;
 if((mouse?accepted[t.i]:fingers.size===2&&accepted.every(Boolean))&&['circle','salute','block','wrap','finish'].includes(phase))pass()
}
function release(e){
 discard.delete(e.pointerId);let t=fingers.get(e.pointerId);if(!t)return;
 if(e.type!=='pointerup'||(mouse&&t.button!==e.button)){clear();say('Gesture interrupted. Try again.');return}
 if(mouse&&phase==='contact'){
   fingers.delete(e.pointerId);
   const [x,y]=xy(e),p=points[t.i];
   if(!p||Math.hypot(x-p.x,y-p.y)>spotRadius()*1.13){say('Click and release on the same print');return}
   accepted[t.i]=true;
   if(accepted.every(Boolean))pass();
   else {feedback='';$('tip').textContent='';$('hint').textContent='Left-click the remaining '+(t.i?'mint':'gold')+' handprint.'}
   return
 }
 if(phase==='run'&&!t.invalid&&Math.hypot(t.x-t.sx,t.y-t.sy)<42&&age-t.start<.58)beat(t.i?1:-1);
 if(phase==='contact'&&accepted.every(Boolean)&&fingers.size===2&&Math.abs(contactAt[0]-contactAt[1])<.68){pass();return}
 fingers.delete(e.pointerId);accepted[t.i]=false;stuck=0;
 if(phase==='circle'&&fingers.size===0&&Math.abs(t.sum)>.12)say(mouse?'Keep the left button down for one full circle':'Keep both fingers down until both circles fill');
 if(mouse&&phase==='wrap')say('Drag '+sideText(opts.dir).toLowerCase()+' for this twist')
}
stage.addEventListener('pointerdown',register);stage.addEventListener('pointermove',drag);stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',release);
stage.addEventListener('lostpointercapture',release);
stage.addEventListener('mousedown',e=>{
 if(mouse&&fingers.size&&e.buttons!==1&&e.buttons!==2){clear();say('Use one mouse button at a time')}
});
addEventListener('blur',()=>{if(mouse&&!paused)stop()});
stage.addEventListener('contextmenu',e=>e.preventDefault());stage.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
function syncFlightPanel(){
 $('spinView').hidden=expanded;
 $('spinToggle').textContent=expanded?'Back to stable view':'Expand turning POV';
 $('rateButton').textContent=rateLabel();
 $('spinBar').style.setProperty('--tick',off()===360?'25%':'50%');
 $('spinBar').firstElementChild.style.transformOrigin=opts.dir<0?'right':'left';
 $('badge').textContent=(expanded?'Body view':'Stable view')+' · '+(mouse?'Mouse':'Touch')
}
$('spinPanel').addEventListener('pointerdown',e=>e.stopPropagation());
$('spinToggle').onclick=()=>{expanded=!expanded;syncFlightPanel();drawn=false};
$('rateButton').onclick=()=>{
 opts.twistRate=rates[(rates.findIndex(([s])=>s===opts.twistRate)+1)%rates.length][0];
 store();syncFlightPanel()
};
function advance(dt){
 age+=dt;timeTip-=dt;if(timeTip<=0&&feedback){feedback='';$('tip').textContent=''}
 const u=opts.speed;
 if(phase==='signal'&&age*u>=1.65)go('salute');
 else if(phase==='run'){
   if(age-lastBeat>.46)speed=Math.max(0,speed-8*dt);
   const start=opts.runWindow?leadMark:mark;
   distance=Math.min(start,distance+speed*dt*u);
   if(distance>=start&&age-lastBeat<.42){
     cadence=(lastSide===1?.75:.25)+.5*clamp((age-lastBeat)/.31);
     go('circle')
   }
 }else if(phase==='circle'){
   const now=runIn(age,windowTime(),incoming);
   distance=now.z;speed=now.speed;cadence+=dt*(.9+.19*speed);
   const paths=[...fingers.values()].map(t=>Math.abs(t.sum)/(Math.PI*1.65));
   const traced=paths.length===(mouse?1:2)?clamp(Math.min(...paths)):0;
   arcMotion+=clamp(12*dt)*(traced-arcMotion)
 }else if(phase==='board'&&(age-lead.duration)*u>=boardSeconds(opts.id))go('contact');
 else if(phase==='contact'&&fingers.size===2&&accepted.every(Boolean)){
   if(Math.abs(contactAt[0]-contactAt[1])<.68&&age-pairStart>.115)pass();
   else if(Math.abs(contactAt[0]-contactAt[1])>=.68){clear();say('Lift and tap both closer together')}
 }else if(phase==='flight'){
   flightClock+=dt*(off()?opts.twistRate:u);
   if(flightClock>=flightSeconds(opts.id))go('stick')
 }
 else if(phase==='stick'&&fingers.size===(mouse?1:2)){stuck+=dt;if(stuck>.46)pass()}
 else if(phase==='turn'&&desk&&age>=.44){angle+=Math.sign(aim-angle)*Math.min(Math.abs(aim-angle),dt*115);if(Math.abs(aim-angle)<.01)go('finish')}
 let timed=opts.level&&['circle','contact','block','wrap','stick','salute','finish'].includes(phase);timer=timed?Math.max(0,opts.level-age):0;
 if(timed&&age>=opts.level){misses++;stop(true)}
}
function view(full=opts.full){
 let v={z:0,lift:0,pitch:0,yaw:0,twist:0,flight:0,spin:0,arm:0,salute:0,stroke:0,run:0,circle:-1,plant:0,hits:[0,0],wrap:0,stick:0,mixShot:0};
 let t=age*opts.speed,a=entry(),h=half(),c=a===0?-.26:Math.abs(a)===90?0:.38;
 let hands=mouse?1:2,held=fingers.size/hands,raised=[...fingers.values()].reduce((k,p)=>k+clamp((p.sy-p.y)/Math.max(32,H*.1)),0)/hands;
 if(phase==='ready'||phase==='signal'){v.arm=phase==='signal'?ease((t-.32)/.85):0}
 if(phase==='salute'){v.arm=1;v.salute=raised}
 if(phase==='run'){v.arm=1-ease(t/.75);v.z=distance;v.salute=1-ease(t/.38);v.run=ease(t/.4);v.stroke=lastSide*(1-2*ease((age-lastBeat)/.38))*clamp(speed+.4);v.pitch=9*ease((distance-8)/7)}
 if(phase==='circle'){
   v.z=distance;v.pitch=9*ease((distance-8)/7);v.run=1;v.cycle=cadence%1;
   v.gather=Math.max(ease(arcMotion/.35),1-clamp(speed/1.5));
   v.stroke=-Math.sin(2*Math.PI*cadence)*(1-v.gather);
   v.striding=speed>.88;
   if(arcMotion>.32){v.circle=0;v.swing=.14*ease((arcMotion-.32)/.68)}
 }
 if(phase==='board'){
   let u=clamp((age-lead.duration)*opts.speed/boardSeconds(opts.id)),k=clamp((u-.37)/.63),a0=ease(k);
   v.lead=age<lead.duration;
   v.striding=lead.duration-age>.42;
   v.cycle=(cadence+age*1.58)%1;
   v.gather=clamp(1-(lead.duration-age)/.42);
   v.z=v.lead?lead.at(age):u<.37?mix(mark,16.35,u/.37):mix(16.35,18.55+c,k+k*k-k*k*k);
   const startSwing=.14*ease((arcMotion-.32)/.68);
   v.swing=v.lead?mix(startSwing,.188,ease(age/lead.duration)):mix(lead.duration?.188:startSwing,.423,clamp(u/.423));
   v.lift=u<.37?.16*Math.sin(Math.PI*u/.37):.33*a0+.27*Math.sin(Math.PI*k);
   v.circle=u;v.plant=ease((k-.44)/.56);
   v.pitch=9*ease((v.z-8)/7)+((c===0?84:64)-9)*a0;
   if(full)v.yaw=a*ease((k-.24)/.76);else if(a)transition(v,0,a,ease((k-.38)/.32))
 }
 if(['contact','block','wrap','flight'].includes(phase)){
   let support=phase==='contact'?0:phase==='block'?ease(age/.32):1;
   v.yaw=mix(a,h?180*opts.turn:0,support);v.lift=.33+.04*support;v.z=18.55+mix(c,h?.17:-.02,support);v.pitch=mix(c===0?84:64,84,support);
   if(!full&&phase==='block'&&Math.abs(a)===90)transition(v,a,180*opts.turn,support)
   v.plant=1;v.hits=phase==='contact'?accepted.map(Number):[1,1];
   if(phase==='wrap'){v.plant=1-ease(age/.3);v.lift+=.14*(1-v.plant);v.wrap=held}
   if(phase==='flight'){
    const {u,spin}=flightAt(flightClock,opts.id,opts.dir),s=ease(u);v.flight=u;v.spin=spin;v.z=mix(v.z,22,.65*u+.35*s);
    v.lift=(v.lift+(off()?.14:0))*(1-s)+(full?.91:.38)*Math.sin(u*Math.PI);
    v.stick=ease(((off()?190:178)+(off()?170:182)*(.6*u+.4*s)-302)/48);
    v.plant=off()?0:1-ease(u/.16);v.wrap=off()?1-ease((u-.57)/.26):0;
    if(full){v.twist=spin;v.yaw+=v.twist;v.pitch=mix(84,h?0:360,ease(u/.885))+28*ease((u-.75)/.135)*(1-ease((u-.885)/.115))}
    else{
      // The stable shot sees the mat all the way through the turn.
      v.pitch=84*(1-ease(u/.64))+15*ease(u/.46)*(1-ease((u-.68)/.32));
      if(opts.id===2)transition(v,180*opts.turn,0,ease((u-.34)/.24))
    }
   }
 }
 if(['stick','turn','finish','done'].includes(phase)){v.z=22;v.yaw=phase==='stick'?landing():angle;v.stick=phase==='stick'?1:phase==='turn'?1-ease(age/.44):0;
   if(full&&v.stick){let impact=phase==='stick'?age:.44;v.lift=-.073*(ease(impact/.17)-.36*ease((impact-.17)/.27))*v.stick}
   v.salute=phase==='finish'?raised:phase==='done'?1:0}
 return v
}
const inks=['#56f0ce','#ffc665'];
function ring(x,y,r,c,amt=1,weight=4){
 ctx.lineWidth=weight;ctx.strokeStyle=c;ctx.beginPath();ctx.arc(x,y,r,-Math.PI/2,-Math.PI/2+Math.PI*2*amt);ctx.stroke()
}
// Cross-dissolve between two lit gym views. Never obscure the scene with a solid overlay.
function transition(v,from,to,q){
 v.yaw=q>=1?to:from;
 if(q>0&&q<1){v.mixShot=q;v.altYaw=to}
}
const spinCtx=$('spinView').getContext('2d',{alpha:false});
function paint(){
 if(!gym||!W||!H)return;
 const tracking=phase==='flight'&&off()>0;
 let v=view(tracking?expanded:opts.full);
 ctx.clearRect(0,0,W,H);
 if(tracking){
   if(!expanded){
     // Copy the turning camera before the stable shot reuses the WebGL buffer.
     gym(view(true),opts,W,H);
     const source=$('gym'),w=source.width,h=source.height;
     // Match the actual camera aspect so portrait and landscape stay undistorted.
     const ratio=Math.min(1.8,Math.max(1.16,w/h));
     const cw=Math.min(w,h*ratio),ch=cw/ratio;
     if($('spinView').height!==Math.round(640/ratio))$('spinView').height=Math.round(640/ratio);
     spinCtx.drawImage(source,(w-cw)/2,(h-ch)/2,cw,ch,0,0,640,$('spinView').height)
   }
   const amount=Math.abs(v.spin);
   $('spinAngle').textContent=(opts.dir<0?'← ':'→ ')+Math.round(amount)+'° / '+off()+'°';
   $('spinBar').firstElementChild.style.transform='scaleX('+amount/off()+')'
 }
 if(v.mixShot){
   gym({...v,yaw:v.altYaw},opts,W,H);
   ctx.globalAlpha=v.mixShot;ctx.drawImage($('gym'),0,0,W,H);ctx.globalAlpha=1
 }
 points=gym(v,opts,W,H);judgeDraw($('coachView'),v,opts,phase,age,angle,desk,lastBeat,lastSide);
 const moving=phase==='circle'&&windowTime()>0,soon=phase==='run'&&opts.runWindow>0&&distance>=5.8;
 const count=$('count');count.hidden=!(moving||soon);
 if(!count.hidden){
   const left=Math.max(0,windowTime()-age);
   const urgency=soon?'Arm circle ahead':left>0?'Circle now':opts.level?'Finish circle':'Circle when ready';
   if($('countCue').textContent!==urgency)$('countCue').textContent=urgency;
   count.dataset.ready=soon?'yes':'no';
   $('seconds').textContent=soon?(leadMark-distance).toFixed(1)+' m':left?left.toFixed(1)+' s':'';
   count.lastElementChild.style.transform='scaleX('+clamp(soon?(leadMark-distance)/3.2:left/windowTime())+')'
 }
 if(phase==='contact'){
   let r=spotRadius();
   for(let [i,p] of points.entries()){
    ctx.fillStyle=accepted[i]?'#092638e8':'#142b3bcf';ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fill();
    ring(p.x,p.y,r,accepted[i]?'white':inks[i],1,4);
    handIcon(ctx,p.x,p.y,1.47*r,p.side,p.angle,inks[i],'#07263b');
    ctx.font='900 15px system-ui';ctx.textAlign='center';ctx.fillStyle='#092638';ctx.fillText(accepted[i]?'✓':i?'R':'L',p.x,p.y+6)
   }
 }
 if(phase==='circle'||phase==='stick'){
  for(let i of (mouse?[0]:[0,1])){
   let [x,y]=center(i),r=ringRadius(),t=[...fingers.values()].find(q=>q.i===i);
   ctx.fillStyle='#071f37ad';ctx.beginPath();ctx.arc(x,y,r+13,0,2*Math.PI);ctx.fill();
   ring(x,y,r,'#d8f4fc72',1,5);
   ring(x,y,r,inks[i],phase==='stick'?clamp(stuck/.46):clamp(Math.abs(t?.sum||0)/(Math.PI*1.65)),7);
   ctx.fillStyle=inks[i];ctx.font='bold '+Math.round(.70*r)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(accepted[i]?'✓':phase==='circle'?'↻':mouse?'●':i?'R':'L',x,y);ctx.textBaseline='alphabetic'
  }
 }
 for(let [i,el] of Array.from(pads.children).entries()){
  let on=phase==='run'?lastSide===(i?1:-1)&&age-lastBeat<.27:accepted[i]||[...fingers.values()].some(t=>i===t.i);
  el.classList.toggle('hit',on)
 }
 for(let t of fingers.values()){
   if(phase==='circle'&&t.trace.length){ctx.beginPath();for(let [x,y] of t.trace)ctx.lineTo(x,y);ctx.strokeStyle=inks[t.i];ctx.lineWidth=3;ctx.stroke()}
   ring(t.x,t.y,18,inks[t.i],1,3)
 }
 let m=phase==='run'?beats+' beats · '+distance.toFixed(1)+' m':phase==='flight'?(off()?sideText(opts.dir)+' · '+rateLabel():'No twist'):phase==='contact'?(half()?['Runway','90° sideways','T placement'][opts.grip]:'Toward mat'):phase==='ready'?(mouse?'Mouse rehearsal':'Touch rehearsal'):phase==='stick'?'Hold 0.5 s':'';
 let label=m+(timer&&(!moving||age>=windowTime()||opts.level!==windowTime())?'  '+timer.toFixed(1)+' s':'');if($('metric').textContent!==label)$('metric').textContent=label
}
let last=performance.now();
function frame(now){
 let dt=Math.min(.06,(now-last)/1000);last=now;
 if(!paused&&gym)advance(dt);
 if(gym&&(!drawn||(!paused&&!['ready','done'].includes(phase)))){paint();drawn=true}
 requestAnimationFrame(frame)
}
function error(e){$('phase').textContent='Unable to open the gym';$('hint').textContent=e.message;action.hidden=true}
$('gym').addEventListener('webglcontextlost',e=>{e.preventDefault();stop();gym=null});
$('gym').addEventListener('webglcontextrestored',()=>makeGym($('gym')).then(g=>{gym=g;drawn=false}).catch(error));
measure();makeGym($('gym')).then(g=>{gym=g;go('ready');paint()}).catch(error);requestAnimationFrame(frame);
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js?build=8',{scope:'./',updateViaCache:'none'}).then(async reg=>{
 const done=()=>{if(!reg.active||!reg.active.scriptURL.endsWith('sw.js?build=8')||reg.active.state!=='activated')return;$('app').dataset.cached='yes';if($('offline'))$('offline').textContent='Ready offline on this browser.'};
 done();reg.installing?.addEventListener('statechange',done);reg.waiting?.addEventListener('statechange',done);navigator.serviceWorker.addEventListener('controllerchange',done)
}).catch(()=>{$('app').dataset.cached='no'});
