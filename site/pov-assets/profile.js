// The main camera and this orthographic inset share a pose, clock, rail and hand anchors.
import {clamp,mix,smooth} from './motion.js';
const {sin,cos,PI}=Math,rad=PI/180;
const add=(a,b,t=1)=>a.map((x,i)=>x+b[i]*t),lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
const angles=[-90,90,-36,144],names=['Left side','Right side','Rear ¾','Front ¾'];
const up=[0,1,0],ahead=[0,0,1];
export function joints(v,s){
 const b=v.body,{key:k,torso:[r,y,z],u}=b;
 const running=k==='run'||k==='circle',landing=k==='land'||k==='finish';
 const back=s.event===1,mat=back?.163:s.event===2?.118:k==='round'&&s.ro?.235*smooth(.71,1,u):k==='entry'?.235:landing?.12:0;
 const squat=landing?clamp((1.70-v.eye[1])/.18):k==='punch'?sin(PI*u):0;
 const chest=b.chest||(b.free?add(b.hip,y,.46):add(add(v.eye,z,-.068),y,-.185));
 const neck=add(chest,y,.04),head=add(neck,y,.145);
 const pelvis=b.hip||add(add(chest,y,-.495),z,-.055*squat);
 const arms=[],legs=[];
 for(let j=0;j<2;j++){
   const d=2*j-1,h=v.hands[j],shoulder=add(chest,r,d*.163);
   let hand=h.p,elbow=h.elbow;
   if(v.lock>.01&&h.target){
      // Grip position comes from the same world-space hand as the POV.
      elbow=lerp(elbow,lerp(shoulder,hand,.49),v.lock)
   }
   if(b.salute>0){
      const top=add(add(shoulder,y,.56),r,d*.15);
      hand=lerp(hand,top,b.salute);elbow=lerp(elbow,lerp(shoulder,top,.5),b.salute)
   }
   if(running){
      const pump=-d*sin(b.cycle),amount=b.run*(1-smooth(.04,.33,u)*(k==='circle'?1:0));
      const beta=(16+pump*57)*rad;
      const e=add(add(shoulder,y,-.29*cos(beta)),z,.29*sin(beta));
      const wrist=add(add(e,y,.32*sin(beta)),z,.32*cos(beta));
      hand=lerp(hand,wrist,amount);elbow=lerp(elbow,e,amount)
   }
   arms.push({shoulder,elbow,hand,d});
   let hip=add(pelvis,r,.087*d),knee,ankle,toe;
   if(v.limbs.length){
      ({hip,knee,ankle,toe}=v.limbs[j]);
   }else{
      const stride=running?b.run:0,phase=d*sin(b.cycle),recover=d*cos(b.cycle);
      const split=(k==='front'||k==='round')?sin(PI*u)**2*(1-smooth(.42,.8,u)):0;
      const tap=back&&!b.manualShape&&['giant','tap','return'].includes(k)?-.20*sin(2*v.angle*rad)*(1-smooth(10,90,Math.abs(v.angle))):0;
      const thigh=(18+phase*52)*rad*stride+d*.5*split+tap;
      const shin=thigh-(18+78*smooth(-.75,.65,recover))*rad*stride;
      knee=add(add(hip,y,-.419*cos(thigh)),z,.419*sin(thigh));
      ankle=add(add(knee,y,-.408*cos(shin)),z,.408*sin(shin));
      const hands=['round','front','back'].includes(k);
      const flat=landing||k==='salute'||k==='punch'||running||k==='hurdle'?1:
         hands?1-smooth(0,.10,u)+smooth(.79,.99,u):k==='entry'?1-smooth(.015,.16,u):0;
      if(flat){
         // When feet meet the floor, solve the knees toward the athlete's front.
         const floor=mat+.078;
         if(!running||!stride||ankle[1]<floor){
            const drop=clamp((hip[1]-floor)/.827)*.827;
            const bend=Math.sqrt(Math.max(0,.414**2-(drop/2)**2));
            if(!stride){
               const planted=add(hip,up,-drop);
               // Collect the feet into the next takeoff instead of switching legs mid-frame.
               const forward=[z[0],0,z[2]];
               if(k==='round'&&s.ro&&u>.79)planted[2]=16.35;
               ankle=lerp(ankle,planted,flat);
               knee=lerp(knee,add(lerp(hip,planted,.5),forward,bend),flat)
            }else ankle[1]=floor
         }
      }
      toe=lerp(add(add(ankle,y,-.131),z,.048),add(add(ankle,z,.14),up,-.038),flat);
      ankle[1]=Math.max(mat+.038,ankle[1]);toe[1]=Math.max(mat+.024,toe[1])
   }
   legs.push({hip,knee,ankle,toe,d})
 }
 return {head,neck,chest,pelvis,arms,legs}
}
function draw(c,v,s,index,w,h){
 const {head,neck,chest,pelvis,arms,legs}=joints(v,s),b=v.body;
 const [r,y,z]=b.torso,angle=angles[index]*rad,sa=sin(angle),ca=cos(angle);
 const bars=s.event===1,vault=!s.event,k=b.key,low=bars&&s.low;
 const cast=bars&&['cast','lower','rest'].includes(k);
 const moving=v.eye[2],finish=s.event===1&&['dismount','land'].includes(k);
 let center=bars?mix(v.railZ,12.94,finish?(k==='land'?1:b.u):0):moving;
 const height=bars?(low?(s.plan==='clear'?3.47:3.17):5.08):vault?mix(2.5,3.98,smooth(13,18,moving)*(1-smooth(20.7,22,moving)) ):3.56;
 const unit=Math.min(h/height,w/(bars?4.66:vault?4.5:4.18));
 const foot=h-.175*unit,mid=w*.5;
 if(vault)center+=1.14*(1-smooth(15,19,moving))-.78*smooth(19,22,moving);
 else if(!bars)center+=.66*(1-smooth(6.1,11,moving))-.66*smooth(11,15,moving);
 const project=([x,y,z])=>[mid+unit*(x*ca+(z-center)*sa),foot-unit*(y+.08*(x*sa-(z-center)*ca)),x*sa-(z-center)*ca];
 const line=(a,b,th,col)=>{c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineWidth=th;c.strokeStyle=col;c.stroke()};
 const stick=(a,b,d,color)=>line(project(a),project(b),Math.max(.8,d*unit),color);
 const dot=(p,d,col)=>{const [x,y]=project(p);c.beginPath();c.arc(x,y,unit*d,0,PI*2);c.fillStyle=col;c.fill()};
 c.lineCap=c.lineJoin='round';
 c.clearRect(0,0,w,h);
 const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#09232e');sky.addColorStop(1,'#1a3e50');c.fillStyle=sky;c.fillRect(0,0,w,h);
 for(let i=1;i<6;i++)line([0,foot-unit*i],[w,foot-unit*i],.7,'#afdee412');
 line([0,foot],[w,foot],2,'#548197');
 if(bars){
   stick([0,.1,6],[0,.1,14],.12,'#5c99bd');
   for(const [q,top] of [[8.38,1.73],[10,2.53]]){
      const yy=top-(q===v.railZ?v.flex:0);
      for(const d of [-1,1]){
         stick([d*1.22,.14,q],[d*1.22,top,q],.04,'#557d92');
         stick([d*1.22,top,q],[0,yy,q],.049,'#edbc89')
      }
      dot([0,yy,q],.057,'#ffdc9a')
   }
   if(cast){
      c.setLineDash([4,3]);const target=b.key==='cast'&&['handstand','connected'].includes(s.plan)?180:90;
      const a=target*rad;stick(add(chest,[0,cos(a),sin(a)],-1.58),add(chest,[0,cos(a),sin(a)],.3),.027,'#86eace');c.setLineDash([]);
   }
 }else{
   const lineY=vault?0:.075;
   stick([0,lineY,-4],[0,lineY,vault?16:25],.09,'#398dd3');
   for(let i=0;i<=23;i++)stick([0,lineY,i],[0,lineY-.077,i],.024,'#91c7d9');
   if(vault){
      stick([0,.11,15.80],[0,.244,16.91],.09,'#ff7054');
      if(s.ro)stick([0,.04,14.14],[0,.04,15.5],.08,'#50cdb2');
      stick([0,.05,19.19],[0,.05,25],.134,'#52a4cd');
      stick([0,.08,18.55],[0,1.04,18.55],.33,'#6194cc');
      stick([0,.07,18.17],[0,.07,18.91],.12,'#82accd');
      stick([0,1.05,18.08],[0,1.12,18.96],.236,'#e78c52');
      stick([0,1.10,18.09],[0,1.20,18.46],.113,'#ffbd82');
      stick([0,1.20,18.46],[0,1.20,19.02],.106,'#ffbd82');
      if(moving<14){
         const pct=clamp(moving/16.35);
         line([w*.075,h*.19],[w*.925,h*.19],2,'#5d7d8e');line([w*.075,h*.19],[w*(.075+.85*pct),h*.19],2,'#7af0ca');
         c.font='600 '+Math.min(11,h*.15)+'px system-ui';c.fillStyle='#eafafa';c.fillText((16.35-moving).toFixed(1)+' m',w*.07,h*.14)
      }
   }
 }
 // Tapered limbs in depth order. Wrist colours match the two POV inputs.
 const forms=[];
 function limb(a,b,w1,w2,colour,layer=0){
   const p=project(a),q=project(b);
   forms.push({depth:(p[2]+q[2])/2+layer,draw(){
     const sign=Math.atan2(q[1]-p[1],q[0]-p[0]),xx=-sin(sign)*unit,yy=cos(sign)*unit;
     const shade=c.createLinearGradient(p[0]-w1*xx,p[1]-w1*yy,p[0]+w1*xx,p[1]+w1*yy);
     shade.addColorStop(0,colour[0]);shade.addColorStop(.48,colour[1]);shade.addColorStop(1,colour[0]);c.fillStyle=shade;
     c.beginPath();c.moveTo(p[0]+w1*xx,p[1]+w1*yy);c.lineTo(q[0]+w2*xx,q[1]+w2*yy);
     c.arc(q[0],q[1],unit*w2,sign+PI/2,sign-PI/2,true);
     c.lineTo(p[0]-w1*xx,p[1]-w1*yy);c.arc(p[0],p[1],unit*w1,sign-PI/2,sign+PI/2,true);c.fill()
   }})
 }
 const skin=['#ce8359','#ffd3a5'],far=['#955641','#cd835f'],fabric=['#047d80','#3cdabd'];
 for(const {hip,knee,ankle,toe,d} of legs){
    const tint=d*sa>=0?skin:far;
    limb(hip,knee,.095,.057,tint);limb(knee,ankle,.058,.032,tint);limb(ankle,toe,.043,.026,tint)
 }
 const waist=lerp(pelvis,chest,.39);
 limb(pelvis,waist,.118,.089,fabric,.04);limb(waist,chest,.09,.135,fabric,.04);
 limb(lerp(waist,chest,.54),lerp(waist,chest,.75),.115,.131,['#046779','#66f2da'],.052);
 limb(chest,head,.064,.061,skin,.02);
 for(const {shoulder,elbow,hand,d} of arms){
    const tint=d*sa>=0?skin:far;
    limb(shoulder,elbow,.061,.043,tint);limb(elbow,hand,.046,.033,tint);
    limb(lerp(elbow,hand,.68),lerp(elbow,hand,.82),.047,.044,d<0?['#249c89','#7df8d7']:['#d98d29','#ffdf8e'],.024);
    limb(lerp(elbow,hand,.95),hand,.04,.045,tint,.03)
 }
 forms.sort((a,b)=>a.depth-b.depth).forEach(f=>f.draw());
 const hair=add(add(head,y,.044),z,-.038);
 dot(head,.115,'#ffc99d');dot(add(head,z,.105),.027,'#f5b88b');
 dot(hair,.107,'#56352e');dot(add(add(hair,z,-.095),y,.064),.064,'#71443a');
 if(bars&&v.lock>.94)dot([0,v.railY-v.flex,v.railZ],.046,'#ffdea4')
}
export function profile(stage,panel,canvas,angleButton,sizeButton,onChange){
 const c=canvas.getContext('2d'),label=angleButton.querySelector('span');
 let large=false,index=0;
 angleButton.onclick=()=>onChange((index+1)%4);
 sizeButton.onclick=()=>{large=!large;onChange(index,large)};
 return (v,g,choice,zones)=>{
   panel.hidden=choice===4;if(panel.hidden)return;
   index=choice;label.textContent=names[index];angleButton.title=names[index]+' · Switch angle';
   const W=stage.clientWidth,H=stage.clientHeight,pad=W<600?7:12,top=stage.querySelector('.top');
   const replayRoom=g.watch?(document.getElementById('transport').offsetHeight+2*pad):0;
   const room=Math.max(0,H-top.offsetTop-top.offsetHeight-2*pad-replayRoom);
   const big=large&&(!g.active||g.paused),short=H<290;
   const shapeOn=g.active&&g.settings.shapeControl==='Manual'&&['giant','tap','return'].includes(v.body.key);
   let w=Math.min(big?W*.76:Math.min(320,Math.max(121,W*(shapeOn&&!short?(W<600?.45:.32):W<600&&!short?.36:.25))),Math.max(97,(room-(short?24:30))*(big?1.65:2.0)));
   // A momentary tip can move the angle button directly under a tap.
   // Keep the middle lane available on both sides of the Bars cue.
   const reserve=g.active&&g.skill.event===1&&!big;
   if(reserve)w=Math.min(w,Math.max(98,W*.355));
   if(!big&&W>H*1.35&&zones.length)w=Math.min(w,Math.max(100,W*.155));
   let h=Math.min(room,Math.round(w*(big?.61:.58))+(short?24:30));
   const minY=top.offsetTop+top.offsetHeight+pad;
   function places(){
     const maxY=H-pad-h-replayRoom;
     const options=[[W-w-pad,maxY],[pad,maxY],[W-w-pad,minY],[pad,minY],[(W-w)/2,maxY],[(W-w)/2,minY]];
     if(!big&&maxY>minY){
        for(const y of [.5,.75,.25].map(q=>minY+(maxY-minY)*q))options.push([W-w-pad,y],[pad,y]);
     }
     return options
   }
   const boxes=zones.map(t=>[t.x,t.y,t.d*.57,t.d*.57]);
   if(reserve)boxes.push([W*.5,H*.52,W*.115,H*.32]);
   for(const id of ['bodyShape','firstLesson']){
      const el=document.getElementById(id);
      if(!el||el.hidden||!el.offsetWidth)continue;
      // The thumb slider has a translateY transform. Its offsetTop alone
      // describes a different area from the one the player can touch.
      const rect=el.getBoundingClientRect(),frame=stage.getBoundingClientRect();
      boxes.push([rect.left-frame.left+rect.width/2,rect.top-frame.top+rect.height/2,rect.width/2+5,rect.height/2+5])
   }
   for(const id of ['timer','note']){
      const node=document.getElementById(id);if(!node.textContent||!node.offsetWidth)continue;
      boxes.push([W/2,node.offsetTop+node.offsetHeight/2,node.offsetWidth/2+4,node.offsetHeight/2+4])
   }
   const penalty=([x,y])=>boxes.reduce((n,[a,b,r,q])=>n+Math.max(0,Math.min(x+w,a+r)-Math.max(x,a-r))*Math.max(0,Math.min(y+h,b+q)-Math.max(y,b-q)),0);
   let best=places().sort((a,b)=>penalty(a)-penalty(b))[0];
   // Reduce the inset only when a finger target, countdown or tip occupies its corner.
   while(!big&&boxes.length&&penalty(best)>0&&w>100){
      w=Math.max(98,w*.88);h=Math.min(h,w*.52+22);
      best=places().sort((a,b)=>penalty(a)-penalty(b))[0]
   }
   const [x,y0]=best;
   panel.style.cssText='left:'+Math.round(x)+'px;top:'+Math.round(y0)+'px;width:'+Math.round(w)+'px;height:'+Math.round(h)+'px;--cap:'+(short||w<115?23:30)+'px';
   const cw=canvas.clientWidth,ch=canvas.clientHeight;if(!cw||!ch)return;
   const dpr=Math.min(2,Math.max(devicePixelRatio||1,1.5)),pw=Math.round(cw*dpr),ph=Math.round(ch*dpr);
   if(canvas.width!==pw||canvas.height!==ph){canvas.width=pw;canvas.height=ph}
   c.setTransform(pw/cw,0,0,ph/ch,0,0);
   draw(c,v,g.skill,index,cw,ch);
   if(shapeOn&&cw>=120&&ch>=60){
      const n=v.body.legDrive, name=n>.10?'Hollow':n<-.10?'Arch':'Straight';
      c.fillStyle='#051420df';c.fillRect(1,ch-19,55,19);
      c.fillStyle=Math.abs(n)>.10?'#8df5dc':'#eef8ff';c.font='600 11px system-ui';c.fillText(name,5,ch-5)
   }
 }
}
