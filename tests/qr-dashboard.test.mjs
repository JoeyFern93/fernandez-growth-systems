import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {onRequest} from '../functions/api/qr-dashboard/index.js';
import {onRequest as redirect} from '../functions/r/[code].js';
const sql=new DatabaseSync(':memory:');
sql.exec('PRAGMA foreign_keys=ON');
for(const file of ['schema.sql','analytics-v2.sql','dashboard.sql']) sql.exec(readFileSync(new URL('../docs/qr-tracking/'+file,import.meta.url),'utf8'));
const prepare=query=>({bind:(...args)=>{
  const statement=sql.prepare(query);
  return {first:async col=>col ? statement.get(...args)?.[col] : statement.get(...args),all:async()=>({results:statement.all(...args)}),run:async()=>({meta:statement.run(...args)})};
}});
const QR_DB={prepare,batch:async statements=>{
  sql.exec('BEGIN');try{const output=[];for(const s of statements)output.push(await s.run());sql.exec('COMMIT');return output;}
  catch(e){sql.exec('ROLLBACK');throw e;}
}};
const origin='https://staging.example';
const env={QR_DB,QR_DASHBOARD_ENABLED:'true',QR_DASHBOARD_ORIGIN:origin,QR_DASHBOARD_HASH_KEY:'local-testing-secret'.repeat(3),QR_MAIL_KEY:'mock',QR_MAIL_FROM:'mock@fgs.example',QR_DETAIL_ENABLED:'true'};
const mails=[];
globalThis.fetch=async (url,args)=>{
  assert.equal(url,'https://api.resend.com/emails');
  const data=JSON.parse(args.body);
  mails.push(data);
  return new Response(null,{status:200});
};
function call(action,{payload,cookie,params={},source=origin,host=origin,feature=env}={}){
  const headers={'CF-Connecting-IP':'192.0.2.3'};
  if(cookie)headers.Cookie=cookie;
  if(payload!==undefined)Object.assign(headers,{'Content-Type':'application/json',Origin:source});
  return onRequest({env:feature,request:new Request(host+'/api/qr-dashboard/?'+new URLSearchParams({action,...params}),{headers,method:payload===undefined?'GET':'POST',body:JSON.stringify(payload)})});
}
assert.equal((await call('list')).status,401);
assert.equal((await call('list',{feature:{...env,QR_DASHBOARD_ENABLED:'false'}})).status,503);
assert.equal((await call('request',{payload:{email:'unused@example.com'},source:'https://cross.example'})).status,403);
assert.equal((await call('request',{payload:{email:'unused@example.com'},host:'https://another.example'})).status,503);
async function demand(email){
  assert.equal((await call('request',{payload:{email}})).status,202);
  assert.equal(mails.at(-1).to[0],email.toLowerCase());
  const link=mails.at(-1).text.match(/https:\/\/\S+/)[0];
  assert.equal(new URL(link).origin,origin);
  assert.equal(new URL(link).search,'');
  return new URL(link).hash.slice(1);
}
async function verify(token){
  const response=await call('verify',{payload:{token}});
  assert.equal(response.status,200);
  assert.match(response.headers.get('Set-Cookie'),/Secure; HttpOnly; SameSite=Strict/);
  return response.headers.get('Set-Cookie').split(';')[0];
}
const tokenA=await demand('Alice@example.com');
const tokenB=await demand('bob@example.com');
const alice=await verify(tokenA), bob=await verify(tokenB);
assert.equal((await call('verify',{payload:{token:tokenA}})).status,401);
const expired=await demand('alice@example.com');
sql.prepare("UPDATE qr_dashboard_tokens SET expires=1 WHERE kind='login'").run();
assert.equal((await call('verify',{payload:{token:expired}})).status,401);
const recent=await demand('alice@example.com');
const hit=mails.length;
assert.equal((await call('request',{payload:{email:'alice@example.com'}})).status,202);
assert.equal(mails.length,hit);
const alice2=await verify(recent);
assert.equal((await call('create',{cookie:alice,payload:{label:'No',destination:'https://notapproved.example/'}})).status,400);
const destination='https://www.fernandezgrowthsystems.com/?utm_source=flyer#review';
const res=await call('create',{cookie:alice,payload:{label:'Flyer',destination}});
assert.equal(res.status,201);
const {code,short_url}=await res.json();
assert.equal(short_url,origin+'/r/'+code);
assert.equal((await (await call('list',{cookie:alice2})).json()).links[0].code,code);
assert.deepEqual((await (await call('list',{cookie:bob})).json()).links,[]);
assert.equal((await call('report',{cookie:bob,params:{code,days:7}})).status,404);
assert.equal((await call('report',{params:{code,days:7}})).status,401);
const waiting=[];
const request=new Request(short_url,{headers:{'User-Agent':'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Version/17.0 Mobile/15E148 Safari/604.1'}});
Object.defineProperty(request,'cf',{value:{country:'US',regionCode:'CA'}});
const response=await redirect({env,request,params:{code},waitUntil(p){waiting.push(p);}});
assert.equal(response.headers.get('Location'),destination);
await Promise.all(waiting);
const report=await (await call('report',{cookie:alice2,params:{code,days:7}})).json();
assert.equal(report.daily[0].opens,1);
assert.ok(report.buckets.some(x=>x.dimension==='location'&&x.bucket==='US-CA'));
assert.ok(report.buckets.some(x=>x.dimension==='device'&&x.bucket==='Phone'));
assert.ok(report.buckets.some(x=>x.dimension==='hour'));
const fields=JSON.stringify(sql.prepare('SELECT * FROM qr_dashboard_tokens').all());
assert.ok(!fields.includes('example.com')&&!fields.includes(tokenB)&&!fields.includes(bob.split('=')[1]));
await call('logout',{cookie:alice2,payload:{}});
assert.equal((await call('report',{cookie:alice2,params:{code}})).status,401);
console.log('PASS: feature gate, origin checks, one-use and expiring links, repeat sign-in, rate limits, cookie, ownership isolation, redirect, totals and categories, logout');
