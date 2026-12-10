// Keep both halves of a branch preview together. Production uses the HTML link.
(() => {
  const branch = location.hostname.match(/^([a-z0-9-]+)\.fernandez-growth-systems\.pages\.dev$/)?.[1];
  if (!branch || /^[a-f0-9]{8}$/.test(branch)) return;
  const card = document.querySelector('a[href="https://sitereview.fernandezgrowthsystems.com/"]');
  if (card) card.href = 'https://' + branch + '.fgs-site-review.pages.dev/';
})();
