'use strict';
const get=id=>document.getElementById(id);
const status=get('tracking-status');
async function request(method, payload){
  const token=get('key').value.trim();
  if(!token)throw new Error('Enter your FGS tracking access key.');
  const res=await fetch('/api/qr-tracking',{method,headers:{Authorization:'Bearer '+token,...(payload?{'Content-Type':'application/json'}:{})},body:payload?JSON.stringify(payload):undefined});
  if(!res.headers.get('content-type')?.includes('application/json'))throw new Error('Tracking is not connected here yet.');
  const answer=await res.json();
  if(!res.ok)throw new Error(answer.error||'Tracking request failed.');
  return answer;
}
async function render(){
  get('links').replaceChildren();
  const {links}=await request('GET');
  for (const link of links) {
    const item=document.createElement('li');
    const title=document.createElement('strong');
    title.textContent=link.label+' ';
    const summary=document.createElement('p');
    summary.textContent=link.opens+' total visits · '+link.opens_30d+' in the last 30 days · '+link.short_url;
    const qr=document.createElement('a');
    qr.href='/tools/qr-code/?tracked='+encodeURIComponent(link.code);
    qr.textContent='Generate QR image';
    item.append(title,summary,qr);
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
