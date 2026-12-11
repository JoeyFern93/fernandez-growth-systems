// Run with Node from this checkout. The browser evidence complements these deterministic contracts.
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const site=new URL('../site/',import.meta.url);
for(const route of ['gymnastics','tools/gymnastics','bars','floor','vault']){
 const html=readFileSync(new URL(route+'/index.html',site),'utf8');
 assert.match(html,/id="action"/);
 assert.match(html,/Watch demo/i);
 const m=JSON.parse(readFileSync(new URL(route+'/app.webmanifest',site),'utf8'));
 const manifest=new URL('https://example.test/'+route+'/app.webmanifest');
 assert.equal(new URL(m.start_url,manifest).pathname,'/'+route+'/');
 assert.equal(new URL(m.scope,manifest).pathname,'/'+route+'/');
 for(const n of [192,512]){
   const icon=m.icons.find(x=>x.sizes===n+'x'+n);
   assert(icon,route+' icon '+n);
   assert(existsSync(new URL(new URL(icon.src,manifest).pathname.slice(1),site)))
 }
 const worker=readFileSync(new URL(route+'/sw.js',site),'utf8');
 for(const m of worker.matchAll(/'(\/pov-assets\/[^'?#]+)'/g))assert(existsSync(new URL(m[1].slice(1),site)),m[1])
}
const src=n=>readFileSync(new URL('pov-assets/'+n+'.js',site),'utf8');
const asModule=t=>'data:text/javascript;base64,'+Buffer.from(t).toString('base64');
const motion=asModule(src('motion'));const {skills}=await import(motion);
const {Practice}=await import(asModule(src('practice').replace('./motion.js',motion)));
const g=new Practice(skills[10],{mode:'Timed',window:5,catchSec:1.5},'play');
g.select(g.path.findIndex(p=>p.action==='catch'));g.untimedLesson=true;
for(let i=0;i<800;i++)g.tick(.02);
assert.equal(g.kind,'play');assert.equal(g.available,true);
assert(g.accept('catch'));assert.equal(g.accept('catch'),false);
const v=new Practice(skills[3],{mode:'Guided',dir:1,entry:1},'play');
v.select(v.path.findIndex(p=>p.action==='block'));assert(!v.accept('wrap'));
assert(v.accept('block'));assert(!v.accept('wrap'));
while(!v.available)v.tick(.01);assert.equal(v.action,'wrap');assert(v.accept('wrap'));
console.log('Five route manifests, local shell assets, untimed catch and ordered wrap passed.');
