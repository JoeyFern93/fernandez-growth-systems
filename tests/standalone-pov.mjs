import fs from 'fs';
import assert from 'node:assert/strict';
const path=new URL('../site/pov-assets/',import.meta.url);
const src=n=>fs.readFileSync(new URL(n+'.js',path),'utf8'),url=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const mot=url(src('motion')), {pose,skills,sequence,programs}=await import(mot),{Practice}=await import(url(src('practice').replace('./motion.js',mot)));
let count=0;
for(let i=0;i<skills.length;i++)for(let mode of ['Guided','Timed','Continuous'])for(let assist of [true,false])for(let side of [1,-1]){
 const g=new Practice(skills[i],{mode,window:5,dir:side,entry:side},'play');
 let step=0,beat=1;
 while(g.active&&++step<3000){
    const old=g.progress;g.paused=true;g.tick(.1);assert.equal(g.progress,old);assert(!g.accept(g.action));g.paused=false;
    if(g.available){
       if(g.action!=='wrap')assert(!g.accept('wrap'));
       if(g.action==='judge')assert(!g.accept('judge',false,0));
       if(g.action==='run'){if(step%4===0){g.beat(beat,assist);beat=-beat}}
       else assert(g.accept(g.action,assist,side));
    }
    g.tick(.05)
 }
 assert.equal(g.kind,'done',i+' '+mode+' '+g.action);assert.equal(g.assisted,assist);assert.deepEqual(g.accepted.map(q=>q.action),g.path.filter(s=>s.action).map(s=>s.action));if(i<8)assert.equal(g.side,side);count++
}
console.log(count,'full sequences OK');

for(const skill of skills){
  for(const mode of ['Timed','Continuous']){
    let g=new Practice(skill,{mode,window:5},'play');
    for(let i=0;i<g.path.length;i++){
      g.select(i);
      if(!g.action||['run','judge'].includes(g.action))continue;
      const action=g.action;
      for(let n=0;n<360&&g.active;n++)g.tick(.04);
      assert.equal(g.kind,'miss',skill.name+' '+action);
      assert.equal(g.index,i);assert.equal(g.accepted.length,0);
      g.retry();assert.equal(g.index,i);assert.equal(g.kind,'play');
    }
  }
  for(const stable of [true,false])for(const entry of [-1,1])for(const grip of [0,1,2]){
    const options={stable,entry,grip,dir:-entry};
    let prev;
    for(const seg of sequence(skill)){
      for(let n=0;n<=48;n++){
        const f=pose(skill,seg,n/48,options);
        assert([...f.eye,...f.cam.flat(),...f.hands.flatMap(h=>h.p)].every(Number.isFinite));
        assert(f.eye[1]>.3);
        if(n===0&&prev)assert(Math.hypot(...f.eye.map((x,i)=>x-prev.eye[i]))<.01,skill.name);
        if((seg.action==='plant'&&n===48)||(seg.action==='block'&&n===0)||(seg.action==='catch'&&n>=47)){
          for(const hand of f.hands){
            const [x,y,d]=f.cam.map(v=>v.reduce((s,a,i)=>s+a*(hand.target[i]-f.eye[i]),0));
            assert(d>.1&&Math.abs(x/d)<.66&&Math.abs(y/d)<.66,skill.name+' '+seg.action);
          }
        }
        if(seg.key==='giant'||seg.key==='hang')for(const h of f.hands)assert.deepEqual(h.p,h.target);
        prev=f;
      }
    }
  }
}
const run=new Practice(skills[0],{mode:'Guided'},'play');
assert(!run.beat(1));assert(!run.accept('salute'));run.select(1);
for(let i=0;i<90;i++){run.beat(1);run.tick(.15)}
assert.equal(run.time,0);
run.beat(-1);run.tick(.2);run.beat(1);run.tick(.2);assert(run.time>0);
for(let i=0;i<60;i++)run.tick(.05);
assert.equal(run.speed,0);assert.equal(run.action,'run');
console.log('Timeout, retry, approach, visible targets, rail contacts and eye continuity OK');

const bars=skills.filter(s=>s.event===1);
for(const group of programs)assert(bars.filter(s=>s.levels.includes(group)).length>=2,group);
assert(!bars.some(s=>s.levels.includes('Gold')&&/giant/i.test(s.name)));
const giant=skills[8],cycle=u=>pose(giant,{key:'giant',z:0},u);
assert.equal(cycle(1).angle-cycle(0).angle,-360);
assert(cycle(.25).eye[2]<10&&cycle(.75).eye[2]>10);
assert(cycle(.51).eye[2]>cycle(.49).eye[2]&&cycle(.50).cam[2][2]>0);
assert(cycle(.51).angle-cycle(.49).angle<cycle(.02).angle-cycle(0).angle);
for(const s of bars){
  let near=Infinity;
  for(const seg of sequence(s)){
    if(['land','dismount','fly'].includes(seg.key))continue;
    for(let n=0;n<=100;n++){
      const f=pose(s,seg,n/100);
      for(const h of f.hands)assert.deepEqual(h.p,h.target,s.name);
      for(const leg of f.limbs){
        assert(leg.toe[1]>.2,s.name);
        near=Math.min(near,Math.hypot(leg.ankle[1]-f.railY,leg.ankle[2]-f.railZ));
      }
    }
  }
  if(s.plan==='kip'||s.plan==='long')assert(near>.06&&near<.15,s.name);
}
let landings=0;
for(const s of skills){
  const path=sequence(s),idx=path.findIndex(p=>p.action==='stick');
  if(idx<0)continue;
  for(const mode of ['Guided','Timed','Continuous']){
    const g=new Practice(s,{mode,window:5},'play');g.select(idx);
    g.time=(g.opens-.01)*g.seg.seconds;
    assert(!g.accept('stick'));g.time=g.opens*g.seg.seconds;
    assert(g.accept('stick'));assert(!g.accept('stick'));
    let frames=0;while(g.index===idx&&frames++<100)g.tick(.01);
    const rotating=s.twist||s.turns===2||path[idx].flips===2||s.tuck||s.event===2&&path[idx].key!=='bounce'||path[idx].key==='dismount';
    assert(g.seg.key==='land'&&frames<=(rotating?46:26),s.name+' '+mode+' '+frames);
    landings++;
  }
  if(s.event===2&&s.turns){
    const flight=path[idx];
    for(const dir of [-1,1]){
      const last=pose(s,flight,1,{dir}),land=pose(s,path[idx+1],0,{dir});
      assert.equal(last.angle,360*s.turns);
      assert(Math.abs(Math.sin((land.turn-last.turn)*Math.PI/360))<1e-6,s.name);
      if(s.turns===2)assert(path.some(p=>p.action==='hold'&&p.b===.5));
      if(!s.twist)continue;
      const gate=path.findIndex(p=>p.action==='wrap'),g=new Practice(s,{mode:'Guided',dir},'play');
      g.select(gate-1);assert(!g.accept('wrap'));g.select(gate);
      for(let j=0;j<90;j++)g.tick(.03);
      assert.equal(g.u,0);assert(g.accept('wrap'));assert(!g.accept('wrap'));
      assert.equal(last.turn-pose(s,path[gate],0,{dir}).turn,s.twist*dir);
    }
  }
}
console.log('Bar direction, grip, kip clearance, groups, double saltos, signed twists and',landings,'landing windows OK');

const {joints}=await import(url(src('profile').replace('./motion.js',mot)));
const angularGap=(a,b)=>Math.acos(Math.min(1,Math.max(-1,(a.flat().reduce((sum,n,i)=>sum+n*b.flat()[i],0)-1)/2)))*180/Math.PI;
for(const s of skills){
 for(const dir of [-1,1]){
  let prev;
  for(const seg of sequence(s)){
   for(let j=0;j<=100;j++){
    const v=pose(s,seg,j/100,{dir,entry:-dir}),figure=joints(v,s);
    const reason=s.name+' / '+seg.key+' '+j;
    for(const [idx,arm] of figure.arms.entries()){
      if(v.lock===1)assert.deepEqual(arm.hand,v.hands[idx].p,reason);
      for(const pt of [arm.hand,arm.shoulder,arm.elbow])assert(pt.every(Number.isFinite),reason);
    }
    for(const leg of figure.legs){
      assert(leg.toe[1]>=-.005&&leg.ankle[1]>=-.005,reason);
      for(const pt of [leg.hip,leg.knee,leg.ankle,leg.toe])assert(pt.every(Number.isFinite),reason)
    }
    if(prev)assert(angularGap(v.cam,prev.cam)<(j===0?1.1:16),reason);
    for(const axis of v.cam)assert(Math.abs(Math.hypot(...axis)-1)<1e-6,reason);
    prev=v
   }
  }
 }
}
for(const i of [6,7]){
 const g=new Practice(skills[i],{mode:'Guided'},'play');
 assert.deepEqual(g.path.filter(s=>s.action).map(s=>s.action),['salute','run','circle','plant','block','punch','plant','block','stick','judge','salute']);
 for(const n of [3,6]){
   g.select(n);g.time=g.seg.seconds;const hands=g.frame().hands;
   assert(!g.accept('block'));assert(g.accept('plant'));assert.equal(g.action,'block');
   for(const [idx,h] of hands.entries()){
     assert.deepEqual(h.target,g.frame().hands[idx].target);
     assert(n===3?h.target[2]<15.55:h.target[2]>18)
   }
 }
 const segment=g.path.find(p=>p.key==='support');
 assert(pose(g.skill,segment,1).eye[2]>=pose(g.skill,segment,0).eye[2])
}
const cast=new Practice(skills[20],{mode:'Guided'},'play');
assert.deepEqual(cast.path.map(p=>p.action),['load','cast','settle','']);
cast.select(1);cast.tick(.35);assert.equal(cast.u,0);
cast.drive=.47;cast.tick(.5);assert(cast.frame().angle>20&&cast.frame().angle<65);
cast.resetInput();assert.equal(cast.u,0);
assert.equal(pose(skills[20],cast.seg,1).angle,90);
const catchGame=new Practice(skills[10],{mode:'Guided',catchSec:2.5},'play');
assert(!catchGame.path.some(p=>p.action==='line'));
assert.equal(catchGame.path.filter(p=>p.action==='shift').length,2);
catchGame.select(catchGame.path.findIndex(s=>s.action==='catch'));
assert(!catchGame.accept('catch'));
while(!catchGame.available)catchGame.tick(.02);
assert(catchGame.frame().hands.every(h=>!h.closed));assert.equal(catchGame.window,2.5);
catchGame.tick(.5);const rem=catchGame.remaining;catchGame.paused=true;catchGame.tick(9);
assert.equal(rem,catchGame.remaining);catchGame.paused=false;
for(let j=0;j<120;j++)catchGame.tick(.02);
assert.equal(catchGame.kind,'miss');assert(!catchGame.accept('catch'));assert.equal(catchGame.accepted.length,0);
catchGame.retry();assert(!catchGame.available);
while(!catchGame.available)catchGame.tick(.02);
assert(catchGame.accept('catch'));while(catchGame.action==='catch')catchGame.tick(.01);
assert.equal(catchGame.seg.key,'hang');for(const h of catchGame.frame().hands)assert.deepEqual(h.p,h.target);
console.log('Synchronized joints, optical continuity, Yurchenko contact order, cast travel and timed catch/retry OK');


// A wrist-pattern change previously made the view whip across the table mid-entry.
// Check the angle between successive complete camera frames, including their roll.
let entriesChecked=0;
for(const skill of skills.filter(s=>s.event===0)){
  const stage=sequence(skill).find(seg=>seg.key==='entry');
  const support=sequence(skill).find(seg=>seg.key==='support');
  const steps=Math.ceil(stage.seconds*120);
  for(const stable of [true,false])for(const entry of [-1,1])for(const grip of [0,1,2]){
    const options={stable,entry,grip},start=pose(skill,stage,0,options);
    let previous=start.cam;
    for(let step=1;step<=steps;step++){
      const current=pose(skill,stage,step/steps,options).cam;
      const trace=current.reduce((sum,v,i)=>sum+v.reduce((s,x,j)=>s+x*previous[i][j],0),0);
      const degrees=Math.acos(Math.max(-1,Math.min(1,(trace-1)/2)))*180/Math.PI;
      assert(degrees<9,skill.name+' preflight at '+step+'/'+steps+' changed '+degrees+' degrees');
      previous=current;
    }
    const planted=pose(skill,support,0,options);
    previous.forEach((axis,i)=>axis.forEach((v,j)=>assert(Math.abs(v-planted.cam[i][j])<.00001)));
    entriesChecked++;
  }
}
console.log(entriesChecked+' continuous vault table entries');

// Spot checks must use the same virtual camera as WebGL, including reduced rotation.
let projections=0;
for(const skill of bars)for(const stable of [false,true])for(const dir of [-1,1]){
  const g=new Practice(skill,{mode:'Guided',stable,dir},'play');
  for(let j=0;j<g.path.length;j++){
    g.select(j);
    if(!(g.railBeat||g.action==='shift'||g.action==='release'||g.action==='catch'))continue;
    if(!['giant','tap','fly'].includes(g.seg.key))continue;
    assert(g.opens>0&&g.opens<1,skill.name+' must open in motion');
    g.time=g.seg.seconds*(g.opens-.001);
    assert(!g.accept(g.action),skill.name+' accepted early');
    for(let i=0;i<=10;i++){
      g.time=g.seg.seconds*(g.opens+(1-g.opens)*i/10);
      const v=g.frame(),eye=v.viewEye||v.eye;
      for(const hand of v.hands){
        const [x,y,z]=v.cam.map(axis=>axis.reduce((s,c,k)=>s+c*(hand.target[k]-eye[k]),0));
        assert(z>.1&&Math.abs(x/z)<.63&&Math.abs(y/z)<.63,skill.name+' '+stable+' '+g.action+' '+[x,y,z]);
        projections++
      }
    }
  }
}
console.log(projections+' rail target projections checked across grip, tap, shift, release and regrasp');
let shapes=0;
for(const s of bars)for(const seg of sequence(s)){
 if(!['giant','tap','return'].includes(seg.key))continue;
 const manual=shape=>pose(s,seg,.47,{shapeControl:'Manual',shape});
 const up=manual(1),down=manual(-1),straight=manual(0),auto=pose(s,seg,.47,{});
 for(const f of [down,straight,up]){
   assert.deepEqual(f.eye,auto.eye);assert.deepEqual(f.cam,auto.cam);
   assert.deepEqual(f.hands,auto.hands);assert.equal(f.limbs.length,2);
   assert(f.limbs.every(l=>l.ankle.every(Number.isFinite)));
 }
 if(seg.action!=='release'){
    const p=up.limbs[0].ankle,q=down.limbs[0].ankle;
    assert(Math.hypot(...p.map((v,j)=>v-q[j]))>.16,s.name+'/'+seg.name);
    shapes++;
 }
}
console.log(shapes+' manual shape phases / 17 Bars lessons, grips and camera unchanged');
