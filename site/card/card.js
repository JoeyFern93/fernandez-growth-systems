(() => {
  'use strict';
  const select = s => document.querySelector(s);
  const buttons = [...document.querySelectorAll('.choices button')];
  function choose(chosen) {
    for (const b of buttons) {
      const active = b === chosen;
      b.setAttribute('aria-pressed', String(active));
      document.getElementById(b.getAttribute('aria-controls')).hidden = !active;
    }
  }
  buttons.forEach(b => b.addEventListener('click', () => choose(b)));
  choose(buttons[0]);
  select('.choices').hidden = false;

  const start = select('#start');
  const camera = select('#active');
  const cue = select('#cue');
  const invite = select('#invite');
  const plain = select('#plain');
  const notice = select('#notice');
  const examples = select('.examples');
  let session;
  const supported = window.isSecureContext && navigator.mediaDevices?.getUserMedia &&
    window.WebGL2RenderingContext;
  function release(stream) {
    stream?.getTracks().forEach(track => track.stop());
  }
  function end() {
    if (!session) return;
    const expired = session;
    session = null;
    clearTimeout(expired.timeout);
    clearTimeout(expired.helper);
    release(expired.stream);
    try { expired.frame?.contentWindow?.closeLens?.(); }
    finally { expired.frame?.remove(); }
  }
  function show(mode, message = '', focus = true) {
    if (mode !== 'active') end();
    document.body.dataset.mode = mode;
    document.body.classList.remove('recognized');
    invite.hidden = mode !== 'invite';
    camera.hidden = mode !== 'active';
    plain.hidden = mode !== 'plain';
    notice.textContent = message;
    if (focus) {
      const next = mode === 'plain' ? examples : mode === 'active' ? select('.close') : start;
      next.focus({preventScroll: true});
      window.scrollTo(0,0);
    }
  }
  const noCamera = 'You can explore every example here without a camera.';
  const help = 'Fit all four corners of the QR side in the frame. Hold still.';
  const failure = 'WebAR couldn’t start here. All examples are below.';
  function without() { show('plain', 'Viewing without camera.'); }
  function setRoute() {
    if (location.hash === '#examples') without();
    else show(supported ? 'invite' : 'plain', supported ? '' : noCamera, false);
    select('#offer').hidden = !supported;
  }
  function optOut(e) {
    e.preventDefault();
    history.replaceState(null, '', '#examples');
    without();
  }
  document.querySelectorAll('.without').forEach(a => a.addEventListener('click',optOut));
  select('#offer').addEventListener('click', () => {
    history.replaceState(null, '', location.pathname);
    show('invite');
  });
  select('.close').addEventListener('click', optOut);
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && session) optOut(e);
  });
  function pause() {
    if (session) show('plain', 'Camera off. Continue with the examples below.', false);
  }
  window.addEventListener('pagehide', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  document.querySelectorAll('header a').forEach(a => a.addEventListener('click',pause));
  window.addEventListener('hashchange', setRoute);

  start.addEventListener('click', async () => {
    if (session || document.hidden) return;
    // Some browsers expose the WebGL2 interface with rendering disabled.
    // Check that first, while still inside the explicit user gesture.
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) {
      select('#offer').hidden = true;
      show('plain', '3D is unavailable here. Explore the same examples below.');
      return;
    }
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const run = {};
    session = run;
    show('active');
    cue.textContent = 'Allow the camera to recognize your card.';
    const fail = (message = failure) => {
      if (session === run) show('plain', message);
    };
    function update(state) {
      if (session !== run) return;
      clearTimeout(run.timeout);
      clearTimeout(run.helper);
      document.body.classList.toggle('recognized', state === 'found');
      if (state === 'found') {
        const story = 'Find the problem → Build the fix → Check that it works.';
        const announce = () => { if (session === run) cue.textContent = story; };
        if (run.seen || matchMedia('(prefers-reduced-motion: reduce)').matches) announce();
        else {
          cue.textContent = 'Card found. Pick a problem below.';
          run.helper = setTimeout(announce, 1850);
        }
        run.seen = true;
        return;
      }
      cue.textContent = state === 'lost'
        ? 'Card lost. Show the whole QR side and tilt away from glare.'
        : help;
      run.helper = setTimeout(() => {
        if (session === run) cue.textContent = 'Move closer. Keep the fern and lettering in even light.';
      }, 7500);
    }
    try {
      run.timeout = setTimeout(() => fail('Camera permission is still pending. You can keep reading.'), 45000);
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 960 } }
      });
      if (session !== run || document.hidden) {
        release(stream);
        if (session === run) pause();
        return;
      }
      run.stream = stream;
      stream.getVideoTracks()[0].addEventListener('ended', () => fail('Camera disconnected. Continue below.'));
      clearTimeout(run.timeout);
      run.timeout = setTimeout(() => fail('WebAR took too long to load. Continue below.'), 25000);
      cue.textContent = 'Loading the card scanner…';
      const frame = document.createElement('iframe');
      run.frame = frame;
      frame.title = 'Live view of your card';
      frame.tabIndex = -1;
      frame.src = './camera.html';
      frame.addEventListener('load', async () => {
        if (session !== run) return;
        try {
          await frame.contentWindow.openLens(stream, update, fail);
        } catch { fail(); }
      }, {once:true});
      select('#frame').append(frame);
    } catch (e) {
      fail(e.name === 'NotAllowedError' ?
        'Camera access wasn’t granted. All examples are available below.' : failure);
    }
  });
  setRoute();
})();
