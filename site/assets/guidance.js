// Guidance for the keeper, from the site itself (Dinis Cruz, 1 Dec 2026: "I should register myself on the website,
// and then I can provide guidance directly there").
// 1. Register: this browser makes an ECDSA P-256 key pair with WebCrypto. The private half cannot be exported and stays
//    in this browser (IndexedDB). The keeper trusts the key only once Dinis confirms its fingerprint in the keeper's session.
// 2. Answer: the open decisions come from /data/decisions.json. Answers and a note are signed with the key.
// 3. Send: the signed note goes to SG Send as an encrypted transfer named oscar-guidance-NNNN (the next free number),
//    with the sender's own SG Send access token, kept in memory only and never stored. The keeper reads these on each wake
//    and acts only on notes whose signature matches a confirmed key. Or copy the signed note and paste it to the keeper.
// No cookies, no tracking. The only requests are to dev.send.sgraph.ai, and only when Send is pressed.
'use strict';
(function () {
  const root = document.getElementById('guidance');
  if (!root) return;
  const API = 'https://dev.send.sgraph.ai';
  const PREFIX = 'oscar-guidance-';
  const enc = new TextEncoder();
  const $ = (s) => root.querySelector(s);
  const say = (sel, t, bad) => { const el = $(sel); el.textContent = t; el.classList.toggle('bad', !!bad); };
  const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b)));

  // ---------- the key, in IndexedDB ----------
  function db() {
    return new Promise((res, rej) => {
      const r = indexedDB.open('oscar-guidance', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('keys');
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
  }
  async function idb(mode, fn) {
    const d = await db();
    return new Promise((res, rej) => { const t = d.transaction('keys', mode); const q = fn(t.objectStore('keys')); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); });
  }
  const loadKey = () => idb('readonly', (s) => s.get('me')).catch(() => null);
  const saveKey = (k) => idb('readwrite', (s) => s.put(k, 'me'));
  const dropKey = () => idb('readwrite', (s) => s.delete('me'));
  async function makeKey(name) {
    const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify']);
    const jwk = await crypto.subtle.exportKey('jwk', pair.publicKey);
    const spki = await crypto.subtle.exportKey('spki', pair.publicKey);
    const fp = hex(await crypto.subtle.digest('SHA-256', spki)).slice(0, 16);
    const k = { name, privateKey: pair.privateKey, jwk: { kty: jwk.kty, crv: jwk.crv, x: jwk.x, y: jwk.y }, fp, made: new Date().toISOString() };
    await saveKey(k); return k;
  }
  const fpText = (fp) => fp.match(/.{4}/g).join(' ');

  // ---------- SG Send, friendly-token transfer ----------
  async function tid(token) { return hex(await crypto.subtle.digest('SHA-256', enc.encode(token))).slice(0, 12); }
  async function aesKey(token) {
    const m = await crypto.subtle.importKey('raw', enc.encode(token), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: enc.encode('sgraph-send-v1'), iterations: 600000, hash: 'SHA-256' }, m, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
  }
  async function freeToken() {
    for (let n = 1; n < 10000; n++) {
      const t = PREFIX + String(n).padStart(4, '0');
      const r = await fetch(`${API}/api/transfers/info/${await tid(t)}`, { credentials: 'omit' });
      if (r.status === 404) return t;
      if (!r.ok) throw new Error('info ' + r.status);
    }
    throw new Error('no free token');
  }
  async function send(text, access) {
    const token = await freeToken();
    const meta = enc.encode(JSON.stringify({ filename: token + '.json' }));
    const body = enc.encode(text);
    const plain = new Uint8Array(10 + meta.length + body.length);
    plain.set(enc.encode('SGMETA\0'), 0); new DataView(plain.buffer).setUint32(6, meta.length);
    plain.set(meta, 10); plain.set(body, 10 + meta.length);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aesKey(token), plain));
    const payload = new Uint8Array(12 + ct.length); payload.set(iv, 0); payload.set(ct, 12);
    const h = { 'x-sgraph-access-token': access };
    const id = await tid(token);
    let r = await fetch(`${API}/api/transfers/create`, { method: 'POST', credentials: 'omit', headers: { ...h, 'Content-Type': 'application/json' }, body: JSON.stringify({ file_size_bytes: payload.length, content_type_hint: 'application/octet-stream', transfer_id: id }) });
    if (r.status === 401) throw new Error('The access token was not accepted.');
    if (!r.ok) throw new Error('create ' + r.status);
    r = await fetch(`${API}/api/transfers/upload/${id}`, { method: 'POST', credentials: 'omit', headers: { ...h, 'Content-Type': 'application/octet-stream' }, body: payload });
    if (!r.ok) throw new Error('upload ' + r.status);
    r = await fetch(`${API}/api/transfers/complete/${id}`, { method: 'POST', credentials: 'omit', headers: h });
    if (!r.ok) throw new Error('complete ' + r.status);
    return token;
  }

  // ---------- the page ----------
  let me = null, decisions = [];
  function showKey() {
    $('.g-key').hidden = !me; $('.g-register').hidden = !!me; $('.g-form').hidden = !me;
    if (me) { $('.g-name').textContent = me.name; $('.g-fp').textContent = fpText(me.fp); }
  }
  function renderDecisions() {
    const box = $('.g-decisions'); box.textContent = '';
    for (const d of decisions) {
      const fs = document.createElement('fieldset'); fs.className = 'g-dec';
      const lg = document.createElement('legend'); lg.textContent = d.question; fs.append(lg);
      if (d.context) { const p = document.createElement('p'); p.className = 'g-ctx'; p.textContent = d.context; fs.append(p); }
      for (const o of [...d.options, 'Not now']) {
        const l = document.createElement('label'); const i = document.createElement('input');
        i.type = 'radio'; i.name = 'd-' + d.id; i.value = o; if (o === 'Not now') i.checked = true;
        l.append(i, ' ' + o); fs.append(l);
      }
      box.append(fs);
    }
  }
  async function signed() {
    const answers = {};
    for (const d of decisions) { const v = root.querySelector(`input[name="d-${d.id}"]:checked`); if (v && v.value !== 'Not now') answers[d.id] = v.value; }
    const note = $('#g-note').value.trim();
    if (!Object.keys(answers).length && !note) throw new Error('Choose an answer or write a note first.');
    const payload = JSON.stringify({ kind: 'oscar-guidance/1', site: location.host, from: me.name, key: me.jwk, fp: me.fp, at: new Date().toISOString(), answers, note });
    const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, me.privateKey, enc.encode(payload));
    return JSON.stringify({ payload, signature: b64(sig) }, null, 1);
  }

  $('.g-register form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = $('#g-who').value.trim(); if (!name) return;
    try { me = await makeKey(name); showKey(); say('.g-status', 'Registered. Tell the keeper this fingerprint once, in its session: ' + fpText(me.fp)); }
    catch (err) { say('.g-status', 'This browser could not make a key: ' + err.message, true); }
  });
  $('.g-forget').addEventListener('click', async () => { await dropKey(); me = null; showKey(); say('.g-status', 'The key is forgotten on this device.'); });
  $('.g-copy').addEventListener('click', async () => {
    try { const t = await signed(); $('#g-out').value = t; $('#g-out').hidden = false; try { await navigator.clipboard.writeText(t); say('.g-status', 'Signed note copied. Paste it to the keeper.'); } catch (_) { say('.g-status', 'Signed note below: copy it and paste it to the keeper.'); } }
    catch (err) { say('.g-status', err.message, true); }
  });
  $('.g-send').addEventListener('click', async () => {
    const access = $('#g-token').value.trim();
    if (!access) return say('.g-status', 'Paste your SG Send access token to send, or use Copy instead.', true);
    const btn = $('.g-send'); btn.disabled = true; say('.g-status', 'Signing and sending...');
    try { const t = await send(await signed(), access); say('.g-status', `Sent as ${t}. The keeper reads it on its next wake.`); $('#g-note').value = ''; }
    catch (err) { say('.g-status', 'Not sent: ' + err.message, true); }
    finally { btn.disabled = false; $('#g-token').value = ''; }
  });

  (async () => {
    try { decisions = (await (await fetch('/data/decisions.json')).json()).open || []; } catch (_) { decisions = []; }
    renderDecisions();
    me = await loadKey(); showKey();
    $('.g-noscript').hidden = true;
  })();
})();
