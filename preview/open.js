// The key stays in the browser. GitHub Pages serves only the encrypted draft.
(async function openPreview() {
  const status = document.getElementById('preview-status');
  const fragment = new URLSearchParams(location.hash.slice(1));
  const storageKey = 'fernandez-growth-systems/preview/key';
  let encodedKey = fragment.get('k');
  if (!encodedKey) {
    try { encodedKey = sessionStorage.getItem(storageKey); } catch {}
  }
  if (!encodedKey || !/^[A-Za-z0-9_-]{43}$/.test(encodedKey)) {
    status.textContent = 'Open the complete preview link to view this draft.';
    window.addEventListener('hashchange', () => {
      if (new URLSearchParams(location.hash.slice(1)).has('k')) location.reload();
    });
    return;
  }
  try {
    const binary = atob(encodedKey.replace(/-/g, '+').replace(/_/g, '/') + '=');
    const key = await crypto.subtle.importKey('raw', Uint8Array.from(binary, c => c.charCodeAt(0)), 'AES-GCM', false, ['decrypt']);
    const pageName = new URLSearchParams(location.search).get('page') || 'index';
    const payload = pageName === 'screenshots' ? './screenshots.bin' : './review.bin';
    const response = await fetch(payload, {cache: 'no-store'});
    if (!response.ok) throw new Error('Preview unavailable');
    const bytes = new Uint8Array(await response.arrayBuffer());
    const clear = await crypto.subtle.decrypt({name:'AES-GCM', iv:bytes.slice(0,12)}, key, bytes.slice(12));
    const bundle = JSON.parse(new TextDecoder().decode(clear));
    const markup = Object.hasOwn(bundle.pages, pageName) ? bundle.pages[pageName] : bundle.pages['404'];
    const source = markup.replace(/\/\*FGS_PREVIEW_STYLE:([^*]+)\*\//g, (_, file) => bundle.styles[file]);
    try { sessionStorage.setItem(storageKey, encodedKey); } catch {}

    const anchor = fragment.has('k') ? fragment.get('section') : location.hash.slice(1);
    document.open();
    document.write(source);
    document.close();
    for (const a of document.querySelectorAll('a[data-preview-page]')) {
      const href = new URL(a.getAttribute('href'), location.href);
      const params = new URLSearchParams({k: encodedKey});
      if (href.hash) params.set('section', href.hash.slice(1));
      href.hash = params.toString();
      a.href = href.href;
      a.removeAttribute('data-preview-page');
    }
    if (anchor) {
      const scroll = () => document.getElementById(anchor)?.scrollIntoView({behavior:'instant'});
      if (document.readyState === 'complete') scroll();
      else window.addEventListener('load', scroll, {once:true});
    }
  } catch {
    status.textContent = 'This preview could not open. Try the complete preview link again.';
  }
})();
