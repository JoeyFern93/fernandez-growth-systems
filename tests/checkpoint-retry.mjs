// Run with node tests/checkpoint-retry.mjs. No app hooks or browser needed.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=n=>readFileSync(new URL('../site/pov-assets/'+n+'.js',import.meta.url),'utf8');
const url=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const motion=url(src('motion'));
const {skills}=await import(motion);
const {Practice}=await import(url(src('practice').replace('./motion.js',motion)));
let commits=0,holds=0;
for(const skill of skills)for(const mode of ['Guided','Timed','Continuous']){
 const g=new Practice(skill,{mode,window:5},'play');
 for(const [i,seg] of g.path.entries()){
   if(!seg.action||seg.action==='run')continue;
   const a=seg.action;
   for(const previousAssist of [false,true]){
     g.kind='play';g.assisted=previousAssist;
     g.accepted=i?[{action:'previous',index:i-1}]:[];
     g.select(i);g.time=g.seg.seconds*g.opens;
     assert(g.accept(a,true,-1));
     if(!g.commit&&!g.held)continue;
     const committed=g.commit>0;
     if(committed)commits++;else holds++;
     const before=g.accepted.filter(x=>x.index<i);
     g.tick(.024);g.retry();
     assert.deepEqual(g.accepted,before,'Retry must retract pending '+a+' credit');
     assert.equal(g.assisted,previousAssist,'Retry must roll back assistance from this cue only');
     assert(!g.held&&!g.commit&&g.gateAge===0);
     if(a==='judge')assert.equal(g.side,0);
     g.time=g.seg.seconds*g.opens;
     assert(g.accept(a,false,1));assert(!g.accept(a,false,1));
     for(let j=0;j<360&&g.active&&g.index===i;j++)g.tick(1/60);
     assert.equal(g.accepted.filter(x=>x.index===i).length,1,a+' after retry');
     if(a==='judge')assert.equal(g.side,1);
   }
 }
}
console.log('Interrupted cue retries passed',commits,'salutes or judge selections and',holds,'in-progress actions.');
