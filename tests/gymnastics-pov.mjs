import fs from 'fs';
import assert from 'node:assert/strict';
const path=new URL('../site/tools/gymnastics/',import.meta.url);
const src=n=>fs.readFileSync(new URL(n+'.js',path),'utf8'),url=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const mot=url(src('motion')), {pose,skills,sequence}=await import(mot),{Practice}=await import(url(src('practice').replace('./motion.js',mot)));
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
