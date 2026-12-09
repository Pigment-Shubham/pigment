/* ---------- Animate tab: bring your own picture to life ---------- */
var AN;
const AN_FX = [['stars', 'Stars'], ['glow', 'Glow'], ['mist', 'Mist'], ['fly', 'Fireflies'], ['sway', 'Sway']], AN_FALL = [['none', 'No weather'], ['snow', 'Snow'], ['rain', 'Rain'], ['embers', 'Embers'], ['petals', 'Petals']];
const AN_PRESETS = [
  ['Dreamy', { fx: { stars: 1, glow: 1, mist: 1, fly: 1, sway: 1 }, fall: 'none', detail: 60, speed: 80 }],
  ['Night sky', { fx: { stars: 1, glow: 1, mist: 0, fly: 1, sway: 1 }, fall: 'none', detail: 75, speed: 100 }],
  ['Misty', { fx: { stars: 0, glow: 1, mist: 1, fly: 0, sway: 1 }, fall: 'none', detail: 55, speed: 60 }],
  ['Snowfall', { fx: { stars: 1, glow: 1, mist: 1, fly: 0, sway: 1 }, fall: 'snow', detail: 55, speed: 80 }],
  ['Rainy', { fx: { stars: 0, glow: 0, mist: 1, fly: 0, sway: 1 }, fall: 'rain', detail: 60, speed: 120 }],
  ['Fireflies', { fx: { stars: 0, glow: 1, mist: 0, fly: 1, sway: 1 }, fall: 'none', detail: 70, speed: 90 }],
  ['Embers', { fx: { stars: 0, glow: 1, mist: 0, fly: 0, sway: 1 }, fall: 'embers', detail: 65, speed: 90 }],
  ['Calm', { fx: { stars: 1, glow: 1, mist: 0, fly: 0, sway: 0 }, fall: 'none', detail: 30, speed: 60 }]];
function anFresh() { return { img: null, name: 'Animated photo', colors: PALS[0][1].slice(), dev: 'desk', detail: 50, speed: 100, water: false, horizon: 66, calm: false, size: null, fx: { stars: 1, glow: 1, mist: 1, fly: 1, sway: 1 }, fall: 'none', size0: null, saved: false, trim: [0, 0, 0, 0], focus: [.5, .5] }; }
function anD() { return { id: 'animate', style: 'photolive', name: AN.name, colors: AN.colors, seed: 7, o: { detail: AN.detail, speed: AN.speed / 100, water: AN.water, horizon: AN.horizon / 100, fx: Object.assign({}, AN.fx), fall: AN.fall, trim: AN.trim.slice(), focus: AN.focus.slice(), calm: AN.dev === 'phone' && AN.calm } }; }
/* ----- picture storage for saved items (IndexedDB, stays on this device) ----- */
function phDB() { return new Promise((res, rej) => { const r = indexedDB.open('pigment-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('p'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function phPut(id, blob) { const db = await phDB(); return new Promise((res, rej) => { const t = db.transaction('p', 'readwrite'); t.objectStore('p').put(blob, id); t.oncomplete = () => res(); t.onerror = () => rej(t.error); }); }
async function phGet(id) { const db = await phDB(); return new Promise((res, rej) => { const q = db.transaction('p').objectStore('p').get(id); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); }
async function phDel(id) { try { const db = await phDB(); db.transaction('p', 'readwrite').objectStore('p').delete(id); if (window.PHOTOS) delete window.PHOTOS[id]; } catch (e) {} }
async function phLoad(ids) { window.PHOTOS = window.PHOTOS || {}; for (const id of ids) { if (window.PHOTOS[id]) continue; try { const b = await phGet(id); if (!b) continue; const im = new Image(); await new Promise(r => { im.onload = r; im.onerror = r; im.src = URL.createObjectURL(b); }); window.PHOTOS[id] = im; } catch (e) {} } }
async function anSave() {
  if (!AN.img) { toast('Choose a picture first.'); return; }
  try {
    const im = AN.img, k = Math.min(1, 1920 / Math.max(im.width, im.height)), c = makeCanvas(Math.round(im.width * k), Math.round(im.height * k)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .88)), pid = 'p' + Date.now(); await phPut(pid, blob); window.PHOTOS = window.PHOTOS || {}; window.PHOTOS[pid] = im;
    const d = anD(), l = saved(); l.unshift({ id: 'u' + Date.now(), style: 'photolive', name: d.name, colors: d.colors.slice(), seed: d.seed, photo: pid, o: d.o }); LS.set('pg_saved', l); updSaved();
    AN.saved = true; anSync(); toast('Saved! Find it under Saved in the menu.');
  } catch (e) { toast('Could not save that picture on this device.'); }
}
function anLoad(d) { if (!AN) AN = anFresh(); AN.name = d.name; AN.colors = d.colors.slice(); const o = d.o || {}; AN.detail = o.detail == null ? 50 : o.detail; AN.speed = Math.round((o.speed || 1) * 100); AN.water = !!o.water; AN.horizon = Math.round((o.horizon || .66) * 100); AN.fx = Object.assign({ stars: 1, glow: 1, mist: 1, fly: 1, sway: 1 }, o.fx || {}); AN.fall = o.fall || 'none'; AN.trim = (o.trim || [0, 0, 0, 0]).slice(); AN.focus = (o.focus || [.5, .5]).slice(); AN.dev = 'desk'; AN.saved = false; const im = window.PHOTOS && window.PHOTOS[d.photo]; if (im) { AN.img = im; window.__photo = im; } location.hash = '#animate'; if (!$('#p-animate').hidden) initAnimate(); }
/* ----- describe it: Claude when available, plain keywords otherwise ----- */
function anKeywords(text) {
  const t = ' ' + text.toLowerCase() + ' ', has = re => re.test(t), fx = { stars: 0, glow: 0, mist: 0, fly: 0, sway: 1 }, c = { fx, fall: 'none', detail: 75, speed: 100, water: false };
  if (has(/star|night|sky|galaxy|space|twinkl|sparkl/)) fx.stars = 1; if (has(/glow|moon|sun|light|neon|bright|shin/)) fx.glow = 1; if (has(/mist|fog|cloud|haze|steam|smoke|dream/)) fx.mist = 1; if (has(/firefl|magic|fairy|dust|pollen|float/)) fx.fly = 1;
  if (has(/snow|winter|flake/)) c.fall = 'snow'; else if (has(/rain|storm|drizzle|wet/)) c.fall = 'rain'; else if (has(/ember|fire|lava|campfire|ash/)) c.fall = 'embers'; else if (has(/petal|blossom|sakura|cherry|flower/)) c.fall = 'petals';
  if (has(/water|sea|ocean|lake|river|waves?|reflection|pond/)) c.water = true;
  if (has(/calm|slow|gentle|soft|subtle|relax|peace/)) { c.speed = 60; c.detail = 35; } if (has(/fast|lively|intense|busy|energetic|wild/)) { c.speed = 150; c.detail = 80; } if (has(/still|no sway|steady/)) fx.sway = 0;
  if (!Object.values(fx).slice(0, 4).some(Boolean) && c.fall === 'none' && !c.water) { fx.stars = 1; fx.glow = 1; fx.mist = 1; }
  return c;
}
async function anSample() { try { return window.claude && window.claude.use ? await window.claude.use('sample') : null; } catch (e) { return null; } }
async function anAsk(text) {
  if (!AN) AN = anFresh(); let cfg = null, via = 'basic', sample = await anSample();
  if (sample) { try {
    const r = await sample('You control animation effects for a wallpaper made from a picture. Turn the request into settings. Reply with ONLY JSON: {"reply":"one friendly sentence","stars":true|false,"glow":true|false,"mist":true|false,"fireflies":true|false,"sway":true|false,"weather":"none|snow|rain|embers|petals","water":true|false,"strength":0-100,"speed":25-200}. Use water only if the picture likely has water. Request: ' + text, { cache: false, modelTier: 'quick' });
    const m = /\{[\s\S]*\}/.exec(r && r.text || ''), j = m && JSON.parse(m[0]); if (j) { cfg = { fx: { stars: +!!j.stars, glow: +!!j.glow, mist: +!!j.mist, fly: +!!j.fireflies, sway: +(j.sway !== false) }, fall: ['snow', 'rain', 'embers', 'petals'].includes(j.weather) ? j.weather : 'none', water: !!j.water, detail: Math.max(0, Math.min(100, +j.strength || 55)), speed: Math.max(25, Math.min(200, +j.speed || 100)), reply: String(j.reply || '') }; via = 'claude'; }
  } catch (e) {} }
  if (!cfg) cfg = anKeywords(text);
  AN.fx = Object.assign({ stars: 0, glow: 0, mist: 0, fly: 0, sway: 1 }, cfg.fx); AN.fall = cfg.fall; AN.water = !!cfg.water; AN.detail = Math.max(70, cfg.detail); AN.speed = cfg.speed; AN.saved = false;
  if (!$('#p-animate').hidden && AN.syncUI) AN.syncUI();
  const on = AN_FX.filter(([k]) => AN.fx[k]).map(([, l]) => l.toLowerCase()).concat(AN.fall !== 'none' ? [AN.fall] : [], AN.water ? ['water shimmer'] : []);
  return { reply: (cfg.reply || 'Done.') + ' Now on: ' + (on.join(', ') || 'nothing') + '.' + (AN.img ? '' : ' Choose a picture to see it.'), via };
}
function initAnimate() {
  if (!AN) AN = anFresh();
  const root = $('#p-animate');
  if (!root.dataset.built) {
    root.innerHTML = '<div class="head"><div><div class="kick">Animate</div><h2 class="h2" style="margin-top:8px">Bring your picture to life</h2></div></div>' +
      '<div class="studio"><div class="panel">' +
      '<div><h4>Your picture</h4><p class="muted" style="margin:0 0 10px">Pick any wallpaper you love. Screenshots are fine: the menu bar and dock are trimmed off for you.</p><label class="pill accent" style="cursor:pointer;display:inline-flex" id="anPick">Choose a picture<input id="anFile" type="file" accept="image/*" hidden></label></div>' +
      '<div><h4>Describe how it should move</h4><div style="display:flex;gap:8px;flex-wrap:wrap"><input id="anAi" maxlength="140" placeholder="e.g. twinkling stars and falling snow" style="flex:1;min-width:150px;padding:10px 14px;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:inherit;font:inherit"><button class="pill line" id="anAiGo" type="button">Make it move</button></div><small class="muted" id="anAiNote"></small></div>' +
      '<div><h4>Fit the picture</h4><div class="acts"><button class="pill line" id="anFit" type="button">Auto-fit picture</button><button class="pill line" id="anMac" type="button">Remove menu bar &amp; dock</button></div><div class="sl"><div><span>Trim top</span><span id="anVt"></span></div><input type="range" id="anTt" min="0" max="20" step=".5"></div><div class="sl"><div><span>Trim bottom</span><span id="anVb"></span></div><input type="range" id="anTb" min="0" max="25" step=".5"></div><div class="sl"><div><span>Trim sides</span><span id="anVl"></span></div><input type="range" id="anTl" min="0" max="20" step=".5"></div><small class="muted" id="anFitNote">Auto-fit crops out a menu bar and dock if it finds them, and centres on the bright part of your picture.</small></div>' +
      '<div><h4>Looks</h4><div class="chips" id="anPre"></div></div>' +
      '<div><h4>Effects</h4><div class="acts" id="anFx"></div><div class="acts" style="margin-top:8px"><select class="pill line" id="anFall" aria-label="Weather"></select><button class="pill line" id="anWater" type="button">Water shimmer</button></div></div>' +
      '<div class="sl"><div><span>Strength</span><span id="anVd"></span></div><input type="range" id="anD" min="0" max="100"></div>' +
      '<div class="sl"><div><span>Speed</span><span id="anVs"></span></div><input type="range" id="anS" min="25" max="200" step="5"></div>' +
      '<div class="sl" id="anHz" hidden><div><span>Water starts at</span><span id="anVh"></span></div><input type="range" id="anH" min="30" max="95"></div>' +
      '<div class="acts"><button class="pill line" id="anCalm" type="button" hidden>Calm clock area</button><select class="pill line" id="anSize" aria-label="Size"></select></div>' +
      '<div class="acts"><button class="pill accent" id="anSave" type="button">Save to collection</button><button class="pill line" id="anLoop" type="button">Loop video</button><button class="pill line" id="anLive" type="button">Live file (.html)</button><button class="pill line" id="anStill" type="button">Still image</button></div>' +
      '<p class="muted" id="anNote" style="margin:0">Loop video is a seamless 16 second mp4 that apps like Wallspace, Plash and Lively can use.</p></div>' +
      '<div class="stagebig"><div style="width:100%;display:flex;flex-direction:column;align-items:center"><div class="stagetop"><div class="kick" id="anName" style="align-self:center">Nothing yet</div><div class="seg" id="anDev"><button data-d="phone">Phone</button><button data-d="desk" class="on">Desktop</button></div></div><div id="anStage" style="width:100%;display:grid;place-items:center"></div></div></div></div>';
    $('#anFile').onchange = e => { const f = e.target.files && e.target.files[0]; if (!f) return; const im = new Image(); im.onload = () => { window.__photo = im; AN.img = im; AN.name = (f.name || '').replace(/\.[a-z0-9]+$/i, '').replace(/[-_]+/g, ' ').trim().slice(0, 30) || 'Animated photo'; AN.saved = false; try { AN.colors = paletteFromImage(im); } catch (x) {} try { const r = plDetect(im); AN.trim = r.trim.slice(); AN.focus = r.focus.slice(); } catch (x) {} anBuild(); toast('Your picture is moving.'); }; im.onerror = () => toast('Could not open that image.'); im.src = URL.createObjectURL(f); e.target.value = ''; };
    const sl = (id, vid, key, fmt) => { const r = $(id); r.oninput = () => { AN[key] = +r.value; AN.saved = false; $(vid).textContent = fmt(AN[key]); }; };
    sl('#anD', '#anVd', 'detail', v => v); sl('#anS', '#anVs', 'speed', v => (v / 100).toFixed(2).replace(/0$/, '') + '×'); sl('#anH', '#anVh', 'horizon', v => v + '%');
    AN_FX.forEach(([k, l]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pill line'; b.dataset.k = k; b.onclick = () => { AN.fx[k] = AN.fx[k] ? 0 : 1; AN.saved = false; anSync(); }; $('#anFx').appendChild(b); });
    AN_FALL.forEach(([v, l]) => { const o = document.createElement('option'); o.value = v; o.textContent = l; $('#anFall').appendChild(o); }); $('#anFall').onchange = () => { AN.fall = $('#anFall').value; AN.saved = false; };
    AN_PRESETS.forEach(([n, c]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = n; b.onclick = () => { AN.fx = Object.assign({}, c.fx); AN.fall = c.fall; AN.detail = c.detail; AN.speed = c.speed; AN.saved = false; anSync(); }; $('#anPre').appendChild(b); });
    const tr = (id, vid, idx, both) => { const r = $(id); r.oninput = () => { const v = +r.value / 100; if (both) { AN.trim[2] = v; AN.trim[3] = v; } else AN.trim[idx] = v; AN.saved = false; $(vid).textContent = r.value + '%'; }; };
    tr('#anTt', '#anVt', 0); tr('#anTb', '#anVb', 1); tr('#anTl', '#anVl', 0, true);
    $('#anFit').onclick = () => { if (!AN.img) { toast('Choose a picture first.'); return; } const r = plDetect(AN.img); AN.trim = r.trim.slice(); AN.focus = r.focus.slice(); AN.saved = false; anSync(); $('#anFitNote').textContent = r.trim[0] || r.trim[1] ? 'Trimmed ' + (r.trim[0] ? 'the menu bar' : '') + (r.trim[0] && r.trim[1] ? ' and ' : '') + (r.trim[1] ? 'the dock' : '') + ', and centred on the bright part. Nudge the sliders if needed.' : 'No menu bar or dock found. Centred on the bright part of your picture.'; };
    $('#anMac').onclick = () => { if (!AN.img) { toast('Choose a picture first.'); return; } AN.trim = [.027, .095, 0, 0]; AN.saved = false; anSync(); $('#anFitNote').textContent = 'Trimmed a standard Mac menu bar and dock. Nudge the sliders if needed.'; };
    $('#anWater').onclick = () => { AN.water = !AN.water; AN.saved = false; anSync(); };
    $('#anCalm').onclick = () => { AN.calm = !AN.calm; anSync(); };
    $$('#anDev button').forEach(b => b.onclick = () => { AN.dev = b.dataset.d; AN.size = null; anBuild(); });
    $('#anSize').onchange = () => { AN.size = $('#anSize').value; };
    const go = async () => { const t = $('#anAi').value.trim(); if (!t) return; $('#anAiNote').textContent = 'Thinking…'; const r = await anAsk(t); $('#anAiNote').textContent = r.reply; };
    $('#anAiGo').onclick = go; $('#anAi').onkeydown = e => { if (e.key === 'Enter') go(); };
    const need = () => { if (!AN.img) { toast('Choose a picture first.'); return false; } return true; };
    $('#anSave').onclick = anSave;
    if (!TOUCH) $('#anLoop').after(loopQSel());
    $('#anLoop').onclick = () => { if (need()) recordLoop(anD(), AN.dev === 'phone' ? 'phone' : 'desk'); };
    $('#anLive').onclick = () => { if (need()) saveBlob(new Blob([liveHTML(anD())], { type: 'text/html' }), 'animated-photo-live.html'); };
    $('#anStill').onclick = () => { if (need()) download(anD(), AN.dev, $('#anSize').value); };
    if (TOUCH) $('#anLive').hidden = true;
    AN.syncUI = anSync; root.dataset.built = '1';
  }
  anBuild();
}
function anSync() {
  $('#anD').value = AN.detail; $('#anVd').textContent = AN.detail; $('#anS').value = AN.speed; $('#anVs').textContent = (AN.speed / 100).toFixed(2).replace(/0$/, '') + '×'; $('#anH').value = AN.horizon; $('#anVh').textContent = AN.horizon + '%';
  $('#anTt').value = AN.trim[0] * 100; $('#anVt').textContent = (AN.trim[0] * 100).toFixed(1).replace(/\.0$/, '') + '%'; $('#anTb').value = AN.trim[1] * 100; $('#anVb').textContent = (AN.trim[1] * 100).toFixed(1).replace(/\.0$/, '') + '%'; $('#anTl').value = AN.trim[2] * 100; $('#anVl').textContent = (AN.trim[2] * 100).toFixed(1).replace(/\.0$/, '') + '%';
  $$('#anFx button').forEach(b => { const l = AN_FX.find(x => x[0] === b.dataset.k)[1]; b.textContent = l + (AN.fx[b.dataset.k] ? ' ✓' : ''); }); $('#anFall').value = AN.fall;
  $('#anWater').textContent = AN.water ? 'Water shimmer ✓' : 'Water shimmer'; $('#anHz').hidden = !AN.water;
  $('#anCalm').hidden = AN.dev !== 'phone'; $('#anCalm').textContent = AN.calm ? 'Calm clock area ✓' : 'Calm clock area';
  $$('#anDev button').forEach(b => b.classList.toggle('on', b.dataset.d === AN.dev));
  const sv = $('#anSave'); sv.textContent = AN.saved ? 'Saved ✓ View in Saved' : 'Save to collection'; sv.onclick = AN.saved ? () => { location.hash = '#saved'; } : anSave;
}
function anBuild() {
  stopAnim('animate'); anSync(); fillSizes($('#anSize'), AN.dev, AN.size);
  const st = $('#anStage'), [W, H] = DIM[AN.dev];
  if (!AN.img) { st.innerHTML = '<div class="empty" style="padding:60px 20px;text-align:center"><p style="margin:0 0 14px">Choose a picture to see it come alive here.</p></div>'; $('#anName').textContent = 'Nothing yet'; return; }
  $('#anName').textContent = AN.name;
  st.innerHTML = '<div class="' + (AN.dev === 'phone' ? 'frame-p' : 'frame-d') + '"><canvas id="anCv" width="' + W + '" height="' + H + '"></canvas></div>';
  startAnim('animate', $('#anCv'), anD, 30, AN.dev === 'desk' ? { menubar: true } : null);
}
if (location.hash.slice(1) === 'animate') initAnimate();
