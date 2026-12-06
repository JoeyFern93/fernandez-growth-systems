import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {DatabaseSync} from 'node:sqlite';
import {onRequest as admin} from '../functions/api/qr-tracking/index.js';
import {onRequest as redirect} from '../functions/r/[code].js';

const database = new DatabaseSync(':memory:');
database.exec(await readFile(new URL('../docs/qr-tracking/schema.sql', import.meta.url), 'utf8'));
const QR_DB = {
  prepare(sql){
    const statement=database.prepare(sql);
    const wrap = args=>({
      bind:(...next)=>wrap(next),
      first:async column=>{const row=statement.get(...args);return column?row?.[column]:row;},
      all:async()=>({results:statement.all(...args)}),
      run:async()=>statement.run(...args)
    });
    return wrap([]);
  },
  async batch(statements) {
    const out=[];
    database.exec('BEGIN');
    try {
      for (const statement of statements) out.push(await statement.all());
      database.exec('COMMIT');
      return out;
    } catch (err) {
      database.exec('ROLLBACK');
      throw err;
    }
  }
};
const env={QR_DB,QR_ADMIN_TOKEN:'test-key-0123456789abcdef0123456789abcdef'};
const path='https://www.fernandezgrowthsystems.com';
async function adminReq(method, {auth=env.QR_ADMIN_TOKEN, data, bindings=env, origin=path, query=''}={}) {
  return admin({env:bindings,request:new Request(origin+'/api/qr-tracking'+query,{method,headers:{
    Authorization:'Bearer '+auth,
    ...(data?{'content-type':'application/json'}:{})
  },body:data?JSON.stringify(data):undefined})});
}
assert.equal((await adminReq('GET',{auth:'invalid'})).status,401);
assert.equal((await adminReq('GET',{bindings:{...env,QR_DB:null}})).status,503);
for (const destination of [
  'http://www.fernandezgrowthsystems.com/',
  'https://someone-else.example/',
  'https://www.fernandezgrowthsystems.com.evil.example/',
  'https://user:secret@www.fernandezgrowthsystems.com/',
  'https://www.fernandezgrowthsystems.com/r/abcdef',
  'https://www.fernandezgrowthsystems.com:8443/',
  'javascript:alert(1)'
]) {
  assert.equal((await adminReq('POST',{data:{label:'Invalid',destination}})).status,400,destination);
}
const destination=path+'/?utm_source=flyer&utm_medium=qr&utm_campaign=open-house#about';
const creation=await adminReq('POST',{data:{label:'Flyer A',destination}});
assert.equal(creation.status,201);
const {code,short_url}=await creation.json();
assert.match(code,/^[a-f0-9]{16}$/);
assert.equal(short_url,path+'/r/'+code);
async function visit(method='GET',headers={},useCode=code,{cf, bindings=env}={}){
  const request=new Request(path+'/r/'+useCode+'?url=https://bad.example/',{method,headers});
  if (cf) Object.defineProperty(request,'cf',{value:cf});
  const pending=[];
  const response=await redirect({env:bindings,request,params:{code:useCode},waitUntil:p=>pending.push(p)});
  await Promise.all(pending);
  return response;
}
const response=await visit('GET',{'user-agent':'Mozilla/5.0'});
assert.equal(response.status,302);
assert.equal(response.headers.get('location'),destination);
assert.match(response.headers.get('cache-control'),/no-store/);
await visit('HEAD');
await visit('GET',{'user-agent':'Googlebot'});
await visit('GET',{'sec-purpose':'prefetch'});
assert.equal((await visit('GET',{},'0123456789abcdef')).status,404);
const {links}=await (await adminReq('GET')).json();
assert.equal(links.length,1);
assert.equal(links[0].opens,1);
assert.equal(links[0].opens_30d,1);
assert.equal(links[0].label,'Flyer A');
assert.equal(links[0].destination,destination);
console.log('PASS: approved link creation, exact redirect, bot/preview/HEAD exclusion, count increment, private report and unsafe targets rejected');

const query='?code='+code+'&days=7';
assert.equal((await adminReq('GET',{query,auth:'invalid'})).status,401);
assert.equal((await adminReq('GET',{query:'?code=bad&days=30'})).status,400);
assert.equal((await adminReq('GET',{query:'?code='+code+'&days=500'})).status,400);
assert.equal((await adminReq('GET',{query:'?code=0000000000000001'})).status,404);
assert.deepEqual(await (await adminReq('GET',{query})).json(),{enabled:false,days:7,buckets:[]});

const bindings={...env,QR_DETAIL_ENABLED:'true'};
assert.equal((await visit('GET',{'user-agent':'Mozilla/5.0'},code,{bindings})).status,302);
assert.equal((await adminReq('GET',{query,bindings})).status,503);
assert.equal((await (await adminReq('GET')).json()).links[0].opens,2);
const migration=await readFile(new URL('../docs/qr-tracking/analytics-v2.sql', import.meta.url), 'utf8');
database.exec(migration);
database.exec(migration);
database.prepare("INSERT INTO qr_detail_daily VALUES (?,?, 'location','US-DC',2)").run(code,'2000-01-01');
const iphone='Mozilla/5.0 (iPhone; CPU iPhone OS 18_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.4 Mobile/15E148 Safari/604.1';
const android='Mozilla/5.0 (Linux; Android 15; Galaxy) AppleWebKit/537.36 Chrome/142.0.0.0 Mobile Safari/537.36';
const chrome='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/142.0.0.0 Safari/537.36';
const before=new Date().toISOString().slice(0,13);
const first=await visit('GET',{'user-agent':iphone,Referer:'https://www.instagram.com/some-private-path?person=nope'},code,{bindings,cf:{country:'US',regionCode:'CA',city:'Oceanside',postalCode:'92056',latitude:'33'}}); 
assert.equal(first.headers.get('location'),destination);
await visit('GET',{'user-agent':android,'Sec-CH-UA-Mobile':'?1'},code,{bindings,cf:{country:'CA',regionCode:'BC'}});
await visit('GET',{'user-agent':chrome,Referer:'https://www.fernandezgrowthsystems.com.unknown.example/private'},code,{bindings,cf:{country:'DE',regionCode:'arbitrary-person'}});
await visit('GET',{'user-agent':iphone,'Sec-GPC':'1'},code,{bindings});
await visit('GET',{'user-agent':iphone,DNT:'1'},code,{bindings});
await visit('HEAD',{'user-agent':iphone},code,{bindings});
await visit('GET',{'user-agent':'Googlebot'},code,{bindings});
await visit('GET',{'user-agent':iphone,'sec-purpose':'prefetch'},code,{bindings});
const after=new Date().toISOString().slice(0,13);
const report=await (await adminReq('GET',{query,bindings})).json();
assert.equal(report.enabled,true);
assert.equal(report.days,7);
const details=dimension=>Object.fromEntries(report.buckets.filter(r=>r.dimension===dimension).map(r=>[r.bucket,r.opens]));
assert.deepEqual(details('location'),{'CA-BC':1,'DE':1,'US-CA':1});
assert.deepEqual(details('device'),{Phone:2,Desktop:1});
assert.deepEqual(details('browser'),{Chrome:2,Safari:1});
assert.deepEqual(details('os'),{Android:1,Linux:1,'iOS/iPadOS':1});
assert.deepEqual(details('source'),{'No referrer':1,'Other website':1,Social:1});
assert.equal(Object.values(details('hour')).reduce((sum,n)=>sum+n,0),3);
assert.ok(Object.keys(details('hour')).every(hour=>hour===before||hour===after));
assert.equal(database.prepare("SELECT count(*) AS n FROM qr_detail_daily WHERE day='2000-01-01'").get().n,0);
assert.equal((await (await adminReq('GET')).json()).links[0].opens,7);
assert.doesNotMatch(JSON.stringify(report),/some-private-path|Oceanside|92056|Galaxy|18_4|instagram\.com/i);

const preview='https://12345678.fernandez-growth-systems.pages.dev';
const previewListing=await (await adminReq('GET',{origin:preview})).json();
assert.equal(previewListing.is_preview,true);
assert.equal(previewListing.links[0].short_url,preview+'/r/'+code);
const nonPreviewListing=await (await adminReq('GET',{origin:preview+'.unknown.example'})).json();
assert.equal(nonPreviewListing.is_preview,false);
assert.equal(nonPreviewListing.links[0].short_url,path+'/r/'+code);
console.log('PASS: separate breakdowns, limited buckets, GPC/DNT, 30-day cleanup, private reports, graceful migration, and preview origin');
