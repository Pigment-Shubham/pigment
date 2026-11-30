/* ---------- Music: sign in to Spotify, play inside Pigment, wallpaper + album art follow along ---------- */
(function () {
  const SCOPE = 'streaming user-read-email user-read-private user-read-playback-state user-modify-playback-state playlist-read-private';
  const SITE = 'https://pigment-shubham.github.io/pigment/';
  const redirect = () => (/github\.io$|^localhost$/.test(location.hostname) ? location.origin + location.pathname.replace(/index\.html$/, '') : SITE);
  const cid = () => LS.get('pg_sp_cid', '') || 'dc6027c2319742f3849f2b51d49564f5';
  const b64u = b => btoa(String.fromCharCode.apply(null, new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const inFrame = (() => { try { return window.top !== window; } catch (e) { return true; } })();
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const okImg = u => typeof u === 'string' && /^https:\/\//.test(u);

  async function login() {
    const v = b64u(crypto.getRandomValues(new Uint8Array(48))), ch = b64u(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)));
    LS.set('pg_sp_v', v);
    location.href = 'https://accounts.spotify.com/authorize?' + new URLSearchParams({ client_id: cid(), response_type: 'code', redirect_uri: redirect(), code_challenge_method: 'S256', code_challenge: ch, scope: SCOPE });
  }
  async function tokenReq(body) {
    const r = await fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(body) }), j = await r.json();
    if (!r.ok || !j.access_token) throw new Error(j.error_description || j.error || 'sign-in failed');
    const o = LS.get('pg_sp_tok', null) || {}; LS.set('pg_sp_tok', { at: j.access_token, rt: j.refresh_token || o.rt, exp: Date.now() + j.expires_in * 1000 }); return j.access_token;
  }
  async function token() { const t = LS.get('pg_sp_tok', null); if (!t) throw new Error('not signed in'); if (Date.now() < t.exp - 60000) return t.at; return tokenReq({ grant_type: 'refresh_token', refresh_token: t.rt, client_id: cid() }); }
  async function api(path, opt) {
    const at = await token(), r = await fetch('https://api.spotify.com/v1' + path, Object.assign({ headers: { Authorization: 'Bearer ' + at, 'Content-Type': 'application/json' } }, opt || {}));
    if (r.status === 204 || r.status === 202) return {}; let j = {}; try { j = await r.json(); } catch (e) { } if (!r.ok) throw new Error(r.status === 403 ? 'Spotify refused (403). Spotify only lets Premium accounts use its search and playlist data in apps like this.' : ((j.error && j.error.message) || ('Spotify error ' + r.status))); return j;
  }

  /* ---------- player ---------- */
  let freeMode = false, player = null, devId = null, st = null, lastTrack = '', ui = null, D = null, auto = true;
  const signedIn = () => !!(LS.get('pg_sp_tok', null) && cid());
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
  function loadSDK() { return new Promise(res => { if (window.Spotify) return res(); window.onSpotifyWebPlaybackSDKReady = res; const s = document.createElement('script'); s.src = 'https://sdk.scdn.co/spotify-player.js'; s.onerror = () => toast('Could not load the Spotify player. Check your connection.'); document.head.appendChild(s); }); }
  async function startPlayer() {
    if (player) return; await loadSDK();
    player = new Spotify.Player({ name: 'Pigment', getOAuthToken: cb => { token().then(cb).catch(() => { }); }, volume: .8 });
    player.addListener('ready', ({ device_id }) => { devId = device_id; api('/me/player', { method: 'PUT', body: JSON.stringify({ device_ids: [device_id], play: false }) }).catch(() => { }); if (ui) ui.refresh(); });
    player.addListener('not_ready', () => { devId = null; if (ui) ui.refresh(); });
    player.addListener('account_error', () => { freeMode = true; if (ui) ui.refresh(); toast('No Premium, so songs will play in the small Spotify player instead.'); });
    player.addListener('authentication_error', () => toast('Spotify sign-in expired. Sign out and sign in again.'));
    player.addListener('initialization_error', () => toast('This browser cannot run the Spotify player.'));
    player.addListener('playback_error', e => toast('Spotify could not play that: ' + (e && e.message || 'error')));
    player.addListener('player_state_changed', s => {
      if (!s || !s.track_window || !s.track_window.current_track) { st = null; if (ui) ui.refresh(); return; }
      const t = s.track_window.current_track, imgs = (t.album && t.album.images) || [];
      st = { paused: s.paused, pos: s.position, dur: s.duration, at: performance.now(), id: t.id, name: t.name, artist: (t.artists || []).map(a => a.name).join(', '), art: imgs.length ? imgs[0].url : '' };
      if (st.id !== lastTrack) { lastTrack = st.id; if (okImg(st.art)) { setArt(st.art); if (auto && D) setTimeout(matchColours, 700); } }
      beatOn(); if (ui) ui.refresh();
    });
    await player.connect();
  }
  function matchColours() { try { if (window.__art && window.__art.width && D) { D.colors = paletteFromImage(window.__art); } } catch (e) { } }
  const act = () => { try { player && player.activateElement && player.activateElement(); } catch (e) { } };
  async function playUris(body) { act(); if (!devId) { toast('Press "Start Pigment player" first.'); return; } try { await api('/me/player/play?device_id=' + devId, { method: 'PUT', body: JSON.stringify(body) }); } catch (e) { toast(e.message); } }
  function signOut() { try { player && player.disconnect(); } catch (e) { } player = null; devId = null; st = null; lastTrack = ''; LS.set('pg_sp_tok', null); window.__beat = null; window.__aud = null; setArt(null); stopAnim('music'); ui = null; initMusic(); }

  /* ---------- page ---------- */
  const fmt = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  function setupView(host) {
    const c = el('div', 'cz'); host.appendChild(c); const s = el('section'); c.appendChild(s); s.appendChild(el('h3', null, 'Sign in with Spotify'));
    s.appendChild(el('p', 'sub', 'Sign in once to play full songs inside Pigment, search for songs and use your own playlists. This needs Spotify Premium. Without Premium, paste a link below instead.'));
    if (inFrame) s.appendChild(el('p', 'sub', 'This only works on the website, not inside Claude. Open pigment-shubham.github.io/pigment.'));
    const r = el('div', 'row'); r.appendChild(el('label', null, 'Spotify needs this exact address in your app\'s Redirect URIs (no #home on the end):'));
    const w = el('div', 'acts'), code = el('code', null, redirect()); code.style.cssText = 'padding:8px 12px;border-radius:12px;background:var(--soft);word-break:break-all'; const cp = el('button', 'pill line sm', 'Copy'); cp.type = 'button'; cp.onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(redirect()) : Promise.reject()).then(() => toast('Copied'), () => toast('Select and copy it by hand')); }; w.append(code, cp); r.appendChild(w);
    const go = el('button', 'pill accent', 'Sign in with Spotify'); go.type = 'button'; go.onclick = () => { login().catch(() => toast('Could not start sign-in.')); }; if (inFrame) { const lk = el('a', 'pill accent', 'Open the Pigment website to sign in'); lk.href = SITE + '#music'; lk.target = '_blank'; lk.rel = 'noopener'; r.appendChild(lk); } else r.appendChild(go);
    const adv = el('details'); adv.appendChild(el('summary', null, 'Use a different Spotify app (Client ID)')); const i = el('input'); i.placeholder = 'Client ID'; i.value = cid(); i.setAttribute('aria-label', 'Spotify Client ID'); i.style.cssText = 'padding:10px 14px;border:1px solid var(--line);border-radius:999px;font:inherit;background:transparent;color:var(--fg);width:100%;margin-top:8px'; i.onchange = () => { const v = i.value.trim(); if (/^[a-f0-9]{32}$/i.test(v)) { LS.set('pg_sp_cid', v); toast('Client ID saved'); } else toast('That does not look like a Client ID.'); }; adv.appendChild(i); r.appendChild(adv); s.appendChild(r);
  }
  function playerView(host) {
    const wrap = el('div', 'spw'); host.appendChild(wrap);
    D = Object.assign({}, byId('vinyl-midnight') || ALL.find(d => d.style === 'vinyl'), { id: 'spotify', name: 'Spotify', o: {} }); window.__spHero = D;
    const stage = el('div', 'spstage'), cv = makeCanvas(1280, 800, 'spcv'); stage.appendChild(cv); wrap.appendChild(stage);
    const bar = el('div', 'chips'); [['vinyl', 'Vinyl'], ['eq', 'Equalizer'], ['pulse', 'Pulse'], ['wavebeat', 'Soundwave']].forEach(([k, l]) => { const b = el('button', 'chip' + (D.style === k ? ' on' : ''), l); b.type = 'button'; b.onclick = () => { D.style = k; if (k === 'vinyl' || true) { const base = ALL.find(d => d.style === k); if (!(auto && window.__art)) D.colors = base.colors.slice(); else matchColours(); } $$('.chip', bar).forEach(x => x.classList.toggle('on', x === b)); }; bar.appendChild(b); });
    const fs = el('button', 'pill line sm', 'Full screen'); fs.type = 'button'; fs.onclick = () => { (stage.requestFullscreen || stage.webkitRequestFullscreen || (() => toast('Full screen is not available here.'))).call(stage); }; const au = el('button', 'pill line sm', 'Colours from art: on'); au.type = 'button'; au.onclick = () => { auto = !auto; au.textContent = 'Colours from art: ' + (auto ? 'on' : 'off'); if (auto) matchColours(); }; const so = el('button', 'pill line sm', 'Sign out'); so.type = 'button'; so.onclick = signOut;
    const tools = el('div', 'acts'); tools.append(fs, au, so); wrap.append(bar, tools);
    const np = el('div', 'spnp'), meta = el('div', 'spmeta'), tt = el('b', null, 'Nothing playing yet'), aa = el('span', null, 'Search or pick a playlist below.'); meta.append(tt, aa); np.appendChild(meta);
    const ctl = el('div', 'acts'), pv = el('button', 'pill line sm', 'Previous'), pp = el('button', 'pill accent sm', 'Play'), nx = el('button', 'pill line sm', 'Next'); [pv, pp, nx].forEach(b => { b.type = 'button'; }); pv.onclick = () => { act(); player && player.previousTrack(); }; nx.onclick = () => { act(); player && player.nextTrack(); }; pp.onclick = () => { act(); player && player.togglePlay(); }; ctl.append(pv, pp, nx); np.appendChild(ctl);
    const pr = el('input'); pr.type = 'range'; pr.min = 0; pr.max = 1000; pr.value = 0; pr.setAttribute('aria-label', 'Position'); let drag = false; pr.oninput = () => { drag = true; }; pr.onchange = () => { drag = false; if (st && player) player.seek(pr.value / 1000 * st.dur); }; const tm = el('small', null, '0:00'); const vo = el('input'); vo.type = 'range'; vo.min = 0; vo.max = 100; vo.value = 80; vo.setAttribute('aria-label', 'Volume'); vo.oninput = () => { player && player.setVolume(vo.value / 100); }; const pw = el('div', 'sprow'); pw.append(tm, pr); const vw = el('div', 'sprow'); vw.append(el('small', null, 'Volume'), vo); np.append(pw, vw); wrap.appendChild(np);
    const gate = el('div', 'spgate'); const sp = el('button', 'pill accent', 'Start Pigment player'); sp.type = 'button'; sp.onclick = async () => { sp.disabled = true; sp.textContent = 'Starting…'; try { await startPlayer(); } catch (e) { toast('Could not start the player.'); } ui && ui.refresh(); }; gate.append(sp, el('p', 'sub', 'This makes Pigment appear in Spotify as a speaker called "Pigment". Spotify Premium is required.')); wrap.insertBefore(gate, np);
    const lib = el('div', 'cz'); lib.style.marginTop = '22px'; wrap.appendChild(lib); const s1 = el('section'); s1.appendChild(el('h3', null, 'Search')); const f = el('form', 'acts'), q = el('input'); q.placeholder = 'Song or artist'; q.setAttribute('aria-label', 'Search Spotify'); q.style.cssText = 'flex:1;min-width:160px;padding:10px 16px;border:1px solid var(--line);border-radius:999px;font:inherit;background:transparent;color:var(--fg)'; const sb = el('button', 'pill sm', 'Search'); sb.type = 'submit'; f.append(q, sb); const res = el('div', 'splist'); s1.append(f, res); lib.appendChild(s1);
    const s2 = el('section'); s2.appendChild(el('h3', null, 'Your playlists')); const pl = el('div', 'splist'); s2.appendChild(pl); lib.appendChild(s2);
    const row = (img, a, b, fn) => { const r = el('button', 'sprowbtn'); r.type = 'button'; const im = el('img'); im.alt = ''; if (okImg(img)) im.src = img; const t = el('span'); t.append(el('b', null, a), el('small', null, b)); r.append(im, t); r.onclick = fn; return r; };
    const choose = (uri, body, img) => { if (!freeMode) { playUris(body); return; } const m = /^spotify:(\w+):(\w+)$/.exec(uri); if (!m) return; if (okImg(img)) { setArt(img); if (auto) setTimeout(matchColours, 900); } openDock(m[1], m[2]); };
    f.onsubmit = async e => { e.preventDefault(); res.textContent = ''; const v = q.value.trim(); if (!v) return; try { const j = await api('/search?type=track&limit=8&q=' + encodeURIComponent(v)); (j.tracks.items || []).forEach(t => { const im = t.album.images; res.appendChild(row(im.length ? im[im.length - 1].url : '', t.name, t.artists.map(a => a.name).join(', '), () => choose(t.uri, { uris: [t.uri] }, t.album.images[0] && t.album.images[0].url))); }); if (!res.firstChild) res.appendChild(el('p', 'sub', 'No results.')); } catch (x) { toast(x.message); } };
    api('/me/playlists?limit=30').then(j => { (j.items || []).forEach(p => { if (!p) return; const im = p.images || []; pl.appendChild(row(im.length ? im[im.length - 1].url : '', p.name, (p.tracks && p.tracks.total != null ? p.tracks.total + ' songs' : ''), () => choose(p.uri, { context_uri: p.uri }, im[0] && im[0].url))); }); if (!pl.firstChild) pl.appendChild(el('p', 'sub', 'No playlists found.')); }).catch(x => pl.appendChild(el('p', 'sub', 'Could not load playlists: ' + x.message)));
    startAnim('music', cv, () => D, 30, null);
    const fnote = el('p', 'sub', 'No Premium on this account, so songs play in Spotify\'s small player in the corner. Search and playlists still work. Safari may limit it to previews; Chrome or Firefox can play the full song when you are logged in to Spotify there.'); fnote.hidden = true; wrap.insertBefore(fnote, np); api('/me').then(me => { if (me && me.product && me.product !== 'premium') { freeMode = true; ui && ui.refresh(); } }).catch(e => { freeMode = true; fnote.textContent = e.message + ' You can still paste a Spotify link below, or use Chrome with "React to computer sound" on the music wallpapers.'; ui && ui.refresh(); lib.hidden = true; const pf = el('div'); wrap.appendChild(pf); freeView(pf); });
    ui = { refresh() { gate.hidden = !!devId || freeMode; fnote.hidden = !freeMode; np.hidden = freeMode; if (freeMode) return;  sp.disabled = false; sp.textContent = 'Start Pigment player'; if (st) { tt.textContent = st.name; aa.textContent = st.artist; pp.textContent = st.paused ? 'Play' : 'Pause'; } else { pp.textContent = 'Play'; } }, tick() { if (!st) return; const p = st.paused ? st.pos : st.pos + (performance.now() - st.at); tm.textContent = fmt(p) + ' / ' + fmt(st.dur); if (!drag) pr.value = Math.min(1000, p / st.dur * 1000); } };
    ui.refresh(); if (!window.__spTimer) window.__spTimer = setInterval(() => { if (ui && !$('#p-music').hidden) ui.tick(); }, 400);
  }

  /* ---------- paste a Spotify link, play it in Spotify's own embedded player (no sign-in, no Premium) ---------- */
  let ifApi = null;
  function loadIframeApi() { return new Promise(res => { if (ifApi) return res(ifApi); window.onSpotifyIframeApiReady = a => { ifApi = a; res(a); }; const s = document.createElement('script'); s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true; s.onerror = () => toast('Could not load the Spotify player.'); document.head.appendChild(s); }); }
  const LINK = /^https:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album|playlist|episode)\/([A-Za-z0-9]+)/;
  let ctrlRef = null, dockUri = '';
  function closeDock() { try { ctrlRef && ctrlRef.destroy && ctrlRef.destroy(); } catch (e) { } ctrlRef = null; dockUri = ''; const d = $('#spdock'); if (d) d.remove(); st = null; window.__beat = null; window.__aud = null; window.__spHero = null; LS.set('pg_sp_link', ''); stopAnim('music'); }
  function ensureDock() {
    let d = $('#spdock'); if (d) return d; d = el('div'); d.id = 'spdock'; const hd = el('div', 'spdh'), t = el('b', null, 'Spotify'), mn = el('button', null, '–'), cl = el('button', null, '×'); mn.type = cl.type = 'button'; mn.setAttribute('aria-label', 'Minimise player'); cl.setAttribute('aria-label', 'Close player');
    mn.onclick = () => d.classList.toggle('min'); cl.onclick = () => { closeDock(); if (location.hash === '#music') initMusic(); }; hd.append(t, mn, cl); const body = el('div', 'spdb'); const hint = el('small', 'spdhint', 'Press the play button in the player below to start the song.'); hint.style.cssText = 'display:block;padding:0 14px 8px;color:var(--mute)'; d.append(hd, hint, body); document.body.appendChild(d); return d;
  }
  async function openDock(type, id) {
    const uri = 'spotify:' + type + ':' + id;
    if (ctrlRef && ctrlRef.loadUri && $('#spdock')) { try { ctrlRef.loadUri(uri); dockUri = uri; ctrlRef.play && ctrlRef.play(); $('#spdock').classList.remove('min'); return; } catch (e) { } }
    try { const dock = ensureDock(), slot = el('div'); const body = $('.spdb', dock); body.textContent = ''; body.appendChild(slot); dock.classList.remove('min'); const api = await loadIframeApi(); dockUri = uri; const fb = setTimeout(() => { if (!ctrlRef) { const a = el('a', 'pill sm', 'Spotify\'s player did not load. Open it in Spotify'); a.href = 'https://open.spotify.com/' + type + '/' + id; a.target = '_blank'; a.rel = 'noopener'; a.style.margin = '10px'; slot.textContent = ''; slot.appendChild(a); } }, 7000); api.createController(slot, { uri, width: '100%', height: type === 'track' || type === 'episode' ? 152 : 352 }, ctrl => { clearTimeout(fb); ctrlRef = ctrl; try { ctrl.play && ctrl.play(); } catch (x) { } ctrl.addListener('playback_update', e => { const d = e.data || {}; st = { paused: !!d.isPaused, pos: d.position || 0, dur: d.duration || 1, at: performance.now(), id }; beatOn(); }); }); } catch (e) { toast('Could not start the player.'); }
  }
  async function playLink(url, host) {
    const m = LINK.exec((url || '').trim()); if (!m) { toast('Paste a link that starts with https://open.spotify.com/'); return; }
    const uri = 'spotify:' + m[1] + ':' + m[2];
    if (uri !== dockUri) { try { const r = await fetch('https://open.spotify.com/oembed?url=' + encodeURIComponent(m[0])), j = await r.json(); if (okImg(j.thumbnail_url)) setArt(j.thumbnail_url); } catch (e) { toast('Could not fetch the album art. The player still works.'); } }
    LS.set('pg_sp_link', m[0]); host.textContent = ''; const c = el('div', 'spw'); host.appendChild(c);
    if (!D) D = Object.assign({}, byId('vinyl-midnight') || ALL.find(d => d.style === 'vinyl'), { id: 'spotify', name: 'Spotify', o: {} }); window.__spHero = D;
    const stage = el('div', 'spstage'), cv = makeCanvas(1280, 800, 'spcv'); stage.appendChild(cv); c.appendChild(stage);
    const bar = el('div', 'chips'); [['vinyl', 'Vinyl'], ['eq', 'Equalizer'], ['pulse', 'Pulse'], ['wavebeat', 'Soundwave']].forEach(([k, l]) => { const b = el('button', 'chip' + (D.style === k ? ' on' : ''), l); b.type = 'button'; b.onclick = () => { D.style = k; D.colors = ALL.find(d => d.style === k).colors.slice(); if (auto) setTimeout(matchColours, 50); $$('.chip', bar).forEach(x => x.classList.toggle('on', x === b)); }; bar.appendChild(b); });
    const tools = el('div', 'acts'), fs = el('button', 'pill line sm', 'Full screen'); fs.type = 'button'; fs.onclick = () => { (stage.requestFullscreen || stage.webkitRequestFullscreen || (() => toast('Full screen is not available here.'))).call(stage); };
    const au = el('button', 'pill line sm', 'Colours from art: ' + (auto ? 'on' : 'off')); au.type = 'button'; au.onclick = () => { auto = !auto; au.textContent = 'Colours from art: ' + (auto ? 'on' : 'off'); if (auto) matchColours(); }; const op = el('a', 'pill line sm', 'Open in Spotify'); op.href = m[0]; op.target = '_blank'; op.rel = 'noopener'; const ch = el('button', 'pill line sm', 'Change song'); ch.type = 'button'; ch.onclick = () => { closeDock(); initMusic(); };
    tools.append(fs, au, op, ch); c.append(bar, tools);
    c.appendChild(el('p', 'sub', 'The player is in the corner of the screen, so the music keeps going when you visit other pages. The wallpaper moves to a steady beat and shows the album art.'));
    c.appendChild(el('p', 'sub', 'Only hearing 30-second previews? Spotify\'s player can only see your login if the browser allows it. Press "Open in Spotify" to play the full song there.'));
    startAnim('music', cv, () => D, 30, null); if (auto) setTimeout(matchColours, 900);
    if (uri === dockUri && $('#spdock')) return;
    await openDock(m[1], m[2]);
  }
  function freeView(host) {
    const c = el('div', 'cz'); host.appendChild(c); const s = el('section'); c.appendChild(s); s.appendChild(el('h3', null, 'Or paste a Spotify link'));
    s.appendChild(el('p', 'sub', 'In Spotify, open a song, album or playlist, choose Share, then Copy link, and paste it here. It plays in Spotify\'s own player and your wallpaper shows the album art and moves to the beat.'));
    const f = el('form', 'acts'), i = el('input'); i.placeholder = 'https://open.spotify.com/track/...'; i.setAttribute('aria-label', 'Spotify link'); i.style.cssText = 'flex:1;min-width:200px;padding:11px 16px;border:1px solid var(--line);border-radius:999px;font:inherit;background:transparent;color:var(--fg)'; const b = el('button', 'pill accent', 'Play'); b.type = 'submit'; f.append(i, b); s.appendChild(f); f.onsubmit = e => { e.preventDefault(); playLink(i.value, host); };
  }

  /* ---------- wallpaper-only page for Lively (Windows) and Plash (Mac): pigment...#wall ---------- */
  const WALLS = { wall: 'vinyl', 'wall-eq': 'eq', 'wall-pulse': 'pulse', 'wall-wave': 'wavebeat' };
  function wallOff() { const v = $('#wallv'); if (v) { if (v._key) document.removeEventListener('keydown', v._key); v.remove(); } stopAnim('wall'); document.documentElement.classList.remove('wallmode'); }
  function wallOn() {
    const key = WALLS[location.hash.slice(1)]; if (!key) return wallOff(); if ($('#wallv')) wallOff();
    document.documentElement.classList.add('wallmode'); const v = el('div'); v.id = 'wallv'; const cv = makeCanvas(1920, 1080); v.appendChild(cv); document.body.appendChild(v);
    const base = ALL.find(d => d.style === key); const WD = Object.assign({}, base, { id: 'wall', name: 'Music wall', o: {} }); D = WD; window.__spHero = null;
    startAnim('wall', cv, () => WD, 30, null);
    { const sw = el('div'); sw.style.cssText = 'position:fixed;left:50%;top:22px;transform:translateX(-50%);z-index:2147483001;display:flex;gap:8px;padding:8px;border-radius:99px;background:rgba(0,0,0,.45);backdrop-filter:blur(8px);opacity:0;transition:opacity .4s'; [['Vinyl', 'wall'], ['Equalizer', 'wall-eq'], ['Pulse', 'wall-pulse'], ['Soundwave', 'wall-wave']].forEach(([l, h], i) => { const b = el('button', null, (i + 1) + ' ' + l); b.type = 'button'; b.style.cssText = 'padding:8px 14px;border:0;border-radius:99px;font:600 13px system-ui;cursor:pointer;color:' + (location.hash.slice(1) === h ? '#111' : '#fff') + ';background:' + (location.hash.slice(1) === h ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.15)'); b.onclick = () => { location.hash = h; }; sw.appendChild(b); }); v.appendChild(sw); let tm; const show = () => { sw.style.opacity = '1'; clearTimeout(tm); tm = setTimeout(() => { sw.style.opacity = '0'; }, 3000); }; v.addEventListener('pointermove', show); show();
      v._key = e => { const h = ['wall', 'wall-eq', 'wall-pulse', 'wall-wave'][+e.key - 1]; if (h) location.hash = h; }; document.addEventListener('keydown', v._key); }
    if (!MIC && !/Lively/i.test(navigator.userAgent) && navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) { const lb = el('button', null, 'Listen to my music'); lb.type = 'button'; lb.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483001;padding:12px 22px;border:0;border-radius:99px;background:rgba(255,255,255,.88);color:#111;font:600 15px system-ui;cursor:pointer;transition:opacity .6s'; v.appendChild(lb); let hid; const hide = () => { lb.style.opacity = '0'; lb.style.pointerEvents = 'none'; }; lb.onclick = async () => { lb.textContent = 'Choose Chrome Tab, tick Share tab audio'; if (await startAudio('sys')) hide(); else lb.textContent = 'Listen to my music'; }; }
    const A = () => window.__aud || (window.__aud = new Array(48).fill(0));
    window.livelyAudioListener = arr => { try { const a = A(), n = arr.length; for (let i = 0; i < 48; i++) { let m = 0; for (let k = Math.floor(i * n / 48); k < Math.max(Math.floor(i * n / 48) + 1, Math.floor((i + 1) * n / 48)); k++) m = Math.max(m, arr[k] || 0); a[i] = Math.min(1, m * 1.5); } } catch (e) { } };
    window.livelyCurrentTrack = data => { try { const t = typeof data === 'string' ? JSON.parse(data) : data; if (t && t.Thumbnail) { setArt(/^data:/.test(t.Thumbnail) ? t.Thumbnail : 'data:image/png;base64,' + t.Thumbnail); setTimeout(() => { try { if (window.__art && window.__art.width) WD.colors = paletteFromImage(window.__art); } catch (e) { } }, 700); } else { setArt(null); } } catch (e) { } };
  }
  const wcss = el('style'); wcss.textContent = 'html.wallmode,html.wallmode body{overflow:hidden;background:#000}html.wallmode body>*:not(#wallv){display:none!important}#wallv{position:fixed;inset:0;z-index:2147483000;background:#000}#wallv canvas{width:100%;height:100%;object-fit:cover;display:block}'; document.head.appendChild(wcss);
  addEventListener('hashchange', wallOn);
  function wallCard(host) {
    const c = el('div', 'cz'); c.style.marginTop = '22px'; host.appendChild(c); const s = el('section'); c.appendChild(s); s.appendChild(el('h3', null, 'Use it as your desktop wallpaper'));
    s.appendChild(el('p', 'sub', 'A menu-free page that shows only the music wallpaper. Windows: Lively Wallpaper can feed it your computer\'s sound and the current song\'s album art by itself (nothing to allow, headphones included). Mac: Plash shows it, but a Mac wallpaper app cannot hear your music, so it moves to a steady beat.'));
    [['Vinyl', 'wall'], ['Equalizer', 'wall-eq'], ['Pulse', 'wall-pulse'], ['Soundwave', 'wall-wave']].forEach(([l, h]) => { const r = el('div', 'acts'), u = SITE + '#' + h, code = el('code', null, u); code.style.cssText = 'padding:6px 10px;border-radius:10px;background:var(--soft);word-break:break-all'; const cp = el('button', 'pill line sm', 'Copy ' + l); cp.type = 'button'; cp.onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => toast('Copied'), () => toast('Select and copy it by hand')); }; r.append(cp, code); s.appendChild(r); });
    s.appendChild(el('p', 'sub', 'In Lively: Add Wallpaper, paste the address, press Open. In Plash: Add Website, paste the address.'));
  }
  window.initMusic = function () {
    const host = $('#p-music'); host.textContent = ''; const head = el('div', 'head'); const d = el('div'); d.append(el('div', 'kick', 'Music'), el('h2', 'h2', 'Your music, on your wallpaper')); head.appendChild(d); host.appendChild(head);
    const lk = LS.get('pg_sp_link', ''); if (signedIn()) playerView(host); else if (lk) playLink(lk, host); else { setupView(host); const sp = el('div'); sp.style.height = '22px'; host.appendChild(sp); freeView(host); } wallCard(host);
  };
  addEventListener('hashchange', () => { if (location.hash !== '#music') stopAnim('music'); });
  const css = el('style'); css.textContent = '#spdock{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));width:min(360px,calc(100vw - 32px));z-index:42;background:var(--card);border-radius:18px;box-shadow:0 14px 40px rgba(0,0,0,.28),0 0 0 1px var(--line);overflow:hidden}#spdock .spdh{display:flex;align-items:center;gap:6px;padding:8px 8px 8px 14px}#spdock .spdh b{flex:1}#spdock .spdh button{width:28px;height:28px;border-radius:50%;background:var(--soft);font-size:18px;line-height:1}#spdock.min .spdb,#spdock.min .spdhint{display:none}#spdock iframe{display:block;border:0}.spw{display:grid;gap:14px;max-width:900px}.spstage{background:#000;border-radius:24px;overflow:hidden;aspect-ratio:16/10}.spstage:fullscreen{border-radius:0;aspect-ratio:auto}.spcv{width:100%;height:100%;display:block;object-fit:cover}.spnp{display:grid;gap:10px;border:1px solid var(--line);border-radius:22px;padding:16px 18px;background:var(--card)}.spmeta{display:grid}.spmeta b{font:700 20px/1.2 var(--display)}.spmeta span{color:var(--mute)}.sprow{display:flex;gap:12px;align-items:center}.sprow input{flex:1;accent-color:var(--accent)}.spgate{display:grid;gap:8px;justify-items:start}.splist{display:grid;gap:6px}.sprowbtn{display:flex;gap:12px;align-items:center;text-align:left;padding:6px;border-radius:14px}.sprowbtn:hover{background:var(--soft)}.sprowbtn img{width:44px;height:44px;border-radius:8px;object-fit:cover;background:var(--soft)}.sprowbtn span{display:grid;min-width:0}.sprowbtn small{color:var(--mute)}'; document.head.appendChild(css);

  /* coming back from Spotify's sign-in page */
  const qs = new URLSearchParams(location.search);
  if (qs.get('code') && LS.get('pg_sp_v', '')) {
    const code = qs.get('code'); history.replaceState(null, '', location.pathname + '#music'); route();
    tokenReq({ grant_type: 'authorization_code', code, redirect_uri: redirect(), client_id: cid(), code_verifier: LS.get('pg_sp_v', '') }).then(() => toast('Signed in to Spotify')).catch(e => toast('Spotify sign-in failed: ' + e.message)).then(() => { LS.set('pg_sp_v', ''); route(); });
  } else if (qs.get('error')) { history.replaceState(null, '', location.pathname + '#music'); route(); }
  if (WALLS[location.hash.slice(1)]) wallOn(); else if (location.hash === '#music') route();
})();
