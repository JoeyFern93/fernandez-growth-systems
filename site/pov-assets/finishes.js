// Static details use the gym's existing geometry buffer. No extra draw calls.
export function gymInterior(box, girder){
 for(let row=0;row<3;row++){
   const y=.27+.31*row,z=27.2+.62*row;
   box(0,y,z,12.6,.16,.53,row===0?0x455968:0x526575);
   for(const x of [-5.1,-2.55,0,2.55,5.1]){
      box(x,y+.12,z,2.44,.10,.40,0xc5986a);
      box(x,y*.5,z,.10,y,.34,0x35495b);
   }
 }
 for(let z=-5;z<=27;z+=8){
   box(0,6.08,z,21.7,.085,.13,0x526675);
   for(let x=-9;x<10;x+=3){
      girder(x,6.37,z,1.62,.068,.10,0x637887,.39);
      girder(x+1.5,6.37,z,1.62,.068,.10,0x637887,-.39);
   }
 }
}

// A small repeatable, mipmapped texture keeps grain from sparkling at a distance.
export function createGrain(gl){
 const size=128,data=new Uint8Array(size*size*4);let state=19341;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   state=(Math.imul(state,1664525)+1013904223)>>>0;
   const noise=state>>>24,i=4*(x+size*y);
   data[i]=70+noise*.38+((x+y)%4<2?32:0);
   data[i+1]=92+noise*.32+16*Math.sin(2*Math.PI*(x/16+Math.sin(y*Math.PI/64)*.31));
   data[i+2]=115+32*Math.sin(x*2*Math.PI/32+Math.sin(y*Math.PI/64)*.65)+noise*.14;
   data[i+3]=255;
 }
 const texture=gl.createTexture();
 gl.bindTexture(gl.TEXTURE_2D,texture);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,size,size,0,gl.RGBA,gl.UNSIGNED_BYTE,data);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.generateMipmap(gl.TEXTURE_2D);
}

export const finishVertex=`
 varying mediump vec2 grainUV;
 varying mediump float surfaceKind;
 uniform float finish;
 void surface(vec3 world, vec3 facing, vec3 rgb){
   grainUV=world.xz;
   if(finish==4.0 && world.z<15.7 && facing.y>.78){
      surfaceKind=5.0;
      grainUV=world.xz-vec2(0.,15.);
   }else if(finish==1.0 && rgb.r>1.18*rgb.b && world.y>.91){
      surfaceKind=1.0;
      grainUV=(abs(facing.y)>.60?world.xz:vec2(world.x+world.z,world.y))*2.4;
   }else if(finish==2.0 && world.y<.002 && facing.y>.80){
      surfaceKind=2.0;
   }else if(finish==2.0 && world.y<.22 && facing.y>.78 && rgb.b>rgb.r*1.38){
      surfaceKind=3.0;
   }else if(finish==3.0){
      surfaceKind=4.0;
      grainUV=vec2(world.y+world.z,world.x)*1.65;
   }else surfaceKind=0.0;
 }`;
export const finishFragment=`precision mediump float;
 varying vec3 color;
 varying mediump vec2 grainUV;
 varying mediump float surfaceKind;
 uniform sampler2D grain;
 void main(){
   vec3 c=color;
   if(surfaceKind>.5){
     vec3 g=texture2D(grain,grainUV).rgb;
     if(surfaceKind<1.5)c*=.86+.29*g.g;
     else if(surfaceKind<2.5){
        float row=floor(grainUV.x*3.2),joint=fract(grainUV.y*.43+fract(row*.38197));
        float groove=1.-smoothstep(0.,.020,min(joint,1.-joint));
        c*=.82+.21*g.b+.085*fract(row*.618)-.085*groove;
     }else if(surfaceKind<3.5)c*=.87+.24*g.r;
     else if(surfaceKind<4.5)c*=.76+.42*g.b;
     else {
        vec2 edges=vec2(.50,.60)-abs(grainUV);
        float seam=min(edges.x,edges.y);
        float along=edges.x<edges.y?grainUV.y:grainUV.x;
        float stitch=(1.-smoothstep(.001,.003,abs(seam-.04)))*smoothstep(.25,.52,fract(48.*along));
        vec2 wear=vec2((abs(grainUV.x)-.16)*6.4,grainUV.y*4.5);
        float chalk=max(0.,1.-dot(wear,wear))*smoothstep(.32,.70,g.r);
        c=mix(c*(.67+.6*g.r),vec3(.85,.94,.91),chalk*.30+stitch*.6);
        c=mix(vec3(.05,.23,.27),c,smoothstep(.02,.026,seam));
        c=mix(c,vec3(.63,.90,.81),1.-smoothstep(.003,.006,abs(seam-.026)));
     }
   }
   gl_FragColor=vec4(c,1.);
 }`;

// Soft contact patch. Multiply the existing surface colour, fading to white at its edge.
export function contactPatch(){
 const vertices=[];
 for(let i=0;i<20;i++){
   vertices.push(0,0,0,0,1,0,.71,.71,.71);
   for(const a of [i,i+1]){const t=a*Math.PI/10;vertices.push(Math.cos(t),0,Math.sin(t),0,1,0,1,1,1)}
 }
 return vertices
}
