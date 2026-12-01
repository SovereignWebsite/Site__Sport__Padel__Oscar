// Oscar's photos and clips, served from a public sgit vault on SG Send.
// The page names the vault and its READ key (public on purpose: it only reads, it cannot write).
// This script fetches the vault's encrypted objects from the server, decrypts them here with
// WebCrypto (AES-256-GCM, the sgit envelope) and shows the files listed in gallery.json.
// Adapted from open.js in SovereignWebsite__IaC (seed/gate-template), Apache-2.0.
// No cookies, no tracking, nothing is stored; the only request is to the vault server.
'use strict';
(function () {
  const root = document.querySelector('[data-vault-id]');
  if (!root) return;
  const API = root.dataset.vaultServer || 'https://dev.send.sgraph.ai';
  const VID = root.dataset.vaultId, KEY = root.dataset.vaultReadKey;
  const status = root.querySelector('.vstatus');
  const dec = new TextDecoder();
  const say = (t) => { if (status) status.textContent = t; };
  const hex = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
  const b64 = (s) => Uint8Array.from(atob(s), (ch) => ch.charCodeAt(0));
  const DEFLATE_MAGIC = [0x00, 0x73, 0x67, 0x7a, 0x31];

  async function inflate(bytes) {
    const s = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
    return new Uint8Array(await new Response(s).arrayBuffer());
  }
  async function get(fileId) {
    const r = await fetch(`${API}/api/vault/read/${VID}/${encodeURIComponent(fileId)}`, { credentials: 'omit' });
    if (!r.ok) throw new Error(`vault read ${r.status}`);
    return new Uint8Array(await r.arrayBuffer());
  }
  async function list(prefix) {
    // Refs are found by trying the server listing; fall back to the ids named on the page.
    const ids = (root.dataset.vaultRefs || '').split(/\s+/).filter(Boolean);
    return ids.map((id) => `bare/refs/${id}`).filter((p) => p.startsWith(prefix));
  }

  async function open() {
    const key = await crypto.subtle.importKey('raw', hex(KEY), 'AES-GCM', false, ['decrypt']);
    const gcm = (d) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.subarray(0, 12) }, key, d.subarray(12)).then((x) => new Uint8Array(x));
    const decrypt = async (d) => {
      if (DEFLATE_MAGIC.every((x, i) => d[i] === x) && d.length > 17) {
        try { return await inflate(await gcm(d.subarray(5))); } catch (_) { /* a plain object whose iv starts with the magic */ }
      }
      return gcm(d);
    };
    const obj = async (id) => decrypt(await get(`bare/data/${id}`));
    const json = async (id) => JSON.parse(dec.decode(await obj(id)));
    const meta = async (s) => (s ? dec.decode(await decrypt(b64(s))) : null);

    let head = null;
    for (const ref of await list('bare/refs/')) {
      try {
        const r = JSON.parse(dec.decode(await decrypt(await get(ref))));
        if (!r.commit_id) continue;
        const c = await json(r.commit_id);
        if (!head || c.timestamp_ms > head.timestamp_ms) head = c;
      } catch (_) { /* a ref this key cannot read */ }
    }
    if (!head) throw new Error('no commit');
    // Map paths to blob ids without downloading the blobs yet.
    const blobs = new Map();
    async function walk(treeId, prefix) {
      const t = await json(treeId);
      for (const en of t.entries || []) {
        const name = await meta(en.name_enc);
        if (!name || name.includes('/') || name === '.' || name === '..') continue;
        if (en.tree_id) await walk(en.tree_id, prefix + name + '/');
        else if (en.blob_id && !en.large) blobs.set(prefix + name, en.blob_id);
      }
    }
    await walk(head.tree_id, '');
    const TYPES = { webp: 'image/webp', mp4: 'video/mp4', jpg: 'image/jpeg', json: 'application/json' };
    const url = async (p) => {
      const id = blobs.get(p);
      if (!id) throw new Error('missing ' + p);
      return URL.createObjectURL(new Blob([await obj(id)], { type: TYPES[p.split('.').pop()] || 'application/octet-stream' }));
    };
    const gallery = JSON.parse(dec.decode(await obj(blobs.get('gallery.json'))));
    return { gallery, url };
  }

  function card(item, url) {
    const fig = document.createElement('figure');
    fig.className = 'vitem';
    const box = document.createElement('div');
    box.className = 'vframe';
    fig.append(box);
    const cap = document.createElement('figcaption');
    cap.textContent = item.alt;
    fig.append(cap);
    const still = item.kind === 'live' ? item.photo : item.poster;
    url(still).then(async (src) => {
      const img = document.createElement('img');
      img.src = src; img.alt = item.alt; img.width = item.width; img.height = item.height; img.loading = 'lazy';
      img.decoding = 'async';
      box.append(img);
      if (item.kind !== 'video') return; // moving photos show their still only (Dinis, 1 Dec)
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'vplay';
      btn.textContent = item.kind === 'live' ? 'Play the moving photo' : 'Play the clip';
      btn.addEventListener('click', async () => {
        btn.disabled = true; btn.textContent = 'Loading...';
        const v = document.createElement('video');
        v.src = await url(item.clip); v.poster = src; v.controls = true; v.muted = true; v.playsInline = true; v.loop = item.kind === 'live';
        v.setAttribute('aria-label', item.alt);
        v.width = img.width; v.height = img.height;
        img.replaceWith(v); btn.remove();
        v.play().catch(() => {});
      });
      fig.append(btn);
    }).catch(() => { box.textContent = 'This item could not be opened.'; });
    return fig;
  }

  say('Opening the vault...');
  open().then(({ gallery, url }) => {
    const grid = root.querySelector('.vgrid');
    for (const item of gallery.items) grid.append(card(item, url));
    say(`${gallery.items.length} items, opened from the vault.`);
  }).catch(() => say('The photos could not be opened from the vault just now. Please try again later.'));
})();
