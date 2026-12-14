const $ = selector => document.querySelector(selector);
// The paper proof and release card share the same QR-masked tracking model.
const proof = new Image(1008, 576);
proof.alt = '';
proof.src = location.hostname.endsWith('.pages.dev') ? 'back-preview.png' : 'back.png';
$('.print').append(proof);
const page = document.body;
const guide = $('#guide');
const reader = $('#reader');
const close = $('#close');
const topics = $('.topics');
const notice = $('.notice');
const caption = $('#caption');
const story = 'Find the problem → Build the fix → Check that it works.';
const supported = window.isSecureContext && !!navigator.mediaDevices?.getUserMedia;
const unsupported = 'WebAR needs a camera and a secure browser. You can explore every example here.';
let session;

function pick(button) {
  $('.examples').scrollTop = 0;
  for (const item of topics.children) {
    const selected = item === button;
    item.setAttribute('aria-pressed', String(selected));
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  }
}
topics.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) pick(button);
});
pick(topics.firstElementChild);
topics.hidden = false;

function dispose() {
  const old = session;
  session = null;
  if (!old) return;
  clearTimeout(old.timeout);
  clearTimeout(old.tip);
  old.stream?.getTracks().forEach(track => track.stop());
  old.frame?.contentWindow?.stopLens?.();
  old.frame?.remove();
  delete page.dataset.tracking;
  caption.textContent = '';
}

function show(mode, message = '') {
  if (mode !== 'live') dispose();
  page.dataset.mode = mode;
  guide.hidden = mode !== 'guide';
  reader.hidden = mode !== 'read';
  $('.live-controls').hidden = close.hidden = mode !== 'live';
  notice.textContent = message;
  $('#opt').hidden = !supported;
}

function read(message = '') {
  show('read',message);
  history.replaceState(null, '', '#examples');
  $('#question').focus({preventScroll:true});
  window.scrollTo(0,0);
}

function offer() {
  show('guide');
  history.replaceState(null, '', location.pathname);
  $('#start').focus({preventScroll:true});
  window.scrollTo(0,0);
}

$('#skip').onclick = $('#stop').onclick = () => read();
$('#opt').onclick = offer;
close.onclick = () => read('Camera off. Continue with any example.');
document.addEventListener('keydown', e => {
  if (session && e.key === 'Escape') close.click();
});

function pause() {
  if (session) read('Camera off. Continue below or choose View in AR to start again.');
}
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
window.addEventListener('pagehide', pause);
document.addEventListener('freeze', pause);
document.querySelectorAll('header a').forEach(link => link.addEventListener('click', pause));

$('#start').onclick = async () => {
  if (session || document.hidden) return;
  const current = {};
  session = current;
  show('live');
  close.focus({preventScroll:true});
  window.scrollTo(0,0);
  const active = () => current === session;
  const fail = () => {
    if (active()) read('WebAR couldn’t start. The camera is off. Explore the same examples below.');
  };
  const update = state => {
    if (!active()) return;
    if (state === 'error') return fail();
    clearTimeout(current.timeout);
    clearTimeout(current.tip);
    page.dataset.tracking = state;
    if (state === 'growing') caption.textContent = 'Card found. Hold steady.';
    if (state === 'found') caption.textContent = story;
    if (state === 'lost') caption.textContent = 'Card lost. Center the QR side again and tilt away from glare.';
    if (state === 'searching') {
      caption.textContent = 'Fit the whole QR side inside the frame. Hold still.';
      current.tip = setTimeout(() => {
        if (active()) caption.textContent = 'Move closer in even light, or choose View without camera.';
      }, 7000);
    }
  };

  let granted = false;
  try {
    caption.textContent = 'Allow the camera to recognize your card.';
    const stream = await navigator.mediaDevices.getUserMedia({
      audio:false, video:{facingMode:{ideal:'environment'}, width:{ideal:1280}, height:{ideal:960}}
    });
    // A permission dialog can resolve after the user has left or switched modes.
    if (!active() || document.hidden) {
      stream.getTracks().forEach(track => track.stop());
      if (active()) pause();
      return;
    }
    granted = true;
    current.stream = stream;
    stream.getVideoTracks()[0].addEventListener('ended',fail,{once:true});
    caption.textContent = 'Preparing the card reader…';
    current.timeout = setTimeout(fail, 25000);
    // The short-lived same-origin frame owns the worker, WebGL contexts and model.
    const frame = current.frame = document.createElement('iframe');
    frame.title = 'Live view of the business card';
    frame.tabIndex = -1;
    frame.setAttribute('aria-hidden','true');
    frame.onload = async () => {
      if (!active()) return;
      try { await frame.contentWindow.startLens(stream, update); }
      catch { fail(); }
    };
    frame.onerror = fail;
    frame.src = 'lens.html';
    $('#lens').append(frame);
  } catch (error) {
    if (!active()) return;
    if (!granted && ['NotAllowedError','SecurityError'].includes(error.name))
      read('Camera access is off. You can explore every example without it.');
    else fail();
  }
};

if (!supported) show('read',unsupported);
else show(location.hash === '#examples' ? 'read' : 'guide');
