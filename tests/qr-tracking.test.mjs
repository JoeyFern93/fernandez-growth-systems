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
  }
};
const env={QR_DB,QR_ADMIN_TOKEN:'test-key-0123456789abcdef0123456789abcdef'};
const path='https://www.fernandezgrowthsystems.com';
async function adminReq(method, {auth=env.QR_ADMIN_TOKEN, data, bindings=env}={}) {
  return admin({env:bindings,request:new Request(path+'/api/qr-tracking',{method,headers:{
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
async function visit(method='GET',headers={},useCode=code){
  const pending=[];
  const response=await redirect({env,request:new Request(path+'/r/'+useCode+'?url=https://bad.example/',{method,headers}),params:{code:useCode},waitUntil:p=>pending.push(p)});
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
