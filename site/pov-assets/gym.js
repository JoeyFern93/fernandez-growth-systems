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
function rod(out,len,r,color,o=[0,0,0]){
 const point=(s,t)=>add(o,[s*len/2,r*Math.cos(t),r*Math.sin(t)]);
 for(let i=0;i<24;i++){let a=i*Math.PI/12,b=a+Math.PI/12;
   tri(out,point(-1,a),point(1,a),point(-1,b),color);
   tri(out,point(1,a),point(1,b),point(-1,b),color);
 }
}
function surface(profile,color){
 const mesh=[];
 function ring([z,r],i){const angle=i*Math.PI/10;return [r*cos(angle),r*sin(angle),z]}
 for(let n=1;n<profile.length;n++)for(let i=0;i<20;i++){
   const a=ring(profile[n-1],i),b=ring(profile[n],i),c=ring(profile[n],i+1),d=ring(profile[n-1],i+1);
   tri(mesh,a,b,c,color);tri(mesh,c,d,a,color)
 }
 return mesh
}
function hall(event){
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
  if(event!==0)continue;
  for(let i=-1;i<=15;i++)b(s*.54,.024,i,.12,.007,.043,0xa7def7)
  b(s*.635,.021,7,.024,.008,18,0xf2fbff);b(s*.85,.121,22,.045,.013,5.75,0xf4fbff);
  b(s*1.71,.119,22,.075,.012,5.8,0x153f67);b(s*.89,.25,15,.08,.5,.08,0xffbd4e)
  let x=s*3.6;
  b(x,.42,22,.86,.85,1.75,0x1a4c68);b(x,.89,22,.98,.1,1.95,0x0c273d);b(x,.74,22,.88,.075,1.77,0x44dec3);
  b(x,1.24,22,.48,.64,.5,0x193951);b(x,1.59,22,.29,.08,.32,0xfff3dc);b(x,1.78,22,.32,.34,.31,0xcf926d);b(x,1.99,22,.37,.11,.35,0x412f2d);
  b(x-s*.31,.957,22,.24,.016,.46,0xfff8df);b(x,1.22,22.34,.22,.55,.18,0x163348)
 }
 for(let i=-2;i<=7;i++){b(0,6.72,i*4,22,.22,.23,0x39566c);for(let j=-2;j<=2;j++)b(4.1*j,6.58,i*4,2.9,.067,.38,0xffffff)}
 if(event===0){
 b(0,0,7,1.36,.031,18,0x226fa5);b(0,.05,22,3.5,.13,5.8,0x247cb1);b(0,.121,22,1.7,.01,.075,0x5fe5cc);
 for(const z of [20.55,22,23.45]){
   b(0,.117,z,3.46,.003,.016,0x1c5f91);
   b(0,.117,z+.019,3.45,.003,.009,0x448eb9)
 }
 b(0,.03,15,1.36,.024,.25,0xffba47);b(0,.057,16.35,.70,.09,1.14,0x19364b);
 for(let i=0;i<5;i++)b(0,.112+.014*i,15.90+.22*i,.54,.11+.017*i,.07,0x53636c);
 b(0,.198,16.35,.70,.083,1.15,0xe44937,-8);b(0,.247,16.35,.69,.013,.11,0xfff1d1,-8);
 }
 if(event===2){
   b(0,.025,10,13,.095,13,0x174765);
   b(0,.09,10,12.75,.045,12.75,0x377db6);
   for(let s of [-1,1]){
     b(6*s,.116,10,.064,.006,12.07,0xffffff);
     b(0,.116,10+6*s,12,.006,.064,0xffffff);
     b(s*6.45,.082,10,.14,.07,13,0x273e61);
     for(let j=0;j<7;j++)b(s*7,.26,5+j*1.8,.95,.53,1.74,j%2?0x294766:0x176b84);
   }
   for(let j=0;j<12;j++)b(0,.114,4.5+j,11.91,.002,.013,0x3175ad);
   for(let j=0;j<6;j++)b(0,.117,5.4+j*1.69,.16,.002,.023,0x90b9d2);
   b(0,.119,14.2,2,.004,.057,0x8befd3);
   for(let s of [-1,1])b(.97*s,.119,13.96,.06,.004,.48,0x8befd3);
 }
 if(event===1){
   b(0,.045,10,5.4,.20,8,0x205e93);
   for(let i=0;i<8;i++)b(0,.151,6.5+i,5.36,.024,.985,0x398abb);
   for(let [z,y] of [[10,2.53],[8.38,1.73]]){
     for(let s of [-1,1]){
       b(s*1.23,y*.5,z,.073,y,.088,0x31546e);
       b(s*1.23,y*.24,z,.115,y*.47,.135,0x1289b8);
       b(s*1.23,y-.042,z,.12,.15,.13,0x172e45);
       b(s*1.23,.21,z,.32,.12,.62,0x1c415d);
       for(let k of [-1,1])b(s*1.23,y/2,z+k*1.0,.013,Math.hypot(y-.2,2),.014,0x647881,-k*Math.atan2(2,y-.2)/rad);
     }
     // Rails are drawn separately so the occupied one can flex with the grip.
   }
 }
 for(let s of [-1,1]){
   for(let j=0;j<7;j++){
     b(s*8.7,.32,1+j*3,1.2,.64,2.8,j%2?0x20456a:0x307998);
     b(s*8.7,.66,1+j*3,1.18,.04,2.79,0x55b7bd);
   }
   for(let i=0;i<11;i++)b(s*10.75,4.18,-8+4*i,.1,3.45,.07,0x638aa0);
 }
 let arm=[];box(arm,[0,.4,0],[.17,.83,.18],0x193951);box(arm,[0,.89,0],[.19,.24,.18],0xcb8f6b);box(arm,[0,1.18,0],[.70,.59,.074],0x3aeac2);
 return [g,arm]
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
 shader(gl.VERTEX_SHADER,`attribute vec3 pos,normal,rgb;uniform float patch;uniform mat3 model,cam;uniform vec3 org,eye;uniform vec2 lens;varying vec3 color;
 ${finishVertex}
 void main(){vec3 v=org+model*pos;vec3 q=(v-eye)*cam;vec3 n=normalize(model*normal);if(dot(n,eye-v)<0.)n=-n;
 surface(v,n,rgb);
 float k=.84+.2*n.y-.11*n.x-.094*n.z;
 color=mix(rgb*k,vec3(.84,.92,.95),smoothstep(20.,45.,q.z)*.28);
 color=mix(color,rgb,patch);gl_Position=vec4(q.xy*lens,1.0012*q.z-.07004,q.z);}`);
 shader(gl.FRAGMENT_SHADER,finishFragment);
 gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('Graphics initialization failed');
 gl.useProgram(prog);createGrain(gl);gl.enable(gl.DEPTH_TEST);gl.clearColor(.73,.84,.88,1);
 let url=await fetch(new URL('./gym.bin',import.meta.url));if(!url.ok)throw Error('Could not load the scene. Reopen online once.');
 const rail=[],collar=[];rod(rail,2.40,.020,0xeec291);
 for(let s of [-1,1])box(collar,[s*.51,.103,16.35],[.22,.2,1.25],0xf19636);
 box(collar,[0,.104,17.01],[1.25,.2,.17],0xf19636);
 box(collar,[0,.031,15],[1,.03,1.2],0x247e85);
 const models=[...decode(await url.arrayBuffer()),...hall(0),hall(1)[0],hall(2)[0],rail,collar,
 surface([[0,.081],[.32,.087],[.8,.066],[1,.061],[1.10,.043],[1.14,.012],[1.145,0]],0xe7a677),
 surface([[-.08,.038],[0,.061],[.28,.063],[.69,.039],[.96,.029],[1.04,.032]],0xe6a576),
 surface([[-.15,0],[0,.034],[.56,.041],[.91,.033],[1,0]],0xe8a77a),contactPatch()].map(a=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return [b,a.length/9]});
 let detailed=true;
 const atts=['pos','normal','rgb'].map(n=>gl.getAttribLocation(prog,n)),un=Object.fromEntries(['model','cam','eye','org','finish','lens','patch'].map(n=>[n,gl.getUniformLocation(prog,n)]));
 function draw(i,o,m=I){gl.uniform1f(un.finish,detailed?(i===0?1:i===8||i===10||i===11?2:i===12?3:i===13?4:0):0);let [b,count]=models[i];gl.bindBuffer(gl.ARRAY_BUFFER,b);atts.forEach((a,k)=>{gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,36,12*k)});gl.uniform3fv(un.org,o);gl.uniformMatrix3fv(un.model,false,m.flat());gl.drawArrays(gl.TRIANGLES,0,count)}
 function limb(i,a,b){let z=sub(b,a),x=norm(cross(Math.abs(norm(z)[1])>.96?[0,0,1]:up,z));draw(i,a,[x,norm(cross(z,x)),z])}
 return function render(v,s,w,h,framing=1,quality='Auto'){
   let dpr=Math.min(present2D?1.6:2,devicePixelRatio||1,(present2D?1450:1750)/Math.max(w,h));
   detailed=quality!=='Low';
   if(quality==='Low')dpr=Math.min(dpr,1,900/Math.max(1,w,h));
   if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
   const {cam}=v,eye=v.viewEye||v.eye,lens=Math.min(h*.73,w*.72)*Math.max(.6,Math.min(1,framing||.8));
   const project=p=>{let q=cam.map(k=>dot(k,sub(p,eye)));return [w*.5+lens*q[0]/q[2],h*.5-lens*q[1]/q[2],q[2]]};
   gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform3fv(un.eye,eye);gl.uniformMatrix3fv(un.cam,false,cam.flat());gl.uniform2f(un.lens,lens*2/w,lens*2/h);
   draw([8,10,11][s.event],origin);
   if(s.event===0){
     draw(0,[0,0,18.55]);let wave=-2.72+2.5*v.signal;
     draw(9,[-3.6,1.49,21.71],[[cos(wave),-sin(wave),0],[sin(wave),cos(wave),0],[0,0,1]]);
     if(s.ro)draw(13,origin);
   }
   if(s.event===1){
     draw(12,[0,2.53-(s.low?0:v.flex),10]);
     draw(12,[0,1.73-(s.low?v.flex:0),8.38])
   }
   // Draw only at a modeled receiver and only while the hand or foot is close to it.
   gl.enable(gl.BLEND);gl.blendFunc(gl.ZERO,gl.SRC_COLOR);gl.depthMask(false);gl.uniform1f(un.patch,1);
   for(const {p:hand,target} of v.hands){
     if(s.event!==0||!target||Math.abs(target[2]-18.55)>.56)continue;
     const y=1.2246+.0526*(hand[2]-18.61);
     if(hand[1]-y>.095||Math.abs(hand[0])>.43)continue;
     draw(17,[hand[0],y+.002,hand[2]],[[.059,0,0],[0,1,0],[0,.0047,.092]])
   }
   for(const {toe} of v.limbs){
     const y=s.event===2?.115:s.event===1?.165:toe[2]>19.14?.118:.017;
     if(toe[1]<y-.035||toe[1]>y+.23||s.event===0&&toe[2]>15.79&&toe[2]<19.14)continue;
     draw(17,[toe[0],y+.003,toe[2]],[[.082,0,0],[0,1,0],[0,0,.15]])
   }
   gl.uniform1f(un.patch,0);gl.depthMask(true);gl.disable(gl.BLEND);
   const points=[];
   for(const {hip,knee,ankle,toe} of v.limbs){
     limb(14,hip,knee);limb(15,knee,ankle);limb(16,ankle,toe)
   }
   v.hands.forEach(({p,m,elbow,shoulder,closed,target},i)=>{
     const wrist=sub(p,mul(m[2],.061));
     // The optical standoff lifts the POV away from the hand mat. A physical
     // shoulder projected from that camera appears to float above the pad.
     // Re-root only the near sleeve. Keep the wrist and all targets in world space.
     const w=v.body.align||0;
     if(w){
        const side=i?1:-1;
        const socket=add(add(eye,mul(cam[0],side*.213)),add(mul(cam[1],-.211),mul(cam[2],-.07)));
        const joint=add(lerp(socket,wrist,.51),add(mul(cam[0],side*.054),mul(cam[1],-.04)));
        shoulder=lerp(shoulder,socket,w);
        elbow=lerp(elbow,joint,w);
     }
     limb(5,shoulder,elbow);limb(6+i,elbow,wrist);draw(1+i+(closed?2:0),p,m);
     const pt=project(target||p),tip=project(add(target||p,mul(m[2],.12)));
     pt.push(Math.atan2(tip[0]-pt[0],pt[1]-tip[1])/rad);
     points.push(pt);
   });
   if(present2D){
     if(display.width!==canvas.width||display.height!==canvas.height){display.width=canvas.width;display.height=canvas.height}
     present2D.drawImage(canvas,0,0)
   }
   return points;
 }
}
