// Device-only rehearsal results. Each rep owns a key so a second tab's
// nickname or new score cannot be overwritten by saving the first tab.
const prefix='vault.practice.v1.';
const session=new Map();
const validName=name=>typeof name==='string'&&/^[A-Z]{1,8}$/.test(name);
const format=entry=>(entry.points/10).toFixed(1);
const groupId=(opts,assisted)=>[opts.id,opts.level,assisted?'assist':'gesture'].join('-');
function readGroup(group){
 const scores=new Map(session);
 try{
   for(let i=0;i<localStorage.length;i++){
     const key=localStorage.key(i);
     if(!key?.startsWith(prefix+group+'.')||scores.has(key))continue;
     try{
       const entry=JSON.parse(localStorage.getItem(key));
       if(entry.group===group&&validName(entry.name)&&Number.isInteger(entry.points)&&entry.points>=0&&entry.points<=100)
         scores.set(key,entry)
     }catch{}
   }
 }catch{}
 return [...scores].filter(([,entry])=>entry.group===group).sort(([a],[b])=>b.localeCompare(a))
}
function persist(key,entry){
 try{
   localStorage.setItem(key,JSON.stringify(entry));
   session.delete(key);
   return true
 }catch{
   session.set(key,entry);
   return false
 }
}
export function recordResult(opts,assisted,retries){
 const group=groupId(opts,assisted);
 const key=prefix+group+'.'+Date.now()+'-'+Math.random().toString(36).slice(2);
 const entry={group,points:Math.max(0,100-5*retries),name:'GUEST'};
 const saved=persist(key,entry);
 for(const [old] of readGroup(group).slice(20)){
   session.delete(old);
   try{localStorage.removeItem(old)}catch{}
 }
 return {entry,key,saved}
}
export function clearScores(){
 session.clear();
 try{
   for(let i=localStorage.length-1;i>=0;i--){
     const key=localStorage.key(i);
     if(key?.startsWith(prefix))localStorage.removeItem(key)
   }
   return true
 }catch{return false}
}
function rank(list,group,key){
 list.replaceChildren();
 const ranked=readGroup(group).sort(([,a],[,b])=>b.points-a.points).slice(0,5);
 for(const [id,row] of ranked){
   const line=document.createElement('li');
   line.textContent=row.name;
   const score=document.createElement('b');
   score.textContent=format(row);line.append(score);
   if(id===key)line.className='current';
   list.append(line)
 }
 return ranked.length
}
export function showStandings(panel,opts){
 panel.replaceChildren();
 for(const assist of [false,true]){
   const list=document.createElement('ol');
   if(!rank(list,groupId(opts,assist)))continue;
   const label=document.createElement('h3');
   label.textContent=assist?'Assist':'Gestures';
   panel.append(label,list)
 }
 if(!panel.childElementCount)panel.textContent='No results for this vault and timer yet.'
}
export function showResult(panel,result,mode){
 const {key,entry}=result;
 panel.innerHTML='<div class="meet-title"><div><small>Practice points</small><h3></h3></div><strong>'+format(entry)+' / 10</strong></div>'+
   '<p role="status"></p><div class="meet-options"><button type="button" class="name">Add nickname</button><button type="button" class="skip">Skip name</button></div>'+
   '<details><summary>Leaderboard on this device</summary><ol></ol><p>Top five of the last 20 for this vault, timer and input group. Each missed deadline or cue retry costs 0.5. Points reflect the simulation only.</p></details>';
 panel.querySelector('h3').textContent=mode;
 const status=panel.querySelector('[role=status]'),actions=panel.querySelector('.meet-options');
 function refresh(){
   status.textContent=(result.saved?'Saved here as ':'Session only · ')+entry.name;
   rank(panel.querySelector('ol'),entry.group,key)
 }
 refresh();
 panel.querySelector('.skip').onclick=()=>actions.remove();
 panel.querySelector('.name').onclick=()=>{
   actions.innerHTML='<label>Nickname on this device<input autocomplete="off" spellcheck="false" maxlength="8" placeholder="1–8 letters"></label><button type="button" class="save">Save</button><button type="button" class="skip">Skip</button>';
   const input=actions.querySelector('input');
   function save(){
     const name=input.value.trim().toUpperCase();
     if(!validName(name)){status.textContent='Use 1 to 8 letters from A to Z.';input.focus();return}
     if(!readGroup(entry.group).some(([id])=>id===key)){
       status.textContent='This result is no longer on the board.';actions.remove();return
     }
     entry.name=name;result.saved=persist(key,entry);
     actions.remove();refresh();
   }
   input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();save()}};
   actions.querySelector('.save').onclick=save;
   actions.querySelector('.skip').onclick=()=>{actions.remove();refresh()};
   input.focus()
 }
}
