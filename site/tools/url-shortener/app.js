'use strict';
const $ = id => document.getElementById(id);
const endpoint = '/api/qr-dashboard';
const sample = 'https://www.fernandezgrowthsystems.com/r/example';
let isDemo = false;
function display(value, note, canCopy) {
  $('short-link').value = value;
  $('result-note').textContent = note;
  $('copy').hidden = !canCopy;
  $('result').hidden = false;
  $('result-heading').focus();
}
$('demo').addEventListener('click', () => {
  isDemo = true;
  $('mode').textContent = 'Demo only. Nothing is saved, and the sample link does not redirect.';
  $('status').textContent = '';
  $('create').hidden = false;
  $('destination').value = 'https://www.fernandezgrowthsystems.com/';
  $('label').value = 'Website launch flyer';
  $('submit').textContent = 'Preview short link';
  $('label').focus();
});
$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('short-link').value);
    $('status').textContent = 'Link copied.';
  } catch {
    $('short-link').select();
    $('status').textContent = 'Link selected. Use your device’s copy command.';
  }
});
$('create').addEventListener('submit', async event => {
  event.preventDefault();
  $('status').textContent = '';
  $('result').hidden = true;
  const label = $('label').value.trim();
  const destination = $('destination').value.trim();
  let parsed;
  try { parsed = new URL(destination); } catch {}
  if (!label || !parsed || parsed.protocol !== 'https:' || parsed.username || parsed.password || parsed.port) {
    $('status').textContent = 'Enter a label and an HTTPS destination without credentials or a custom port.';
    return;
  }
  if (isDemo) {
    display(sample, 'Example format only. No live redirect or analytics were created.', false);
    return;
  }
  $('submit').disabled = true;
  try {
    const res = await fetch(endpoint + '?action=create', {
      method: 'POST', credentials: 'same-origin',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({label, destination})
    });
    const data = await res.json();
    if (res.status === 401) throw new Error('Your session expired. Sign in from the dashboard and return here.');
    if (res.status === 400 || res.status === 409) throw new Error(data.error || 'This link could not be created.');
    if (res.status !== 201) throw new Error('Link creation is temporarily unavailable.');
    const short = new URL(data.short_url);
    if (short.origin !== location.origin || !/^\/r\/[a-f0-9]{16}$/.test(short.pathname) || short.search || short.hash)
      throw new Error('The short link could not be verified. Check your dashboard before retrying.');
    display(short.href, location.hostname.endsWith('.pages.dev') ? 'Preview link only. Do not print or distribute.' : 'You can see opens in your dashboard.', true);
    $('create').reset();
  } catch (error) {
    $('status').textContent = error instanceof TypeError || error instanceof SyntaxError ? 'Could not confirm the request. Check your dashboard before retrying.' : error.message;
  } finally { $('submit').disabled = false; }
});
(async () => {
  try {
    const res = await fetch(endpoint + '?action=list', {credentials:'same-origin',cache:'no-store'});
    if (res.ok) {
      $('mode').textContent = location.hostname.endsWith('.pages.dev') ? 'Test links only. Do not print or distribute.' : 'Signed in. New links appear in your private dashboard.';
      $('create').hidden = false;
      return;
    }
    $('mode').textContent = res.status === 401 ? 'Sign in by email from the dashboard to create a link.' : 'Live link creation is off in this preview.';
  } catch {
    $('mode').textContent = 'Live link creation could not be reached.';
  }
  $('demo').hidden = false;
})();