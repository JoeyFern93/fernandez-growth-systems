// Axes in the target plane are pixels from its lower left corner. Positive Z
// grows out of the paper. The root lies on the JF leaf in the circular mark.
const { sin, cos, PI, min, max } = Math;
const ease = t => {
  const v = min(1, max(0, t));
  return v * v * (3 - 2 * v);
};
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const add = (a, b, f = 1) => a.map((v, i) => v + b[i] * f);
const cross = ([a,b,c],[x,y,z]) => [b*z-c*y,c*x-a*z,a*y-b*x];
const unit = v => v.map(c => c / (Math.hypot(...v) || 1));
const lime = [0.85,0.99,0.46], dark = [0.08,0.42,0.22], sun = [1,0.81,0.29];

function geometry(time) {
  const vertices = [];
  function triangle(a,b,c,color) {
    const normal = unit(cross(add(b,a,-1),add(c,a,-1)));
    const light = .76 + .24 * Math.abs(normal[2] * .82 - normal[0] * .28 + normal[1] * .5);
    const rgb = color.map(v => min(1, v * light));
    vertices.push(...a,...rgb,...b,...rgb,...c,...rgb);
  }
  function strip(a,b,c,d,color) {
    triangle(a,b,c,color);
    triangle(b,c,d,color);
  }
  // As the curved stem rises, the tip curls forward and each leaflet
  // rotates away from the axis. Each pinna has a folded spine and two faces.
  const reach = ease(time * 1.25);
  function axis(t) {
    const bend = 1 - ease((reach - t) * 3.5);
    const u = t * PI;
    return [132 + 512*t - 42*bend*t, 457 + 78*sin(u*.92) - 42*t + 22*bend*t,
      3 + 162*t + 44*sin(u) + 65*bend*t];
  }
  for (let i = 0; i < 42 && i/42 < reach; i++) {
    const t = i/42, q = min(reach,(i+1)/42);
    function ring(t,j) {
      const a = j * PI/3, r = 6.5 - t*4.3;
      return add(axis(t),[-sin(a)*.32, cos(a), sin(a)],r);
    }
    for (let j=0;j<6;j++) strip(ring(t,j),ring(t,j+1),ring(q,j),ring(q,j+1),j<3?sun:lime);
  }
  for (let i=0;i<24;i++) {
    const t=.07 + i*.039;
    const open = ease((time - t*.72) * 3.9);
    if (open <= 0 || t > reach) continue;
    const side = i%2 ? 1 : -1;
    const a = axis(t);
    const size = (1-.73*t) * (.22+.78*open);
    const base = mix(dark,lime,.22 + .63*t + .12*sin(i*8));
    const blade = mix(base, sun, i%5===2 ? .48 : .08);
    const span = (153+21*sin(i*5))*size;
    function leaf(u,edge) {
      const wave = sin(PI*u);
      const w = edge * wave * (24 + 12*t) * size;
      const d = u * span;
      return add(a,[
        d*(.75-.35*open+.3*t) + w + wave*9,
        side*(d*.82*open + wave*14 - w*.28) + d*(.37 - .52*t),
        d*(.91-.68*open) + 17*wave - Math.abs(w)*.53 + 6*edge*wave
      ]);
    }
    for (let j=0; j<6; j++) {
      const u=j/6,v=(j+1)/6;
      for(const edge of [-1,1]) {
        const color = edge === side ? mix(blade,lime,.34) : mix(blade,dark,.38);
        strip(leaf(u,0),leaf(u,edge),leaf(v,0),leaf(v,edge),color);
      }
    }
  }
  return new Float32Array(vertices);
}

export function createFern(canvas) {
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
  if (!gl) throw Error('WebGL 2 unavailable');
  const program=gl.createProgram();
  function shader(type, source) {
    const s=gl.createShader(type);
    gl.shaderSource(s,source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error('Shader error');
    gl.attachShader(program,s);
    gl.deleteShader(s);
  }
  shader(gl.VERTEX_SHADER,`#version 300 es
    layout(location=0) in vec3 vertex;
    layout(location=1) in vec3 pigment;
    uniform mat4 projection;
    uniform mat4 pose;
    out vec3 color;
    void main(){gl_Position=projection*pose*vec4(vertex,1.0);color=pigment;}`);
  shader(gl.FRAGMENT_SHADER,`#version 300 es
    precision mediump float;
    in vec3 color;
    out vec4 fragment;
    void main(){fragment=vec4(color,1.0);}`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error('Program error');
  gl.useProgram(program);
  const view=gl.getUniformLocation(program,'pose');
  const lens=gl.getUniformLocation(program,'projection');
  gl.enable(gl.DEPTH_TEST);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  for(let i=0;i<2;i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,12*i);
  }
  let count=0, last=-1;
  return {
    draw(projection, pose, time) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (!pose) return;
      const progress=min(1,max(0,time));
      if (last!==progress) {
        const mesh=geometry(progress);
        count=mesh.length/6;
        gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.DYNAMIC_DRAW);
        last=progress;
      }
      gl.uniformMatrix4fv(view,false,pose);
      gl.uniformMatrix4fv(lens,false,projection);
      gl.drawArrays(gl.TRIANGLES,0,count);
    }
  };
}
