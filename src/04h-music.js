/* ---------- Music: sign in to Spotify, play inside Pigment, wallpaper + album art follow along ---------- */
(function () {
  const SCOPE = 'streaming user-read-email user-read-private user-read-playback-state user-modify-playback-state playlist-read-private';
  const redirect = () => location.origin + location.pathname.replace(/index\.html$/, '');
  const cid = () => LS.get('pg_sp_cid', '');
  const b64u = b => btoa(String.fromCharCode.apply(null, new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const inFrame = (() => { try { return window.top !== window; } catch (e) { return true; } })();
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const okImg = u => typeof u === 'string' && /^https:\/\//.test(u);

  /* ---------- player ---------- */
  let st = null, D = null, auto = true;
  const bpmOf = id => { let h = 0; for (let i = 0; i < (id || '').length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0; return 84 + h % 48; };
  window.__beat = null;
  function beatOn() {
    window.__beat = () => {
      const A = window.__aud || (window.__aud = new Array(48).fill(0));
      if (!st || st.paused) { for (let i = 0; i < 48; i++) A[i] *= .9; return; }
      const t = (st.pos + (performance.now() - st.at)) / 1000, bpm = bpmOf(st.id), p = (t * bpm / 60) % 1, k = Math.pow(1 - p, 3), p2 = (t * bpm / 30) % 1, h = Math.pow(1 - p2, 2);
      for (let i = 0; i < 48; i++) { const lo = i < 10 ? 1 : Math.max(.15, 1 - (i - 10) / 34); A[i] = Math.min(1, .1 + lo * (.6 * k + .18 * h) + .1 * Math.abs(Math.sin(t * 2.3 + i * .9))); }
    };
  }
  function matchColours() { try { if (window.__art && window.__art.width && D) { D.colors = paletteFromImage(window.__art); } } catch (e) { } }
  /* ---------- page ---------- */
  /* ---------- paste a Spotify link, play it in Spotify's own embedded player (no sign-in, no Premium) ---------- */
  let ifApi = null;
  function loadIframeApi() { return new Promise(res => { if (ifApi) return res(ifApi); window.onSpotifyIframeApiReady = a => { ifApi = a; res(a); }; const s = document.createElement('script'); s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true; s.onerror = () => toast('Could not load the Spotify player.'); document.head.appendChild(s); }); }
  const LINK = /^https:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]+)/;
  async function playLink(url, host) {
    const m = LINK.exec((url || '').trim()); if (!m) { toast('Paste a link that starts with https://open.spotify.com/'); return; }
    LS.set('pg_sp_link', m[0]); try { const r = await fetch('https://open.spotify.com/oembed?url=' + encodeURIComponent(m[0])), j = await r.json(); if (okImg(j.thumbnail_url)) setArt(j.thumbnail_url); } catch (e) { toast('Could not fetch the album art. The player still works.'); }
    host.textContent = ''; const c = el('div', 'spw'); host.appendChild(c);
    D = Object.assign({}, byId('vinyl-midnight') || ALL.find(d => d.style === 'vinyl'), { id: 'spotify', name: 'Spotify', o: {} });
    const stage = el('div', 'spstage'), cv = makeCanvas(1280, 800, 'spcv'); stage.appendChild(cv); c.appendChild(stage);
    const bar = el('div', 'chips'); [['vinyl', 'Vinyl'], ['eq', 'Equalizer'], ['pulse', 'Pulse'], ['wavebeat', 'Soundwave']].forEach(([k, l]) => { const b = el('button', 'chip' + (D.style === k ? ' on' : ''), l); b.type = 'button'; b.onclick = () => { D.style = k; D.colors = ALL.find(d => d.style === k).colors.slice(); if (auto) setTimeout(matchColours, 50); $$('.chip', bar).forEach(x => x.classList.toggle('on', x === b)); }; bar.appendChild(b); });
    const tools = el('div', 'acts'), fs = el('button', 'pill line sm', 'Full screen'); fs.type = 'button'; fs.onclick = () => { (stage.requestFullscreen || stage.webkitRequestFullscreen || (() => toast('Full screen is not available here.'))).call(stage); };
    const au = el('button', 'pill line sm', 'Colours from art: on'); au.type = 'button'; au.onclick = () => { auto = !auto; au.textContent = 'Colours from art: ' + (auto ? 'on' : 'off'); if (auto) matchColours(); }; const ch = el('button', 'pill line sm', 'Change song'); ch.type = 'button'; ch.onclick = () => { LS.set('pg_sp_link', ''); stopAnim('music'); window.__beat = null; window.__aud = null; st = null; initMusic(); };
    tools.append(fs, au, ch); c.append(bar, tools);
    const box = el('div'); box.style.cssText = 'border-radius:16px;overflow:hidden'; const slot = el('div'); box.appendChild(slot); c.appendChild(box);
    c.appendChild(el('p', 'sub', 'The wallpaper moves to a steady beat while the song plays. Free accounts hear previews unless signed in to Spotify in this browser. Album art comes from the link you pasted.'));
    startAnim('music', cv, () => D, 30, null); if (auto) setTimeout(matchColours, 900);
    try { const api = await loadIframeApi(); api.createController(slot, { uri: 'spotify:' + m[1] + ':' + m[2], width: '100%', height: m[1] === 'track' || m[1] === 'episode' ? 152 : 352 }, ctrl => { ctrl.addListener('playback_update', e => { const d = e.data || {}; st = { paused: !!d.isPaused, pos: d.position || 0, dur: d.duration || 1, at: performance.now(), id: m[2] }; beatOn(); }); }); } catch (e) { toast('Could not start the player.'); }
  }
  function freeView(host) {
    const c = el('div', 'cz'); host.appendChild(c); const s = el('section'); c.appendChild(s); s.appendChild(el('h3', null, 'Paste a Spotify link'));
    s.appendChild(el('p', 'sub', 'In Spotify, open a song, album or playlist, choose Share, then Copy link, and paste it here. It plays in Spotify\'s own player and your wallpaper shows the album art and moves to the beat.'));
    const f = el('form', 'acts'), i = el('input'); i.placeholder = 'https://open.spotify.com/track/...'; i.setAttribute('aria-label', 'Spotify link'); i.style.cssText = 'flex:1;min-width:200px;padding:11px 16px;border:1px solid var(--line);border-radius:999px;font:inherit;background:transparent;color:var(--fg)'; const b = el('button', 'pill accent', 'Play'); b.type = 'submit'; f.append(i, b); s.appendChild(f); f.onsubmit = e => { e.preventDefault(); playLink(i.value, host); };
  }
  window.initMusic = function () {
    const host = $('#p-music'); host.textContent = ''; const head = el('div', 'head'); const d = el('div'); d.append(el('div', 'kick', 'Music'), el('h2', 'h2', 'Your music, on your wallpaper')); head.appendChild(d); host.appendChild(head);
    const lk = LS.get('pg_sp_link', ''); if (lk) playLink(lk, host); else freeView(host);
  };
  addEventListener('hashchange', () => { if (location.hash !== '#music') stopAnim('music'); });
  const css = el('style'); css.textContent = '.spw{display:grid;gap:14px;max-width:900px}.spstage{background:#000;border-radius:24px;overflow:hidden;aspect-ratio:16/10}.spstage:fullscreen{border-radius:0;aspect-ratio:auto}.spcv{width:100%;height:100%;display:block;object-fit:cover}.spnp{display:grid;gap:10px;border:1px solid var(--line);border-radius:22px;padding:16px 18px;background:var(--card)}.spmeta{display:grid}.spmeta b{font:700 20px/1.2 var(--display)}.spmeta span{color:var(--mute)}.sprow{display:flex;gap:12px;align-items:center}.sprow input{flex:1;accent-color:var(--accent)}.spgate{display:grid;gap:8px;justify-items:start}.splist{display:grid;gap:6px}.sprowbtn{display:flex;gap:12px;align-items:center;text-align:left;padding:6px;border-radius:14px}.sprowbtn:hover{background:var(--soft)}.sprowbtn img{width:44px;height:44px;border-radius:8px;object-fit:cover;background:var(--soft)}.sprowbtn span{display:grid;min-width:0}.sprowbtn small{color:var(--mute)}'; document.head.appendChild(css);

  if (location.hash === '#music') route();
})();
