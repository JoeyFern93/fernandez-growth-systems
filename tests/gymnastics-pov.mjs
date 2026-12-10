import fs from 'fs';
import assert from 'node:assert/strict';
const path=new URL('../site/gymnastics/',import.meta.url);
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
    assert(g.seg.key==='land'&&frames<=26,s.name+' '+mode+' '+frames);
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
