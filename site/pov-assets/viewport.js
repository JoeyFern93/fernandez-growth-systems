// Android browser chrome and pinch zoom can shrink the visual viewport independently of dvh.
const viewport = window.visualViewport;
function fitPractice() {
  const root = document.documentElement.style;
  root.setProperty('--practice-height', (viewport?.height || window.innerHeight) + 'px');
  root.setProperty('--practice-width', (viewport?.width || window.innerWidth) + 'px');
  root.setProperty('--practice-left', (viewport?.pageLeft || 0) + 'px');
  root.setProperty('--practice-top', (viewport?.pageTop || 0) + 'px');
}
fitPractice();
viewport?.addEventListener('resize', fitPractice);
viewport?.addEventListener('scroll', fitPractice);
window.addEventListener('resize', fitPractice);
window.addEventListener('pageshow', fitPractice);
