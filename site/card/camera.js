// This short-lived, same-origin frame owns all WebGL and worker resources.
// The parent owns the MediaStream so it can close it even during initialization.
import { createFern } from './fern.js';

const video = document.querySelector('video');
const canvas = document.querySelector('#fern');
const width = 640, height = 480;
const sample = document.createElement('canvas');
sample.width = width;
sample.height = height;
const ctx = sample.getContext('2d', { alpha: false });
let controller, raf, heartbeat, closed = false;

function stop() {
  if (closed) return;
  closed = true;
  clearInterval(heartbeat);
  cancelAnimationFrame(raf);
  video.pause();
  video.srcObject = null;
  controller?.dispose();
}
window.addEventListener('pagehide', stop);
window.closeLens = stop;

window.openLens = async (stream, update, fail) => {
  const failed = () => { if (!closed) fail(); };
  window.addEventListener('unhandledrejection', failed);
  window.addEventListener('error', failed);
  document.addEventListener('webglcontextlost', failed, true);
  video.addEventListener('error', failed);
  video.srcObject = stream;

  const fern = createFern(canvas);
  const target = fetch('./fern.mind').then(response => {
    if (!response.ok) throw Error('Card data unavailable');
    return response.arrayBuffer();
  });
  const [{ Controller }, bytes] = await Promise.all([
    import('./vendor/mindar-1.2.5.js'), target, video.play()
  ]);
  if (closed) return;

  let pose = null, first = 0, lastFrame = performance.now();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  controller = new Controller({
    inputWidth: width, inputHeight: height, maxTrack: 1,
    warmupTolerance: 1, missTolerance: 3, filterMinCF: 0.001, filterBeta: 10,
    onUpdate(event) {
      if (closed) return;
      lastFrame = performance.now();
      if (event.type !== 'updateMatrix') return;
      const next = event.worldMatrix;
      if (next && !pose) {
        if (!first) first = lastFrame;
        update('found');
      } else if (!next && pose) update('lost');
      pose = next;
    }
  });
  controller.worker.addEventListener('error', failed);
  const { dimensions } = controller.addImageTargetsFromBuffer(bytes);
  if (dimensions.length !== 1 || dimensions[0][0] !== 532 || dimensions[0][1] !== 560) {
    throw Error('Unexpected card target');
  }
  const projection = new Float32Array(controller.getProjectionMatrix());

  function render(time) {
    if (closed) return;
    // Take a centered 4:3 crop. Both visible layers use object-fit:cover.
    // The crop is recomputed on every frame, including after rotation.
    const vw = video.videoWidth, vh = video.videoHeight;
    if (vw && vh && video.readyState >= 2) {
      const k = Math.min(vw / width, vh / height);
      const w = width * k, h = height * k;
      ctx.drawImage(video, (vw - w) / 2, (vh - h) / 2, w, h, 0, 0, width, height);
    }
    fern.draw(projection, pose, reduced.matches ? 1 : (time - first) / 1850);
    raf = requestAnimationFrame(render);
  }
  render(performance.now());
  controller.dummyRun(sample);
  if (closed) return;
  update('seeking');
  lastFrame = performance.now();
  heartbeat = setInterval(() => {
    if (performance.now() - lastFrame > 9000) failed();
  }, 1000);
  controller.processVideo(sample);
};
