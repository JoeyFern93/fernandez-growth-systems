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
export const names=['Vault','Uneven bars','Floor'];
const vaults=['Front handspring','Half-on · No twist off','Half-on · Half twist off','Half-on · Full twist off','Tsuk entry · Repulsion drill','Tucked Tsukahara','Yurchenko · Repulsion','Tucked Yurchenko'];
export const skills=[
 ...vaults.map((name,i)=>({name,event:0,i,ro:i>=6,turn:i>0,tsuk:i===4||i===5,tuck:i===5||i===7,twist:i===2?180:i===3?360:0})),
 ...['Backward giant','Two backward giants','Two giants → Piked Gienger'].map((name,i)=>({name,event:1,i})),
 ...[['Front handspring → Rebound','front','bounce'],['Running punch front tuck','punch','tuck'],['Front handspring → Front tuck','front','tuck'],
 ['Round-off → Rebound','round','bounce'],['Round-off → Back handspring','round','back'],['Round-off → Back handspring → Back tuck','round','back','tuck'],
 ['Round-off → Back handspring → Back pike','round','back','pike'],['Round-off → Back handspring → Back layout','round','back','layout']].map(([name,...pass],i)=>({name,event:2,i,pass}))
];
export function sequence(s){
 let list=[],z=s.event===2?4.85:0,rev=false;
 function addPhase(key,name,seconds,action='',extra={}){
  let item={key,name,seconds,action,z,rev,...extra};list.push(item);return item
 }
 if(s.event===1){
   for(let j=0;j<(s.i?2:1);j++){
     const n=s.i?' · '+(j+1)+'/2':'';
     addPhase('giant','Handstand'+n,.28,'press',{a:0,b:.12});
     addPhase('giant','Downswing'+n,.82,'lift',{a:.12,b:.50});
     addPhase('giant','Rise to handstand'+n,1.03,'open',{a:.50,b:1});
   }
   if(s.i===2){
     addPhase('giant','Forward swing',1.34,'release',{a:0,b:.63,launch:true});
     addPhase('fly','Piked Gienger',.83,'catch');
     addPhase('hang','Same-bar catch',.68)
   }
   return list;
 }
 if(!s.event)addPhase('salute','Judge signal',1.16,'salute');
 const mark=s.event===2?8.1:s.ro?13.65:15;
 const run=addPhase('run','Approach',s.event===2?1.1:3.1,'run',{end:mark-(s.event===2?1.45:4.5)});
 z=run.end;
 addPhase('circle',s.ro?'Round-off entry':'Hurdle',s.event===2?.66:1.08,'circle',{end:mark});
 z=mark;
 if(s.event===0){
   if(s.ro){addPhase('round','Round-off to board',.88,'',{len:2.70,board:true});rev=true;}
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
       if(k!=='bounce')addPhase(k,label,duration*.15,k==='layout'?'open':'close',{len,a:0,b:.15});
       addPhase(k,k==='bounce'?label:'Open for landing',duration*(k==='bounce'?1:.85),'stick',{len,a:k==='bounce'?0:.15,b:1});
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
const floorY=.118;
export function pose(s,seg,t,opt={}){
 const k=seg.key,u=mix(seg.a??0,seg.b??1,clamp(t)),dir=opt.dir||1,entry=opt.entry||1;
 const side=s.tsuk||s.i>0&&s.i<4&&opt.grip>0;
 const A=s.turn?entry*180:0,B=side?entry*90:A;
 let z=seg.z,y=1.58+(s.event===2?floorY:0),x=0,p=0,a=seg.rev?180*entry:0,head=7;
 let signal=0,flex=0,run=0,cycle=0,circle=-1,stick=0,salute=0,wrap=0,extend=0,grab=0;
 let lock=0,anchor=null,bar=false,hip=null,foldLeg=0,piked=false;
 const ground=s.event===2?floorY:0;
 const table=(i)=>[side?0:(s.turn?-1:1)*.19*i,1.254+(side?-.01*entry*i:0),18.61-(side?.19*entry*i:0)];
 const rail=i=>[i*.188,2.55-flex,10];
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
   const mat=seg.board?.058:floorY;
   const end=seg.board?.235:floorY;
   const g=mix(ground,end,smooth(.68,1,u)),h=.88+.21*sin(PI*u);
   const travel=seg.z+d*(u+.048*sin(2*PI*u))-(.66-.092*press)*sin(p*D);
   hip=[0,mix(g+h,mat-1.05*cos(p*D),press),travel];
   const ey=add(hip,mul(pitch(p)[1],.66-.092*press));
   y=ey[1]+.04*cos(p*D);z=ey[2];
   head=mix(back?-7:17,back? -73:-78,focus);
   head=mix(head,seg.board?23:8,smooth(.8,1,u));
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
     z=mix(16.35,18.61-(side?0:s.turn?-.244:.244),u);
     a=s.ro?A:B*smooth(.24,.92,u);
     p=138*lift;head=mix(23,-61,lift);
     lock=smooth(.55,.97,u);circle=1;extend=1;
   }else{
     const h=k==='support'?u:1;
     p=mix(138,180,h);a=mix(B,A,h);head=mix(-61,-98,h);
     y=mix(1.93,1.77,h);z=18.61-(side?0:s.turn?-.244:.244)*(1-h);
     lock=1;
     if(k==='leave'){y+=.108*u;z+=.14*u;lock=1-u;wrap=.2*u}
     if(k==='vaultAir'){
       const f=s.tuck?smooth(.11,.32,u)*(1-smooth(.64,.9,u)):0;
       const spin=s.twist*dir*smooth(.035,.88,u);
       a=A+spin;p=180+(s.tuck?540:180)*snap(u,!s.tuck);
       const from=s.twist?18.75:18.61,fromH=s.twist?1.878:1.77;
       const hipY=mix(fromH+.59,1.0,u)+4.905*seg.seconds**2*u*(1-u);
       y=hipY+(.59+.11*u-.29*f)*cos(p*D);
       z=mix(from,22,u)+(.59-.25*f)*sin(p*D);
       head=mix(-98,0,smooth(0,.40,u))+9*smooth(.72,1,u);
       lock=s.twist?0:1-smooth(0,.14,u);wrap=s.twist?mix(.20,1,smooth(0,.19,u))*(1-smooth(.59,.86,u)):f;
       foldLeg=f;stick=smooth(.72,.97,u);extend=.65*smooth(.53,.77,u)*(1-stick);
     }
   }
 }
 if(k==='punch'){y-=.10*sin(PI*u);z+=seg.len*u;head=17-9*u;circle=1;stick=smooth(.04,.99,u)}
 if(['bounce','tuck','pike','layout'].includes(k)){
    const launch=k==='bounce'?.50:k==='tuck'?.77:k==='pike'?.79:.82;
    const folded=k==='tuck'||k==='pike',fold=folded?smooth(.04,.31,u)*(1-smooth(.63,.92,u)):0;
    // Ballistic centre-of-mass proxy. Joint shape changes move the eyes relative to it.
    // Close to rotate faster, then open before the landing. Never boost COM midflight.
    p=k==='bounce'?0:360*(u-(k==='tuck'?.082:k==='pike'?.060:.012)*sin(2*PI*u));
    const r=.70-(k==='tuck'?.30:.18)*fold;
    y=floorY+.88+4.905*launch*launch*u*(1-u)+r*cos(p*D);
    z+=seg.len*u+r*sin(p*D);
    head=8+(k==='pike'?31:k==='tuck'?20:0)*fold+14*sin(PI*smooth(.62,.98,u));
    foldLeg=fold;piked=k==='pike';stick=1-smooth(.02,.2,u)+smooth(.69,.94,u);wrap=fold;extend=k==='layout'?1-stick:0;
 }
 if(k==='land'||k==='finish'){
    const squish=k==='land'?sin(PI*u)**2:0;
    y=1.58+.12-.18*squish;head=9+10*squish;stick=k==='land'?1-.65*smooth(.55,1,u):.35*(1-u);
    if(!s.event)a=(s.turn&&s.twist!==180?A:0)+(opt.judge||0);
    if(k==='finish')salute=opt.salute||0;
 }
 if(s.event===1){
    bar=true;anchor=rail;
    const launch=giantAngle(.63),catchA=232;
    let th=k==='giant'?giantAngle(u):k==='hang'?mix(catchA,180,ease(u)):mix(launch,360+catchA,snap(u,false));
    const g=sin(th*D/2);
    flex=k==='giant'?.05*g**4*(seg.launch?1-smooth(.56,.63,u):1):k==='hang'?.027*ease(u):0;
    p=180+th;head=-74;
    a=k==='giant'?0:k==='hang'?180*dir:180*dir*smooth(.17,.76,u);
    const dist=.467+.033*sin(th*2*D)*g*g;
    y=2.55-flex+dist*cos(th*D);z=10+dist*sin(th*D);lock=1;grab=1;
    if(k==='fly'){
      const fold=smooth(.04,.32,u)*(1-smooth(.6,.94,u));
      const start=launch*D,end=catchA*D;
      const radius=angle=>.467+.033*sin(2*angle)*sin(angle/2)**2;
      y=2.55+mix(radius(start)*cos(start),radius(end)*cos(end),u)+4.905*.83**2*u*(1-u)+.20*fold*cos(th*D);
      z=10+mix(radius(start)*sin(start),radius(end)*sin(end),u)-.46*sin(PI*u)+.21*fold*sin(th*D);
      lock=1-smooth(0,.14,u)+smooth(.78,1,u);grab=1-smooth(0,.06,u)+smooth(.985,1,u);
      foldLeg=fold;piked=true;wrap=fold;head=-74+99*fold;
    }
    if(!opt.stable&&(k==='hang'||k==='fly'&&u>.63))anchor=i=>rail(-i);
 }
 // The restrained option follows the same moving eye point. Both views are first person.
 let cam=aim(p,a,head);
 if(opt.stable){
    if(bar){
      // A fixed heading avoids repeated whip pans every time the eyes cross the rail.
      const h=Math.atan2(y-2.55+flex,Math.hypot(10-z,.17))/D;
      cam=aim(0,0,h)
    }else cam=aim(0,a,mix(10,76,lock));
 }
 const eye=[x,y,z];
 // Spot the support from the athlete's eyes. Hand anchors define screen right
 // during inversion, including quarter entries where the hands are staggered.
 if(bar&&k!=='giant'&&!opt.stable){
   const f=norm(sub(rail(0),eye)),up=norm(cross(f,[-1,0,0]));
   cam=blend(cam,[cross(up,f),up,f],k==='hang'?1:smooth(.885,.975,u));
 }
 if(anchor&&!bar){
   let q=lock;
   if(k==='entry')q=smooth(.42,.94,u);
   if(k==='round'||k==='front'||k==='back')q=smooth(.21,.41,u)*(1-smooth(.59,.78,u));
   if(k==='leave')q=1;
   if(k==='vaultAir')q=1-smooth(0,.17,u);
   const left=anchor(-1),right=anchor(1);
   const f=norm(sub(lerp(left,right,.5),eye)),up=norm(cross(f,sub(right,left)));
   cam=blend(cam,[cross(up,f),up,f],q);
 }
 const world=r=>add(eye,rot(cam,r));
 // Reconstruct paired thigh, shin and toe positions in the rotating torso frame.
 // Use hip and knee flexion for tuck. In pike the leg stays long past the knee.
 const torso=mat(pitch(p),yaw(a)),limbs=[];
 if(foldLeg>0){
    const hipAngle=(piked?116:128)*D*foldLeg,legAngle=hipAngle-(piked?1:128)*D*foldLeg;
    for(const i of [-1,1]){
       const hip=add(eye,rot(torso,[i*.091,-.655+.085*foldLeg,-.058]));
       const knee=add(hip,rot(torso,[0,-.416*cos(hipAngle),.416*sin(hipAngle)]));
       const ankle=add(knee,rot(torso,[0,-.409*cos(legAngle),.409*sin(legAngle)]));
       const toe=add(ankle,rot(torso,[0,-.164*cos(legAngle+.29),.164*sin(legAngle+.29)]));
       limbs.push({hip,knee,ankle,toe})
    }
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
   if(foldLeg){
      const leg=limbs[i===-1?0:1];
      const grip=add(lerp(leg.knee,leg.ankle,piked?.44:.18),rot(torso,[i*.066,0,.046]));
      palm=lerp(palm,grip,foldLeg);
      elbow=lerp(elbow,add(lerp(shoulder,grip,.5),rot(torso,[i*.10,-.06,-.04])),foldLeg);
      m=blend(m,mat(torso,mat(yaw(-i*32),pitch(piked?-4:33))),foldLeg)
   }
   if(anchor){
      target=anchor(i);
      const onTable=['entry','support','leave','vaultAir'].includes(k);
      const ang=onTable?(side&&(opt.grip!==2||i===entry)?90*entry:A):k==='round'?90*entry:k==='back'?180:0;
      let targetM=bar?mat(cam,mat(yaw(-i*5),pitch(-17))):mat(yaw(ang),pitch(0));
      const distant=bar?0:handHeight*(opt.hit?.[i<0?0:1]?0:1);
      let weight=k==='round'?smooth(i*entry<0?.30:.35,.435,u)*(1-smooth(.58,.70,u)):lock;
      palm=lerp(palm,add(target,[0,distant,0]),weight);
      m=blend(m,targetM,weight);
      elbow=lerp(elbow,add(lerp(shoulder,palm,.49),rot(cam,[i*.04,-.035,0])),weight);
   }
   return {p:palm,m,elbow,shoulder,target,closed:grab>.5||wrap>.5||run>.45&&circle<0}
 });
 return {eye,cam,hands,limbs,signal,flex,angle:p,turn:a,lock}
}
