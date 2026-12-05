'use strict';
const el = id => document.getElementById(id);
const form = el('qr-form');
const canvas = el('qr-image');
const result = el('qr-result');
const message = el('qr-status');
let svg = '';
let generated = '';
function makeUrl(value, tags) {
  const raw = value.trim();
  if (!raw || /[\u0000-\u0020\u007f]/.test(raw)) throw new Error('Enter a website address without spaces.');
  const explicitScheme = /^[a-z][a-z0-9+.-]*:/i.test(raw);
  const url = new URL(explicitScheme ? raw : 'https://' + raw);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || !url.hostname.includes('.')) {
    throw new Error('Enter an HTTP or HTTPS website address without a username or password.');
  }
  for (const [key, val] of Object.entries(tags)) {
    if (val.trim()) url.searchParams.set(key, val.trim());
  }
  if (new TextEncoder().encode(url.href).length > 1024) throw new Error('This link is too long. Try a shorter website address or campaign name.');
  return url.href;
}
form.addEventListener('submit', event => {
  event.preventDefault();
  result.hidden = true;
  try {
    generated = makeUrl(el('destination').value, {
      utm_source: el('source').value, utm_medium: el('medium').value, utm_campaign: el('campaign').value
    });
    const qr = qrcode(0, 'M');
    qr.addData(generated);
    qr.make();
    const n = qr.getModuleCount();
    const size = n + 8;
    const scale = Math.ceil(1024 / size);
    canvas.width = size * scale;
    canvas.height = size * scale;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#000';
    const path = [];
    for (let row = 0; row < n; row++) for (let col = 0; col < n; col++) {
      if (!qr.isDark(row, col)) continue;
      ctx.fillRect((col + 4) * scale, (row + 4) * scale, scale, scale);
      path.push(`M${col+4} ${row+4}h1v1h-1z`);
    }
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${size}v${size}H0z"/><path fill="#000" d="${path.join('')}"/></svg>`;
    el('qr-link').value = generated;
    result.hidden = false;
    message.textContent = 'QR code ready.';
  } catch (error) {
    message.textContent = error instanceof TypeError ? 'Enter a valid website address, such as example.com.' : error instanceof Error ? error.message : 'Could not create the code. Try a shorter website address.';
  }
});
function download(blob, name) {
  if (!blob) { message.textContent = 'Download failed. Try the other format.'; return; }
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
el('png').addEventListener('click', () => canvas.toBlob(blob => download(blob, 'fgs-qr-code.png'), 'image/png'));
el('svg').addEventListener('click', () => download(new Blob([svg], {type:'image/svg+xml'}), 'fgs-qr-code.svg'));
el('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(generated); message.textContent = 'Link copied.'; }
  catch { el('qr-link').focus(); el('qr-link').select(); message.textContent = 'Link selected. Copy it from the field.'; }
});

const trackedCode = new URLSearchParams(location.search).get('tracked');
if (trackedCode && /^[a-f0-9]{16}$/.test(trackedCode)) {
  el('destination').value = 'https://www.fernandezgrowthsystems.com/r/' + trackedCode;
  form.requestSubmit();
}
