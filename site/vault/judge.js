import {contact,tablePlantZ} from './gym.js?build=25';
import {poses} from './poses.js?build=6';
import {turns} from './turns.js?build=10';
const limit=x=>Math.max(0,Math.min(1,x));
const sheets=[-1,1].map(d=>{const img=new Image();img.src=d<0?'./left.webp?build=6':'./right.webp?build=6';return img});
const action=[-1,1].map(d=>{const im=new Image();im.src=d<0?'./turn-left.webp?build=10':'./turn-right.webp?build=10';return im});
export const loaded=Promise.all([...sheets,...action].map(s=>s.decode()));
export function judgePose(v,s,stage,age,angle,desk,beat,side){
 const g=s.id?(s.grip?2:1)*s.turn:0,land=s.id>=4?1:s.id%2;
 let key='salute',u=v.salute;
 switch(stage){
 case 'run':if(age<.19){key='salute';u=v.salute}else if(beat<0||age-beat>.75){key='circle';u=1}else{key='run';u=((side===1?.75:.25)+.5*limit((age-beat)/.31))%1}break;
 case 'circle':case 'roundIn':case 'board':
   if(v.striding){key='run';u=v.cycle}
   else if(stage==='circle'||v.lead){key='circle';u=v.gather}
   else{key='board'+g;u=v.circle}
   break;
 case 'contact':key='contact'+g;u=Math.min(...v.hits);break;
 case 'wrap':case 'block':key='contact'+g;u=1;break;
 case 'flight':
   if(v.flight<.066){key='block'+g;u=v.flight/.066}
   else{key=s.id>=2?'spin'+s.id*s.dir:'flight'+s.id;u=v.flight}
   break;
 case 'stick':key='stick'+land;u=age/.44;break;
 case 'turn':
   if(!desk||age<.44){key='relax'+land;u=age/.44}
   else{let y=((angle+540)%360)-180;key='turn'+(y<0?-1:1);u=Math.abs(y)/180}break;
 case 'finish':case 'done':key='finish'+(desk||1);u=v.salute;break;
 }
 if(key==='salute')key='raise'+(-v.saluteSide)+'_0';
 const rows=turns[key]||poses[key];return [...rows[Math.round(limit(u)*(rows.length-1))],!!turns[key]];
}
export function judgeDraw(canvas,v,s,...args){
 const side=s.judge;if(!side)return;
 if(s.id>=4&&['roundIn','round','board','contact','block','flight'].includes(args[0])&&!v.lead)return entryProfile(canvas,v,s,args[0]);
 const [i,z,h,left,right,special]=judgePose(v,s,...args),c=canvas.getContext('2d'),w=canvas.width,H=canvas.height;
 const sheet=(special?action:sheets)[side<0?0:1];if(!sheet.naturalWidth)return;
 // One world-space camera. Both views use the same eye path, marks and board centre.
 const pos=v.z,progress=limit((pos-15)/7),up=limit((pos-15.3)/2.65)*limit((22-pos)/1.7);
 const travel=limit(pos/15),along=.085+.185*travel+.45*progress;
 const unit=Math.min(H/(2.63+1.69*up),w*(.965-along)/(.96*Math.max(.1,19.25-pos)));
 const base=H*.93,anchor=w*(side>0?along:1-along);
 const loc=x=>anchor+side*(x-pos)*.96*unit;
 c.clearRect(0,0,w,H);c.save();c.lineCap='round';
 function line(x,y,a,b,t,color){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=t;c.stroke()}
 line(0,base,w,base,2,'#517583');
 line(loc(0),base-2,loc(15.9),base-2,5,'#408fc4');
 for(let j=0;j<=15;j++)line(loc(j),base+3,loc(j),base+(j%5===0?10:6),2,'#9fc3d9');
 line(loc(15),base-5,loc(15),base-5-Math.min(18,.37*unit),4,'#ffbc4f');
 if(pos<15.7){
   c.fillStyle='#e2f5ff';c.font='800 22px system-ui';c.textAlign='center';
   c.fillText((16.35-pos).toFixed(1)+' m to board',w*.5,31);
   const y=base-2.0*unit;
   if(y>70){c.fillStyle='#62efd1';c.beginPath();c.moveTo(anchor-7,y-11);c.lineTo(anchor+7,y-11);c.lineTo(anchor,y);c.fill()}
 }
 line(loc(19.16),base-3,loc(25),base-3,6,'#4c9cce');
 line(loc(15.775),base-unit*.118,loc(16.925),base-unit*.278,Math.max(4,unit*.089),'#ff7356');
 line(loc(18.55),base-2,loc(18.55),base-unit*1.09,unit*.27,'#4c8ac5');
 line(loc(18.17),base-3,loc(18.95),base-3,5,'#7db3d7');
 line(loc(18.07),base-1.085*unit,loc(19.03),base-1.13*unit,unit*.233,'#f89b66');
 const size=112*unit/39;c.imageSmoothingQuality='high';
 c.drawImage(sheet,(i%24)*112,Math.floor(i/24)*112,112,112,anchor+(side<0?left:right)*unit-size*.5,base-h*unit-size*.5,size,size);
 c.restore()
}

// Additional vault families use a shared, articulated side inset. Its marks
// and the user's contact points are in the runway coordinate system.
function entryProfile(canvas,v,s,stage){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,d=s.judge;
 const ro=s.id>=6,air=stage==='flight',u=air?v.flight:v.entryU||0;
 const q=limit, smooth=n=>q(n)**2*(3-2*q(n)),lerp=(a,b,t)=>a+(b-a)*t;
 const unit=Math.min(w/5.8,h/4.19),x0=w*.5-d*unit*(v.z+(.65-.98*q((v.z-17)/4)));
 const xy=(z,y)=>[x0+d*z*unit,h*.935-y*unit];
 function line(a,b,r,col){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineWidth=r;c.strokeStyle=col;c.stroke()}
 const rod=(a,b,r,col)=>line(xy(...a),xy(...b),Math.max(2,r*unit),col);
 c.save();c.clearRect(0,0,w,h);c.lineCap='round';
 rod([0,0],[16,0],.045,'#519fcd');rod([19.16,.1],[25,.1],.12,'#478dba');
 if(ro){rod([14.4,.045],[15.6,.045],.045,'#64ded1');rod([15.8,.12],[16.92,.12],.22,'#3678a0')}
 rod([15.78,.14],[16.93,.276],.09,'#ff705b');rod([18.55,.04],[18.55,1.10],.28,'#417eb5');
 rod([18.05,1.08],[19.04,1.13],.23,'#f59865');
 let angle=Math.PI,hip=[tablePlantZ-.06,2.28],plant=1,tuck=0,arm=0;
 if(stage==='roundIn'||stage==='round'){
   const a=smooth(v.matU);angle=Math.PI*a;hip=[lerp(v.z,15,a),.89+.28*Math.sin(a*Math.PI)+.25*a];plant=smooth((a-.68)/.32);arm=(1-a)*1.25;
 }else if(stage==='board'){
   const before=ro&&u<.47, k=before?u/.47:ro?(u-.47)/.53:q((u-.37)/.63);
   angle=Math.PI*(before?1+smooth(k):smooth(k));
   hip=before?[lerp(15,16.35,k),1.14+.21*Math.sin(k*Math.PI)]:[ro||u>.37?lerp(16.35,tablePlantZ-.06,k):v.z,1.07+1.21*smooth(k)+.38*Math.sin(k*Math.PI)];
   plant=before?1-smooth(k/.32):smooth((k-.65)/.35);arm=before?k*.45:(1-k)*.65;
 }else if(air){
   angle=Math.PI*(1+(s.id%2?3:1)*v.postTurn);
   hip=[lerp(tablePlantZ-.06,22,u),lerp(2.28,.966,u)+v.rise];
   plant=1-smooth(u/.08);tuck=v.tuck||0;arm=1.54*smooth(u/.34)+.89*tuck
 }
 const at=(p,t,l)=>[p[0]+l*Math.sin(t),p[1]+l*Math.cos(t)];
 const shoulder=at(hip,angle,.47),head=at(shoulder,angle,.187);
 for(const side of [-1,1]){
   const col=side<0?'#ac4748':'#fa7761',split=(stage==='roundIn'||stage==='round')?.24*side:0;
   const knee=at(hip,angle+Math.PI+2.13*tuck+split,.405),foot=at(knee,angle+Math.PI-.22*tuck,.411);
   rod(hip,knee,.142,col);rod(knee,foot,.105,col);rod(foot,at(foot,angle+Math.PI-.35,.106),.075,col);
   const pad=contact(s,side).p;
   const target=v.mat?[15-side*.074*s.turn,.068]:[pad[2],pad[1]];
   // These entries finish facing the table. Keep the arms in front of the
   // torso during landing and fold toward each shin while tucked.
   const free=at(shoulder,angle+(air?-arm:arm)+side*.07,.565);
   const hand=free.map((x,i)=>lerp(lerp(x,lerp(knee[i],foot[i],.18),tuck),target[i],plant));
   const elbow=hand.map((x,i)=>lerp(x,shoulder[i],.5)-tuck*.14*(i===0?Math.sin(angle):Math.cos(angle)));
   rod(shoulder,elbow,.092,col);rod(elbow,hand,.078,col)
 }
 rod(hip,shoulder,.24,'#de4b47');rod(head,at(head,angle,.042),.245,'#ff886c');c.restore()
}
