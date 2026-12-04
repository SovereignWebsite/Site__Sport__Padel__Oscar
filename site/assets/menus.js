// Esc closes the open menu or panel you are in ("Choose a design", "Sovereign Website", "5 designs", the gallery's
// caption and pose panels) and puts focus back on its button; with nothing focused inside one, it closes the menus.
// design.b round 4, 1 Dec 2026; widened for design.b cross-review round 2, 4 Dec 2026. No cookies, no requests.
'use strict';
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const a = document.activeElement;
  const inner = a && a.closest ? a.closest('details[open]') : null;
  const list = inner ? [inner] : document.querySelectorAll('details.picker[open], details.family-credit[open], details.fab[open]');
  for (const d of list) {
    d.open = false;
    const s = d.querySelector('summary');
    if (s && (d === inner || d.contains(a))) s.focus();
  }
});
