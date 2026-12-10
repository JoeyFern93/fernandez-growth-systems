import {makeGym} from './gym.js';
import {skills,sequence,names,pose,clamp} from './motion.js';
import {Practice} from './practice.js';
const $=id=>document.getElementById(id),stage=$('stage'),canvas=$('gym'),dialog=$('sheet');
const defaults={mode:'Guided',input:'Gestures',window:5,entry:1,dir:1,grip:0,stable:matchMedia('(prefers-reduced-motion: reduce)').matches,tips:false,sound:false};
let prefs={...defaults};try{Object.assign(prefs,JSON.parse(localStorage.getItem('gym-pov-1')||'{}'))}catch{}
const save=()=>{try{localStorage.setItem('gym-pov-1',JSON.stringify(prefs))}catch{}};
let engine,skill=skills[0],game=new Practice(skill,prefs),pointer=matchMedia('(pointer:coarse)').matches?'touch':'mouse';
let points=[],zones=[],hits=[false,false],touches=new Map(),beat=-1,lastFrame=0,stamp='',oldGate='',pending='',messageUntil=0,shown='',dirty=true,offline=false,sound;
const left='Left',right='Right',dname=d=>d===1?right:left;
const glyph='<svg viewBox="0 0 28 28"><path d="M8 25C4 21 4 17 4 14V7Q6 5 7 7V14V4Q9 1 10 4V12V3Q12 0 13 3V12V4Q15 2 16 4V13V7Q18 5 19 7V16L23 12Q27 11 25 15L19 23L18 25Z"/></svg>';
const prompts={
 salute:['Salute with both hands','Raise both hands to acknowledge the judge.','An opening and a closing salute bracket the vault.'],
 run:['Build your approach','Alternate left and right to move down the runway.','The approach builds speed. Keep a steady rhythm.'],
 circle:['Circle into the hurdle','Draw a circle before the marker.','The avatar carries the run into the takeoff. Stay still.'],
 plant:['Place both hands','Touch the two handprints.','Hand support comes before repulsion.'],
 block:['Push away','Slide up from the handprints.','Block is a separate checkpoint. Force is never measured.'],
 wrap:['Wrap into the twist','Sweep toward your twist side.','The selected vault determines how far you twist.'],
 stick:['Arms forward for balance','Set both arms any time the rings appear.','You can prepare before your feet meet the mat.'],
 judge:['Find a judge','Choose either side to turn.','Turn the view with a control. Keep your feet still.'],
 press:['Begin the downswing','Slide both hands down.','The high bar stays in both hands throughout a giant.'],
 lift:['Lift through the swing','Slide up.','Respond to the phase while the gymnast performs the motion.'],
 open:['Stretch long','Slide outward.','The stretched position stays long through the hips.'],
 close:['Close into shape','Draw inward.','The pike and tuck have different knee positions.'],
 release:['Release the high bar','Slide down to let go.','The forward swing leads into the release.'],
 catch:['Catch the same bar','Meet both grip marks.','A piked Gienger returns to the same high bar.']
};
function tone(){
 if(!prefs.sound)return;
 try{sound??=new AudioContext();if(sound.state==='suspended')sound.resume();let osc=sound.createOscillator(),vol=sound.createGain();osc.frequency.value=632;
 vol.gain.setValueAtTime(.035,sound.currentTime);vol.gain.exponentialRampToValueAtTime(.001,sound.currentTime+.11);
 osc.connect(vol).connect(sound.destination);osc.start();osc.stop(sound.currentTime+.13)}catch{}
}
function tell(t,ms=1450){pending=t;messageUntil=performance.now()+ms;dirty=true}
function clean(){touches.clear();hits=[false,false];zones=[];stamp='';dirty=true}
function start(kind='ready',at=0){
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
function choose(i){skill=skills[i];start();history.replaceState(null,'','#'+i)}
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
function picker(event=skill.event){
 let filter=event===2?'<div class="group"><button data-group="all" class="active">All passes</button><button data-group="front">Forward</button><button data-group="back">Backward</button></div>':'';
 let rows=skills.map((s,i)=>s.event===event?'<button class="choice" data-id="'+i+'" data-pass="'+(s.pass?.includes('round')?'back':'front')+'" aria-pressed="'+(s===skill)+'"><span>'+s.name+'</span><small>'+(s.tuck||i===10?'Advanced':s.twist?s.twist+'° off':s===skill?'Selected':'›')+'</small></button>':'').join('');
 openSheet('Choose a skill','<div class="group">'+names.map((n,i)=>'<button data-group-event="'+i+'" class="'+(event===i?'active':'')+'">'+n+'</button>').join('')+'</div>'+filter+rows+'<p>Coach preview · Choose a skill to return to the start.</p>');
 $('content').querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>choose(+b.dataset.id));
 $('content').querySelectorAll('[data-group-event]').forEach(b=>b.onclick=()=>picker(+b.dataset.groupEvent));
 $('content').querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{
    $('content').querySelectorAll('[data-group]').forEach(a=>a.classList.toggle('active',a===b));
    $('content').querySelectorAll('[data-pass]').forEach(a=>a.hidden=b.dataset.group!=='all'&&a.dataset.pass!==b.dataset.group)
 })
}
function select(label,k,opts){
 return '<label class="line">'+label+'<select id="set-'+k+'">'+opts.map(([v,n])=>'<option value="'+v+'" '+(v===prefs[k]?'selected':'')+'>'+n+'</option>').join('')+'</select></label>'
}
function settings(){
 const onoff=[[false,'Off'],[true,'On']],lr=[[-1,left],[1,right]];
 openSheet('Practice settings',select('Mode','mode',['Guided','Timed','Continuous'].map(v=>[v,v]))+
 select('Input','input',[['Gestures','Gestures'],['Buttons','Buttons']])+
 select('POV','stable',[[false,'Body rotation'],[true,'Steadier view']])+
 select('Timed window','window',[3,5,7,10].map(n=>[n,n+' seconds']))+
 select('Entry direction','entry',lr)+select('Twist direction','dir',lr)+
 select('Half-on hands','grip',[[0,'Toward runway'],[1,'Sideways 90°'],[2,'One sideways']])+
 select('Learning tips','tips',onoff)+select('Audio cues','sound',onoff)+
 '<p>Both views stay in the gymnast’s eyes. Body rotation includes inversions. The steadier view reduces pitch. Stay seated or stand still and stop if uncomfortable.</p><button class="primary full" id="save">Apply and return to start</button>');
 $('save').onclick=()=>{
    for(let k in defaults){let val=$('set-'+k).value;prefs[k]=typeof defaults[k]==='number'?+val:typeof defaults[k]==='boolean'?val==='true':val}
    save();start();tone()
 }
}
function help(){
 const lesson=skill.event===0?'Wait for the judge. Salute, alternate taps, circle, place both hands and push up. On twisting vaults, wrap after the push. Reach forward to land, choose a judge and salute again.':
 skill.event===1?'Start in handstand. Follow the bar through the downswing and rise. For the Gienger, release on the forward swing. Reach for the same rail on the way back.':
 'Alternate taps, then draw the hurdle circle. For hand support, touch both handprints and push up. Lift at the feet, close or extend to match the pass and reach forward for balance.';
 openSheet('How to practice','<p><b>'+names[skill.event]+'</b></p><p>'+lesson+'</p><p><b>Phone or tablet</b></p><p>Use a finger on each side. Trace both circles together. Start a push on the handprints. On a twisting vault, keep contact and sweep slightly inward toward your twist side when the arrows change. Use Buttons in settings for a single-tap alternative.</p><p><b>Mouse or keyboard</b></p><p>Alternate left and right clicks to run. Hold and draw one circle. One click handles a pair of targets. Drag in the indicated direction. Space assists one cue. Use ← or → to pick a judge, P to pause and R to restart.</p><p><b>Practice safely</b></p><p>Use a stationary screen. Watch the POV demo first if rotations feel unfamiliar. These previews rehearse timing and sequence only. They cannot evaluate physical technique or readiness.</p><p>'+(offline?'Saved for offline practice on this device.':'Open once online and wait for the offline-ready status.')+' Use your browser’s Add to Home Screen option to launch again. The list button beside Restart lets you practice from a cue.</p><button class="primary full" id="learn">Watch this skill</button><button class="soft full" id="coach">Practice with guided pauses</button>');
 $('learn').onclick=()=>start('watch');$('coach').onclick=()=>{prefs.mode='Guided';save();start('play')}
}
function drill(){
 const picks=game.path.map((seg,i)=>{
   if(!seg.action||['block','wrap','judge','catch'].includes(seg.action)||seg.key==='finish')return '';
   const name=seg.name==='Snap down'?game.path[i-2].name+' · Snap down':seg.name;
   const copy=seg.action==='lift'&&skill.event===2?'Two-foot rebound':
     seg.action==='plant'&&skill.twist?'Contact, block and wrap':
     seg.action==='release'?'Release and catch':prompts[seg.action][0];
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
 if(a==='circle'){label=skill.ro?'Circle into the round-off':'Circle into the hurdle';detail=touch?'Trace a circle on each side at the same time.':'Hold the mouse button and draw one circle.'}
 if(a==='plant')detail=touch?'Touch both prints. Keep your fingers there for the push.':'Press and hold on either handprint.';
 if(a==='block')detail=touch?'Push both fingers up from the handprints.':'Drag up from either handprint.';
 if(a==='salute'||a==='stick'||a==='catch')detail=touch?(a==='stick'?'Tap both circles now or before landing.':'Tap both marked hands together.'):'Click either hand to move both arms.';
 if(a==='wrap'){label='Wrap '+dname(prefs.dir).toLowerCase();detail=touch?'Slide both hands '+dname(prefs.dir).toLowerCase()+' and slightly inward.':'Drag '+dname(prefs.dir).toLowerCase()+'.'}
 if(a==='lift')label=skill.event===1?'Lift through the swing':'Rebound from both feet';
 if(a==='close')label=game.seg.key==='pike'?'Fold into the pike':'Close into the tuck';
 if(a==='open'&&skill.event===1)label='Return to handstand';
 if(a==='catch'&&!touch)detail='Click either grip mark to catch with both hands.';
 if(['lift','press','open','close','release'].includes(a))detail=touch?detail+' Use both sides.':({lift:'Drag up.',press:'Drag down.',release:'Drag down to let go.',open:'Drag away from the center.',close:'Drag toward the center.'})[a];
 if(a==='judge')detail='Choose the left or right judge. The view turns only after your choice.';
 if(prefs.input==='Buttons'&&a!=='judge')detail='Press the action button or Space.';
 return [label,detail]
}
function ui(){
 let g=game,k=g.kind,seg=g.seg,a=g.action,available=g.available;
 let tag=names[skill.event]+'  /  '+prefs.mode+'  /  '+(prefs.stable?'Steady POV':'Body POV'),cue='',hint='';
 $('pause').disabled=!['play','watch'].includes(k);$('pause').setAttribute('aria-label',g.paused?'Resume':'Pause');
 $('pause').innerHTML=g.paused?'▶':'<svg viewBox="0 0 24 24"><path d="M9 5V19M15 5V19" stroke-width="3.5"/></svg>';
 $('transport').hidden=!g.watch;
 if(k==='ready'){
   cue=skill.event===1?'Start at the high bar':skill.event===2?'Ready for your pass?':'Ready on the runway?';
   hint=(prefs.stable?'Reduced rotation. ':'Includes inversions. ')+'Stay still. '+(offline?'Ready offline.':'Open settings for comfort options.');
   buttons('Start POV',()=>{tone();start('play')},'Watch demo',()=>start('watch'))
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
      cue=g.commit?(a==='judge'?'Turning to your judge':'Both arms raised'):g.held?(a==='stick'?'Arms set for landing':a==='catch'?'Reaching for the bar':'Ready'):seg.name;
      hint=g.held?'Follow the movement.':a?'Next · '+prompt()[0]:'Watch the movement.';
      if(seg.key==='salute'&&!g.commit)hint='Wait for the judge to raise an arm.';
      buttons()
   }
 }
 $('tag').textContent=tag;$('cue').textContent=cue;$('hint').textContent=hint
}
function setPads(){
 const g=game,a=g.action,visible=g.available&&(prefs.input==='Gestures'||a==='judge');
 const w=stage.clientWidth,h=stage.clientHeight;
 if(!visible){if(zones.length||$('targets').children.length)$('targets').replaceChildren();zones=[];return}
 const isAnchor=['plant','block','catch'].includes(a),size=Math.min(98,Math.max(52,Math.min(h*.165,w*.185)));

 const radius=clamp(g.remaining/(g.window||1));
 zones=[-1,1].map((s,i)=>{
   let x=w*(.5+s*(w>800?.31:.272)),y=h*.72,d=size;
   if(isAnchor&&points[i]){
     [x,y]=points[i];d=Math.min(d,Math.max(46,Math.abs(points[1][0]-points[0][0])*.75));
     x=Math.max(d/2+5,Math.min(w-d/2-5,x));y=Math.max(d/2+3,Math.min(h-d/2-6,y))
   }else if(a==='circle'){y=h*.62;d=Math.min(h*.40,w*.35,154)}
   if(a==='stick')d*=.63+.37*(Number.isFinite(radius)?radius:1-(g.u-.64)*2.1);
   if(a==='judge')y=h*.61;
   if(a==='wrap'&&g.origin){x=g.origin[i][0]*w;y=g.origin[i][1]*h;d=Math.min(d,Math.max(46,Math.abs(g.origin[0][0]-g.origin[1][0])*w*.78))}
   return {x,y,d,sign:s,hit:Math.max(38,d*.75)}
 });
 if($('targets').children.length!==2)$('targets').innerHTML='<div></div><div></div>';
 zones.forEach((pt,i)=>{
    const node=$('targets').children[i],sign=pt.sign;
    const arrow=({circle:i?'↻':'↺',block:'↑',press:'↓',release:'↓',lift:'↑',wrap:prefs.dir===1?'→':'←',open:i?'→':'←',close:i?'←':'→',run:i?'R':'L',judge:i?'→':'←'})[a];
    const text=a==='judge'?'Judge':a==='run'?'Tap':a==='circle'?'Circle':a==='stick'?'Set':a==='plant'?'':a==='catch'?'Grip':a==='salute'?'Raise':'';
    const title=arrow?'<strong>'+arrow+'</strong>':glyph;
    const html=title+(text?'<span>'+text+'</span>':'');
    if(node.innerHTML!==html)node.innerHTML=html;
    node.className='pad '+a+(i?' r':'')+(hits[i]||a==='run'&&beat===i?' on':'');
    node.style.cssText='left:'+pt.x+'px;top:'+pt.y+'px;--d:'+pt.d+'px';
    if(a==='plant'&&points[i]){
       const yaw=points[i][3];
       node.firstElementChild.style.transform='rotate('+yaw+'deg) scaleX('+(i?-1:1)+')'
    }
 })
}
function update(force=false){
 if(!engine)return;
 const g=game,key=[g.kind,g.index,g.paused,g.available,g.held,!!g.commit,pointer,g.rate,offline].join('/');
 if(key!==stamp||force){
   stamp=key;ui();dirty=true;
   if(g.available&&oldGate!==key){oldGate=key;tone()}
 }
 if(!dirty&&!force&&performance.now()>=messageUntil&&!pending)return;
 const v=g.frame(hits);points=engine(v,skill,stage.clientWidth,stage.clientHeight);
 setPads();dirty=false;
 const a=g.action;
 $('timer').textContent=g.available&&a==='circle'?(g.u<1?'Circle now  '+((1-g.u)*(prefs.mode==='Continuous'?1.55:2.8)).toFixed(1)+' s':'Circle to continue'):
 g.available&&a==='stick'&&g.u<1?'Set arms now':g.available&&Number.isFinite(g.remaining)?g.remaining.toFixed(1)+' s':'';
 if(performance.now()>messageUntil)pending='';
 $('note').textContent=pending||(prefs.tips&&g.available?(a==='lift'&&skill.event===2?'The feet connect the two elements of this pass.':prompts[a]?.[2]||''):'');
 if(g.watch)$('seek').value=1000*g.progress/g.total;
 Array.from($('progress').children).forEach((e,i)=>e.style.setProperty('--f',(i<g.index?100:i===g.index?100*g.u:0)+'%'))
}
function tick(now){
 const dt=Math.max(0,Math.min(.07,(now-lastFrame)/1000));lastFrame=now;
 if(!game.paused&&!game.over&&game.kind!=='ready'){
   let i=game.index,t=game.time;game.tick(dt);
   if(i!==game.index){
     if(game.action==='wrap'&&game.origin){
       hits=[false,false];stamp='';dirty=true;
       touches.forEach(q=>{q.a='wrap';q.sx=q.x;q.sy=q.y;q.dx=q.dy=0})
     }else clean()
   }
   dirty||=t!==game.time||game.available&&Number.isFinite(game.window)||!!game.commit;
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
 if(!game.available){if(!game.held&&!game.commit)tell('Wait for the cue',750);return}
 if(prefs.input==='Buttons'&&a!=='judge')return;
 let idx=mouse&&a==='run'?(e.button===2?1:0):x>stage.clientWidth/2?1:0;
 if(a==='run'){
    if(game.beat(idx?1:-1))beat=idx;else if(game.lastSide===(idx?1:-1))tell('Alternate left and right',650);
    return
 }
 if(a==='judge'){game.accept(a,false,idx?1:-1);clean();return}
 if(!zones.length)return;
 const spot=['salute','stick','plant','block','catch'].includes(a);
 if(spot){
   idx=zones.map((p,i)=>[i,Math.hypot(p.x-x,p.y-y)]).sort((x,y)=>x[1]-y[1])[0][0];
   let p=zones[idx];
   if(Math.hypot(x-p.x,y-p.y)>p.hit+(a==='block'?20:8)){tell('Start on a marked hand',900);return}
 }
 if([...touches.values()].some(v=>v.idx===idx))return;
 stage.setPointerCapture(e.pointerId);
 touches.set(e.pointerId,{x,y,sx:x,sy:y,idx,mouse,a,turn:0,length:0,trace:[[x,y]],dx:0,dy:0});
 if(spot&&a!=='block'){
    hits[idx]=true;if(mouse)hits=[true,true];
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
   if(q.a==='block'&&game.origin)[q.x,q.y]=local(e);
   return
 }
 e.preventDefault();trace(q,...local(e));
 let a=q.a,threshold=Math.min(32,Math.max(13,stage.clientHeight*.047)),arr=[...touches.values()];
 for(let p of arr){
    let dx=p.dx,dy=p.dy,side=p.idx===0?-1:1,ok=false;
    if(a==='circle'){
       const xs=p.trace.map(v=>v[0]),ys=p.trace.map(v=>v[1]),min=Math.min(28,stage.clientWidth*.047);
       ok=p.length>min*3&&Math.abs(p.turn)>3.75&&Math.max(...xs)-Math.min(...xs)>min&&Math.max(...ys)-Math.min(...ys)>min;
    }else if(a==='block'||a==='lift')ok=dy<-threshold*.72;
    else if(a==='release'||a==='press')ok=dy>threshold;
    else if(a==='close'||a==='open')ok=dx*side*(a==='close'?-1:1)>threshold*.64;
    else if(a==='wrap'){
       if(p.mouse)ok=dx*prefs.dir>threshold;
       else if(arr.length===2){
         const l=arr.find(v=>v.idx===0),r=arr.find(v=>v.idx===1);
         ok=Math.hypot(l.dx,l.dy)>4&&Math.hypot(r.dx,r.dy)>4&&(l.dx+r.dx)*prefs.dir>threshold*.52&&l.dx-r.dx>Math.min(9,threshold*.36);
       }
    }
    if(ok){hits[p.idx]=true;if(p.mouse)hits=[true,true]}
 }
 if(hits.every(Boolean)&&game.accept(a)){
    if(a==='block'&&skill.twist){
       game.origin=zones.map(p=>[p.x/stage.clientWidth,p.y/stage.clientHeight]);
       hits=[false,false];stamp=''
    }else clean()
 }
 dirty=true
}
function up(e){
 const q=touches.get(e.pointerId);if(!q)return;
 if(e.type==='pointerup')move(e);
 if(touches.has(e.pointerId)){touches.delete(e.pointerId);hits[q.idx]=false;dirty=true}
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
    skill=skills[Number(location.hash.slice(1))]||skills[0];start();requestAnimationFrame(tick)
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
