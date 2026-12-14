// Difficulty only: FIG Women's Artistic Gymnastics 2025–28, Group 1, pp. 60–61.
// Legacy scoring helpers. The optional local practice board uses retries in meet.js.
export const difficulty=[16,16,24,26]; // tenths
const codes=['1.00','1.20','1.21','1.22'];
const phases={salute:'Opening salute',run:'Approach',circle:'Hurdle',contact:'Hand placement',block:'Block',stick:'Landing',finish:'Judge & final salute'};
const fmt=n=>(n/10).toFixed(2);
export function scoreBook(){
 const rows=new Map();
 function mark(key,reason,tenths=1){
   if(!Object.hasOwn(phases,key))return;
   if(!rows.has(key))rows.set(key,{loss:0,notes:new Map()});
   const row=rows.get(key),delta=Math.min(10-row.loss,tenths);
   if(delta<=0)return;
   row.loss+=delta;
   row.notes.set(reason,(row.notes.get(reason)||0)+delta)
 }
 function result(id){
   const list=Object.keys(phases).map(k=>({phase:k,title:k==='block'&&id>=2?'Block & twist':phases[k],loss:rows.get(k)?.loss||0,notes:[...(rows.get(k)?.notes||[])]}));
   const e=100-list.reduce((n,r)=>n+r.loss,0),d=difficulty[id];
   return {list,e,d,total:e+d}
 }
 return {mark,result}
}
export const preview=id=>id>=4?"Coach preview · Unscored.":'Difficulty '+fmt(difficulty[id])+' + up to 10.00 for inputs. Maximum '+fmt(100+difficulty[id])+'.';
export function report(book,opts,whole,assisted){
 if(!opts.scoring)return '';
 if(opts.id>=4)return '<p class="note">Coach preview · Unscored. Review the sequence with your coach.</p>';
 if(!whole||assisted)return '<p class="note unscored">'+(!whole?'Section practice':'Assisted rep')+' · Unscored. Complete a full rep without using Assist for a score.</p>';
 const {list,e,d,total}=book.result(opts.id);
 const detail=list.map(r=>'<div class="point"><span>'+r.title+'</span><strong>'+(r.loss?'−'+fmt(r.loss):'✓')+'</strong></div>'+
   r.notes.map(([msg,n])=>'<p>'+msg+' (−'+fmt(n)+')</p>').join('')).join('');
 const timer=opts.level?opts.level+' s response':'Untimed response';
 return '<section class="cardScore" aria-label="Practice score"><div class="total"><div><small>Practice score</small><b>'+fmt(total)+'</b></div><div><span>Difficulty <b>'+fmt(d)+'</b></span><span>Execution <b>'+fmt(e)+'</b></span></div></div>'+
   '<p>Out of '+fmt(100+d)+' · '+timer+'</p><details><summary>'+(100-e?'Deductions · −'+fmt(100-e):'Clean rep · View breakdown')+'</summary>'+detail+
   '<p>FIG vault '+codes[opts.id]+' sets difficulty. Execution starts at 10.00. Each stage can lose up to 1.00 for input errors and retries. Camera and playback speed are free choices.</p></details>'+
   '<p>Simulated inputs only. Body form, height and distance need a judge.</p></section>'
}
const facts=[
 ['A handspring has no entry turn.','Both flights stay untwisted.','The front handspring travels over the table without a turn onto or off it.'],
 ['The half turn happens on entry.','There is no twist off the table.','The gymnast turns 180° on the way onto the table. The second flight adds no twist.'],
 ['Half-on means 180° onto the table.','A half twist off adds 180°.','The entry and exit are separate half turns. The exit can turn either way.'],
 ['Half-on means 180° onto the table.','A full twist off adds 360°.','One full twist returns to the same heading the gymnast had after the half-on.'],
 ['Quarter turn onto the table.','Repulsion to feet, without a salto.','This Tsuk entry drill stops short of the backward salto.'],
 ['Forward board contact precedes the turn.','Backward salto in tuck.','The turn comes before table repulsion. This preview adds a tucked backward salto.'],
 ['Hands on the mat before the board.','Repulsion to feet, without a salto.','Round-off to backward board contact, then a back handspring onto the table.'],
 ['The round-off comes before the board.','Backward salto in tuck.','The avatar performs a round-off, back handspring onto the table and tucked backward salto off.']
];
export function tip(id,phase){
 const [entry,exit]=facts[id];
 return ({
   signal:entry,salute:entry,run:'The run builds forward speed.',circle:id>=6?'Spot the short mat before the board.':'Both feet meet the board.',board:id>=6?'Feet meet the board facing back. The table is next.':'First flight ends at hand contact.',
   contact:id?entry:'First flight ends at hand contact.',block:'Both hands push off the table.',flight:exit,
   stick:'Landing ends the second flight.',round:entry,turn:id===1||id===3||id>=4?'You finish facing the runway.':'You finish facing down the mat.',
   finish:'The salute follows the landing.'
 })[phase]||''
}
export function review(id){
 return '<details class="lesson"><summary>About this vault</summary><p>'+facts[id][2]+'</p><p>First flight runs from board takeoff to hand contact. Support lasts while the hands are on the table. Second flight runs from release to landing.</p><p>Source · FIG Women’s Artistic Gymnastics, 2025–28, Section 10. Confirm preview timing and hand placement with your coach.</p></details>'
}
