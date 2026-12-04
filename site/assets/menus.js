// Esc closes an open menu ("Choose a design", "Sovereign Website", "5 designs") and puts focus back on its button.
// design.b round 4, 1 Dec 2026. No cookies, no requests.
'use strict';
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  for (const d of document.querySelectorAll('details.picker[open], details.family-credit[open], details.fab[open]')) {
    d.open = false;
    const s = d.querySelector('summary');
    if (s && d.contains(document.activeElement)) s.focus();
  }
});
