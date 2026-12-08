import {poses} from './poses.js?build=6';
const limit=x=>Math.max(0,Math.min(1,x));
const sheets=[-1,1].map(d=>{const img=new Image();img.src=d<0?'./left.webp?build=6':'./right.webp?build=6';return img});
export const loaded=Promise.all(sheets.map(s=>s.decode()));
export function judgePose(v,s,stage,age,angle,desk,beat,side){
 const g=s.id?(s.grip?2:1)*s.turn:0,land=s.id%2;
 let key='salute',u=v.salute;
 switch(stage){
 case 'run':if(beat<0||age-beat>.75){key='circle';u=1}else{key='run';u=((side===1?.75:.25)+.5*limit((age-beat)/.31))%1}break;
 case 'circle':case 'board':
   if(v.striding){key='run';u=v.cycle}
   else if(stage==='circle'||v.lead){key='circle';u=v.gather}
   else{key='board'+g;u=v.circle}
   break;
 case 'contact':key='contact'+g;u=Math.min(...v.hits);break;
 case 'block':key='block'+g;u=age/.32;break;
 case 'wrap':key='wrap'+s.dir;u=age/.55;break;
 case 'flight':key='flight'+(s.id>=2?s.id*s.dir:s.id);u=v.flight;break;
 case 'stick':key='stick'+land;u=age/.44;break;
 case 'turn':
   if(!desk||age<.44){key='relax'+land;u=age/.44}
   else{let y=((angle+540)%360)-180;key='turn'+(y<0?-1:1);u=Math.abs(y)/180}break;
 case 'finish':case 'done':key='finish'+(desk||1);u=v.salute;break;
 }
 const rows=poses[key];return rows[Math.round(limit(u)*(rows.length-1))];
}
export function judgeDraw(canvas,v,s,...args){
 const side=s.judge;if(!side)return;
 const sheet=sheets[side<0?0:1];if(!sheet.naturalWidth)return;
 const [i,z,h,left,right]=judgePose(v,s,...args),c=canvas.getContext('2d'),w=canvas.width,H=canvas.height;
 const approach=v.lead||args[0]==='run'||args[0]==='circle'||args[0]==='ready'||args[0]==='signal'||args[0]==='salute';
 const pos=approach?v.z:z||22,progress=limit((pos-15)/7),up=limit((pos-15.3)/2.65)*limit((22-pos)/1.7);
 const unit=H/(2.63+1.69*up),base=H*.935,anchor=w*(.5+side*(progress-.5)*.48);
 const loc=x=>anchor+side*(x-Math.max(pos,15))*.96*unit;
 c.clearRect(0,0,w,H);c.save();c.lineCap='round';
 function line(x,y,a,b,t,color){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=t;c.stroke()}
 line(0,base,w,base,2,'#517583');
 line(loc(19.16),base-3,loc(25),base-3,6,'#4c9cce');
 line(loc(15.81),base-unit*.09,loc(16.88),base-unit*.21,unit*.089,'#ff7356');
 line(loc(18.55),base-2,loc(18.55),base-unit*1.09,unit*.27,'#4c8ac5');
 line(loc(18.17),base-3,loc(18.95),base-3,5,'#7db3d7');
 line(loc(18.07),base-1.085*unit,loc(19.03),base-1.13*unit,unit*.233,'#f89b66');
 const size=112*unit/39;c.imageSmoothingQuality='high';
 c.drawImage(sheet,(i%24)*112,Math.floor(i/24)*112,112,112,anchor+(side<0?left:right)*unit-size*.5,base-h*unit-size*.5,size,size);
 c.restore()
}
