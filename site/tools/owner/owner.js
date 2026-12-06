'use strict';
const $=id=>document.getElementById(id);
let links=[], demo=false, pending='', busy=false;
const mode='/api/tools-owner';
const message=s=>$('status').textContent=s;
const node=(tag,str)=>{const el=document.createElement(tag);el.textContent=str;return el};
function render(){
  $('workspace').hidden=false;
  const active=links.filter(l=>Number(l.active)===1).length;
  $('totals').textContent=links.length+' links · '+active+' active · '+links.reduce((n,l)=>n+Number(l.opens_30d),0)+' opens in the last 30 days';
  const needle=$('filter').value.trim().toLowerCase(), ul=$('links');
  ul.replaceChildren();
  links.filter(l=>[l.label,l.destination,l.code].some(s=>s.toLowerCase().includes(needle))).forEach(l=>{
    const row=node('li',''), enabled=Number(l.active)===1;
    row.className='pane';
    row.append(node('h3',l.label),node('p',l.destination),node('p','/r/'+l.code+' · '+(enabled?'Active':'Disabled')+' · '+l.opens+' total opens · Created '+l.created_at));
    const action=node('button',enabled?'Disable link':'Restore link');
    action.type='button';action.disabled=busy;
    action.addEventListener('click',()=>change(l.code,enabled?'disable':'restore'));row.append(action);
    if(!enabled){const button=node('button','Delete…');button.type='button';button.disabled=busy;button.addEventListener('click',()=>{pending=l.code;$('warning').textContent='Type '+pending+' to permanently remove this redirect and its link analytics. It cannot be restored.';$('typed').value='';$('confirm').hidden=false;$('typed').focus()});row.append(button)}
    ul.append(row);
  });
  if(!ul.children.length)ul.append(node('li','No matching links.'));
}
async function call(payload){
  const res=await fetch(mode,payload?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),credentials:'same-origin'}:{credentials:'same-origin',cache:'no-store'});
  const data=await res.json();if(!res.ok)throw new Error(data.error||'Unable to access tracked links.');return data;
}
async function change(code,action,confirm){
  if(busy)return;
  busy=true;render();
  try{
    if(demo){
      if(action==='delete')links=links.filter(l=>l.code!==code);
      else links.find(l=>l.code===code).active=action==='restore'?1:0;
    }else{
      await call({code,action,confirm});links=(await call()).links;
    }
    if(action==='delete')closeConfirm();
    message((demo?'Demo only. ':'')+({disable:'Link disabled.',restore:'Link restored.',delete:'Link and its analytics deleted.'})[action]);
  }catch(error){message(error.message+' If the response was interrupted, reload before retrying.')}
  finally{busy=false;render()}
}
function closeConfirm(){pending='';$('confirm').hidden=true;$('typed').value=''}
$('cancel').addEventListener('click',closeConfirm);
$('delete').addEventListener('click',()=>{if(!pending||$('typed').value.trim()!==pending){message('Type the complete link code to confirm.');return}void change(pending,'delete',pending)});
$('filter').addEventListener('input',render);
$('demo').addEventListener('click',()=>{
  demo=true;$('demo').hidden=true;
  links=[{code:'12ab34cd56ef7890',label:'Sample: front desk flyer',destination:'https://www.fernandezgrowthsystems.com/',created_at:'Demo record',active:1,opens:86,opens_30d:42},{code:'ab3412cd56ef7890',label:'Sample: retired campaign',destination:'https://www.fernandezgrowthsystems.com/tools/',created_at:'Demo record',active:0,opens:18,opens_30d:0}];
  message('Demo only. These are fictional links; changes are not saved.');render();
});
(async()=>{try{links=(await call()).links;message('Signed in as the FGS Tools owner.');render()}catch(error){message(error.message);$('demo').hidden=false}})();