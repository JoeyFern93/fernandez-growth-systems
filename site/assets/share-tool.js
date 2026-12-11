(() => {
  'use strict';
  const triggers = document.querySelectorAll('[data-share-tool]');
  if (!triggers.length || !/^https?:$/.test(location.protocol)) return;

  // Only encode a fixed public entry point. Never include an invite, the current
  // review path, tracking parameters, a project, or a URL entered in the editor.
  const {shareTool: name, toolPath: path} = triggers[0].dataset;
  const home = new URL(path, location.origin);
  let address = home.href;
  function lessonLink(){
    const current = triggers[0].dataset.lesson;
    const id = current && /^\d+$/.test(current) ? '#'+current : '';
    address=home.href+id;
    link.href=link.textContent=address;
    canvas.hidden=true;
  }
  const dialog = document.createElement('dialog');
  dialog.className = 'fgs-qr-dialog';
  dialog.setAttribute('aria-labelledby', 'fgs-qr-title');
  dialog.setAttribute('data-tool-install-ui', '');
  dialog.innerHTML = `
    <h2 id="fgs-qr-title"></h2>
    <p>Scan with another device to open this tool.</p>
    <canvas role="img" hidden></canvas>
    <a></a>
    <div><button type="button" class="fgs-copy">Copy link</button>
      <button type="button" class="fgs-done" autofocus>Close</button></div>
    <span role="status"></span>`;
  dialog.querySelector('h2').textContent = name;
  const link = dialog.querySelector('a');
  link.href = link.textContent = address;
  const status = dialog.querySelector('[role=status]');
  const canvas = dialog.querySelector('canvas');
  canvas.setAttribute('aria-label', 'QR code for ' + name);
  document.body.append(dialog);

  function draw() {
    lessonLink();
    if (!canvas.hidden) return;
    const code = window.qrcode(0, 'M');
    code.addData(address);
    code.make();
    const n = code.getModuleCount();
    const scale = 16;
    canvas.width = canvas.height = (n + 8) * scale;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, n + 8, n + 8);
    ctx.fillStyle = '#091d15';
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (code.isDark(y, x)) ctx.fillRect(x + 4, y + 4, 1, 1);
      }
    }
    canvas.hidden = false;
  }
  dialog.querySelector('.fgs-copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(address);
      status.textContent = 'Link copied.';
    } catch {
      const selection = getSelection();
      selection.selectAllChildren(link);
      status.textContent = 'Copy the selected link.';
    }
  };
  dialog.querySelector('.fgs-done').onclick = () => dialog.close();
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener('keydown', e => e.stopPropagation());
  for (const trigger of triggers) {
    const label = 'Show QR code for ' + name;
    trigger.setAttribute('aria-label', label);
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.title = label;
    trigger.insertAdjacentHTML('afterbegin', `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
      <path d="M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM14 13v4h3v4m4-8v2m-1 5h1m-8 1h.05"/></svg>`);
    trigger.hidden = false;
    trigger.addEventListener('click', () => {
      status.textContent = '';
      try { draw(); } catch { status.textContent = 'QR code unavailable. Use the link instead.'; }
      dialog.showModal();
      trigger.dispatchEvent(new Event('toolshareopen'));
      dialog.addEventListener('close', () => {
        trigger.dispatchEvent(new Event('toolshareclose'));
        trigger.focus({preventScroll:true});
      }, {once:true});
    });
  }
})();
