// Local fixture, no network. Run from this checkout with node tests/flight-physics.mjs.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=n=>readFileSync(new URL('../site/'+n+'.js',import.meta.url),'utf8');
const asURL=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const motion=asURL(src('pov-assets/motion'));
const {skills,sequence,pose}=await import(motion);
const {Practice,atHighRail,replayCue}=await import(asURL(src('pov-assets/practice').replace('./motion.js',motion)));
const {joints}=await import(asURL(src('pov-assets/profile').replace('./motion.js',motion)));
const {flightAt,flightSeconds}=await import(asURL(src('vault/motion')));
const len=(p,q)=>Math.hypot(...p.map((v,i)=>v-q[i]));
let count=0,reach=0,flights=0,land=0,drift=0;
for(const s of skills){
 const path=sequence(s),g=new Practice(s,{mode:'Guided'},'play');
 for(const [i,step] of path.entries()){
   if(['plant','block'].includes(step.action))for(const entry of [-1,1])for(const grip of [0,1,2]){
     for(const n of step.action==='block'?[0,.25,.5,.75,1]:[1]){
       const v=pose(s,step,n,{entry,grip}),a=joints(v,s);
       for(const [j,h] of v.hands.entries()){
         assert(len(h.target,h.p)<1e-5,s.name+' hand off target');
         const separation=len(a.arms[j].hand,a.arms[j].shoulder);
         reach=Math.max(reach,separation);count++;
         assert(separation<.655,s.name+' '+step.key+' '+n+' reach '+separation)
       }
     }
   }
   if(step.action!=='stick')continue;
   g.select(i);
   if(s.tuck||step.flips===2||s.event===2&&['pike','tuck','layout'].includes(step.key)){
      const angle=t=>pose(s,step,t).angle;
      assert(Math.abs(angle(1)-angle(g.opens))<=68.1,s.name+' inverted landing cue');
      assert(g.opens<.95);land++;
   }
   if(!['tuck','pike','layout'].includes(step.key)||s.twist)continue;
   const single={...step,a:0,b:1};
   const get=u=>{
      const v=pose(s,single,u),hip=v.body.hip,[x,y]=v.body.free.center,theta=v.angle*Math.PI/180;
      assert(v.limbs.every(l=>l.toe[1]>.117&&l.ankle[1]>.116));
      return [v.angle,hip[2]+Math.cos(theta)*x+Math.sin(theta)*y,hip[1]+Math.cos(theta)*y-Math.sin(theta)*x]
   };
   let a=get(0),b=get(1),previous=0;
   assert.equal(b[0],360*step.turns);
   for(let j=1;j<=300;j++){
     const u=j/300,[angle,x,y]=get(u);
     const residual=Math.hypot(x-(a[1]+(b[1]-a[1])*u),y-(a[2]+(b[2]-a[2])*u+4.905*step.dur**2*u*(1-u)));
     drift=Math.max(drift,residual);
     assert(residual<.0005&&angle>previous,s.name+' at '+u);
     previous=angle;
   }
   flights++;
 }
}
assert.equal(flights,8);
const r=new Practice(skills[10],{mode:'Guided'},'watch');
r.select(r.path.findIndex(x=>x.key==='fly'));r.time=r.seg.seconds;
const correct=r.frame();
assert(atHighRail(correct));
assert.match(replayCue(r),/rail/);
for(const side of [0,1]){
 const near=structuredClone(correct); near.hands[side].p[1]-=.06;
 assert(!atHighRail(near));near.hands[side].p[1]=1.73;
 assert(!atHighRail(near));near.hands[side].p[1]=2.53;near.hands[side].closed=false;
 assert(!atHighRail(near));
}
r.kind='play';r.time=r.seg.seconds*.96;assert(r.accept('catch'));
const real=r.frame.bind(r);
r.frame=()=>{const v=real();v.hands[1].p[0]+=.12;return v};
r.tick(.25);assert.equal(r.kind,'miss');assert(!r.accepted.length);r.frame=real;
r.retry();assert.equal(r.seg.key,'fly');assert(!r.accept('catch'));
while(!r.available)r.tick(.02);
assert(r.accept('catch'));r.tick(.3);assert.equal(r.seg.key,'hang');
for(let id=0;id<8;id++)for(const side of [-1,1]){
 let prev=-1;
 for(let j=0;j<=100;j++){
   const f=flightAt(j*flightSeconds(id)/100,id,side);
   assert(f.turn>prev);prev=f.turn;
   assert(Math.abs(f.rise-4.905*.82**2*f.u*(1-f.u))<1e-6);
   if(j===100)assert(f.fold===0&&f.rise<1e-7);
 }
}
console.log({supportSamples:count,longestPlantMetres:reach,planarSaltoPasses:flights,drift,landingCues:land,catchRetry:true});
