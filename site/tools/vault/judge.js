import {poses} from './poses.js?build=6';
import {turns} from './turns.js?build=10';
const limit=x=>Math.max(0,Math.min(1,x));
const sheets=[-1,1].map(d=>{const img=new Image();img.src=d<0?'./left.webp?build=6':'./right.webp?build=6';return img});
const action=[-1,1].map(d=>{const im=new Image();im.src=d<0?'./turn-left.webp?build=10':'./turn-right.webp?build=10';return im});
export const loaded=Promise.all([...sheets,...action].map(s=>s.decode()));
export function judgePose(v,s,stage,age,angle,desk,beat,side){
 const g=s.id?(s.grip?2:1)*s.turn:0,land=s.id%2;
 let key='salute',u=v.salute;
 switch(stage){
 case 'run':if(age<.19){key='salute';u=v.salute}else if(beat<0||age-beat>.75){key='circle';u=1}else{key='run';u=((side===1?.75:.25)+.5*limit((age-beat)/.31))%1}break;
 case 'circle':case 'board':
   if(v.striding){key='run';u=v.cycle}
   else if(stage==='circle'||v.lead){key='circle';u=v.gather}
   else{key='board'+g;u=v.circle}
   break;
 case 'contact':key='contact'+g;u=Math.min(...v.hits);break;
 case 'block':key='contact'+g;u=1;break;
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
 if(key==='salute'||key.startsWith('finish'))key='raise'+(-v.saluteSide)+'_'+(key==='salute'?0:desk||1);
 const rows=turns[key]||poses[key];return [...rows[Math.round(limit(u)*(rows.length-1))],!!turns[key]];
}
export function judgeDraw(canvas,v,s,...args){
 const side=s.judge;if(!side)return;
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
