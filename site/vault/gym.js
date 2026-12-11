import {gymInterior,createGrain,finishVertex,finishFragment,contactPatch} from '/pov-assets/finishes.js';
// World metres, +Z along runway. Local controller and table models are packaged with this tool.
export const rad=Math.PI/180,clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t,ease=x=>clamp(x)**2*(3-2*clamp(x));
const sin=Math.sin,cos=Math.cos,add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(v,k)=>v.map(x=>x*k),dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0),cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a],norm=v=>mul(v,1/Math.max(.0001,Math.hypot(...v))),lerp=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t))
const origin=[0,0,0],up=[0,1,0];
function basis(yaw=0,pitch=0,roll=0){
 let h=yaw*rad,a=pitch*rad,r=roll*rad,x=[cos(h),0,-sin(h)],y=[sin(h)*sin(a),cos(a),cos(h)*sin(a)],z=[sin(h)*cos(a),-sin(a),cos(h)*cos(a)];
 return [sub(mul(x,cos(r)),mul(z,sin(r))),y,add(mul(z,cos(r)),mul(x,sin(r)))]
}
const rot=(m,p)=>m.map((v,i)=>mul(v,p[i])).reduce(add),at=(o,m,p)=>add(o,rot(m,p)),I=basis();
function box(out,o,size,rgb,axis=I){
 let a=Array.from({length:8},(_,i)=>at(o,axis,size.map((v,j)=>(i>>j&1?.5:-.5)*v)));
 for(let [v,w,x,y] of [[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]]){tri(out,a[v],a[w],a[x],rgb);tri(out,a[v],a[x],a[y],rgb)}
}
function tri(out,a,b,c,col){
 let n=norm(cross(sub(b,a),sub(c,a))),rgb=[col>>16&255,col>>8&255,col&255].map(x=>x/255);
 for(let v of [a,b,c])out.push(...v,...n,...rgb)
}
function hall(){
 let g=[],b=(x,y,z,w,h,l,c,p=0)=>box(g,[x,y,z],[w,h,l],c,basis(0,p));
 gymInterior(b,(x,y,z,w,h,l,c,r)=>box(g,[x,y,z],[w,h,l],c,[[cos(r),sin(r),0],[-sin(r),cos(r),0],[0,0,1]]));
 b(0,-.08,11,24,.15,44,0xba9c77);b(0,7,11,24,.15,44,0xe2ebef);
 for(let s of [-1,1]){
  b(0,3.5,11+s*20,22,7,.15,0xd9e5ec);b(s*11,3.5,11,.12,7,42,0xcbdde4);
  b(0,.77,11+s*19.86,22,1.55,.10,0x7398ac);b(0,1.7,11+s*19.85,22,.20,.1,0x156282);
  b(s*10.86,1.65,11,.1,.23,41,0x156282);
  for(let i=-4;i<5;i++){
   b(i*2.27,4.35,11+s*19.82,2.09,2.74,.10,0x8fb3c3);b(i*2.27,4.35,11+s*19.74,1.95,2.57,.07,0xeaf9ff);
   b(i*2.27,4.35,11+s*19.69,.053,2.58,.04,0x99bece);
   b(s*10.89,4.2,11+4.4*i,.11,2.8,3.94,0xe6f6fa)
  }
  for(let i=-1;i<=15;i++)b(s*.54,.024,i,.12,.007,.043,0xa7def7)
  b(s*.635,.021,7,.024,.008,18,0xf2fbff);b(s*.85,.121,22,.045,.013,5.75,0xf4fbff);
  b(s*1.71,.119,22,.075,.012,5.8,0x153f67);b(s*.89,.25,15,.08,.5,.08,0xffbd4e)
  let x=s*3.6;
  b(x,.42,22,.86,.85,1.75,0x1a4c68);b(x,.89,22,.98,.1,1.95,0x0c273d);b(x,.74,22,.88,.075,1.77,0x44dec3);
  b(x,1.24,22,.48,.64,.5,0x193951);b(x,1.59,22,.29,.08,.32,0xfff3dc);b(x,1.78,22,.32,.34,.31,0xcf926d);b(x,1.99,22,.37,.11,.35,0x412f2d);
  b(x-s*.31,.957,22,.24,.016,.46,0xfff8df);b(x,1.22,22.34,.22,.55,.18,0x163348)
 }
 for(let i=-2;i<=7;i++){b(0,6.72,i*4,22,.22,.23,0x39566c);for(let j=-2;j<=2;j++)b(4.1*j,6.58,i*4,2.9,.067,.38,0xffffff)}
 b(0,0,7,1.36,.031,18,0x226fa5);b(0,.05,22,3.5,.13,5.8,0x247cb1);b(0,.121,22,1.7,.01,.075,0x5fe5cc);
 for(const z of [20.55,22,23.45])b(0,.117,z,3.46,.003,.017,0x1c5f91);
 b(0,.03,15,1.36,.024,.25,0xffba47);b(0,.057,16.35,.70,.09,1.14,0x19364b);
 for(let i=0;i<5;i++)b(0,.112+.014*i,15.90+.22*i,.54,.11+.017*i,.07,0x53636c);
 b(0,.198,16.35,.70,.083,1.15,0xe44937,-8);b(0,.247,16.35,.69,.013,.11,0xfff1d1,-8);
 let arm=[];box(arm,[0,.4,0],[.17,.83,.18],0x193951);box(arm,[0,.89,0],[.19,.24,.18],0xcb8f6b);box(arm,[0,1.18,0],[.70,.59,.074],0x3aeac2);
 const pads=[];
 box(pads,[0,.052,14.91],[1.16,.06,1.58],0x238d94);
 for(const i of [-1,1]){
   box(pads,[i*.52,.13,16.35],[.30,.26,1.25],0x1a567b);
   box(pads,[i*.54,.086,14.91],[.025,.006,1.5],0x89e9dc)
 }
 box(pads,[0,.13,17.11],[1.35,.26,.27],0x1a567b);
 return [g,arm,pads]
}
function decode(buf){
 let d=new DataView(buf),offset=0,out=[];
 while(offset<buf.byteLength){
   let count=d.getInt32(offset,true),g=[];offset+=4;
   for(let i=0;i<count;i++){
     let p=Array.from({length:3},()=>[0,1,2].map(()=>{offset+=2;return d.getInt16(offset-2,true)/1e4}));
     tri(g,...p,d.getUint8(offset)*65536+d.getUint8(offset+1)*256+d.getUint8(offset+2));offset+=3
   }
   out.push(g)
 }
 return out
}
export const tablePlantZ=18.77;
export function contact(settings,s){
 let d=settings.turn,half=!!settings.id,mode=half?settings.grip:0,side=mode!==0;
 let dx=(.185+settings.id*.005)*s;
 let yaw=!half?0:side&&(mode===1||s===d)?90*d:180*d;
 let x=side?0:half?-dx:dx,z=tablePlantZ-(side?dx*d:0);
 return {p:[x,1.245+.0529*(z-18.61),z],yaw}
}
export function handIcon(ctx,x,y,size,side,yaw,fill,stroke){
 ctx.save();ctx.translate(x,y);ctx.rotate(yaw*rad);ctx.scale(-side*size/100,size/100);ctx.lineWidth=3;ctx.lineJoin='round';
 ctx.fillStyle=fill;ctx.strokeStyle=stroke;ctx.beginPath();
 ctx.moveTo(-20,40);ctx.quadraticCurveTo(-30,27,-30,7);ctx.lineTo(-30,-24);
 ctx.bezierCurveTo(-30,-32,-20,-32,-20,-24);ctx.lineTo(-19,-6);
 for(let [a,b] of [[-18,-38],[-5,-47],[8,-41]]){ctx.lineTo(a,b);ctx.bezierCurveTo(a,b-9,a+11,b-9,a+11,b);ctx.lineTo(a+11,-7)}
 ctx.lineTo(20,6);ctx.lineTo(34,-6);ctx.bezierCurveTo(42,-13,48,-4,43,3);ctx.lineTo(26,29);ctx.lineTo(19,40);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()
}
export function map(canvas,s){
 let c=canvas.getContext('2d');canvas.width=300;canvas.height=280;c.fillStyle='#b35132';c.beginPath();c.roundRect(30,20,240,222,44);c.fill();
 c.strokeStyle='#fca779';c.lineWidth=3;c.stroke();c.fillStyle='#bed6e1';c.textAlign='center';c.font='bold 21px system-ui';c.fillText('RUNWAY',150,271);
 for(let i of [-1,1]){let {p,yaw}=contact(s,i);handIcon(c,150+255*p[0],130-171*(p[2]-18.55),82,i,yaw,i<0?'#55f1d0':'#ffcd69','#06253b')}
}
export async function makeGym(display){
 // A WebKit WebGL layer can stay transparent under the HUD, even with
 // valid pixels. Present each rendered frame in the same 2D layer as the UI.
 const webkit=/AppleWebKit/.test(navigator.userAgent)&&!/(Chrome|Chromium|Edg)\//.test(navigator.userAgent);
 const present2D=webkit?display.getContext('2d',{alpha:false}):null;
 const canvas=present2D?document.createElement('canvas'):display;
 if(present2D){
   canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();display.dispatchEvent(new Event('webglcontextlost'))});
   canvas.addEventListener('webglcontextrestored',()=>display.dispatchEvent(new Event('webglcontextrestored')))
 }
 const gl=canvas.getContext('webgl',{antialias:true,alpha:false});
 if(!gl)throw Error('3D graphics are unavailable. Open in Safari or Chrome with WebGL enabled.');
 const prog=gl.createProgram();
 function shader(type,code){let s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(prog,s)}
 shader(gl.VERTEX_SHADER,`attribute vec3 pos,normal,rgb;uniform mat3 model,cam;uniform vec3 org,eye;uniform vec2 lens;varying vec3 color;uniform float patch;
 ${finishVertex}
 void main(){vec3 v=org+model*pos;vec3 q=(v-eye)*cam;vec3 n=normalize(model*normal);if(dot(n,eye-v)<0.)n=-n;
 surface(v,n,rgb);
 float k=.84+.2*n.y-.11*n.x-.094*n.z;
 color=mix(rgb*k,vec3(.84,.92,.95),smoothstep(20.,45.,q.z)*.28);
 color=mix(color,rgb,patch);gl_Position=vec4(q.xy*lens,1.0012*q.z-.07004,q.z);}`);
 shader(gl.FRAGMENT_SHADER,finishFragment);
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('Graphics initialization failed');
 gl.useProgram(prog);createGrain(gl);gl.enable(gl.DEPTH_TEST);gl.clearColor(.73,.84,.88,1);
 let url=await fetch('./gym.bin');if(!url.ok)throw Error('Could not load the gym. Reopen online once.');
 const models=[...decode(await url.arrayBuffer()),...hall(),contactPatch()].map(a=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return [b,a.length/9]});
 let detailed=true;
 const atts=['pos','normal','rgb'].map(n=>gl.getAttribLocation(prog,n)),un=Object.fromEntries(['model','cam','eye','org','finish','patch','lens'].map(n=>[n,gl.getUniformLocation(prog,n)]));
 function draw(i,o,m=I){gl.uniform1f(un.finish,detailed?(i===0?1:i===8?2:0):0);let [b,count]=models[i];gl.bindBuffer(gl.ARRAY_BUFFER,b);atts.forEach((a,k)=>{gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,36,12*k)});gl.uniform3fv(un.org,o);gl.uniformMatrix3fv(un.model,false,m.flat());gl.drawArrays(gl.TRIANGLES,0,count)}
 function limb(i,a,b){let z=sub(b,a),x=norm(cross(Math.abs(norm(z)[1])>.96?[0,0,1]:up,z));draw(i,a,[x,norm(cross(z,x)),z])}
 return function render(v,s,w,h){
   let dpr=Math.min(present2D?1.6:2,devicePixelRatio||1,(present2D?1450:1750)/Math.max(w,h));
   if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
   let cam=basis(v.yaw-v.twist,v.pitch,v.twist),eye=[0,1.58+v.lift,v.z],lens=Math.min(h*.87,w*.77)*(1-.08*v.plant);
   let project=p=>{let q=cam.map(k=>dot(k,sub(p,eye)));return [w*.5+lens*q[0]/q[2],h*.5-lens*q[1]/q[2]]};
   gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform3fv(un.eye,eye);gl.uniformMatrix3fv(un.cam,false,cam.flat());gl.uniform2f(un.lens,lens*2/w,lens*2/h);
   draw(8,origin);if(s.id>=6)draw(10,origin);draw(0,[0,0,18.55]);let wave=-2.72+2.5*v.arm;
   draw(9,[-3.6,1.49,21.71],[[cos(wave),-sin(wave),0],[sin(wave),cos(wave),0],[0,0,1]]);
   let targets=[];
   for(let i of [-1,1]){
    let t=v.mat?{p:[.231*i,.09,14.95-.074*i*s.turn],yaw:(i===s.turn?90:12)*s.turn}:contact(s,i),p=t.p,a=t.yaw*rad,pt=project(p),end=project(add(p,[.11*sin(a),0,.11*cos(a)]));
    let hit=v.hits[i<0?0:1];targets.push({x:pt[0],y:pt[1],angle:atan(end,pt),side:i});
    const salute=v.lifts?v.lifts[i<0?0:1]:v.saluteSide===0||v.saluteSide===i?v.salute:0;
    let b=i<0?0:1,arm=v.run,stroke=v.stroke*i,elbow=[.27*i,-.46,.09],pos=[.195*i,-.17+.34*salute,.485];
    let m=basis(i*(-11),-32-20*salute);
    if(v.tuck){
      pos=lerp(pos,[i*.164,-.31,.31],v.tuck);
      elbow=lerp(elbow,[i*.269,-.32,.125],v.tuck);
      m=basis(-i*18,-32+62*v.tuck)
    }
    if(v.wrap||v.open){
      // Bring the forearms across the chest at staggered heights, then reopen.
      const height=i*s.dir,wrap=v.wrap;
      pos=lerp(pos,[-.042*i,-.096+height*.047,.350],wrap);
      elbow=lerp(elbow,[.211*i,-.314+height*.022,.178],wrap);
      pos=lerp(pos,[.318*i,-.10,.537],v.open);
      elbow=lerp(elbow,[.306*i,-.235,.209],v.open);
      m=basis(-i*(11+wrap*56-v.open*25),-32+wrap*10)
    }
    if(arm>0||v.circle>=0){
      let beta=(31+(stroke<0?71:29)*stroke),bend=90,turn=1;
      if(v.gather>0)beta=mix(beta,45,v.gather);
      if(v.circle>=0){let swing=v.swing??v.circle,back=ease(swing/.188),drive=ease((swing-.188)/.235);beta=45-88*back+155*drive;bend=90-69*back-19*drive;turn=1-drive}
      let u=beta*rad,k=(beta+bend)*rad,z=[0,-cos(k),sin(k)],r=turn*i*1.35;
      let e=[.2*i,-.17-.30*cos(u),.021+.30*sin(u)],x=[cos(r),-sin(k)*sin(r),-cos(k)*sin(r)];
      let f=v.circle>=0?1:arm;
      elbow=lerp(elbow,e,f);pos=lerp(pos,add(e,mul(z,.346)),f);m=[x,cross(z,x),z]
    }
    const world=q=>at(eye,cam,q);
    let shoulder=world([i*.25,-.22,-.09]),pad=add(p,[0,.024+(1-hit)*.088,0]);
    let target=basis(t.yaw,-3*cos(a)),matrix=m.map((q,k)=>norm(lerp(rot(cam,q),target[k],v.plant)));
    let center=lerp(world(pos),pad,v.plant),wrist=sub(center,mul(matrix[2],.061));
    let joint=lerp(world(elbow),lerp(shoulder,wrist,.52),v.plant);
    if(v.stick>0){
      // Keep balance in the gymnast's heading, independent of the eye pitch.
      let level=basis(v.yaw),straight=basis(v.yaw,6),start=at(eye,level,[.205*i,-.17,.021]);
      shoulder=lerp(shoulder,start,v.stick);
      center=lerp(center,add(start,mul(straight[2],.648)),v.stick);
      matrix=matrix.map((q,k)=>norm(lerp(q,straight[k],v.stick)));
      wrist=sub(center,mul(matrix[2],.061));
      joint=lerp(joint,lerp(shoulder,wrist,.302/.587),v.stick)
    }
    const surfaceY=1.2246+.0526*(center[2]-18.61);
    if(!v.mat&&v.plant>.5&&Math.abs(center[0])<.43&&Math.abs(center[2]-18.55)<.56&&center[1]-surfaceY<.095){
      gl.enable(gl.BLEND);gl.blendFunc(gl.ZERO,gl.SRC_COLOR);gl.depthMask(false);gl.uniform1f(un.patch,1);
      draw(11,[center[0],surfaceY+.002,center[2]],[[.059,0,0],[0,1,0],[0,.0047,.092]]);
      gl.uniform1f(un.patch,0);gl.depthMask(true);gl.disable(gl.BLEND);
    }
    limb(5,shoulder,joint);limb(6+b,joint,wrist);draw(1+b+(arm>.6&&v.circle<0||v.wrap>.6?2:0),center,matrix)
   }
   if(present2D){
     if(display.width!==canvas.width||display.height!==canvas.height){display.width=canvas.width;display.height=canvas.height}
     present2D.drawImage(canvas,0,0)
   }
   return targets
 }
}
function atan(a,b){return Math.atan2(a[0]-b[0],b[1]-a[1])/rad}
