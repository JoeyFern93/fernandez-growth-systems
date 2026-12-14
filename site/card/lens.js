import {Controller} from './lib/tracker.js';
import {PerspectiveCamera, WebGLRenderer, Scene, Group, Matrix4, HemisphereLight, DirectionalLight} from './lib/drawing.js';
import {makeFern} from './fern.js';

const video = document.querySelector('video');
const feed = document.querySelector('#feed');
const output = document.querySelector('#fern');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let stopped = false;
let renderer, tracker, frame, callback, timer, scene;

function fail() { if (!stopped) callback?.('error'); }
window.addEventListener('unhandledrejection', fail);
window.addEventListener('error', fail);
output.addEventListener('webglcontextlost', fail);
video.addEventListener('error', fail);

window.stopLens = () => {
  if (stopped) return;
  stopped = true;
  clearInterval(timer);
  cancelAnimationFrame(frame);
  video.pause();
  video.srcObject = null;
  tracker?.stopProcessVideo();
  tracker?.worker.terminate();
  scene?.traverse(node => {
    node.geometry?.dispose();
    node.material?.dispose();
  });
  renderer?.dispose();
  renderer?.forceContextLoss();
};

// One fixed center crop feeds both recognition and display, even after rotation.
function copyCamera(context) {
  const {videoWidth:w,videoHeight:h} = video;
  if (!w || !h || video.readyState < 2) return;
  const scale = Math.max(feed.width/w, feed.height/h);
  const sw = feed.width/scale, sh = feed.height/scale;
  context.drawImage(video,(w-sw)/2,(h-sh)/2,sw,sh,0,0,feed.width,feed.height);
}

window.startLens = async (stream, update) => {
  callback = update;
  video.muted = true;
  video.srcObject = stream;
  const [model] = await Promise.all([
    fetch('./coast.mind').then(r => { if (!r.ok) throw Error('Target unavailable'); return r.arrayBuffer(); }),
    video.play()
  ]);
  if (stopped) return;
  const context = feed.getContext('2d',{alpha:false});
  copyCamera(context);
  renderer = new WebGLRenderer({canvas:output, alpha:true, antialias:true, powerPreference:'low-power'});
  renderer.setSize(feed.width*1.5, feed.height*1.5, false);
  scene = new Scene();
  const camera = new PerspectiveCamera();
  const sun = new DirectionalLight(0xfff6da,2.1);
  sun.position.set(-1,3,3);
  scene.add(sun,new HemisphereLight(0xffffff,0x84aa88,2));
  const anchor = new Group();
  anchor.visible = false;
  anchor.matrixAutoUpdate = false;
  const fern = makeFern();
  anchor.add(fern.root);
  scene.add(anchor);

  let birth, centered, shown = false, lastFrame = performance.now();
  function onUpdate({type,worldMatrix}) {
    if (stopped) return;
    lastFrame = performance.now();
    if (type !== 'updateMatrix') return;
    if (!worldMatrix || !worldMatrix.every(Number.isFinite)) {
      if (anchor.visible) {
        anchor.visible = false;
        renderer.clear();
        update('lost');
      }
      return;
    }
    anchor.matrix.fromArray(worldMatrix).multiply(centered);
    anchor.matrixWorldNeedsUpdate = true;
    if (!anchor.visible) {
      anchor.visible = true;
      birth = lastFrame;
      if (motion.matches) shown = true;
      if (shown) update('found');
      else update('growing');
    }
  }
  tracker = new Controller({inputWidth:feed.width, inputHeight:feed.height, maxTrack:1,
    warmupTolerance:1, missTolerance:4, filterMinCF:.001, filterBeta:45, onUpdate});
  tracker.worker.addEventListener('error',fail);
  const {dimensions} = tracker.addImageTargetsFromBuffer(model);
  const [width,height] = dimensions[0];
  centered = new Matrix4().makeScale(width,width,width).setPosition(width/2,height/2,0);
  camera.projectionMatrix.fromArray(tracker.getProjectionMatrix());
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  tracker.dummyRun(feed);
  update('searching');
  function render(now) {
    if (stopped) return;
    copyCamera(context);
    if (anchor.visible) {
      const progress = shown || motion.matches ? 1 : Math.min(1,Math.max(0,(now-birth)/1450));
      fern.grow(progress);
      renderer.render(scene,camera);
      if (progress === 1 && !shown) {
        shown = true;
        update('found');
      }
    }
    frame = requestAnimationFrame(render);
  }
  render(performance.now());
  tracker.processVideo(feed);
  timer = setInterval(() => { if (performance.now()-lastFrame > 9000) fail(); },1500);
};
