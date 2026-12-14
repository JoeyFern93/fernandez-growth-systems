import {
  Group, Vector3, Mesh, MeshLambertMaterial, MeshBasicMaterial,
  CatmullRomCurve3, TubeGeometry, BufferGeometry, Float32BufferAttribute, DoubleSide
} from './lib/drawing.js';

// Units are card widths. Origin is the center of the trimmed QR side.
const v = (x,y,z) => new Vector3(x,y,z);
const clamp = x => Math.min(1,Math.max(0,x));
const ease = x => 1 - (1-clamp(x)) ** 3;

// Curved, folded blades with two facets down the midrib. No textures or audio.
function blade(length, width, tint, side) {
  const positions = [], indices = [];
  for (let row=0;row<=16;row++) {
    const u = row/16;
    const radius = width * Math.sin(Math.PI*u)**.7 * (1.15-.45*u);
    const spine = side*length*(.21*u*u-.13*u);
    for (let col=-1; col<=1; col++) {
      const r = col*radius*(row%2 ? 1 : .81);
      positions.push(length*u,spine+r,
        length*(.19*Math.sin(3.3*u)-.095*u*u) - Math.abs(r)*.46 + r*(u-.4)*side);
    }
    if (row) {
      const i = 3*(row-1);
      indices.push(i,i+3,i+1, i+1,i+3,i+4, i+1,i+4,i+2, i+2,i+4,i+5);
    }
  }
  const shape = new BufferGeometry();
  shape.setAttribute('position', new Float32BufferAttribute(positions,3));
  shape.setIndex(indices);
  shape.computeVertexNormals();
  return new Mesh(shape,tint);
}

export function makeFern() {
  const root = new Group();
  const curve = new CatmullRomCurve3([
    v(-.399,.187,.003),v(-.369,.263,.064),v(-.28,.333,.132),
    v(-.106,.361,.199),v(.088,.355,.212),v(.239,.396,.173),v(.295,.427,.146)
  ]);
  const rings = 80, sides = 7;
  const stem = new TubeGeometry(curve,rings,.0048,sides,false);
  root.add(new Mesh(stem,new MeshBasicMaterial({color:0xffd679})));
  const colors = [0x58b76c,0x91d850,0xd3ed66,0x37ac80,0x76d8a0,0xc1ef8b]
    .map(color => new MeshLambertMaterial({color,side:DoubleSide,flatShading:true}));
  const leaves = [];
  for (let i=0; i<14; i++) {
    for (const side of [-1,1]) {
      const t = (i+1+(side>0 ? .32 : 0))/15.5;
      const length = (.154-.081*t) * (1-.48*t**4) * (.95+Math.sin(i*15)*.06);
      const mesh = blade(length, .19*length, colors[(side>0?0:3)+(i<6?0:i<11?1:2)],side);
      const tangent = curve.getTangentAt(t);
      const angle = Math.atan2(tangent.y,tangent.x);
      mesh.position.copy(curve.getPointAt(t));
      mesh.rotation.order = 'ZYX';
      root.add(mesh);
      leaves.push({mesh,angle,t,side});
    }
  }
  return {
    root,
    grow(progress) {
      stem.setDrawRange(0, Math.ceil(rings*ease(progress*.96))*sides*6);
      for (const {mesh,t,angle,side} of leaves) {
        const open = ease((progress-.55*t-.035)/.39);
        mesh.scale.set(open,open*open,open);
        mesh.rotation.z = angle + side*(.24+(.96-.56*t)*open);
        mesh.rotation.y = (.97-open)*1.25 + side*.23;
        mesh.rotation.x = side*(1.45-1.19*open);
      }
    }
  };
}
