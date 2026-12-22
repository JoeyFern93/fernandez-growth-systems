import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=n=>readFileSync(new URL('../site/pov-assets/'+n+'.js',import.meta.url),'utf8');
const url=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const motion=url(src('motion'));
const {skills}=await import(motion);
const {Practice}=await import(url(src('practice').replace('./motion.js',motion)));
let cases=0,poses=0;
for(const skill of skills.filter(s=>new Practice(s,{}).path.some(seg=>seg.key==='giant'))){
 for(const mode of ['Guided','Timed','Continuous'])for(const dt of [1/30,1/60,1/90])for(const response of ['No tap','Early','Near bottom','Late']){
  const settings={mode,window:5,giantFlow:true},g=new Practice(skill,settings,'play');
  const byCue=new Practice(skill,settings,'play',true);
  const classic=new Practice(skill,{...settings,giantFlow:false},'play');
  assert(!byCue.flow&&!classic.flow&&g.flow);
  assert.deepEqual(g.path,classic.path);
  const n=g.path.filter(s=>s.key==='giant'&&s.action==='lift').length;
  let begun=0,release=0,catchCount=0,started=0;
  for(let frame=0;frame<9000&&g.active;frame++){
     if(g.seg.key==='giant'){
       classic.select(g.index);classic.time=g.time;
       assert.deepEqual(g.frame().eye,classic.frame().eye);
       assert.deepEqual(g.frame().hands,classic.frame().hands);poses++;
       assert(!g.accept('shift'));assert(!g.accept('catch'));
     }
     if(g.available){
       if(g.marking){
          const p=g.frame().angle;
          if(!started){started=1;g.paused=true;const t=g.time;g.tick(.05);assert.equal(g.time,t);assert(!g.accept('lift'));g.paused=false}
          if(response==='Early'&&p>12||response==='Near bottom'&&Math.abs(p)<=12||response==='Late'&&p< -12){
             assert(g.accept('lift'));assert.equal(g.mark,response);
             assert(!g.accept('lift'));assert(!g.accept('release'));
          }
       }else{
          if(g.seg.key==='giant'&&g.action==='press')begun++;
          if(g.action==='release')release++;
          if(g.action==='catch'){assert.equal(release,1);catchCount++}
          assert(g.accept(g.action));
       }
     }
     g.tick(dt);
  }
  assert.equal(g.kind,'done',skill.name+' '+mode+' '+response);
  assert.equal(begun,1);assert.equal(release,g.path.some(s=>s.action==='release')?1:0);
  assert.equal(catchCount,skill.plan==='gienger'?1:0);
  assert.equal(g.marks.size,response==='No tap'?0:n);
  assert.equal(g.rhythmSummary,Array(n).fill(response).join(' · '));
  cases++;
 }
}
const g=new Practice(skills[10],{mode:'Guided',giantFlow:true},'play');
g.select(1);g.time=g.seg.seconds*.99;assert(g.accept('lift',true));g.tick(.04);
assert.equal(g.index,2);g.retry();assert.equal(g.index,1);
assert(!g.assisted&&!g.mark&&!g.marks.size&&!g.accepted.length);
for(let j=0;j<3000;j++)g.tick(1/60);
assert(g.available&&g.action==='release'&&!g.accepted.length);
assert(!g.accept('catch'));assert(g.accept('release'));
for(let j=0;j<400;j++)g.tick(1/60);
assert(g.kind==='miss'&&!g.accepted.find(s=>s.action==='catch'));
g.retry();assert.equal(g.action,'catch');assert(!g.available);assert(!g.accept('catch'));
console.log(cases,'swing series passed with',poses,'unchanged eye and hand samples. Missed catch, replayed lift, separate release and retry verified.');
