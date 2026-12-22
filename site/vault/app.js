import '/pov-assets/press.js';
import {scoreBook,tip,review} from './score.js?build=25';
import {recordResult,showResult,showStandings,clearScores} from './meet.js?build=25';
import {wrapGuide,wrapCheck,drawWrap} from './wrap.js?build=16';
import {mark,leadMark,flightAt,flightSeconds,boardSeconds,runIn,joinBoard} from './motion.js?build=23';
import {makeGym,contact,tablePlantZ,handIcon,map,clamp,ease,mix} from './gym.js?build=25';
import {judgeDraw,loaded} from './judge.js?build=26';
const $=id=>document.getElementById(id), stage=$('stage'), hud=$('guide'), ctx=hud.getContext('2d'), modal=$('sheet'), body=$('sheetBody'), pads=$('pads'),action=$('action');
const vaults=['Front Handspring','Half-On / No Twist Off','Half-On / Half Twist Off','Half-On / Full Twist Off','Tsuk · Entry drill','Tucked Tsukahara','Yurchenko · Entry drill','Tucked Yurchenko'];
const patterns=['Both toward the runway','Both sideways · 90°','One sideways, one back · T'];
const names={wrap:'Wrap after block',roundIn:'Round-off entry',round:'Round-off hands',ready:'Coach preview',signal:'Judge signal',salute:'Return salute',run:'Approach',circle:'Hurdle',board:'Board & reach',contact:'Table contact',block:'Block',flight:'Flight',stick:'Stick the landing',turn:'Find a judge',finish:'Final salute',done:'Rep complete'};
const order=['signal','salute','run','circle','board','contact','block','flight','stick','turn','finish'];
const opts={easy:true,meet:false,scoring:false,tips:false,id:0,grip:0,turn:1,dir:1,judge:-1,tight:true,buttons:true,twistRate:.2,runWindow:3,landWindow:3,full:true,assist:false,speed:1,level:0};
try{const saved=JSON.parse(localStorage.getItem('vault.pov.settings')||'{}');for(const k of ['full','speed','assist','level','dir','judge','buttons','tight','easy','scoring','meet','tips','twistRate','runWindow','landWindow'])if(typeof saved[k]===typeof opts[k])opts[k]=saved[k]}catch{}
opts.scoring=false;
let gym,W=0,H=0,phase='ready',age=0,distance=0,speed=0,lastBeat=-10,lastSide=0,beats=0,paused=false,miss=false,misses=0,assisted=false,angle=0,desk=0,aim=0,timer=0,offset=0,startAt='signal',frozen=false,installed=false,promptInstall,feedback='',timeTip=0,accepted=[false,false],points=[],fingers=new Map(),discard=new Set(),pairStart=-5,contactAt=[0,0],blockTime=0,wrapTime=0,stuck=0,drawn=false;
const rates=[[.125,'⅛ speed'],[.2,'⅕ speed'],[.35,'0.35×'],[.5,'½ speed'],[1,'Normal']];
if(!rates.some(([r])=>r===opts.twistRate))opts.twistRate=.2;
if(![0,2,3,5].includes(opts.runWindow))opts.runWindow=3;
if(![0,2,3,5].includes(opts.landWindow))opts.landWindow=3;
let saluteSide=1,initialSide=0,landingCue=false,holdStart=0,holdAt=null,landError=null,assistHold=false;
const touchTime=()=>flightSeconds(opts.id);
// Give the tuck time to open before asking for a landing. Preserve the
// selected response window and its countdown in actual seconds.
const landingAt=()=>tuck()?.78:.70;
const timeLeft=()=>Math.max(0,(touchTime()-flightClock)/descentRate());
function descentRate(){
 const normal=off()?opts.twistRate:opts.speed;
 const slow=opts.landWindow?Math.min(normal,(1-landingAt())*touchTime()/opts.landWindow):normal;
 if(holdAt===null||!holding())return slow;
 const target=tuck()?1.43:off()?.93:Math.max(.92,opts.speed);
 return slow+(target-slow)*ease((age-holdStart)/.105)
}
const holding=()=>assistHold||fingers.size===(mouse?1:2);
const strokeLimit=()=>Math.min(52,Math.max(19,Math.min(H*.11,W*.095)));
const diagonal=()=>off()?(opts.dir<0?'↖':'↗'):'↑';
let lastMiss='',circleAt=null,impactAge=0,wrappedByTouch=false;
const tightWrap=()=>!mouse&&opts.tight&&off()>0;
const wrapSide=()=>opts.dir<0?'left':'right';
const wrapHint=()=> opts.easy?'Push up and a little inward. Leave a gap.':'Slide up and bring both fingers close together toward the '+wrapSide()+'.';
let flightClock=0,expanded=false,incoming=0,lead=null,cadence=0,arcMotion=0;
const windowTime=()=>opts.level?Math.min(opts.runWindow,opts.level):opts.runWindow;
const rateLabel=()=>opts.twistRate+'×';
const half=()=>opts.id!==0,off=()=>[0,0,180,360][opts.id]||0,entry=()=>half()?(opts.grip?90:180)*opts.turn:0,landing=()=>[0,180,0,180,180,180,180,180][opts.id],progress=()=>{let phases=opts.id>=6?[...order.slice(0,4),'roundIn','round',...order.slice(4)]:order.slice();if(off())phases.splice(phases.indexOf('flight'),0,'wrap');return phases};
const tuck=()=>opts.id===5||opts.id===7;
const roundStart=()=>opts.id>=6;
const help={roundIn:'Follow the approach to the hand mat.',round:'Tap both prints on the mat before the board.',signal:'Watch the judge on the left raise the green paddle.',salute:'Swipe up on either side to salute with one arm.',run:'Tap left and right in turn to run.',circle:'Trace a circle with each finger at the same time.',board:'Arms by the head. Reach toward the table.',contact:'Place both fingers on the prints and slide up together.',block:'Push up from both prints.',flight:'Spot the mat. Bring both arms forward.',stick:'Arms straight forward at chest height. Hold both sides.',turn:'Tap the side you want to turn toward.',finish:'Swipe up with both fingers together, one on each side.',ready:'Stay in one spot. Tap the vault name to change it.',done:'Both salutes complete.'};
// One real mouse pointer drives both arms. Touch still needs two independent pointers.
let mouse=matchMedia('(pointer: fine)').matches;
const used=new Set();
const mouseHelp={
 ready:'Use your mouse. Click the vault name to change it.',
 salute:'Drag up on either side to salute with that arm.',
 circle:'Hold the left button and trace the ring once in either direction.',
 contact:'Click one print. Drag up from the other.',
 block:'Drag up from either print.',
 stick:'Hold the left button for half a second to stick with both arms forward.',
 turn:'Click either side to turn toward a judge.',
 finish:'Drag up once with the left mouse button to raise both arms.'
};
function runHint(){
 return opts.buttons?'Alternate left and right mouse buttons anywhere in the practice area.':'Left-click alternate sides of the practice area to run.';
}
function pointerMode(e){
 if(!e.pointerType||paused||fingers.size)return;
 const next=e.pointerType==='mouse';
 if(next!==mouse){clear();mouse=next;labels();drawn=false}
}
const padText={salute:['Raise ↑','Raise ↑'],run:['Tap','Tap'],circle:['Circle','Circle'],stick:['Hold','Hold'],turn:['Turn left','Turn right'],finish:['Salute ↑','Salute ↑']};
function store(){try{const {full,assist,speed,level,dir,judge,buttons,tight,easy,scoring,meet,tips,twistRate,runWindow,landWindow}=opts;localStorage.setItem('vault.pov.settings',JSON.stringify({full,assist,speed,level,dir,judge,buttons,tight,easy,scoring,meet,tips,twistRate,runWindow,landWindow}))}catch{}}
const sideText=d=>d<0?'Left':'Right';
function displayJudge(){
 if(![-1,0,1].includes(opts.judge))opts.judge=-1;
 $('judge').hidden=!opts.judge;
 $('sideName').textContent=sideText(opts.judge)+' judge';
 $('switchJudge').setAttribute('aria-label',sideText(opts.judge)+' judge view. Switch to '+sideText(-opts.judge).toLowerCase()+' judge');
 drawn=false
}
function readVaultLink(){
 const id=/^#[0-7]$/.test(location.hash)?+location.hash.slice(1):0;
 if(modal.open)close();
 opts.id=id;opts.grip=(id===4||id===5)?1:0;begin('ready',false)
}
window.addEventListener('hashchange',readVaultLink);
if(/^#[0-7]$/.test(location.hash))opts.id=+location.hash.slice(1);
displayJudge();
loaded.then(()=>{drawn=false}).catch(()=>{$('judge').hidden=true});
$('switchJudge').addEventListener('pointerdown',e=>e.stopPropagation());
$('switchJudge').onclick=()=>{opts.judge*=-1;displayJudge();store()};
function say(s){feedback=s;timeTip=1.8;$('tip').textContent=s}
let releaseTimer=0;
function clear(){clearTimeout(releaseTimer);releaseTimer=0;if(mouse&&phase==='contact')$('hint').textContent='Click one print. Drag '+diagonal()+' from the other.';for(const k of fingers.keys())discard.add(k);fingers.clear();accepted=[false,false];pairStart=-5;stuck=0;holdAt=null;assistHold=false}
function go(p,keep=false){
 if(!keep)clear();age=0;phase=p;stage.dataset.phase=p;stage.dataset.landing='no';drawn=false;miss=false;timeTip=0;feedback='';$('tip').textContent='';
 if(p==='contact')contactAt=[-5,-5];
 if(p==='block'||p==='wrap'){accepted=[false,false];for(const t of fingers.values()){t.sx=t.x;t.sy=t.y;t.start=0}}
 if(p==='circle'){
   incoming=speed*opts.speed||4.1;
   distance=opts.runWindow?leadMark:mark;
   arcMotion=0
 }
 if(p!=='flight'&&p!=='stick')landingCue=false;
 if(p==='flight'){flightClock=0;expanded=opts.full;landingCue=false}
 if(p==='stick'&&opts.landWindow&&!keep){return landingPractice()}
 if(p==='run'){cadence=0;lead=null}
 $('count').hidden=true;$('spinPanel').hidden=p!=='flight'||!off();
 if(p==='flight'&&off())syncFlightPanel();
 if(p==='turn'){angle=landing();aim=angle;desk=0}

 labels()
}
let book=scoreBook(),meetResult=null,manualRetries=0;
function deduct(reason,n=1,key=phase){
 if(opts.scoring&&startAt==='signal')book.mark(key,reason,n)
}
function lesson(){
 const text=opts.tips?tip(opts.id,landingCue?'stick':phase):'';
 $('lesson').hidden=!text;$('lesson').textContent=text;
}
function labels(){
 lesson();document.querySelector('[data-share-tool]').dataset.lesson=String(opts.id);
 $('title').textContent=vaults[opts.id];$('phase').textContent=names[phase];
 stage.dataset.input=mouse?'mouse':'touch';
 $('badge').textContent=(opts.full?'Body view':'Stable view')+' · '+(mouse?'Mouse': 'Touch')+(opts.assist?' · Assist':'');
 const cues=mouse?mouseHelp:help;
 $('hint').textContent=mouse&&phase==='run'?runHint():cues[phase]||help[phase];
 if(phase==='round')$('hint').textContent=mouse?'Click each print on the hand mat.':'Tap both mat prints, together or one at a time.';
 if(phase==='board'&&roundStart())$('hint').textContent='Backward board contact. Watch for the table.';
 if(phase==='board'&&[4,5].includes(opts.id))$('hint').textContent='Forward board contact. Turn toward the table.';
 if(phase==='flight'&&tuck())$('hint').textContent='Backward tuck. Spot the mat as the athlete opens.';
 if(phase==='flight'&&off())$('hint').textContent='Follow the turn. Get ready to reach forward as the mat comes into view.';
 if(phase==='round')$('hint').textContent='Tap each side of the practice area to place both hands on the mat.';
 if(phase==='contact')$('hint').textContent=mouse?'Click one side, then hold the other side to plant both hands.':'Hold one finger on each side of the practice area to place both hands.';
 if(phase==='block')$('hint').textContent='From contact, slide up to push off.';
 if(phase==='wrap')$('hint').textContent=mouse?'Now drag '+wrapSide()+' to wrap.':'Now slide '+wrapSide()+(opts.tight?' and slightly inward':' together')+' to wrap.';
 $('vJudges').hidden=phase!=='turn'||!opts.assist;
 $('watchDemo').hidden=phase!=='ready'&&phase!=='done';
 $('vTools').hidden=['ready','done'].includes(phase);
 $('assistMode').textContent=opts.assist?'Use gestures':'Use buttons';
 let pad=padText[phase];
 if(phase==='turn')pad=landing()===180?['Right judge','Left judge']:['Left judge','Right judge'];
 if(mouse){
   if(phase==='run')pad=opts.buttons?['Left click','Right click']:['Click left','Click right'];
   else if(phase!=='turn')pad=null
 }
 pads.hidden=!pad;Array.from(pads.children).forEach((el,i)=>el.lastElementChild.textContent=pad?.[i]||'');
 if(landingCue&&phase==='flight')landingLabels();
 if(phase==='stick'&&opts.landWindow)$('hint').textContent=holdAt!==null?'Keep holding through touchdown.':mouse?'Press the left button now.':'Press both sides now.';
 let can=opts.assist&&(phase==='flight'&&landingCue||['salute','circle','round','contact','block','wrap','stick','finish','run'].includes(phase));
 action.disabled=false;action.hidden=!can&&phase!=='ready'&&phase!=='done';
 action.textContent=phase==='ready'?'Start rep':phase==='done'?'Repeat':landingCue?'Reach forward':({round:'Place both hands',salute:'Salute',finish:'Final salute',run:'Pump',circle:'Circle',contact:'Place hands',block:'Block',wrap:'Wrap '+wrapSide(),stick:'Stick'})[phase]||'Continue';
 $('pause').disabled=['ready','done'].includes(phase);$('pause').style.opacity=$('pause').disabled?.45:1;
 let steps=progress(),pos=steps.indexOf(phase);$('progress').innerHTML=steps.map((q,i)=>'<i class="'+(q===phase?'active':i<pos||phase==='done'?'done':'')+'"></i>').join('')
}
function begin(p='signal',ask=true){
 if(!ask||!half()){const hash='#'+opts.id;if(location.hash!==hash)history.replaceState(null,'',hash)}
 if(half()&&ask){choose(p);return}
 close();book=scoreBook();meetResult=null;manualRetries=0;startAt=p;distance=0;lead=null;arcMotion=cadence=0;speed=0;beats=0;lastBeat=-10;lastSide=0;angle=0;aim=0;desk=0;misses=0;assisted=false;wrappedByTouch=false;used.clear();blockTime=wrapTime=0;initialSide=0;landError=null;lastMiss='';circleAt=null;go(p)
}
function show(html){paused=true;clear();body.innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
function close(){modal.close();paused=false;clear();if(phase==='run'){lastBeat=-10;speed=0;lastSide=0}}
function btn(id,label,primary=false){return '<button type="button" id="'+id+'" class="'+(primary?'solid':'')+'">'+label+'</button>'}
function select(k,title,items,value=opts[k]){
 return '<label class="row">'+title+'<select id="set-'+k+'">'+items.map(([v,n])=>'<option value="'+v+'" '+(value===v?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'
}
const directions=[[1,'Right'],[-1,'Left']];
function choose(p,selection=opts){
 if(selection.id>=4){
   const ro=selection.id>=6,salto=selection.id===5||selection.id===7;
   show('<small>Coach preview</small><h2>'+vaults[selection.id]+'</h2><p>'+(ro?'Trace the circle, tap both prints on the hand mat, then come onto the board backward. Watch the back handspring to the table.':'Approach the board facing forward. The athlete turns a quarter turn to the table.')+'</p>'+select('turn',ro?'Round-off direction':'Turn onto table',directions,selection.turn)+'<p class="note">'+(salto?'Advanced preview · Backward salto in tuck.':'Entry and repulsion drill · No salto.')+' Hand placement and timing are for coach review.</p><div class="foot">'+btn('back','Back')+btn('startEntry','Start',true)+'</div>');
   $('back').onclick=()=>settings(selection.id,{...selection,part:p});
   $('startEntry').onclick=()=>{Object.assign(opts,selection,{turn:+$('set-turn').value,grip:ro?0:1});store();displayJudge();begin(p,false)};
   return
 }
 const twistDegrees=[0,0,180,360][selection.id];
 let direction=selection.turn,spin=selection.dir;
 const twist=twistDegrees?'<div class="row twist"><span>Twist off · '+twistDegrees+'°</span><div role="group" aria-label="Twist off direction"><button type="button" data-spin="-1">← Left</button><button type="button" data-spin="1">Right →</button></div></div>':'';
 show('<small>'+vaults[selection.id]+'</small><h2>How do you place your hands?</h2><p>Choose your entry for this rep. Each picture looks down from the runway, with the landing mat at the top.</p>'+select('turn','Turn onto table',directions,direction)+twist+(twistDegrees?select('repRate','Twist speed',rates,selection.twistRate):'')+'<div class="grips">'+patterns.map((name,i)=>'<button type="button" data-grip="'+i+'"><canvas></canvas><span>'+name+'</span></button>').join('')+'</div><p class="note">Mint is your left hand. Gold is your right. These are options to review with your coach. Each target checks position only.</p><div class="foot">'+btn('back','Back')+'</div>');
 function draw(){body.querySelectorAll('.grips canvas').forEach((c,i)=>map(c,{...selection,turn:direction,grip:i}))}
 function pickSpin(d){spin=d;body.querySelectorAll('[data-spin]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.spin===d)))}
 body.querySelectorAll('[data-spin]').forEach(el=>el.onclick=()=>pickSpin(+el.dataset.spin));pickSpin(spin);
 draw();$('set-turn').onchange=e=>{direction=+e.target.value;draw()};
 body.querySelectorAll('[data-grip]').forEach(el=>el.onclick=()=>{selection.grip=+el.dataset.grip;selection.turn=direction;selection.dir=spin;if(twistDegrees)selection.twistRate=+$('set-repRate').value;Object.assign(opts,selection);displayJudge();store();begin(p,false)});
 $('back').onclick=()=>settings(selection.id,{...selection,part:p})
}
let menuDraft=null;
function settings(id=opts.id,draft=null){
 const temp={...opts,...draft,id};
 const row=(k,label,items)=>select(k,label,items,temp[k]);
 const switches='<div class="switches">'+[['tips','Tips'],['meet','Meet board']].map(([k,label])=>'<label>'+label+'<input type="checkbox" role="switch" id="set-'+k+'" '+(temp[k]?'checked':'')+'></label>').join('')+'</div><p class="note" id="rule" hidden></p>';
 const primary=select('part','Practice',[['signal','Full rep'],['circle','Hurdle & board'],['contact','Contact & block'],['stick','Landing & salute']],draft?.part||'signal')+
   row('full','Camera',[[false,'Stable view'],[true,'Full rotation']]);
 const timing=row('runWindow','Hurdle cue',[[3,'Moving · 3 seconds'],[5,'Moving · 5 seconds'],[2,'Moving · 2 seconds'],[0,'Pause at marker']])+
   row('landWindow','Landing cue',[[3,'3 seconds'],[5,'5 seconds'],[2,'2 seconds'],[0,'Untimed hold']])+
   row('twistRate','Twist speed',rates)+row('speed','Other playback',[[.65,'Slow'],[1,'Standard'],[1.25,'Quick']])+
   row('level','Response time',[[0,'No timer'],[5,'5 seconds'],[3,'3 seconds']]);
 const controls=row('easy','Touch block',[[true,'Easy'],[false,'Precise']])+
   row('tight','Touch twist',[[true,'Squeeze'],[false,'Parallel swipe']])+
   row('buttons','Mouse run',[[true,'Left / right buttons'],[false,'Click opposite sides']])+
   row('assist','Controls',[[false,'Mouse or touch'],[true,'Allow assist']])+
   row('judge','Judge view',[[-1,'Left judge'],[1,'Right judge'],[0,'Off']]);
 show('<div class="setup"><small>Vault POV</small><h2>Choose a vault</h2><div class="vaults">'+vaults.map((v,i)=>'<button type="button" data-vault="'+i+'" aria-pressed="'+(id===i)+'">'+v+'</button>').join('')+'</div><p id="placement" class="note"></p>'+primary+switches+
   '<details id="timing"><summary>Timing and playback</summary>'+timing+'</details><details id="controls"><summary>Controls and judge view</summary>'+controls+'</details>'+
   '<details id="localMeet"><summary>Scores on this device</summary><p class="note" id="groupTitle"></p><div id="localScores"></div>'+btn('clearBoard','Clear local scores')+'</details>'+
   '<div class="links">'+btn('how','Control guide')+'</div><p class="note">Stay still. Full rotation may cause discomfort.</p>'+
   '<div class="foot launch">'+btn('back','Cancel')+btn('play','Start rep',true)+'</div></div>');
 function info(){
   const level=Number($('set-level').value);
   $('groupTitle').textContent=vaults[temp.id]+' · '+(level?level+' s':'Untimed')+' · Top five of the last 20 per group';
   showStandings($('localScores'),{id:temp.id,level});
   const scored=$('set-meet').checked,full=$('set-part').value==='signal';
   $('rule').hidden=!scored&&!$('set-tips').checked;
   $('rule').textContent=[scored?(full?'Save full reps here as Guest. Add a nickname after the salute. Each retry costs 0.5 of 10 practice points.':'Drills are unscored. Choose Full rep for a score.'):'',$('set-tips').checked?'Tips appear below the controls.':''].filter(Boolean).join(' ')
 }
 $('clearBoard').onclick=()=>{
   if(!window.confirm('Clear all Vault practice scores in this browser?'))return;
   $('clearBoard').textContent=clearScores()?'Scores cleared':'Storage unavailable';
   meetResult=null;info();
 };
 for(const id of ['set-tips','set-meet','set-part','set-level'])$(id).onchange=info;
 function pick(i){
   temp.id=i;info();
   body.querySelectorAll('[data-vault]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.vault===i));
   $('placement').textContent=i>=4?(i%2?'Advanced · Backward tuck after table repulsion.':'Coach preview · Entry and repulsion without a salto.'):i>=2?'Next, choose your entry, twist direction and hand placement.':i?'Next, choose your entry and hand placement.':'Point both hands toward the landing mat.';
   $('play').textContent=i>=4?'Choose direction':i?'Choose hands':'Start rep'
 }
 function read(){
   for(const k of ['full','speed','level','assist','judge','buttons','tight','easy','meet','tips','twistRate','runWindow','landWindow'])temp[k]=['meet','tips'].includes(k)?$('set-'+k).checked:JSON.parse($('set-'+k).value);
   temp.part=$('set-part').value;return temp
 }
 pick(id);body.querySelectorAll('[data-vault]').forEach(el=>el.onclick=()=>pick(+el.dataset.vault));
 $('play').onclick=()=>{
   const {part,...values}=read();
   if(values.id){menuDraft=temp;choose(part,values)}
   else{Object.assign(opts,values);displayJudge();store();begin(part,false)}
 };
 $('back').onclick=()=>miss?stop(true):close();
 $('how').onclick=()=>{menuDraft=read();instructions()}
}
function instructions(){
 show('<small>Vault POV</small><h2>Control guide</h2><p><b>Moving hurdle</b> · Keep running until Circle now. Trace while the runway moves. The countdown shows time to the marker. With No timer, a missed circle waits there. Choose Pause at marker for the original drill.</p><p><b>Twists</b> · The turn starts at one-fifth speed by default. Use the speed button during flight to change it. Expand the turning POV for a rotating view or keep the stable camera and watch the window.</p><p>Click or tap the judge label to switch views. Choose Off in the vault menu to hide it.</p><h3>Learning tips</h3><p>Turn tips on in settings for short notes about the current checkpoint.</p><p>Switch on Tips for short facts about each phase. Read the vault notes again in the recap.</p><h3>Salutes</h3><p>Once the judge signals, swipe or drag up on either side. After sticking, turn toward either judge. Swipe up with both fingers, one on each side. A single mouse drag raises both arms for the final salute.</p><h3>Approach</h3><p>Alternate taps or mouse buttons. On a trackpad select Click opposite sides. Trace both rings with two fingers, or draw one loop with the mouse.</p><h3>Table</h3><p>Start with one finger on each print. For a straight block, slide both up. For a twist, slide both fingers up and slightly inward. A small squeeze counts. Leave space between your fingers. The dots only show the direction. Easy accepts a short stroke. Choose Precise under Touch block for a longer push and tighter wrap. Lift and replant on both prints to retry. You can choose Parallel swipe under Controls and judge view. With a mouse, click one print and drag from the second toward the arrow. These are rehearsal controls.</p><h3>Stick</h3><p>The circles are active as soon as they appear. Press both sides or hold the left mouse button. A check shows each press. The rings shrink toward touchdown. Keep holding until you see Stuck. The arms open and reach forward as the feet come down. Pick Untimed hold to practice after landing.</p><p>Choose Allow assist to practice with a single finger. Assisted actions are marked in the recap.</p><div class="foot">'+btn('back','Done',true)+'</div>');
 $('back').onclick=()=>settings(menuDraft.id,menuDraft)
}
function stop(failed=false){
 if(phase==='ready'||phase==='done')return;
 miss=failed;if(failed)lastMiss=phase;
 show('<small>'+vaults[opts.id]+'</small><h2>'+(failed?'Missed · '+names[phase]:'Paused')+'</h2><p>'+(failed?(phase==='stick'?'Hold through touchdown. Try the descent again.':'Time ran out. '+$('hint').textContent):landingCue?'Resume, then start a fresh hold through touchdown.':$('hint').textContent)+'</p><div class="foot">'+btn('resume',failed?'Retry stage':'Resume',true)+btn('reset','Restart')+btn('change','Change vault')+'</div>');
 $('resume').onclick=()=>{close();if(!failed&&landingCue&&timeLeft()<.75){landingPractice();return}if(failed){if(phase==='stick')landingPractice();else go(phase)}};$('reset').onclick=()=>begin(startAt);$('change').onclick=()=>settings()
}
function summary(){
 const side=desk<0?'Left':'Right',whole=startAt==='signal',landingOnly=startAt==='stick';
 const outcome=assisted?'Button assisted':used.size>1?'Mouse + touch':used.has('mouse')?'Mouse gestures':'Touch gestures';
 const lines=[];
 if(whole)lines.push(sideText(initialSide)+' arm at start',beats+' alternating beats');
 if(circleAt!==null)lines.push(circleAt>0?'Circle finished with '+circleAt.toFixed(1)+' s left':'Circle finished at the marker');
 if(roundStart()&&!landingOnly&&startAt!=='contact')lines.push('Round-off hands before board');
 if(!landingOnly)lines.push(half()?sideText(opts.turn)+' entry · '+patterns[opts.grip]:'Hands toward the mat');
 if(blockTime)lines.push('Block '+(wrapTime?'and twist ':'')+blockTime.toFixed(2)+' s after contact');
 if(wrappedByTouch)lines.push('Two-finger wrap detected');
 if(wrapTime)lines.push(off()+'° '+sideText(opts.dir).toLowerCase()+' twist');
 lines.push(landError===null?'Untimed hold':Math.abs(landError)<.005?'Hold began at touchdown':'Hold began '+Math.abs(landError).toFixed(2)+' s '+(landError<0?'before':'after')+' touchdown');
 lines.push(side+' judge · Both arms raised');
 const drills={circle:'Hurdle',contact:'Table',stick:'Landing'};
 const focus=lastMiss==='circle'?'circle':['contact','block'].includes(lastMiss)?'contact':['stick','finish'].includes(lastMiss)?'stick':null;
 show('<small>'+outcome+' · '+misses+' missed deadlines</small><h2>'+(whole?'Rep':'Practice')+' complete</h2><h3>'+vaults[opts.id]+'</h3>'+(meetResult?'<section id="meetResult"></section>':'')+(opts.tips?review(opts.id):'')+'<div class="map">'+(landingOnly?'':'<canvas id="recap"></canvas>')+'<p>'+lines.join('<br>')+'</p></div>'+
   '<h3>'+(focus?'Practice again · '+drills[focus]:'Practice a section')+'</h3><div class="drills">'+Object.entries(drills).map(([k,label])=>'<button type="button" data-drill="'+k+'" '+(k===focus?'class="focus"':'')+'>'+label+'</button>').join('')+'</div>'+
   '<div class="foot">'+btn('repeat','Repeat',true)+btn('change','Choose vault')+'</div>');
 if(meetResult)showResult($('meetResult'),meetResult,(opts.level?opts.level+' s':'Untimed')+' · '+(assisted?'Assist':'Gestures'));
 if($('recap'))map($('recap'),opts);
 $('repeat').onclick=()=>begin(startAt);$('change').onclick=()=>settings();
 body.querySelectorAll('[data-drill]').forEach(b=>b.onclick=()=>begin(b.dataset.drill,false))
}
function beat(i){
 if(age-lastBeat>1.15){if(lastSide&&beats)deduct('Break in the run');lastSide=0;}
 if(i===lastSide||age-lastBeat<.095){deduct(i===lastSide?'Repeated side':'Taps overlapped');say(mouse&&opts.buttons?'Alternate buttons, one click at a time':'Alternate sides');return}
 if(feedback){feedback='';$('tip').textContent=''}
 if(lastSide){beats++;speed=Math.min(4.75,speed+.69)}
 lastSide=i;lastBeat=age
}
function pass(){
 if(phase==='salute'){initialSide=saluteSide;go('run')}
 else if(phase==='circle'){
   const now=runIn(age,windowTime(),incoming);
   circleAt=Math.max(0,windowTime()-age);if(windowTime()&&age>windowTime())deduct('Circle finished after the marker',3);
   lead=joinBoard(now.z,now.speed,opts.speed,opts.id);
   go(roundStart()?'roundIn':'board')
 }
 else if(phase==='round'){lead={duration:0};go('board')}
 else if(phase==='contact'){go('block')}
 else if(phase==='block'){blockTime=Math.max(.01,age);go(off()?'wrap':'flight',!!off())}
 else if(phase==='wrap'&&blockTime>0){wrapTime=blockTime+Math.max(.01,age);wrappedByTouch=!mouse&&!opts.assist;go('flight')}
 else if(phase==='stick'){if(landError>0)deduct('Hold began after touchdown');impactAge=age;go('turn');say('Stuck! Release, then choose a judge.')}
 else if(phase==='finish'){
   if(opts.meet&&startAt==='signal'&&!meetResult)meetResult=recordResult(opts,assisted,misses+manualRetries);
   go('done')
 }
}
function landingPractice(){
 go('flight');flightClock=touchTime()*(opts.landWindow?landingAt():1);
 if(opts.landWindow)startDescent();else go('stick',true)
}
function landingLabels(){
 lesson();
 $('hint').textContent=mouse?'Hold the left button now through landing.':'Hold both circles now. Keep pressing through landing.';
 $('phase').textContent='Reach and hold';if(opts.assist){action.hidden=false;action.textContent='Hold'}
}
function startDescent(){
 landingCue=true;clear();$('countCue').textContent=mouse?'Hold now':'Hold both';landingLabels();stage.dataset.landing='yes';
}
function tryHold(){
 if(!opts.landWindow||!holding()||holdAt!==null)return;
 const diff=phase==='flight'?-timeLeft():age;
 if(diff>.32)return;
 holdAt=diff;holdStart=age;timeTip=0;feedback='';$('tip').textContent='';
 if(landingCue){$('phase').textContent='Arms set';$('hint').textContent='Keep holding through landing.'}
}
function assistPress(e){
 if(paused||!opts.assist||!opts.landWindow||!(phase==='stick'||phase==='flight'&&landingCue))return;
 e.preventDefault();action.setPointerCapture(e.pointerId);assistHold=true;assisted=true;tryHold()
}
$('vJudges').onclick=e=>{const d=Number(e.target.dataset.side);if(phase==='turn'&&!desk&&Math.abs(d)===1){assisted=true;desk=d;aim=angle+d*(landing()===180?-1:1)*90;labels()}};
$('watchDemo').onclick=()=>location.assign('./demo/#'+opts.id);
$('assistMode').onclick=()=>{clear();opts.assist=!opts.assist;store();labels()};
$('againCue').onclick=()=>{manualRetries++;if(phase==='stick'||phase==='flight'&&landingCue)landingPractice();else go(phase);say('Try this cue again')};
action.onpointerdown=assistPress;
action.onpointerup=action.onpointercancel=()=>{if(assistHold){assistHold=false;holdAt=null;stuck=0}};
action.onclick=()=>{if(phase==='ready'||phase==='done'){begin(phase==='done'?startAt:'signal',false);say('Rep started · Watch the judge')}else if(opts.assist){
 if(opts.landWindow&&(phase==='stick'||phase==='flight')){assisted=true;assistHold=true;tryHold();return}
 if(phase==='stick'&&age<.44){say('Let the feet settle first');return}
 assisted=true;if(phase==='run')beat(lastSide===-1?1:-1);else pass()
}};
// Keep a timed drill from advancing while the share code is visible.
const shareButton=document.querySelector('[data-share-tool]');
shareButton.addEventListener('toolshareopen',()=>{paused=true;clear()});
shareButton.addEventListener('toolshareclose',()=>{paused=false;clear()});
$('menu').onclick=()=>settings();$('pause').onclick=()=>stop();$('restart').onclick=()=>begin(startAt);
modal.addEventListener('cancel',e=>{e.preventDefault();if(miss)stop(true);else close()});
addEventListener('visibilitychange',()=>{if(document.hidden&&!paused)stop()});addEventListener('pagehide',()=>{if(!paused)stop()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!paused)stop()});
function measure(){
 let r=stage.getBoundingClientRect();const rotated=W>0&&Math.abs(W-r.width)>Math.max(34,W*.13);W=r.width;H=r.height;let d=Math.min(2,devicePixelRatio||1);
 const w=Math.round(W*d),h=Math.round(H*d);if(hud.width!==w||hud.height!==h){
   // Browser bars resize the viewport during play. A hold does not depend on distance.
   if(rotated&&!paused&&fingers.size)stop();
   hud.width=w;hud.height=h;
 }
 if(W&&H)ctx.setTransform(w/W,0,0,h/H,0,0);
 stage.style.setProperty('--stage-height',H+'px');drawn=false
}
new ResizeObserver(measure).observe(stage);
hud.addEventListener('contextrestored',measure);
function fit(){
 const vv=window.visualViewport;
 const size=vv?vv.height:innerHeight;
 const shell=$('app');shell.style.position='absolute';shell.style.top=(vv?.pageTop||0)+'px';shell.style.left=(vv?.pageLeft||0)+'px';shell.style.width=(vv?.width||innerWidth)+'px';
 $('app').style.setProperty('--fit',Math.floor(size)+'px');
 requestAnimationFrame(measure)
}
window.visualViewport?.addEventListener('scroll',fit);window.visualViewport?.addEventListener('resize',fit);addEventListener('resize',fit);addEventListener('pageshow',fit);fit();
function xy(e){let b=stage.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
function ringRadius(){return Math.min(67,W*.121,H*(phase==='circle'?.21:.12))}
function center(i){if(phase==='flight'||phase==='stick'){
 const x=H<435&&W>H*1.4?.36:.26;
 return [W*(mouse?.5:i?1-x:x),H*.75]
 }return mouse?[W*.5,H*.47]:[W*(i?.74:.26),H*.52]}
function spotRadius(){return Math.max(27,Math.min(64,W*.101,H*.145))}
function wrapFeedback(result){
 if(result==='close')return opts.easy?'Angle the slides slightly inward':'Bring your fingers closer together';
 if(result==='side')return 'Aim both fingers a little farther '+wrapSide();
 if(result==='cross')return 'Keep your fingers side by side';
 if(result==='pair')return 'Start with both fingers on the prints';
 return opts.easy?'Move both fingers up a little':'Slide both fingers up and inward'
}
function checkWrap(released=false){
 if(phase!=='block'||!tightWrap()||paused||fingers.size!==2)return;
 const pair=[...fingers.values()];
 const result=wrapCheck(wrapGuide(points,opts.dir,spotRadius(),H,opts.easy),pair);
 if(result==='wrapped'){wrappedByTouch=true;pass();return}
 if(released||pair.every(t=>t.sy-t.y>spotRadius()*(opts.easy?.48:.8))){
   const message=wrapFeedback(result);
   if(feedback!==message)say(message)
 }
}
// Switch only on a deliberate press. Some phones emit a synthetic mouse enter on resize.
// Native click handles touch, mouse and keyboard activation without moving the CTA between down and up.
function targetRadius(){return spotRadius()*(!mouse&&opts.easy?1.40:1.13)}
function onPrint(t){
 const p=points[t.i];return p&&Math.hypot(p.x-t.x,p.y-t.y)<=targetRadius()
}
function register(e){
 if(paused||phase==='ready'||phase==='done'||miss||e.target.closest('button,a,input,select,dialog,#judge,#spinPanel'))return;
 e.preventDefault();
 if(releaseTimer)clear();
 pointerMode(e);
 if(mouse!==(e.pointerType==='mouse'))return;
 if(mouse&&e.button!==0&&!(phase==='run'&&opts.buttons&&e.button===2))return;
 const approaching=phase==='board'&&lead&&(age-lead.duration)*opts.speed>=boardSeconds(opts.id)-.20;
 if(!approaching&&!['salute','run','circle','round','contact','block','wrap','stick','turn','finish'].includes(phase)&&!(phase==='flight'&&landingCue))return;
 discard.delete(e.pointerId);stage.setPointerCapture(e.pointerId);
 used.add(mouse?'mouse':'touch');
 let [x,y]=xy(e),i=x<W/2?0:1;
 if(mouse&&phase==='run'&&opts.buttons)i=e.button===2?1:0;
 if(mouse&&['circle','stick'].includes(phase))i=0;
 if(phase==='round'){
   if(!drawn)paint();
   accepted[i]=true;
   if(accepted.every(Boolean))pass();else say('Other hand · Tap the other side of the practice area');
   return
 }
 if(phase==='turn'){if(!desk){timeTip=0;feedback='';$('tip').textContent='';const side=i?1:-1;desk=(landing()===180?-1:1)*side;aim=angle+side*90;labels()}return}
 if(phase==='salute'){if(fingers.size)return;saluteSide=i?1:-1}
 if([...fingers.values()].some(t=>t.i===i))return;
 let t={i,x,y,button:e.button,sx:x,sy:y,trace:[],invalid:false,sum:0,angle:null,start:age};fingers.set(e.pointerId,t);
 if(phase==='run'&&fingers.size>1){for(let q of fingers.values())q.invalid=true;deduct('Both sides tapped together');say('One side at a time');return}
 if(phase==='block'&&!mouse&&fingers.size===1){
   feedback='';timeTip=0;$('tip').textContent=''
 }
 if(phase==='contact'){
   if(mouse){
     if(accepted[1-i])go('block',true)
     else if(accepted[i])deduct('Repeated the same print')
   }else{
     accepted[i]=true;contactAt[i]=age;
     if(fingers.size===2&&accepted.every(Boolean)){
       if(Math.abs(contactAt[0]-contactAt[1])>(opts.easy?1.25:.68)){deduct('Prints touched too far apart');clear();say('Place both fingers together');return}
       go('block',true)
     }
   }
 }
 if(phase==='stick'||phase==='flight')tryHold();
 if(fingers.size===2){
   pairStart=age;
   if(phase==='block'&&(tightWrap()||!mouse&&opts.easy)){
     const pair=[...fingers.values()];
     if(pair.some(q=>age-q.start>(opts.easy?1.25:.68))){deduct('Replant both prints together');clear();say('Start with both fingers on the prints');return}
     for(const q of pair){q.sx=q.x;q.sy=q.y}
   }
   if(phase==='circle'){accepted=[false,false];for(const q of fingers.values()){q.sum=0;q.trace=[]}}
 }
 drag(e)
}
function drag(e,up=false){
 let t=fingers.get(e.pointerId);if(!t||paused)return;
 if(mouse&&up!==true&&e.buttons!==(t.button===2?2:1)){clear();say('Use one mouse button at a time');return}
 let [x,y]=xy(e);t.x=x;t.y=y;
 let dx=x-t.sx,dy=y-t.sy,threshold=strokeLimit();
 if(phase==='circle'){
   const prev=t.trace.at(-1);
   if(!prev||Math.hypot(x-prev[0],y-prev[1])>1.5)t.trace.push([x,y]);
   if(t.trace.length>180)t.trace.shift();
   if(t.trace.length>=8){
     const xs=t.trace.map(p=>p[0]),ys=t.trace.map(p=>p[1]);
     const w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);
     let area=0;for(let j=1;j<t.trace.length;j++){const [a,b]=t.trace[j-1],[c,d]=t.trace[j];area+=(a-t.sx)*(d-t.sy)-(b-t.sy)*(c-t.sx)}
     const min=Math.max(12,Math.min(W,H)*.045);
     accepted[t.i]=w>min&&h>min&&Math.abs(area)>w*h*.9&&Math.hypot(x-t.sx,y-t.sy)<Math.max(w,h)*.53
   }
 }else if(phase==='salute'||phase==='finish'){
   accepted[t.i]=-dy>threshold&&Math.abs(dx)<-dy*1.35;
   if(accepted[t.i]&&(phase==='salute'||mouse||fingers.size===2&&accepted.every(Boolean)))pass();
   return
 }else if(phase==='block'){
   threshold=opts.easy?Math.max(12,threshold*.55):threshold;
   accepted[t.i]=-dy>=threshold&&Math.abs(dx)<-dy*2;
 }else if(phase==='wrap'){
   const pair=[...fingers.values()].sort((a,b)=>a.i-b.i);
   if(mouse)accepted[t.i]=dx*opts.dir>threshold*.62;
   else if(pair.length===2){
     const [l,r]=pair,dl=l.x-l.sx,dr=r.x-r.sx;
     const ok=(dl+dr)*opts.dir>threshold*.44&&(!opts.tight||dl-dr>Math.max(3,threshold*.16))&&Math.abs(dl)+Math.abs(dr)>threshold*.6;
     accepted=[ok,ok]
   }
 }
 if((mouse?accepted[t.i]:fingers.size===2&&accepted.every(Boolean))&&['circle','block','wrap'].includes(phase))pass()
}
// Touch screens can deliver the second fingertip's last position a frame
// after the first has lifted. Only the original pair can finish this stroke.
function endPush(){
 const pair=[...fingers.values()];
 const active=pair.some(t=>Math.hypot(t.x-t.sx,t.y-t.sy)>9);
 const message=!active?'Start on both prints and slide up':tightWrap()?wrapFeedback(wrapCheck(wrapGuide(points,opts.dir,spotRadius(),H,true),pair)):
   off()?'Slide both up and '+wrapSide():'Slide both up a little';
 if(active)deduct(message,3);
 clear();say(message)
}
function release(e){
 discard.delete(e.pointerId);let t=fingers.get(e.pointerId);if(!t)return;
 if(t.released&&e.type==='lostpointercapture')return;
 if(e.type!=='pointerup'||(mouse&&t.button!==e.button)){clear();say('Gesture interrupted. Try again.');return}
 if(phase==='block'||phase==='wrap'||phase==='finish'||phase==='salute'){
   const before=phase;drag(e,true);if(phase!==before)return;
   if(phase==='block'&&!mouse&&opts.easy){
     if(!releaseTimer&&fingers.size===2&&t.sy-t.y>=8){
       t.released=true;
       releaseTimer=setTimeout(()=>{if(phase==='block'&&fingers.get(e.pointerId)===t)endPush()},160);
     }else endPush();
     return
   }
   if(phase==='block'&&tightWrap()){
     const msg=fingers.size===2?wrapFeedback(wrapCheck(wrapGuide(points,opts.dir,spotRadius(),H,opts.easy),[...fingers.values()])):'Start with both fingers on the prints';
     deduct(msg,3);clear();say(msg+' · Retry from the prints');return
   }
   if(phase==='block'&&(mouse||fingers.size===1))deduct(off()?'Incomplete diagonal push':'Incomplete upward push',3);
   if(phase==='salute')deduct('Incomplete opening swipe');
   if(phase==='finish'&&fingers.size===1)deduct(mouse?'Incomplete salute':'Both swipes needed');
   if(phase==='finish'&&!mouse&&accepted[t.i]&&fingers.size===1)say('Use both hands together')
 }
 if(phase==='circle'&&fingers.size===1&&Math.abs(t.sum)>.12)deduct('Circle released before completion');
 if(phase==='contact'&&!mouse&&fingers.size===1)deduct('Only one handprint held');
 if((phase==='stick'||phase==='flight'&&landingCue)&&holding())deduct('Released before the stick',3,'stick');
 if(mouse&&phase==='contact'){
   fingers.delete(e.pointerId);
   const [x,y]=xy(e),p=points[t.i];
   if(Math.hypot(x-t.sx,y-t.sy)>24){say('Press and release in place');return}
   accepted[t.i]=true;
   if(accepted.every(Boolean))pass();
   else {feedback='';$('tip').textContent='';$('hint').textContent='Drag '+diagonal()+' from the '+(t.i?'mint':'gold')+' print.'}
   return
 }
 if(phase==='run'&&!t.invalid){
   if(Math.hypot(t.x-t.sx,t.y-t.sy)<42&&age-t.start<.58)beat(t.i?1:-1);
   else deduct('Run input held or dragged')
 }

 fingers.delete(e.pointerId);accepted[t.i]=false;stuck=0;holdAt=null;
 if(phase==='circle'&&fingers.size===0&&Math.abs(t.sum)>.12)say(mouse?'Keep the left button down for one full circle':'Keep both fingers down until both circles fill');
 if(phase==='block'&&!fingers.size)say(off()?'From the prints, push '+diagonal()+' in one stroke':'Push up from the prints')
}
stage.addEventListener('pointerdown',register);stage.addEventListener('pointermove',drag);stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',release);
stage.addEventListener('lostpointercapture',release);
stage.addEventListener('mousedown',e=>{
 if(mouse&&fingers.size&&e.buttons!==1&&e.buttons!==2){if(phase==='run')deduct('Both buttons pressed');clear();say('Use one mouse button at a time')}
});
addEventListener('blur',()=>{if(!paused)stop()});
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
 }else if(phase==='roundIn'&&(age-lead.duration)*u>=.92)go('round');
 else if(phase==='board'&&(age-lead.duration)*u>=boardSeconds(opts.id)){
   go('contact',fingers.size>0);
   for(const q of fingers.values()){if(!mouse){accepted[q.i]=true;contactAt[q.i]=0}q.sx=q.x;q.sy=q.y}
   if(!mouse&&fingers.size===2){go('block',true);say('Both hands placed · Push up')}
 }
 else if(phase==='flight'){
   const rate=off()?opts.twistRate:u;
   flightClock+=dt*(landingCue?descentRate():rate);
   if(!landingCue&&opts.landWindow&&flightClock>=touchTime()*landingAt()){flightClock=touchTime()*landingAt();startDescent()}
   if(flightClock>=touchTime()){
     const impactClock=flightClock;flightClock=touchTime();
     // A continuous early hold qualifies at impact. No second press is needed.
     if(landingCue&&holdAt!==null&&holding()){
       const overshoot=(impactClock-touchTime())/descentRate();
       stuck=Math.max(0,age-holdStart-overshoot);holdAt=-stuck;
     }
     go('stick',true);
     if(opts.landWindow&&holding()&&holdAt!==null&&stuck>=.28){landError=holdAt;pass()}
   }
 }
 else if(phase==='stick'){
   if(opts.landWindow){
     if(holding()&&holdAt!==null){stuck+=dt;if(stuck>=.28){landError=holdAt;pass()}}
     else if(age>.32){deduct('Missed touchdown',5);misses++;stop(true);return}
   }else if(holding()){stuck+=dt;if(stuck>.46)pass()}
 }
 else if(phase==='done'&&age>=.48&&!modal.open){summary();return}
 else if(phase==='turn'&&desk&&age>=.44){angle+=Math.sign(aim-angle)*Math.min(Math.abs(aim-angle),dt*115);if(Math.abs(aim-angle)<.01)go('finish')}
 let timed=opts.level&&!(phase==='stick'&&opts.landWindow)&&['circle','round','contact','block','wrap','stick','salute','finish'].includes(phase);timer=timed?Math.max(0,opts.level-age):0;
 if(timed&&age>=opts.level){deduct('Response window expired',5);misses++;stop(true)}
}
function view(full=opts.full){
 let v={saluteSide,open:0,z:0,lift:0,pitch:0,yaw:0,twist:0,flight:0,spin:0,arm:0,salute:0,stroke:0,run:0,circle:-1,plant:0,hits:[0,0],wrap:0,stick:0,mixShot:0};
 let t=age*opts.speed,a=entry(),h=half(),c=a===0?-.26:Math.abs(a)===90?0:.38;
 let hands=mouse?1:2,raised=[...fingers.values()].reduce((k,p)=>k+clamp((p.sy-p.y)/Math.max(32,H*.1)),0)/hands;
 if(phase==='ready'||phase==='signal'){v.arm=phase==='signal'?ease((t-.32)/.85):0}
 if(phase==='salute'){v.arm=1;v.salute=raised*hands}
 if(phase==='run'){v.arm=1-ease(t/.75);v.z=distance;v.salute=1-ease(t/.38);v.run=ease(t/.4);v.stroke=lastSide*(1-2*ease((age-lastBeat)/.38))*clamp(speed+.4);v.pitch=9*ease((distance-8)/7)}
 if(phase==='circle'){
   v.z=distance;v.pitch=9*ease((distance-8)/7);v.run=1;v.cycle=cadence%1;
   v.gather=Math.max(ease(arcMotion/.35),1-clamp(speed/1.5));
   v.stroke=-Math.sin(2*Math.PI*cadence)*(1-v.gather);
   v.striding=speed>.88;
   if(arcMotion>.32){v.circle=0;v.swing=.14*ease((arcMotion-.32)/.68)}
 }
 if(roundStart()&&['run','circle'].includes(phase))v.z*=.91;
 if(phase==='roundIn'||phase==='round'){
   const q=phase==='round'?1:clamp((age-lead.duration)*opts.speed/.92);
   v.mat=true;v.matU=q;v.lead=q===0&&age<lead.duration;v.striding=v.lead;v.cycle=(cadence+age*1.58)%1;v.z=q===0&&lead.duration?lead.at(age)*.91:mix(13.65,14.80,ease(q));
   v.pitch=mix(9,79,ease(q));v.lift=-.60*ease(q);v.run=q===0?1:0;
   v.gather=1;v.plant=ease((q-.54)/.46);v.hits=accepted.map(Number)
 }
 if(phase==='board'){
   let u=clamp((age-lead.duration)*opts.speed/boardSeconds(opts.id)),k=clamp((u-.37)/.63),a0=ease(k);
   v.lead=age<lead.duration;
   v.striding=lead.duration-age>.42;
   v.cycle=(cadence+age*1.58)%1;
   v.gather=clamp(1-(lead.duration-age)/.42);
   v.z=v.lead?lead.at(age):u<.37?mix(mark,16.35,u/.37):mix(16.35,tablePlantZ-.06+c,k+k*k-k*k*k);
   const startSwing=.14*ease((arcMotion-.32)/.68);
   v.swing=v.lead?mix(startSwing,.188,ease(age/lead.duration)):mix(lead.duration?.188:startSwing,.423,clamp(u/.423));
   v.lift=u<.37?.16*Math.sin(Math.PI*u/.37):.33*a0+.27*Math.sin(Math.PI*k);
   v.circle=u;v.plant=ease((k-.44)/.56);
   v.pitch=9*ease((v.z-8)/7)+((c===0?84:64)-9)*a0;
   if(full)v.yaw=a*ease((k-.24)/.76);else if(a)transition(v,0,a,ease((k-.38)/.32));
   v.entryU=u;
   if(roundStart()){
     const round=clamp(u/.47),reach=clamp((u-.47)/.53),turn=ease(round);
     v.mat=u<.47;v.mixShot=0;v.yaw=180*opts.turn*turn;
     const supportPitch=c===0?84:64;
     v.pitch=u<.47?mix(79,0,turn):(full?supportPitch-360:supportPitch)*ease(reach);
     // Accelerate out of the waiting hand contact and settle before the second plant.
     v.z=u<.47?mix(14.8,16.35,round*round*(2-round)):mix(16.35,tablePlantZ-.06+c,reach+reach*reach*(1-reach));
     v.lift=u<.47?mix(-.60,.22,turn):mix(.22,.33,ease(reach))+.39*Math.sin(Math.PI*reach)**2;
     v.plant=u<.47?1-ease(round/.33):ease((reach-.53)/.47);
     v.hits=v.mat?[1,1]:[0,0];v.circle=-1;v.swing=0
   }
 }
 if(['contact','block','wrap','flight'].includes(phase)){
   let support=phase==='flight'?ease(flightClock/.165):0;
   v.yaw=mix(a,h?180*opts.turn:0,support);v.lift=.33+.04*support;v.z=tablePlantZ-.06+mix(c,h?.17:-.02,support);v.pitch=mix(c===0?84:64,84,support);

   v.plant=1;v.hits=phase==='contact'?accepted.map(Number):[1,1];

   if(phase==='flight'){
    const {u,spin,fold,turn,rise}=flightAt(flightClock,opts.id,opts.dir);
    v.flight=u;v.spin=spin;v.z=mix(v.z,22,u);
    v.tuck=fold;v.postTurn=turn;v.rise=rise;
    // Eye travel is restrained independently of the illustrated body.
    v.lift=v.lift*(1-ease(u))+(full?1:.46)*rise;
    v.plant=1-ease(u/.105);
    v.wrap=off()?ease((u-.026)/.16)*(1-ease((u-.62)/.195)):0;
    v.open=off()?ease((u-.62)/.19)*(1-ease((u-.81)/.15)):0;
    v.stick=ease((u-.79)/.16);
    if(holdAt!==null)v.stick=Math.max(v.stick,ease((age-holdStart)/.32)*ease((u-.7)/.11));
    if(full){v.twist=spin;v.yaw+=v.twist;v.pitch=mix(v.pitch,h?0:360,ease(u/.885))+28*ease((u-.75)/.135)*(1-ease((u-.885)/.115))}
    else{
      // The stable shot sees the mat all the way through the turn.
      v.pitch=v.pitch*(1-ease(u/.64))+15*ease(u/.46)*(1-ease((u-.68)/.32));
      if(opts.id===2&&u>=.34)transition(v,180*opts.turn,0,ease((u-.34)/.24))
    }
    if(full&&tuck())v.pitch-=360*turn;
   }
 }
 if(['stick','turn','finish','done'].includes(phase)){v.z=22;v.yaw=phase==='stick'?landing():angle;v.stick=phase==='stick'?1:phase==='turn'?1-ease((age+Math.min(.2,impactAge)-.2)/.35):0;
   // Absorb impact even when an early hold passes on the touchdown frame.
   if(full&&v.stick){const impact=phase==='stick'?age:age+impactAge;
     v.lift=-.095*ease(impact/.14)*(1-ease((impact-.14)/.40))
   }
   if(phase==='finish'||phase==='done'){
     v.saluteSide=0; // both arms
     const lift=[0,0];
     for(const p of fingers.values())lift[p.i]=clamp((p.sy-p.y)/strokeLimit());
     v.salute=phase==='done'?1:mouse?Math.max(...lift):Math.min(...lift);
     if(!mouse&&phase==='finish')v.lifts=lift
   }
 }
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
 if(!gym||!W||!H||ctx.isContextLost?.())return;
 // A mobile GPU reset clears the canvas transform even if CSS dimensions are unchanged.
 ctx.setTransform(hud.width/W,0,0,hud.height/H,0,0);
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
     spinCtx.drawImage(source,(w-cw)/2,(h-ch)*(.5+.35*v.wrap),cw,ch,0,0,640,$('spinView').height)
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
 const trackingHold=landingCue&&phase==='flight',touchdown=opts.landWindow&&phase==='stick';
 const count=$('count');count.hidden=!(moving||soon||trackingHold||touchdown);
 if(trackingHold||touchdown){
   const left=touchdown?0:timeLeft();
   const waiting=mouse?'Hold now':fingers.size===1?(fingers.values().next().value.i?'Add left':'Add right'):'Hold both';
   const msg=holdAt!==null?'Keep holding':waiting;
   if($('countCue').textContent!==msg)$('countCue').textContent=msg;
   const hint=holdAt!==null?'Arms forward. Hold until you see “Stuck!”':mouse?'Hold the left button now through landing.':'Hold both circles now. Keep pressing through landing.';
   if($('hint').textContent!==hint)$('hint').textContent=hint;
   $('seconds').textContent=left.toFixed(1)+' s';count.dataset.ready=holdAt!==null?'hold':'no';
   count.lastElementChild.style.transform='scaleX('+clamp((1-flightClock/touchTime())/(1-landingAt()))+')'
 }else if(!count.hidden){
   const left=Math.max(0,windowTime()-age);
   const urgency=soon?'Arm circle ahead':left>0?'Circle now':opts.level?'Finish circle':'Circle when ready';
   if($('countCue').textContent!==urgency)$('countCue').textContent=urgency;
   count.dataset.ready=soon?'yes':'no';
   $('seconds').textContent=soon?(leadMark-distance).toFixed(1)+' m':left?left.toFixed(1)+' s':'';
   count.lastElementChild.style.transform='scaleX('+clamp(soon?(leadMark-distance)/3.2:left/windowTime())+')'
 }
 if(['round','contact','block','wrap'].includes(phase)){
   let r=spotRadius();
   const guide=phase==='wrap'&&tightWrap()?wrapGuide(points,opts.dir,r,H,opts.easy):null;
   if(guide)drawWrap(ctx,guide,points,[...fingers.values()],inks);
   for(let [i,p] of points.entries()){
    if(phase==='block'||phase==='wrap'){
      const x=p.x,y=p.y,d=phase==='wrap'?opts.dir:0,len=r*.84;
      ctx.lineCap='round';ctx.lineJoin='round';ctx.fillStyle='#082439cf';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
      ring(x,y,r,accepted[i]?'white':inks[i],1,3);
      ctx.save();ctx.translate(x,y);ctx.rotate(guide?Math.atan2(guide.ends[i].x-x,y-guide.ends[i].y):d*Math.PI/4);
      ctx.beginPath();ctx.moveTo(0,len*.48);ctx.lineTo(0,-len*.60);ctx.moveTo(-len*.45,-len*.13);ctx.lineTo(0,-len*.62);ctx.lineTo(len*.45,-len*.13);
      ctx.lineWidth=Math.max(3,r*.145);ctx.strokeStyle=inks[i];ctx.stroke();ctx.restore();
      continue
    }
    ctx.fillStyle=accepted[i]?'#092638e8':'#142b3bcf';ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fill();
    ring(p.x,p.y,r,accepted[i]?'white':inks[i],1,4);
    handIcon(ctx,p.x,p.y,1.47*r,p.side,p.angle,inks[i],'#07263b');
    if(off()&&!guide){
      ctx.save();ctx.fillStyle='#082439';ctx.beginPath();ctx.arc(p.x,p.y-r-15,14,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=inks[i];ctx.font='bold 20px system-ui';ctx.textAlign='center';ctx.fillText(diagonal(),p.x,p.y-r-8);ctx.restore()
    }
    ctx.font='900 15px system-ui';ctx.textAlign='center';ctx.fillStyle='#092638';ctx.fillText(accepted[i]?'✓':i?'R':'L',p.x,p.y+6)
   }
 }
 if(phase==='circle'||phase==='stick'||trackingHold){
  for(let i of (mouse?[0]:[0,1])){
   let [x,y]=center(i),r=ringRadius(),t=[...fingers.values()].find(q=>q.i===i);
   if(phase==='circle'){
     ctx.fillStyle='#071f37ad';ctx.beginPath();ctx.arc(x,y,r+13,0,2*Math.PI);ctx.fill();
     ring(x,y,r,'#d8f4fc72',1,5);ring(x,y,r,inks[i],clamp(Math.abs(t?.sum||0)/(Math.PI*1.65)),7);
     ctx.fillStyle=inks[i];ctx.font='bold '+Math.round(.70*r)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(accepted[i]?'✓':'↻',x,y);ctx.textBaseline='alphabetic'
   }else{
     // Shrink the visual deadline only. Each entire half remains a valid touch zone.
     const fraction=trackingHold?clamp((1-flightClock/touchTime())/(1-landingAt())):opts.landWindow?0:1;
     const radius=mix(Math.max(19,r*.55),r+5,fraction);
     const down=!!t||assistHold||mouse&&holding(),color=inks[i];
     ctx.fillStyle=down?color:'#082439ed';ctx.beginPath();ctx.arc(x,y,radius,0,2*Math.PI);ctx.fill();
     ring(x,y,radius,down?'#f5fffd':color,1,3);
     ring(x,y,radius+6,'#09263690',1,4);
     ring(x,y,radius+6,color,opts.landWindow?fraction:clamp(stuck/.46),4);
     ctx.fillStyle=down?'#082439':color;ctx.font='900 '+Math.round(Math.max(15,radius*.7))+'px system-ui';
     ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(down?'✓':mouse?'●':i?'R':'L',x,y);ctx.textBaseline='alphabetic'
   }
  }
 }
 for(let [i,el] of Array.from(pads.children).entries()){
  let on=phase==='run'?lastSide===(i?1:-1)&&age-lastBeat<.27:accepted[i]||[...fingers.values()].some(t=>i===t.i);
  el.classList.toggle('hit',on)
 }
 for(let t of fingers.values()){
   if(phase==='circle'&&t.trace.length){ctx.beginPath();for(let [x,y] of t.trace)ctx.lineTo(x,y);ctx.strokeStyle=inks[t.i];ctx.lineWidth=3;ctx.stroke()}
   if(!trackingHold&&!['stick','block','contact'].includes(phase))ring(t.x,t.y,18,inks[t.i],1,3)
 }
 let m=phase==='run'?beats+' beats · '+distance.toFixed(1)+' m':phase==='flight'?(tuck()?'Backward tuck':off()?sideText(opts.dir)+' · '+rateLabel():'No twist'):phase==='contact'?(half()?['Runway','90° sideways','T placement'][opts.grip]:'Toward mat'):phase==='ready'?'':phase==='stick'?(opts.landWindow?'Touchdown':'Hold 0.5 s'):'';
 let label=m+(timer&&(!moving||age>=windowTime()||opts.level!==windowTime())?'  '+timer.toFixed(1)+' s':'');if($('metric').textContent!==label)$('metric').textContent=label
}
let last=performance.now();
function frame(now){
 let dt=Math.min(.06,(now-last)/1000);last=now;
 if(!paused&&gym){

   advance(dt)
 }
 if(gym&&(!drawn||(!paused&&!['ready','done'].includes(phase)))){paint();drawn=true}
 requestAnimationFrame(frame)
}
// Show the gym as soon as the short icon zoom and first gym frame are ready.
const opening=$('splash');
let available=false,leaving=false;
function dismiss(){
 if(leaving)return;
 leaving=true;
 document.querySelector('meta[name="theme-color"]').content='#081d2f';
 $('app').inert=false;opening.style.pointerEvents='none';opening.classList.add('leaving');
 setTimeout(()=>{opening.remove();$('app').inert=false},matchMedia('(prefers-reduced-motion:reduce)').matches?0:350)
}
function revealGym(failed=false){
 available=true;
 dismiss()
}
opening.addEventListener('click',e=>{if(available&&!e.target.closest('a'))dismiss()});

function error(e){revealGym(true);$('phase').textContent='Unable to open the scene';$('hint').textContent=e.message;action.hidden=false;action.disabled=false;action.textContent='Retry';action.onclick=()=>location.reload()}
$('gym').addEventListener('webglcontextlost',e=>{e.preventDefault();stop();gym=null});
$('gym').addEventListener('webglcontextrestored',()=>makeGym($('gym')).then(g=>{gym=g;drawn=false}).catch(error));

measure();makeGym($('gym')).then(g=>{gym=g;go('ready');paint();revealGym()}).catch(error);requestAnimationFrame(frame);
const offlineText={
 checking:'Saving for offline use…',yes:'Ready offline',no:'Offline copy incomplete',unsupported:'Offline saving unavailable'
};
let repairRetry,repairAttempts=0;
function savedState(state){
 clearTimeout(repairRetry);
 if(state==='yes')repairAttempts=0;
 if(state==='no'&&navigator.onLine&&repairAttempts++<2)repairRetry=setTimeout(()=>{if($('app').dataset.cached==='no')verifyOffline()},6000);
 $('app').dataset.cached=state;
 $('saved').textContent=offlineText[state];
 if($('offline'))$('offline').textContent=offlineDetail();
}
function offlineDetail(){
 const status=$('app').dataset.cached||'checking';
 return status==='yes'?'Ready offline on this browser. You can turn off Wi-Fi and reopen Vault POV here.':
 status==='no'?'Some files are missing. Reconnect and reload to save them.':
 status==='unsupported'?'This browser cannot save a copy here. Open the link in a regular browser window.':
 'Keep this page open until you see Ready offline.'
}
// An update can install new bytes under an older script query string.
// Check the exact worker path and let the worker verify the release and files.
const workerURL=new URL('./sw.js', location.href);
const vaultWorker=worker=>worker && new URL(worker.scriptURL).pathname===workerURL.pathname;
let checkId=0;
async function verifyOffline(){
 const api=navigator.serviceWorker,worker=api?.controller;
 if(!vaultWorker(worker)||worker.state!=='activated')return;
 const id=++checkId;
 const channel=new MessageChannel();
 const finish=ok=>{
   clearTimeout(timer);channel.port1.close();
   if(checkId===id)savedState(ok?'yes':'no')
 };
 const timer=setTimeout(()=>finish(false),12000);
 channel.port1.onmessage=e=>finish(e.data==='fgs-vault-root-20261218-30');
 try{worker.postMessage('check-vault',[channel.port2])}catch{finish(false)}
}
async function offline(){
 const api=navigator.serviceWorker;
 if(!api||!('caches' in window)){savedState('unsupported');return}
 savedState('checking');
 try{
   // A saved launch can run with the radio off, including while an update check fails.
   let reg=await api.getRegistration('./');
   if(!vaultWorker(reg?.active)){
     reg=await api.register(workerURL.href,{scope:'./',updateViaCache:'none'})
   }
   const changed=()=>{
     if(reg.installing?.state==='redundant'||(!reg.installing&&!reg.waiting&&!reg.active))savedState('no');
     verifyOffline()
   };
   reg.installing?.addEventListener('statechange',changed);
   reg.waiting?.addEventListener('statechange',changed);
   reg.active?.addEventListener('statechange',changed);
   api.ready.then(verifyOffline);
   await verifyOffline();
   setTimeout(()=>{if($('app').dataset.cached==='checking')savedState('no')},30000)
 }catch{savedState('no');verifyOffline()}
}
navigator.serviceWorker?.addEventListener('controllerchange',verifyOffline);
addEventListener('online',()=>{
 repairAttempts=0;
 if($('app').dataset.cached!=='yes')setTimeout(offline,450)
});
addEventListener('pageshow',e=>{if(e.persisted)verifyOffline()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)verifyOffline()});
offline();

// An installed legacy worker can answer before the network sees its redirect.
// Ask only that existing registration to check for the network-first update.
if (navigator.serviceWorker && navigator.onLine) {
  const oldScope = new URL('/tools/vault/', location.origin).href;
  navigator.serviceWorker.getRegistration(oldScope).then(reg => {
    if (reg?.scope === oldScope) return reg.update();
  }).catch(() => {});
}
