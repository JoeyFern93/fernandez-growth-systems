'use strict';
const get=id=>document.getElementById(id);
const status=get('tracking-status');
async function request(method, payload, query){
  const token=get('key').value.trim();
  if(!token)throw new Error('Enter your FGS tracking access key.');
  const res=await fetch('/api/qr-tracking'+(query?'?'+query.toString():''),{cache:'no-store',method,headers:{Authorization:'Bearer '+token,...(payload?{'Content-Type':'application/json'}:{})},body:payload?JSON.stringify(payload):undefined});
  if(!res.headers.get('content-type')?.includes('application/json'))throw new Error('Tracking is not connected here yet.');
  const answer=await res.json();
  if(!res.ok)throw new Error(answer.error||'Tracking request failed.');
  return answer;
}
const groups = [
  ['hour','Hour of visit'], ['location','Approximate location'],
  ['device','Device type'], ['os','Operating system'], ['browser','Browser'],
  ['source','Referrer category']
];
const timeFormatter = new Intl.DateTimeFormat(undefined, { dateStyle:'medium', timeStyle:'short' });
const timeZone = timeFormatter.resolvedOptions().timeZone || 'browser time';
function formatBucket(dimension, bucket) {
  if (dimension === 'hour' && /^\d{4}-\d{2}-\d{2}T\d{2}$/.test(bucket)) {
    const time = new Date(bucket+':00:00Z');
    if (!Number.isNaN(time.valueOf())) return timeFormatter.format(time);
  }
  if (dimension === 'location' && /^[A-Z]{2}(?:-[A-Z0-9]{1,3})?$/.test(bucket)) {
    const country = bucket.slice(0,2);
    try {
      const name = new Intl.DisplayNames(undefined,{type:'region'}).of(country);
      return bucket.length > 2 ? name + ' · ' + bucket : name;
    } catch {}
  }
  return bucket;
}
function visitReport(link) {
  const section=document.createElement('details');
  const heading=document.createElement('summary');
  const filters=document.createElement('label');
  const windowSelect=document.createElement('select');
  const load=document.createElement('button');
  const output=document.createElement('div');
  const message=document.createElement('p');
  heading.textContent='Visit details';
  filters.textContent='Report window (UTC dates) ';
  for (const days of [30,7]) {
    const option=document.createElement('option');
    option.value=String(days); option.textContent='Last '+days+' days'; windowSelect.append(option);
  }
  filters.append(windowSelect);
  load.type='button'; load.textContent='Load breakdowns';
  message.setAttribute('role','status');
  load.addEventListener('click',async()=>{
    load.disabled=true;
    windowSelect.disabled=true; output.replaceChildren();
    message.textContent='Loading…';
    try {
      const {enabled,buckets}=await request('GET',null,new URLSearchParams({code:link.code,days:windowSelect.value}));
      if (!enabled) {message.textContent='Detailed tracking is not enabled here.'; return;}
      if (!buckets.length) {message.textContent='No detailed data for this window yet.'; return;}
      message.textContent='Breakdowns are separate. Hourly times shown in '+timeZone+'.';
      for (const [key,name] of groups) {
        let rows=buckets.filter(row=>row.dimension===key);
        if (!rows.length) continue;
        if (key==='hour') rows.sort((a,b)=>b.bucket.localeCompare(a.bucket));
        const group=document.createElement('details');
        const label=document.createElement('summary');
        label.textContent=name;
        group.append(label);
        const list=document.createElement('ul');
        for (const row of rows) {
          const entry=document.createElement('li');
          entry.textContent=formatBucket(key,row.bucket)+': '+Number(row.opens).toLocaleString();
          list.append(entry);
        }
        group.append(list); output.append(group);
      }
    } catch(error) {message.textContent=error.message;}
    finally {load.disabled=false; windowSelect.disabled=false;}
  });
  section.append(heading,filters,load,message,output);
  return section;
}
async function render(){
  get('links').replaceChildren();
  const {links,is_preview}=await request('GET');
  get('preview-note').hidden=!is_preview;
  for (const link of links) {
    const item=document.createElement('li');
    const title=document.createElement('strong');
    title.textContent=link.label+' ';
    const summary=document.createElement('p');
    summary.textContent=link.opens+' total visits · '+link.opens_30d+' in the last 30 days · '+link.short_url;
    const qr=document.createElement('a');
    qr.href='/tools/qr-code/?tracked='+encodeURIComponent(link.code);
    qr.textContent='Generate QR image';
    item.append(title,summary,qr,visitReport(link));
    get('links').append(item);
  }
  return links.length;
}
get('refresh').addEventListener('click',async()=>{
  status.textContent='Loading…';
  try { const total=await render(); status.textContent=total?total+' links loaded.':'No tracked links yet.'; }
  catch(error){status.textContent=error.message;}
});
get('tracking-form').addEventListener('submit',async event=>{
  event.preventDefault();
  const submit=event.submitter;
  submit.disabled=true;
  try{
    const created=await request('POST',{label:get('label').value,destination:get('url').value});
    get('label').value='';get('url').value='';
    status.textContent='Created '+created.short_url+'.';
    try{await render();}catch{status.textContent+=' Load the report to refresh your list.';}
  }catch(error){status.textContent=error.message;}
  finally{submit.disabled=false;}
});
