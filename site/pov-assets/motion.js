// Athlete frame in metres. +Z travels down the runway, +Y is up.
// Pitch is carried through inversion. Entry and exit turn about the moving long axis.
export const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t,
 ease=x=>clamp(x)**2*(3-2*clamp(x)),smooth=(a,b,t)=>ease((t-a)/(b-a));
const {sin,cos,PI}=Math,D=PI/180,add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),
 mul=(a,t)=>a.map(x=>x*t),lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t)),
 norm=a=>mul(a,1/Math.max(.00001,Math.hypot(...a))),cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a],
 rot=(m,p)=>add(add(mul(m[0],p[0]),mul(m[1],p[1])),mul(m[2],p[2])),
 mat=(m,n)=>n.map(v=>rot(m,v)),X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
function pitch(d){const c=cos(d*D),s=sin(d*D);return [X,[0,c,s],[0,-s,c]]}
function yaw(d){const c=cos(d*D),s=sin(d*D);return [[c,0,-s],Y,[s,0,c]]}
function aim(p,a,h){return mat(mat(pitch(p),yaw(a)),pitch(h))}
function blend(a,b,t){
 if(t<=0)return a;if(t>=1)return b;
 const z=norm(lerp(a[2],b[2],t)),x=norm(cross(lerp(a[1],b[1],t),z));
 if(Math.hypot(...x)<.8)return t>.5?b:a;
 return [x,cross(z,x),z]
}
// Interpolate a correction in the athlete's local frame. Its axis stays fixed
// through preflight even when the athlete and the tabletop are turning.
function rotationPortion(frame, weight){
 if(weight<=0)return [X,Y,Z];
 if(weight>=1)return frame;
 const m=frame, trace=m[0][0]+m[1][1]+m[2][2], quat=[0,0,0,0];
 if(trace>0){
   const s=2*Math.sqrt(trace+1);
   quat[3]=s/4;
   for(let i=0;i<3;i++)quat[i]=(m[(i+1)%3][(i+2)%3]-m[(i+2)%3][(i+1)%3])/s;
 }else{
   let i=0;for(let n=1;n<3;n++)if(m[n][n]>m[i][i])i=n;
   const j=(i+1)%3,k=(i+2)%3,s=2*Math.sqrt(1+m[i][i]-m[j][j]-m[k][k]);
   quat[i]=s/4;quat[j]=(m[i][j]+m[j][i])/s;quat[k]=(m[i][k]+m[k][i])/s;quat[3]=(m[j][k]-m[k][j])/s;
 }
 const axis=norm(quat.slice(0,3)), angle=weight*2*Math.atan2(Math.hypot(...quat.slice(0,3)),Math.abs(quat[3]))*(quat[3]<0?-1:1);
 const c=cos(angle),s=sin(angle);
 return [X,Y,Z].map((v,i)=>add(add(mul(v,c),mul(cross(axis,v),s)),mul(axis,axis[i]*(1-c))));
}
export const names=['Vault','Uneven bars','Floor'];
const vaults=['Front handspring','Half-on · No twist off','Half-on · Half twist off','Half-on · Full twist off','Tsuk entry · Repulsion drill','Tucked Tsukahara','Yurchenko · Repulsion','Tucked Yurchenko'];
export const skills=[
 ...vaults.map((name,i)=>({name,event:0,i,ro:i>=6,turn:i>0,tsuk:i===4||i===5,tuck:i===5||i===7,twist:i===2?180:i===3?360:0})),
 ...['Backward giant','Two backward giants','Two giants → Piked Gienger'].map((name,i)=>({name,event:1,i})),
 ...[['Front handspring → Rebound','front','bounce'],['Running punch front tuck','punch','tuck'],['Front handspring → Front tuck','front','tuck'],
 ['Round-off → Rebound','round','bounce'],['Round-off → Back handspring','round','back'],['Round-off → Back handspring → Back tuck','round','back','tuck'],
 ['Round-off → Back handspring → Back pike','round','back','pike'],['Round-off → Back handspring → Back layout','round','back','layout']].map(([name,...pass],i)=>({name,event:2,i,pass}))
];
// Training groups index individual progressions, never routine credit or scoring.
export const programs=['Gold','Platinum','Diamond','4','5','6','7','8','9','10'];
const group=s=>s.split(' ');
Object.assign(skills[8],{plan:'giant',levels:group('Platinum Diamond 7 8 9 10')});
Object.assign(skills[9],{plan:'pair',levels:group('Diamond 7 8 9 10')});
Object.assign(skills[10],{plan:'gienger',levels:group('10'),advanced:true});
const barLibrary=[
 ['Glide kip','kip','Gold Platinum Diamond 4 5 6 7 8 9 10',true],
 ['Cast to horizontal','cast','Gold 4',true],
 ['Cast → Back hip circle','hip','Gold 4',true],
 ['Two back hip circles','hips','Gold',true],
 ['Tap swing → Counterswing','tap','Gold Platinum 4 5 6'],
 ['Long hang kip','long','Gold Platinum Diamond 4 5 6 7 8 9 10'],
 ['Clear hip above horizontal','clear','Platinum Diamond 5 6 7 8',true],
 ['Cast to handstand','handstand','Platinum Diamond 6 7 8 9 10'],
 ['Clear hip to handstand','free','Platinum Diamond 6 7 8 9 10'],
 ['Tap swing → Tucked flyaway','tuckOut','Platinum Diamond 5 6 7 8'],
 ['Tap swing → Layout flyaway','layOut','Diamond 5 6 7 8 9'],
 ['Cast → Giant → Layout flyaway','connected','Diamond 7 8 9'],
 ['Giant → Full-twisting flyaway','fullOut','8 9 10'],
 ['Two giants → Double tuck flyaway','doubleOut','9 10']
];
for(const [name,plan,levels,low=false] of barLibrary)skills.push({
 name,event:1,i:skills.length,plan,levels:group(levels),low,advanced:['fullOut','doubleOut'].includes(plan),
 twist:plan==='fullOut'?360:0
});
for(const [name,shape,turns,twist,front=false] of [
 ['Back layout · ½ twist','layout',1,180],
 ['Back layout · Full twist','layout',1,360],
 ['Back layout · 1½ twists','layout',1,540],
 ['Back layout · Double twist','layout',1,720],
 ['Double back tuck','tuck',2,0],
 ['Double back pike','pike',2,0],
 ['Punch front tuck · ½ twist','tuck',1,180,true],
 ['Punch front tuck · Full twist','tuck',1,360,true],
 ['Double front tuck','tuck',2,0,true]
]){
 const pass=front?['punch',shape]:['round','back',shape];
 skills.push({name:(front?'':'RO → BHS → ')+name,event:2,i:skills.length,pass,twist,turns,advanced:true})
}

function bars(s,put){
 const plan=s.plan;
 function arc(key,name,duration,action,a=0,b=1,more={}){
   put(key,name,duration,action,{a,b,...more})
 }
 function giant(j,n){
   const suffix=n>1?' · '+j+'/'+n:'';
   arc('giant','Handstand'+suffix,.23,'press',0,.07);
   arc('giant','Tap through bottom'+suffix,.87,'lift',.07,.49);
   arc('giant','Rise toward handstand'+suffix,.82,'shift',.49,.88);
   arc('giant','Finish over the bar',.26,'',.88,1)
 }
 function cast(to=180){
   arc('cast','Front support',.32,'load',0,.20,{to});
   arc('cast',to===180?'Cast to handstand':'Cast to horizontal',.69,'cast',.20,1,{to})
 }
 function swing(launch=false){
   arc('tap','Backswing',.32,'press',0,.20);
   arc('tap','Tap through bottom',.49,'lift',.20,.48);
   if(launch)arc('tap','Flyaway release',.48,'release',.48,1,{launch:true});
   else{
     arc('tap','Forward swing',.6,'returnGrip',.48,1);
     arc('return','Counterswing',1.41,'',0,1)
   }
 }
 if(plan==='kip'||plan==='long'){
   arc('kip',s.low?'Glide on low bar':'Swing on high bar',.78,'lift',0,.39);
   arc('kip','Bring feet to rail',.40,'pull',.39,.65);
   arc('kip','Roll into support',.54,'press',.65,.91);
   arc('kip','Front support',.20,'',.91,1);return
 }
 if(plan==='cast'){cast(90);arc('lower','Return to support',.68,'settle');arc('rest','Front support',.26,'');return}
 if(plan==='hip'||plan==='hips'||plan==='clear'||plan==='free'){
   cast(90);arc('lower','Return toward the bar',.56,'settle');
   const n=plan==='hips'?2:1;
   for(let j=1;j<=n;j++){
     const clear=plan==='clear'||plan==='free',suffix=n>1?' · '+j+'/2':'';
     arc('hip',(clear?'Clear hip':'Back hip circle')+suffix,.55,'pull',0,.54);
     arc('hip',(clear?'Open the shoulders':'Finish in support')+suffix,.52,clear?'line':'press',.54,1)
   }
   if(plan==='free'||plan==='clear')arc('rise',plan==='free'?'Rise to handstand':'Rise above horizontal',.42,'',0,1,{to:plan==='free'?180:115});
   return
 }
 if(plan==='tap'){swing();return}
 if(plan==='handstand'||plan==='connected')cast();
 if(plan==='handstand')return;
 if(['tuckOut','layOut'].includes(plan))swing(true);
 else{
   const n=['pair','gienger','doubleOut'].includes(plan)?2:1;
   for(let j=1;j<=n;j++)giant(j,n);
   if(plan==='pair'||plan==='giant')return;
   arc('giant','Forward swing',1.12,'lift',0,.49,{launch:true});
   arc('giant','Release from high bar',.32,'release',.49,.63,{launch:true});
 }
 if(plan==='gienger'){
   arc('fly','Piked Gienger',.83,'catch');
   arc('hang','Same-bar catch',.68,'');return
 }
 const flips=plan==='doubleOut'?2:1,duration=flips===2?1.19:1.02;
 const first=plan==='fullOut'?'wrap':plan==='tuckOut'||flips===2?'close':'line';
 arc('dismount','Leave the high bar',duration*.12,first,0,.12,{flips,duration});
 if(flips===2)arc('dismount','First rotation',duration*.38,'hold',.12,.5,{flips,duration});
 const start=flips===2?.5:.12;
 arc('dismount','Open to the mat',duration*(1-start),'stick',start,1,{flips,duration});
 arc('land','Balance',.32,'',0,1,{z:12.94})
}
export function sequence(s){
 let list=[],z=s.event===2?4.85:0,rev=false;
 function addPhase(key,name,seconds,action='',extra={}){
  let item={key,name,seconds,action,z,rev,...extra};list.push(item);return item
 }
 if(s.event===1){bars(s,addPhase);return list}
 if(!s.event)addPhase('salute','Judge signal',1.16,'salute');
 const mark=s.event===2?8.1:s.ro?13.65:15;
 const run=addPhase('run','Approach',s.event===2?1.1:3.1,'run',{end:mark-(s.event===2?1.45:4.5)});
 z=run.end;
 addPhase('circle',s.ro?'Round-off entry':'Hurdle',s.event===2?.66:1.08,'circle',{end:mark});
 z=mark;
 if(s.event===0){
   if(s.ro){
     const round=(name,action,a,b)=>addPhase('round',name,.88*(b-a),action,{a,b,len:2.70,board:true});
     round('Round-off on the hand mat','plant',0,.47);
     round('Push from the hand mat','block',.47,.57);
     round('Feet to springboard','punch',.57,1);
     rev=true
   }
   else addPhase('hurdle','Hurdle to board',.43);
   z=16.35;
   addPhase('entry',s.ro?'Back handspring on':s.turn?'Turning entry':'Table approach',.57,'plant');
   addPhase('support','Both hands on',.14,'block');
   if(s.twist)addPhase('leave','Block to wrap',.12,'wrap');
   addPhase('vaultAir',s.tuck?'Backward tuck':s.twist?s.twist+'° twist':'Flight',s.tuck?1.03:.90,'stick');
   addPhase('land','Balance',.44,'judge',{z:22,rev:s.turn&&s.twist!==180});
   addPhase('finish','Final salute',.28,'salute',{z:22});
 }else{
   for(const k of s.pass){
     const hands=['front','back','round'].includes(k);
     const len=({front:2.27,round:2.31,back:1.94,punch:.35,bounce:.48,tuck:1.28,pike:1.31,layout:1.47})[k];
     const duration=({front:.80,round:.79,back:.70,punch:.23,bounce:.50,tuck:.77,pike:.79,layout:.82})[k];
     const label=({front:'Front handspring',back:'Back handspring',round:'Round-off',punch:'Two-foot punch',bounce:'Rebound',tuck:rev?'Back tuck':'Front tuck',pike:'Back pike',layout:'Back layout'})[k];
     if(hands){
       addPhase(k,label,duration*.47,'plant',{a:0,b:.47,len});
       addPhase(k,'Hand support',duration*.10,'block',{a:.47,b:.57,len});
       addPhase(k,'Snap down',duration*.43,s.pass.at(-1)===k?'stick':'lift',{a:.57,b:1,len});
     }else if(k==='punch')addPhase(k,label,duration,'lift',{len});
     else{
       const turns=s.turns||1,dur=turns===2?1.05:s.twist?.89:duration;
       const addPart=(name,action,a,b)=>addPhase(k,name,dur*(b-a),action,{len,turns,dur,a,b});
       if(k!=='bounce'){
         addPart(label,k==='layout'?'line':'close',0,.14);
         if(s.twist)addPart('Initiate the twist','wrap',.14,.20);
         if(turns===2)addPart('First salto','hold',.14,.50)
       }
       const from=k==='bounce'?0:s.twist?.20:turns===2?.50:.14;
       addPart(k==='bounce'?label:s.twist?s.twist+'° twist':turns===2?'Second salto':'Open for landing','stick',from,1);
       if(s.twist%360===180)rev=!rev;
     }
     if(k==='round')rev=true;
     z+=len;
   }
   addPhase('land','Stick the landing',.52)
 }
 return list;
}
const giantAngle=u=>360*u-40.5*sin(2*PI*u);
const snap=(u,slow)=>u-(slow?0:.068)*sin(2*PI*u);
// Sagittal rehearsal model. Five paired mass groups approximate the model
// at each shape. The time integral includes the motion of the limbs relative
// to the trunk, so one angular impulse completes the entire unassisted flight.
const mass=[.215,.215,.07,.09,.14,.14,.065,.065]
const arcs=new Map(), bins=240
function shape(k,u){
 const tuck=k==='tuck',layout=k==='layout',q=smooth(.035,.43,u)*(1-smooth(.57,.96,u));
 const a=layout?0:q*(tuck?2.14:2.10),b=tuck?a-2.19*q:a;
 const leg=[.415*sin(a),-.415*cos(a)],shin=[.415*sin(b),-.415*cos(b)]
 const toward=sub(add(leg,mul(shin,tuck?.18:.40)),[0,.46])
 const wrist=layout?[.625*cos(1.39*q),.46+.625*sin(1.39*q)]:
    add([0,.46],lerp([.625,0],mul(toward,Math.min(1,.625/Math.hypot(...toward))),q));
 const pts=[[0,.115],[0,.345],[.035,.635],lerp([0,.46],wrist,.5),mul(leg,.22),mul(leg,.68),
   add(leg,mul(shin,.29)),add(leg,mul(shin,.84))];
 const center=pts.reduce((c,p,i)=>add(c,mul(p,mass[i])),[0,0])
 return {points:pts.map(p=>sub(p,center)),center,q,wrist}
}
function trajectory(k){
 if(arcs.has(k))return arcs.get(k)
 const lut=[];let A=0,B=0,prev
 for(let i=0;i<=bins;i++){
    const s=shape(k,i/bins)
    if(prev){
       let inertia=0,relative=0
       s.points.forEach(([x,y],j)=>{
          const [a,b]=prev[j],h=(a+x)/2,v=(b+y)/2
          inertia+=mass[j]*(h*h+v*v)
          relative+=mass[j]*(v*(x-a)-h*(y-b))
       })
       A+=1/inertia;B+=relative/inertia
    }
    lut.push({A,B,c:s.center,q:s.q,wrist:s.wrist});prev=s.points
 }
 arcs.set(k,lut);return lut
}
export function freeFlight(k,u,back,turns=1){
 const table=trajectory(k),t=clamp(u)*bins,i=Math.min(bins-1,Math.floor(t)),w=t-i
 const l=table[i],r=table[i+1],f=mix(l.A,r.A,w)/table[bins].A,sign=back?-1:1;
 const theta=2*PI*turns*f+sign*(table[bins].B*f-mix(l.B,r.B,w))
 const [x,y]=lerp(l.c,r.c,w),[cx,cy]=table[0].c
 return {angle:u<=0?0:u>=1?360*turns:theta/D,dx:sign*cx-(sign*x*cos(theta)+y*sin(theta)),
    dy:cy-(y*cos(theta)-sign*x*sin(theta)),q:mix(l.q,r.q,w),wrist:lerp(l.wrist,r.wrist,w),center:[sign*x,y]}
}
// Keep the runway-to-landing clock separate from illustrative flight height.
export const vaultAirSeconds=.82;
const floorY=.118, tablePlantZ=18.77;
export function pose(s,seg,t,opt={}){
 const k=seg.key,u=mix(seg.a??0,seg.b??1,clamp(t)),dir=opt.dir||1,entry=opt.entry||1;
 const side=s.tsuk||s.i>0&&s.i<4&&opt.grip>0;
 const A=s.turn?entry*180:0,B=side?entry*90:A;
 let z=seg.z,y=1.58+(s.event===2?floorY:0),x=0,p=0,a=seg.rev?180*entry:0,head=7;
 let signal=0,flex=0,run=0,cycle=0,circle=-1,stick=0,salute=0,wrap=0,extend=0,grab=0;
 let legDrive=0,anchor=null,lock=0,bar=false,hip=null,foldLeg=0,piked=false;
 const ground=s.event===2?floorY:0;
 const table=(i)=>[side?0:(s.turn?-1:1)*.19*i,1.2534+(side?-.0100*entry*i:0),tablePlantZ-(side?.19*entry*i:0)];
 const railY=s.low?1.73:2.53,railZ=s.low?8.38:10;
 let barCam=null,free=null;
 const rail=i=>[i*.188,railY-flex,railZ];
 const handHeight=opt.reach??0;
 if(k==='salute'){signal=smooth(.1,.9,u);salute=opt.salute||0;}
 if(k==='run'||k==='circle'){
   z=mix(seg.z,seg.end,u);run=k==='run'?smooth(0,.12,u):1-smooth(.22,.95,u);
   cycle=(z-(s.event===2?4.85:0))*3.5;y+=.022*run*(.5-.5*cos(2*cycle));
   x=.012*sin(cycle)*run;head=7+(k==='circle'?u*10:0);
   if(k==='run'&&!s.event){signal=1-smooth(0,.10,u);salute=1-smooth(0,.10,u)}
   if(k==='circle')circle=(s.ro||s.event===2?1:.52)*u;
 }
 if(k==='hurdle'){
   z=15+1.35*u;y=1.58+.235*u+.19*4*u*(1-u);head=17+6*u;circle=.52+.48*u;
 }
 if(k==='front'||k==='round'||k==='back'){
   const ro=k==='round',back=k==='back';
   const d=seg.len,center=seg.z+d/2;
   // A hand pivot slows the angular sweep in support. The feet collect before the next launch.
   p=360*u+35.5*sin(2*PI*u);a=entry*(ro?180*smooth(.24,.73,u):back?180:0);
   let focus=smooth(.14,.41,u)*(1-smooth(.60,.87,u));
   const press=smooth(.31,.425,u)*(1-smooth(.58,.70,u));
   const mat=seg.board?.046:floorY;
   const end=seg.board?.235:floorY;
   const g=mix(ground,end,smooth(.68,1,u)),h=.88+.21*sin(PI*u);
   const travel=seg.z+d*(u+.048*sin(2*PI*u))-(.66-.092*press)*sin(p*D);
   hip=[0,mix(g+h,mat-1.05*cos(p*D),press),travel];
   const ey=add(hip,mul(pitch(p)[1],.66-.092*press));
   y=ey[1]+.04*cos(p*D);z=ey[2];
   head=mix(back?-7:17,back?-73:-78,focus);
   if(ro)head=mix(17,-85,smooth(.025,.34,u));
   if((back||ro)&&u>=.5){
      // As support ends the head follows the hips into the next facing,
      // rather than reversing the tilt as the hand target loses influence.
      const sight=mix(90,seg.board?157:172,(u-.50)*2);
      head=p-180-sight
   }
   if(!back&&!ro)head=mix(head,8,smooth(.8,1,u));
   if(back)head=mix(8,head,smooth(0,.14,u));
   anchor=i=>[ro?-.014*i:.168*i*(back?-1:1),mat+.018,center+(ro?-.162*i*entry:0)];
   lock=press;extend=smooth(.02,.28,u)*(1-smooth(.74,.98,u));stick=smooth(.76,.99,u);
   if(seg.board){stick*=1-smooth(.87,1,u);extend=Math.max(extend,smooth(.86,1,u))}
   if(!back){circle=1;extend=Math.max(extend,1-smooth(0,.28,u))}
   else stick=Math.max(stick,1-smooth(0,.22,u));
 }
 if(k==='entry'||k==='support'||k==='leave'||k==='vaultAir'){
   anchor=table;
   if(k==='entry'){
     const lift=smooth(.025,.98,u);
     y=mix(1.815,1.93,lift)+.28*sin(PI*u)-.064*sin(PI*clamp(u/.19));
     z=mix(16.35,tablePlantZ-(side?0:.244),u);
     a=s.ro?A:B*smooth(.24,.92,u);
     p=138*lift;head=mix(23,-61,lift);
     lock=smooth(.55,.97,u);circle=1;extend=1;
   }else{
     const h=k==='support'?u:1;
     p=mix(138,180,h);a=mix(B,A,h);head=mix(-61,-98,h);
     y=mix(1.93,1.77,h);z=tablePlantZ-(side?0:.244)*(1-h);
     lock=1;
     if(k==='leave'){y+=.108*u;z+=.14*u;lock=1-u;wrap=.2*u}
     if(k==='vaultAir'){
       const f=s.tuck?smooth(.11,.32,u)*(1-smooth(.64,.9,u)):0;
       const spin=s.twist*dir*smooth(.035,.88,u);
       a=A+spin;p=180+(s.tuck?540:180)*snap(u,!s.tuck);
       const from=tablePlantZ+(s.twist?.14:0),fromH=s.twist?1.878:1.77;
       const hipY=mix(fromH+.59,1.0,u)+4.905*vaultAirSeconds**2*u*(1-u);
       y=hipY+(.59+.11*u-.29*f)*cos(p*D);
       z=mix(from,22,u)+(.59-.25*f)*sin(p*D);
       // On a backward exit, extending the neck to the horizon too early
       // reverses the optical pitch while the body is still rotating.
       head=s.turn&&!s.tuck?mix(-90,9,u):mix(-90,0,smooth(0,.46,u))+9*smooth(.72,1,u);
       lock=s.twist?0:1-smooth(0,.14,u);wrap=s.twist?mix(.20,1,smooth(0,.19,u))*(1-smooth(.59,.86,u)):f;
       foldLeg=f;stick=smooth(.72,.97,u);extend=.65*smooth(.53,.77,u)*(1-stick);
     }
   }
 }
 if(k==='punch'){y-=.10*sin(PI*u);z+=seg.len*u;head=17-9*u;circle=1;stick=smooth(.04,.99,u)}
 if(['bounce','tuck','pike','layout'].includes(k)){
    const launch=seg.dur;
    // Half/full twists retain their authored three-axis motion. A planar
    // momentum model cannot predict the twist around the long axis.
    if(k!=='bounce'&&!s.twist)free=freeFlight(k,u,seg.rev,seg.turns)
    const folded=k==='tuck'||k==='pike',fold=folded?(free?free.q:smooth(.04,.31,u)*(1-smooth(.63,.92,u))):0;
    p=free?free.angle:k==='bounce'?0:360*seg.turns*(u-(k==='tuck'?.082:.012)*sin(2*PI*u));
    const r=.70-(free?0:k==='tuck'?.30:.18)*fold;
    const height=floorY+.88+4.905*launch*launch*u*(1-u)+(free?.dy||0);
    z+=seg.len*u+(free?.dx||0);
    if(free)hip=[0,height,z];
    y=height+r*cos(p*D);
    z+=r*sin(p*D);
    head=8+(k==='pike'?31:k==='tuck'?20:0)*fold+14*sin(PI*smooth(.62,.98,u));
    foldLeg=fold;piked=k==='pike';stick=1-smooth(.02,.2,u)+smooth(.73,.96,u);
    const twist=s.twist||0;
    a+=twist*dir*smooth(.20,.82,u);
    wrap=twist?smooth(.20,.34,u)*(1-smooth(.64,.84,u)):free?0:fold;
    extend=k==='layout'?(1-stick)*(1-wrap):0;
 }
 if(k==='land'||k==='finish'){
    if(s.event===1)z=seg.z;
    const squish=k==='land'?sin(PI*u)**2:0;
    y=1.58+.12-.18*squish;head=9+10*squish;stick=k==='land'?1-.65*smooth(.55,1,u):.35*(1-u);
    if(!s.event)a=(s.turn&&s.twist!==180?A:0)+(opt.judge||0);
    if(k==='finish')salute=opt.salute||0;
 }
 if(s.event===1&&k!=='land'){
   bar=true;anchor=rail;
   // From handstand descend between the rails (-Z), then travel feet-first
   // toward +Z at the bottom. The gaze and the body share the same signed arc.
   const launch=giantAngle(.63),catchA=232;
   let theta=0,dist=.467,look=16;
   grab=lock=1;
   if(k==='giant'||k==='fly'||k==='hang'||k==='tap'||k==='return'||k==='dismount'){
     const swing=k==='return'?1-u:u;
     const swingAngle=180+ (launch-180)*sin((swing-.48)*PI/(swing<.48?.96:1.04));
     const th=k==='giant'?giantAngle(u):k==='hang'?mix(catchA,180,ease(u)):k==='fly'?mix(launch,360+catchA,snap(u,false)):k==='dismount'?launch:swingAngle;
     const g=sin(th*D/2),rad=angle=>.467+.033*sin(2*angle*D)*sin(angle*D/2)**2;
     theta=-th;dist=rad(th);
     flex=k==='giant'?.05*g**4*(seg.launch?1-smooth(.53,.63,u):1):
       k==='hang'?.027*ease(u):k==='tap'||k==='return'?.035*g**4*(seg.launch?1-smooth(.64,1,u):1):0;
     p=180-th;head=-74;
     if(['giant','tap','return'].includes(k)&&opt.shapeControl==='Manual'){
       const fade=seg.launch?1-smooth(k==='giant'?.36:.32,.48,u):1;
       legDrive=Math.max(-1,Math.min(1,Number(opt.shape)||0))*fade
     }
     // Vary the sightline as the rail passes overhead. Keep both hands in view at cues.
     if(k==='giant'||k==='tap'||k==='return')look-=4*g**4*(seg.launch?1-smooth(.5,.63,u):1);
     a=k==='hang'?180*dir:k==='fly'?180*dir*smooth(.17,.76,u):0;
     if(k==='fly'||k==='dismount'){
       const tuck=s.plan==='tuckOut'||s.plan==='doubleOut';
       const fold=k==='fly'?smooth(.04,.32,u)*(1-smooth(.6,.94,u)):tuck?smooth(.12,.29,u)*(1-smooth(.68,.92,u)):0;
       const y0=railY+rad(launch)*cos(launch*D),z0=10-rad(launch)*sin(launch*D);
       if(k==='fly'){
         y=mix(y0,railY+rad(catchA)*cos(catchA*D),u)+4.905*.83**2*u*(1-u)+.20*fold*cos(th*D);
         z=mix(z0,10-rad(catchA)*sin(catchA*D),u)+.52*sin(PI*u)-.21*fold*sin(th*D);
         lock=1-smooth(0,.14,u)+smooth(.79,1,u);grab=1-smooth(0,.06,u)+smooth(.985,1,u);
         wrap=fold;piked=true;head=-74+99*fold
       }else{
         const angle=180-launch,amount=seg.flips*360+angle;
         p=angle-amount*(u-(tuck?.047:.014)*sin(2*PI*u));
         const radius=.62-.27*fold;
         const cy=mix(y0-.62*cos(angle*D),1.08,u)+4.905*seg.duration**2*u*(1-u);
         y=cy+radius*cos(p*D);z=mix(z0-.62*sin(angle*D),12.94,u)+radius*sin(p*D);
         lock=1-smooth(0,.085,u);grab=1-smooth(0,.04,u);
         head=mix(-74,9,smooth(0,.22,u))+22*fold;
         stick=smooth(.73,.97,u);
         a=s.twist*dir*smooth(.12,.80,u);
         wrap=s.twist?smooth(.12,.30,u)*(1-smooth(.57,.83,u)):fold;
         extend=1-Math.max(wrap,stick)
       }
       foldLeg=fold
     }
     if(k==='hang'||k==='fly'&&u>.63)anchor=i=>rail(-i)
   }else if(k==='kip'){
     // Glide out, reverse, lift straight legs to the rail, then bring the hips
     // through. Angles are interpolated pose keys, not a measured athlete.
     const glide=s.low?13:23;
     const keys=[[0,-134,0,s.low?68:22],[.18,-172,0,s.low?74:24],[.39,-180-glide,-34,45],
       [.52,-162,-34,108],[.60,-129,-30,130],[.68,-94,-49,103],
       [.74,-66,-53,70],[.83,-27,-25,33],[.94,-2,-2,4],[1,0,0,0]];
     const j=Math.max(1,keys.findIndex(row=>row[0]>=u));
     const v=keys[j-1],w=keys[j],f=(u-v[0])/(w[0]-v[0]);
     function key(c){
       const slope=n=>n===0||n===keys.length-1||((keys[n][c]-keys[n-1][c])*(keys[n+1][c]-keys[n][c])<=0)?0:
         (keys[n+1][c]-keys[n-1][c])/(keys[n+1][0]-keys[n-1][0]);
       return mix(v[c],w[c],ease(f))+(w[0]-v[0])*f*(1-f)*((1-f)*slope(j-1)-f*slope(j))
     }
     theta=key(1);p=key(2);piked=true;foldLeg=key(3)/116;
     dist=mix(.47,.53,smooth(.39,.65,u));
     look=14+66*smooth(.1,.38,u)*(1-smooth(.39,.61,u))-10*smooth(.63,.91,u)
   }else{
     const circle=k==='hip',lift=k==='cast'||k==='rise';
     const lean=k==='cast'?smooth(0,.20,u)*(1-smooth(.2,.72,u)):0;
     const amount=k==='lower'?1-ease(u):k==='cast'?seg.to/90*ease((u-.20)/.80):lift?seg.to/90*ease(u):0;
     const clear=s.plan==='clear'||s.plan==='free';
     theta=circle?-360*(u-.045*sin(2*PI*u)):19*sin(PI*amount/2)+13*lean;
     p=circle?theta:90*amount+10*lean;
     dist=.53-(circle&&!clear?.085*sin(PI*u)**2:.063*amount/2);
     if(circle&&clear)dist+=.06*sin(PI*u)**2;
     look=circle?4+10*sin(PI*u)**2:4+12*amount/2;
     flex=circle?.023*sin(PI*u)**2:0;
   }
   if(k!=='fly'&&k!=='dismount'){
     y=railY-flex+dist*cos(theta*D);z=railZ+dist*sin(theta*D);
     if(k!=='hang')barCam=pitch(90+theta+look)
   }
 }
 // The restrained option follows the same moving eye point. Both views are first person.
 // In free flight ease the view toward the landing surface as the shape
 // opens. Keep pitch and axial twist in the body frame throughout the turn.
 if(k==='dismount'||k==='vaultAir'||['layout','tuck','pike'].includes(k)){
    const spot=smooth(.73,.90,u)*(1-smooth(.91,1,u));
    head+=spot*(s.event===0&&s.turn&&!s.tuck?3:8)
 }
 let cam=barCam||aim(p,a,head),viewEye=null;
 if(opt.stable){
    if(bar){
      // A fixed heading avoids repeated whip pans every time the eyes cross the rail.
      // In reduced rotation the head cannot look backwards through the rail.
      // Ease the view around it, leaving the original profile and grip anchors intact.
      const az=k==='fly'||k==='hang'?a:0;
      const offset=Math.hypot(railZ-z,.19);
      const weight=k==='dismount'?1-smooth(.01,.34,u):k==='fly'?1-smooth(.02,.46,u)+smooth(.68,.91,u):1;
      viewEye=lerp([x,y,z],[-offset*sin(az*D),y,railZ-offset*cos(az*D)],weight);
      const h=Math.atan2(y-railY+flex,offset)/D;
      cam=aim(0,az,k==='dismount'?mix(h,10,smooth(.01,.20,u)):h)
    }else cam=aim(0,a,mix(10,76,lock));
 }
 const eye=[x,y,z];
 // Use a continuous camera lift near the floor, without moving the side
 // profile or changing the contact points in the world.
 if(s.event===2&&y<1.42){
    const dy=.90+Math.max(0,y-.38)**2/2.08-y;
    viewEye=[x,y+dy,z]
 }
 if(seg.board){
    // The same eye path spans plant, support and backward board arrival.
    // Rotate about the viewing axis while spotting the mat. Blending between
    // opposed head and wrist axes produced a whip pan on the way out.
    const t=ease(u),dip=sin(PI*u)**2;
    viewEye=[x,mix(mix(1.58,1.815,t),.98,dip),seg.z+seg.len*u];
    if(opt.stable)cam=aim(0,entry*180*t,10+66*dip);
    else{
       const roll=-entry*PI*smooth(.14,.86,u),c=cos(roll),r=sin(roll);
       cam=mat(pitch(mix(17,157,t)+3*dip),[[c,r,0],[-r,c,0],Z])
    }
 }
 // Spot the support from the athlete's eyes. Hand anchors define screen right
 // during inversion, including quarter entries where the hands are staggered.
 if(bar&&(k==='fly'||k==='hang')&&!opt.stable){
   const f=norm(sub(rail(0),eye)),up=norm(cross(f,[-1,0,0]));
   cam=blend(cam,[cross(up,f),up,f],k==='hang'?1:smooth(.885,.975,u));
 }
 if(anchor&&!bar&&!seg.board&&(opt.stable||k!=='front'&&k!=='back')){
   let q=lock;
   if(k==='entry')q=smooth(.42,.94,u);
   if(k==='round'||k==='front'||k==='back')q=smooth(.21,.41,u)*(1-smooth(.59,.78,u));
   if(k==='leave')q=1;
   if(k==='vaultAir')q=1-smooth(0,.17,u);
   // Keep the shoulder axis through repulsion. A staggered hand pattern
   // must not impose a second quarter-turn on the camera after takeoff.
   const left=anchor(-1),right=anchor(1);
   const f=norm(sub(lerp(left,right,.5),eye)),up=norm(cross(f,sub(right,left)));
   let base=[cross(up,f),up,f];
   if(side&&['support','leave','vaultAir'].includes(k)){
      const turn=k==='support'?ease(u):1;
      const axis=yaw(mix(90*entry,A,turn))[0];
      const headUp=norm(cross(f,axis));base=[cross(headUp,f),headUp,f]
   }
   if(k==='entry'){
      const facing=s.ro?A:B;
      const atPlant=opt.stable?aim(0,facing,76):aim(138,facing,-61);
      const plantEye=[0,1.93,tablePlantZ-(side?0:.244)];
      const gaze=norm(sub(lerp(left,right,.5),plantEye)),top=norm(cross(gaze,sub(right,left)));
      const inverse=[X,Y,Z].map((_,i)=>atPlant.map(v=>v[i]));
      const adjustment=mat(inverse,[cross(top,gaze),top,gaze]);
      cam=mat(cam,rotationPortion(adjustment,q));
      // Finish looking at the actual approaching hand targets.
      cam=blend(cam,base,smooth(.78,1,u));
   }else cam=blend(cam,base,q);
 }
 // Carry a signed turn through floor support. Late vector blends used to
 // reverse on entry and accelerate through the short path near release.
 if(!opt.stable&&(k==='back'||k==='front')){
   const back=k==='back',sign=back?-1:1;
   // Signed cubic Hermite in the sagittal plane. Match the camera's rate
   // at vertical to forward travel over the support point, without rewinding.
   const mid=back?-270:90;
   const start=u<.5?(back?8:17):mid, end=u<.5?mid:(back?-352:368);
   const f=u<.5?2*u:2*u-1;
   const tangent=sign*.5*seg.len*(1-.096*PI)/(.46-.018)/D;
   const angle=mix(start,end,ease(f))+f*(1-f)*tangent*(u<.5?-f:1-f);
   cam=aim(0,back?180*entry:0,angle);
 }
 const world=r=>add(seg.board?viewEye:eye,rot(cam,r));
 // Reconstruct paired thigh, shin and toe positions in the rotating torso frame.
 // Use hip and knee flexion for tuck. In pike the leg stays long past the knee.
 const torso=mat(pitch(p),yaw(a)),limbs=[];
 if(free||foldLeg>0||opt.shapeControl==='Manual'&&['giant','tap','return'].includes(k)){
    const hipAngle=free?(piked?2.10:2.14)*foldLeg:(piked?116:128)*D*foldLeg+.285*legDrive;
    const legAngle=hipAngle-(free?(piked?0:2.19):(piked?1:128)*D)*foldLeg;
    for(const i of [-1,1]){
       const socket=free?add(hip,mul(torso[0],i*.091)):add(eye,rot(torso,[i*.091,-.655+.085*Math.min(1,foldLeg),-.058]));
       const knee=add(socket,rot(torso,[0,-.415*cos(hipAngle),.415*sin(hipAngle)]));
       const ankle=add(knee,rot(torso,[0,-.415*cos(legAngle),.415*sin(legAngle)]));
       let toe=add(ankle,rot(torso,[0,-.164*cos(legAngle+.29),.164*sin(legAngle+.29)]));
       if(free){
          const point=smooth(0,.14,u)*(1-smooth(.85,1,u))
          toe=lerp(add(ankle,rot(torso,[0,-.03,.14])),toe,point)
          toe[1]=Math.max(floorY+.02,toe[1])
       }
       limbs.push({hip:socket,knee,ankle,toe})
    }
 }
 // During support the camera can be set back for visibility. Solve the
 // shoulder line independently and use that same frame in the profile.
 let chest=null
 const reachTarget=anchor&&!bar
 const tableReach=['entry','support','leave','vaultAir'].includes(k)
 const align=!reachTarget?0:tableReach ? (k==='entry'?smooth(.59,.965,u):
    k==='vaultAir'?(s.twist?0:1-smooth(0,.165,u)):k==='leave'?1-smooth(0,.98,u):1):
    smooth(.17,.36,u)*(1-smooth(.65,.86,u))
 if(align>0){
    const natural=add(add(eye,mul(torso[1],-.185)),mul(torso[2],-.068))
    const pair=[anchor(-1),anchor(1)]
    const mid=lerp(...pair,.5),out=norm(sub(natural,mid))
    let length=Math.hypot(...sub(natural,mid))
    for(const i of [-1,1]){
       const diff=sub(add(mid,mul(torso[0],i*.163)),pair[i<0?0:1])
       const along=diff.reduce((a,n,j)=>a+n*out[j],0)
       length=Math.min(length,Math.sqrt(Math.max(0,.632**2-Math.hypot(...diff)**2+along**2))-along)
    }
    const fit=tableReach&&k==='entry'?smooth(.805,.965,u):align;
    chest=lerp(natural,add(mid,mul(out,length)),fit)
 }
 const hands=[-1,1].map(i=>{
   let pos=[i*.195,-.174+.335*salute,.48],el=[i*.27,-.46,.085],m=mat(cam,mat(yaw(-12*i),pitch(-32-22*salute)));
   if(run||circle>=0){
      const s=i*sin(cycle),b=circle<0?31+s*(s<0?71:29):45-90*smooth(0,.32,circle)+157*smooth(.32,.94,circle);
      const beta=b*D,bend=90*(circle<0?1:1-smooth(0,.77,circle)),f=beta+bend*D;
      const re=[i*.204,-.17-.30*cos(beta),.025+.30*sin(beta)];
      const weight=circle<0?run: k==='circle'?smooth(0,.14,u):1-smooth(.02,.31,k==='hurdle'?0:t);
      if(k==='circle'){
        const base=(31+s*(s<0?71:29))*D;
        const startEl=[i*.204,-.17-.30*cos(base),.025+.30*sin(base)];
        const startHand=add(startEl,[0,-.35*cos(base+PI/2),.35*sin(base+PI/2)]);
        pos=startHand;el=startEl;m=mat(cam,mat(yaw(-12*i),pitch(-base/D)))
      }
      pos=lerp(pos,add(re,[0,-.35*cos(f),.35*sin(f)]),weight);
      el=lerp(el,re,weight);m=blend(m,mat(cam,mat(yaw(-12*i),pitch(90-f/D*1))),weight);
   }
   if(circle>=0)extend=Math.max(extend,smooth(.74,1,circle)*(k==='circle'||k==='hurdle'?1:1-smooth(0,.35,u)));
   pos=lerp(pos,[i*.215,.11,.51],extend);
   pos=lerp(pos,[-i*.047,-.134+i*dir*.048,.337],wrap);
   el=lerp(el,[i*.22,-.31,.135],wrap);
   m=blend(m,mat(cam,mat(yaw(-65*i),pitch(-18))),wrap);
   pos=lerp(pos,[i*.213,-.103,.625],stick);
   el=lerp(el,[i*.23,-.163,.31],stick);
   m=blend(m,mat(cam,pitch(-3)),stick);
   let shoulder=world([i*.224,-.202,-.072]),palm=world(pos),elbow=world(el),target;
   if(free){
      const [forward,h]=free.wrist;
      const upper=add(hip,mul(torso[1],.46));
      const reach=add(hip,rot(torso,[0,h,forward]));
      const bow=Math.sqrt(Math.max(0,.3125**2-(forward**2+(h-.46)**2)*.25));
      shoulder=add(upper,mul(torso[0],i*.172));
      const target=add(reach,mul(torso[0],i*(.172-.026*free.q)));
      const joint=add(lerp(upper,reach,.5),rot(torso,[i*(.172+.78*bow),-.004-.37*bow,0]));
      // Ease the existing finish pose at the edges. The hands stay with
      // their own shin for a tuck and reach down straight legs for pike.
      const w=smooth(0,.13,u)*(1-smooth(.85,1,u))
      palm=lerp(palm,target,w);elbow=lerp(elbow,joint,w)
      m=blend(m,mat(torso,mat(yaw(-i*32),pitch(k==='layout'?-78:piked?-4:33))),w*free.q)
   }else if(foldLeg&&k!=='kip'){
      const leg=limbs[i===-1?0:1];
      const grip=add(lerp(leg.knee,leg.ankle,piked?.44:.18),rot(torso,[i*.066,0,.046]));
      palm=lerp(palm,grip,foldLeg*(s.twist?1-wrap:1));
      elbow=lerp(elbow,add(lerp(shoulder,grip,.5),rot(torso,[i*.10,-.06,-.04])),foldLeg);
      m=blend(m,mat(torso,mat(yaw(-i*32),pitch(piked?-4:33))),foldLeg)
   }
   if(anchor){
      target=anchor(i);
      const onTable=['entry','support','leave','vaultAir'].includes(k);
      const ang=onTable?(side&&(opt.grip!==2||i===entry)?90*entry:A):k==='round'?90*entry:k==='back'?180:0;
      const roll=k==='giant'&&!seg.launch?27*smooth(.83,.92,u)*(1-smooth(.92,1,u)):0;
      let targetM=bar?mat(cam,mat(yaw(-i*5),pitch(-17+roll))):mat(anchor===table?pitch(-3):pitch(0),yaw(ang));
      const distant=bar?0:handHeight*(opt.hit?.[i<0?0:1]?0:1);
      let weight=k==='round'?smooth(i*entry<0?.30:.35,.435,u)*(1-smooth(.58,.70,u)):lock;
      palm=lerp(palm,add(target,[0,distant,0]),weight);
      m=blend(m,targetM,weight);
      elbow=lerp(elbow,add(lerp(shoulder,palm,.49),rot(cam,[i*.04,-.035,0])),weight);
   }
   if(chest){
      shoulder=lerp(shoulder,add(chest,mul(torso[0],i*.163)),align)
      const line=sub(palm,shoulder),distance=Math.hypot(...line)
      if(distance>.666&&lock<1)palm=lerp(palm,add(shoulder,mul(line,.666/distance)),smooth(0,.085,align))
      const reach=Math.hypot(...sub(palm,shoulder))
      const bend=Math.sqrt(Math.max(0,.333**2-.25*reach**2));
      const joint=add(lerp(shoulder,palm,.49),rot(torso,[i*bend*.75,0,-bend*.55]))
      elbow=lerp(elbow,joint,align)
   }
   return {p:palm,m,elbow,shoulder,target,closed:grab>.5||wrap>.5||run>.45&&circle<0}
 });
 return {eye,viewEye,cam,hands,limbs,signal,flex,angle:p,turn:a,lock,railY,railZ,
   body:{torso,hip,free,chest,align,manualShape:opt.shapeControl==="Manual",legDrive,foldLeg,piked,stick,extend,wrap,run,cycle,circle,salute,u,key:k,ground,grab}}
}
