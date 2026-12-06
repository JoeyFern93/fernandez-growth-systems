'use strict';
const el = id => document.getElementById(id);
const form = el('qr-form');
const canvas = el('qr-image');
const result = el('qr-result');
const message = el('qr-status');
let svg = '';
let generated = '';
let logo = null;
let loadRevision = 0;
let loading = false;
let logoError = '';
const colors = { classic: ['#000000','#ffffff'], fern: ['#163d2b','#f1f7ef'], navy: ['#11294a','#f5f9ff'] };
function luminance(value) {
  const [r,g,b] = value.match(/[a-f0-9]{2}/gi).map(channel => {
    const v = parseInt(channel, 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126*r + 0.7152*g + 0.0722*b;
}
function visibleLogoBounds(img) {
  // A thumbnail is enough to find the visible artwork without reading a full-size image.
  const probe = document.createElement('canvas');
  const scale = Math.min(1, 512 / Math.max(img.naturalWidth, img.naturalHeight));
  probe.width = Math.max(1, Math.round(img.naturalWidth * scale));
  probe.height = Math.max(1, Math.round(img.naturalHeight * scale));
  const ctx = probe.getContext('2d', {willReadFrequently:true});
  ctx.drawImage(img, 0, 0, probe.width, probe.height);
  const {data} = ctx.getImageData(0, 0, probe.width, probe.height);
  let left = probe.width, top = probe.height, right = -1, bottom = -1;
  for (let y=0; y<probe.height; y++) for (let x=0; x<probe.width; x++) {
    // Ignore almost transparent pixels left by some PNG export tools.
    if (data[(y*probe.width+x)*4+3] < 12) continue;
    left=Math.min(left,x); top=Math.min(top,y); right=Math.max(right,x); bottom=Math.max(bottom,y);
  }
  if (right < left) throw new Error('This image is blank.');
  // Retain antialiasing along the visible edges, without keeping empty outer margins.
  const sx = Math.floor(Math.max(0,left-1) * img.naturalWidth / probe.width);
  const sy = Math.floor(Math.max(0,top-1) * img.naturalHeight / probe.height);
  const ex = Math.ceil(Math.min(probe.width,right+2) * img.naturalWidth / probe.width);
  const ey = Math.ceil(Math.min(probe.height,bottom+2) * img.naturalHeight / probe.height);
  return [sx,sy,ex-sx,ey-sy];
}
function readLogo(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        if (!img.naturalWidth || !img.naturalHeight || img.naturalWidth * img.naturalHeight > 25000000) {
          reject(new Error('Image too large'));
          return;
        }
        try {
          const [x,y,w,h] = visibleLogoBounds(img);
          const copy = document.createElement('canvas');
          const ratio = Math.min(1, 384 / Math.max(w,h));
          copy.width = Math.max(1, Math.round(w * ratio));
          copy.height = Math.max(1, Math.round(h * ratio));
          copy.getContext('2d').drawImage(img, x, y, w, h, 0, 0, copy.width, copy.height);
          resolve({copy, url:copy.toDataURL('image/png')});
        } catch (error) { reject(error); }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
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
    if (loading) throw new Error('Wait for the logo to finish loading.');
    if (logoError) throw new Error(logoError);
    const ink = el('qr-ink').value, paper = el('qr-paper').value;
    if (![ink,paper].every(value => /^#[a-f0-9]{6}$/i.test(value)) ||
        (luminance(paper) + 0.05) / (luminance(ink) + 0.05) < 7) {
      throw new Error('Choose a darker QR color and a lighter background for better scanning.');
    }
    let qr = qrcode(0, logo ? 'H' : 'M');
    qr.addData(generated);
    qr.make();
    // Use a small minimum grid for logo badges so size presets stay distinct on short links.
    if (logo && qr.getModuleCount() < 29) {
      qr = qrcode(3, 'H');
      qr.addData(generated);
      qr.make();
    }
    const n = qr.getModuleCount();
    const size = n + 8;
    const output = Number(el('qr-resolution').value);
    const scale = Math.max(1, Math.floor(output / size));
    // Center whole pixels inside the exact output dimension. Leave at least four quiet modules.
    const offset = Math.floor((output - size * scale) / 2) + 4 * scale;
    canvas.width = output;
    canvas.height = output;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, output, output);
    ctx.fillStyle = ink;
    const path = [];
    for (let row = 0; row < n; row++) for (let col = 0; col < n; col++) {
      if (!qr.isDark(row, col)) continue;
      ctx.fillRect(col * scale + offset, row * scale + offset, scale, scale);
      path.push(`M${col+4} ${row+4}h1v1h-1z`);
    }
    let badge = '';
    if (logo) {
      // Align the backing to module boundaries and cap its area.
      const rawSize = Math.min(Math.floor(n * 0.25), Math.max(3, Math.floor(n * Number(el('qr-logo-size').value))));
      const badgeSize = rawSize % 2 === 0 ? rawSize - 1 : rawSize;
      const at = (n - badgeSize) / 2;
      const pad = badgeSize < 5 ? 0.35 : 0.5;
      const inner = badgeSize - 2 * pad;
      const ratio = inner / Math.max(logo.copy.width, logo.copy.height);
      const w = logo.copy.width * ratio, h = logo.copy.height * ratio;
      const x = at + (badgeSize - w) / 2, y = at + (badgeSize - h) / 2;
      ctx.fillStyle = paper;
      ctx.fillRect(at * scale + offset, at * scale + offset, badgeSize * scale, badgeSize * scale);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(logo.copy, x * scale + offset, y * scale + offset, w * scale, h * scale);
      badge = `<rect x="${at+4}" y="${at+4}" width="${badgeSize}" height="${badgeSize}" fill="${paper}"/><image x="${x+4}" y="${y+4}" width="${w}" height="${h}" href="${logo.url}" xlink:href="${logo.url}" shape-rendering="auto"/>`;
    }
    svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${output}" height="${output}" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><path fill="${paper}" d="M0 0h${size}v${size}H0z"/><path fill="${ink}" d="${path.join('')}"/>${badge}</svg>`;
    el('qr-link').value = generated;
    result.hidden = false;
    message.textContent = logo ? 'QR code ready. Scan the result with your phone before printing.' : 'QR code ready.';
  } catch (error) {
    message.textContent = error instanceof TypeError ? 'Enter a valid website address, such as example.com.' : error instanceof Error && !/overflow/i.test(error.message) ? error.message : 'Could not create the code. Try a shorter website address.';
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

const rerender = () => { if (generated && el('destination').value.trim()) form.requestSubmit(); };
el('qr-preset').addEventListener('change', () => {
  const pair = colors[el('qr-preset').value];
  if (pair) [el('qr-ink').value, el('qr-paper').value] = pair;
  rerender();
});
for (const id of ['qr-ink', 'qr-paper', 'qr-logo-size', 'qr-resolution']) el(id).addEventListener('change', () => {
  if (id === 'qr-ink' || id === 'qr-paper') el('qr-preset').value = 'custom';
  rerender();
});
const defaultLogoHint = el('logo-info').textContent;
el('qr-logo').addEventListener('change', async () => {
  const revision = ++loadRevision;
  const file = el('qr-logo').files[0];
  logo = null;
  logoError = '';
  loading = false;
  el('logo-options').hidden = true;
  if (!file) { el('logo-info').textContent = defaultLogoHint; rerender(); return; }
  result.hidden = true;
  if (file.size > 5 * 1024 * 1024 || !['image/png','image/jpeg','image/webp'].includes(file.type)) {
    logoError = 'Choose a PNG, JPG or WebP image under 5 MB, or reset appearance.';
    el('logo-info').textContent = logoError;
    return;
  }
  loading = true;
  el('logo-info').textContent = 'Reading image on this device…';
  let nextLogo;
  try { nextLogo = await readLogo(file); } catch { /* invalid image */ }
  if (revision !== loadRevision) return;
  loading = false;
  if (!nextLogo) {
    logoError = 'This image could not be loaded. Try a smaller PNG, JPG or WebP.';
    el('logo-info').textContent = logoError;
    return;
  }
  logo = nextLogo;
  el('logo-info').textContent = 'Logo ready. Your image has not been uploaded.';
  el('logo-options').hidden = false;
  rerender();
});
el('reset-appearance').addEventListener('click', () => {
  ++loadRevision;
  [el('qr-ink').value, el('qr-paper').value] = colors.classic;
  el('qr-preset').value = 'classic';
  el('qr-resolution').value = '1024';
  el('qr-logo-size').value = '0.18';
  el('qr-logo').value = '';
  el('logo-options').hidden = true;
  el('logo-info').textContent = defaultLogoHint;
  logo = null;
  logoError = '';
  loading = false;
  rerender();
});


