'use strict';
const el=id=>document.getElementById(id);
const demo=new URLSearchParams(location.search).get('demo')==='1';
let pending=location.hash.slice(1), chosen='', revision=0;
if (location.hash) history.replaceState(null,'',location.pathname+location.search);
const status=message=>{el('status').textContent=message;};
const reveal=(id,yes)=>{el(id).hidden=!yes;};
const codeRE=/^[a-f0-9]{16}$/;
const names={day:'Daily opens',hour:'Hour (UTC)',location:'Approximate location',device:'Device',os:'Operating system',browser:'Browser',source:'Referrer'};
const samples=[
  {code:'0000000000000001',label:'Front desk flyer',destination:'fgs.example/welcome',opens:82,active:1},
  {code:'0000000000000002',label:'Business card',destination:'fgs.example/services',opens:26,active:1}
];
function demoReport(code,days){
  const isFlyer=code===samples[0].code;
  const total=isFlyer?(days===7?28:82):(days===7?10:26);
  const ratio=(a,b)=>[Math.round(total*a/b),total-Math.round(total*a/b)];
  const groups={hour:days===7?['Fri 17:00','Sat 20:00']:['Fri 17:00','Sat 20:00'],location:['US-CA','US-AZ'],device:['Phone','Desktop'],os:['iOS/iPadOS','Android'],browser:['Safari','Chrome'],source:['No referrer','Social']};
  const buckets=Object.entries(groups).flatMap(([dimension, group],i)=>{
    const counts=ratio(i+3,i+5);
    return group.map((bucket,j)=>({dimension,bucket,opens:counts[j]}));
  });
  return {daily:ratio(2,3).map((opens,i)=>({day:'Sample day '+(i+1),opens})),buckets,detailAvailable:true,days};
}
async function api(action, params={}, body){
  const target=new URL('/api/qr-dashboard/',location.origin);
  target.search=new URLSearchParams({action,...params});
  const response=await fetch(target,body===undefined?{cache:'no-store'}:{
    method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)
  });
  const data=await response.json();
  if (!response.ok) throw Object.assign(new Error(data.error||'Please try again.'),{status:response.status});
  return data;
}
function make(tag,value){
  const node=document.createElement(tag);
  if (value!==undefined) node.textContent=value;
  return node;
}
function clearView(){
  chosen=''; ++revision;
  el('links').replaceChildren();
  el('report-title').textContent='';
  el('breakdowns').replaceChildren();
  reveal('workspace',false);
  reveal('report',false);
}
async function report(code,label){
  if (!codeRE.test(code)) return;
  chosen=code;
  el('report-title').textContent=label;
  const request=++revision;
  reveal('report',true);
  el('total').textContent='Loading report…';
  el('breakdowns').replaceChildren();
  try {
    const days=Number(el('days').value);
    const data=demo?demoReport(code,days):await api('report',{code,days});
    if (request!==revision) return;
    const total=data.daily.reduce((sum,row)=>sum+row.opens,0);
    el('total').textContent=total.toLocaleString()+' opens in the last '+data.days+' days'+(data.detailAvailable?'.':'. Detailed breakdowns are unavailable.');
    const dimensions={day:data.daily.map(row=>({bucket:row.day,opens:row.opens}))};
    for(const row of data.buckets) (dimensions[row.dimension] ??= []).push(row);
    for (const [dimension,name] of Object.entries(names)){
      const rows=dimensions[dimension];
      if (!rows?.length) continue;
      const section=make('section'), list=make('ul');
      for(const row of rows) list.append(make('li',row.bucket.replace(/^([0-9-]+)T([0-9]{2})$/,'$1 $2:00')+' · '+row.opens.toLocaleString()));
      section.append(make('h3',name),list);
      el('breakdowns').append(section);
    }
  } catch(error) { if (request===revision) el('total').textContent=error.message; }
}
async function list(){
  const data=demo?{preview:false,links:samples}:await api('list');
  reveal('signin',false); reveal('confirm',false); reveal('workspace',true);
  reveal('preview-note',data.preview); reveal('new-link',!demo); reveal('logout',!demo);
  el('links').replaceChildren();
  for (const link of data.links){
    const item=make('li'), show=make('button','View stats');
    show.type='button'; show.setAttribute('aria-label','View stats for '+link.label);
    show.addEventListener('click',()=>report(link.code,link.label));
    item.append(make('strong',link.label),make('p',link.destination+' · '+link.opens.toLocaleString()+' total opens'+(link.active?'':' · Inactive')),show);
    if (!demo && link.active && codeRE.test(link.code)) {
      const design=make('a','Customize & download');
      design.href='/tools/qr-code/?tracked='+link.code;
      item.append(design);
    }
    el('links').append(item);
  }
  if (!data.links.length) el('links').append(make('li','No tracked codes yet. Create one below.'));
  if (demo) await report(samples[0].code,samples[0].label);
}
function bindForm(id,run){
  el(id).addEventListener('submit',async event=>{
    event.preventDefault();
    const button=el(id).querySelector('button');button.disabled=true;
    try{await run();}catch(error){status(error.message);}
    finally{button.disabled=false;}
  });
}
bindForm('signin',async()=>{
  const data=await api('request',{}, {email:el('email').value});
  el('email').value=''; status(data.message);
});
bindForm('new-link',async()=>{
  await api('create',{}, {label:el('label').value,destination:el('destination').value});
  el('new-link').reset(); await list(); status('Tracked QR code created. Choose Customize & download.');
});
el('verify').addEventListener('click',async()=>{
  el('verify').disabled=true;
  try{await api('verify',{}, {token:pending});pending='';await list();status('Signed in.');}
  catch(error){pending='';status(error.message);reveal('confirm',false);reveal('signin',true);}
  finally{el('verify').disabled=false;}
});
el('logout').addEventListener('click',async()=>{
  try{await api('logout',{},{});clearView();reveal('signin',true);status('Signed out.');}
  catch(error){status(error.message);}
});
el('days').addEventListener('change',()=>{if(chosen) report(chosen,el('report-title').textContent);});
if (demo){reveal('demo-note',true);list();}
else if (/^[a-f0-9]{64}$/.test(pending)) reveal('confirm',true);
else list().catch(error=>{
  if(error.status===401) reveal('signin',true);
  else { status('Email sign-in isn’t active here yet.'); reveal('sample-link',true); }
});
