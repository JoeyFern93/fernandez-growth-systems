import './viewport.js';
import './press.js';
async function openGym() {
  const start = document.querySelector('#action');
  start.disabled = true;
  try {
    await import('./app.js');
  } catch {
    document.querySelector('#cue').textContent = 'The scene could not load';
    document.querySelector('#hint').textContent = 'Reconnect once to finish saving the practice area, then retry.';
    start.disabled = false;
    start.textContent = 'Retry';
    start.onclick = () => location.reload();
    document.querySelector('#secondary').hidden = true;
  }
}
openGym();
