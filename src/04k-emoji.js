/* ---------- Emoji page: one big sharp emoji, your way ---------- */
var EM;
const EM_PRE = [['Happy', { eyes: 'dot', mouth: 'smile', blush: 1, skin: 0 }], ['Cool', { eyes: 'shades', mouth: 'smile', blush: 0, skin: 0 }], ['Love', { eyes: 'heart', mouth: 'smile', blush: 1, skin: 0 }], ['Wink', { eyes: 'wink', mouth: 'smirk', blush: 1, skin: 0 }], ['Silly', { eyes: 'big', mouth: 'tongue', blush: 0, skin: 0 }], ['Starstruck', { eyes: 'star', mouth: 'grin', blush: 0, skin: 0 }], ['Sleepy', { eyes: 'closed', mouth: 'o', blush: 1, skin: 2 }], ['Sad', { eyes: 'dot', mouth: 'sad', blush: 0, skin: 2, tear: 1 }], ['Alien', { eyes: 'big', mouth: 'flat', blush: 0, skin: 3 }], ['Heart', { shape: 'heart' }], ['Star', { shape: 'star' }]];
const EM_EYES = [['dot', 'Dots'], ['happy', 'Happy'], ['closed', 'Closed'], ['big', 'Big'], ['wink', 'Wink'], ['heart', 'Hearts'], ['star', 'Stars'], ['shades', 'Shades']];
const EM_MOUTH = [['smile', 'Smile'], ['grin', 'Grin'], ['tongue', 'Tongue'], ['o', 'Oh'], ['smirk', 'Smirk'], ['flat', 'Flat'], ['sad', 'Sad']];
const EM_ROT = [['Still', 0], ['Wobble', 1], ['Sway', 6], ['Spin slow', 2], ['Spin', 3], ['Spin fast', 4], ['Flip', 5]];
const EM_SKIN = ['#ffc933', '#ff9ec2', '#6cc7f5', '#8bdc5a', '#b98cf5', '#ff9a5c', '#b4b6c4'];
function emFresh() { return { name: 'Emoji', colors: PALS[0][1].slice(), dev: 'desk', size: null, saved: false, speed: 100, eyes: 'dot', mouth: 'smile', blush: 1, skin: 0, shape: '', tear: 0, sys: '', rot: 1, bob: 1, glow: 1, ring: 1, orbit: 0, orbitShape: 'star', big: 62 }; }
function emD() { return { id: 'emoji', style: 'emojibig', name: EM.name, colors: EM.colors.slice(), seed: 3, o: { eyes: EM.eyes, mouth: EM.mouth, blush: EM.blush, skin: EM.skin, shape: EM.shape, tear: EM.tear, sys: EM.sys, rot: EM.rot, bob: EM.bob, glow: EM.glow, ring: EM.ring, orbit: EM.orbit, orbitShape: EM.orbitShape, size: EM.big, speed: EM.speed / 100, detail: 50, grain: 0 } }; }
function emLoad(d) { if (!EM) EM = emFresh(); const o = d.o || {}; Object.assign(EM, { name: d.name, colors: d.colors.slice(), eyes: o.eyes || 'dot', mouth: o.mouth || 'smile', blush: +!!o.blush, skin: o.skin | 0, shape: o.shape || '', tear: +!!o.tear, sys: o.sys || '', rot: o.rot == null ? 1 : o.rot, bob: o.bob == null ? 1 : o.bob, glow: o.glow == null ? 1 : o.glow, ring: o.ring == null ? 1 : o.ring, orbit: o.orbit | 0, orbitShape: o.orbitShape || 'star', big: o.size || 62, speed: Math.round((o.speed || 1) * 100), saved: false }); location.hash = '#emoji'; if ($('#p-emoji').dataset.built) emBuild(); }
function emSave() { const d = emD(), l = saved(); l.unshift({ id: 'u' + Date.now(), style: 'emojibig', name: d.name, colors: d.colors.slice(), seed: d.seed, o: d.o }); LS.set('pg_saved', l); updSaved(); EM.saved = true; emSync(); toast('Saved! Find it under Saved in the menu.'); }
function emPick(sel, items, key, cb) { const box = $(sel); items.forEach(it => { const v = Array.isArray(it) ? it[0] : it, l = Array.isArray(it) ? it[1] : it, b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = l; b.dataset.v = String(v); b.onclick = () => { EM[key] = (typeof EM[key] === 'number') ? +v : v; EM.shape = key === 'eyes' || key === 'mouth' ? '' : EM.shape; EM.sys = ''; EM.saved = false; emSync(); }; box.appendChild(b); }); }
function initEmoji() {
  if (!EM) EM = emFresh();
  const root = $('#p-emoji');
  if (!root.dataset.built) {
    root.innerHTML = '<div class="head"><div><div class="kick">Emoji</div><h2 class="h2" style="margin-top:8px">One big emoji, your way</h2></div></div>' +
      '<div class="studio"><div class="panel">' +
      '<div><h4>Start from</h4><div class="chips" id="emPre"></div></div>' +
      '<div><h4>Or use a real emoji</h4><p class="muted" style="margin:0 0 8px">Type or paste any emoji from your keyboard. It looks a little softer on big screens than the drawn faces.</p><input id="emSys" maxlength="8" placeholder="e.g. 🔥" style="width:120px;padding:10px 14px;border-radius:999px;border:1px solid var(--line,#8884);background:transparent;color:inherit;font-size:20px"></div>' +
      '<div id="emBuild"><h4>Build your own</h4><div class="muted" style="margin:6px 0">Eyes</div><div class="chips" id="emEyes"></div><div class="muted" style="margin:10px 0 6px">Mouth</div><div class="chips" id="emMouth"></div>' +
      '<div class="muted" style="margin:10px 0 6px">Colour</div><div class="acts" id="emSkin"></div><div class="acts" style="margin-top:8px"><button class="pill line" id="emBlush" type="button"></button><button class="pill line" id="emTear" type="button"></button></div></div>' +
      '<div><h4>Motion</h4><div class="chips" id="emRot"></div><div class="acts" style="margin-top:8px"><button class="pill line" id="emBob" type="button"></button><button class="pill line" id="emGlow" type="button"></button><button class="pill line" id="emRing" type="button"></button></div>' +
      '<div class="acts" style="margin-top:8px"><select class="pill line" id="emOrbit" aria-label="Orbiting sparkles"><option value="0">No sparkles</option><option value="3">3 sparkles</option><option value="5">5 sparkles</option><option value="8">8 sparkles</option></select><select class="pill line" id="emOShape" aria-label="Sparkle shape"><option value="star">Stars</option><option value="heart">Hearts</option></select></div></div>' +
      '<div class="sl"><div><span>Size</span><span id="emVb"></span></div><input type="range" id="emB" min="30" max="95"></div>' +
      '<div class="sl"><div><span>Speed</span><span id="emVs"></span></div><input type="range" id="emS" min="25" max="200" step="5"></div>' +
      '<div><h4>Background</h4><div class="chips" id="emPal"></div></div>' +
      '<div class="acts"><select class="pill line" id="emSize" aria-label="Size"></select></div>' +
      '<div class="acts"><button class="pill accent" id="emSave" type="button">Save to collection</button><button class="pill line" id="emLoop" type="button">Loop video</button><button class="pill line" id="emLive" type="button">Live file (.html)</button><button class="pill line" id="emStill" type="button">Still image</button></div>' +
      '<p class="muted" style="margin:0">Drawn faces stay sharp at any size, even 4K. Loop video is a seamless 16 second mp4.</p></div>' +
      '<div class="stagebig"><div style="width:100%;display:flex;flex-direction:column;align-items:center"><div class="stagetop"><div class="kick" id="emName" style="align-self:center">Emoji</div><div class="seg" id="emDev"><button data-d="phone">Phone</button><button data-d="desk" class="on">Desktop</button></div></div><div id="emStage" style="width:100%;display:grid;place-items:center"></div></div></div></div>';
    EM_PRE.forEach(([n, c]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = n; b.onclick = () => { Object.assign(EM, { shape: '', tear: 0, sys: '' }, c); EM.name = n + ' emoji'; EM.saved = false; emSync(); }; $('#emPre').appendChild(b); });
    emPick('#emEyes', EM_EYES, 'eyes'); emPick('#emMouth', EM_MOUTH, 'mouth');
    EM_SKIN.forEach((c, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pill line'; b.style.cssText = 'width:34px;height:34px;padding:0;border-radius:50%;background:' + c; b.setAttribute('aria-label', 'Colour ' + (i + 1)); b.dataset.i = i; b.onclick = () => { EM.skin = i; EM.shape = ''; EM.sys = ''; EM.saved = false; emSync(); }; $('#emSkin').appendChild(b); });
    EM_ROT.forEach(([l, v]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = l; b.dataset.v = v; b.onclick = () => { EM.rot = v; EM.saved = false; emSync(); }; $('#emRot').appendChild(b); });
    [['#emBlush', 'blush', 'Blush'], ['#emTear', 'tear', 'Tear'], ['#emBob', 'bob', 'Bounce'], ['#emGlow', 'glow', 'Glow'], ['#emRing', 'ring', 'Pulse rings']].forEach(([id, k, l]) => { $(id).dataset.l = l; $(id).onclick = () => { EM[k] = EM[k] ? 0 : 1; EM.shape = EM.shape; EM.saved = false; emSync(); }; });
    $('#emSys').oninput = () => { EM.sys = $('#emSys').value.trim(); EM.shape = ''; EM.saved = false; emSync(); };
    $('#emOrbit').onchange = () => { EM.orbit = +$('#emOrbit').value; EM.saved = false; }; $('#emOShape').onchange = () => { EM.orbitShape = $('#emOShape').value; EM.saved = false; };
    const sl = (id, vid, key, fmt) => { const r = $(id); r.oninput = () => { EM[key] = +r.value; EM.saved = false; $(vid).textContent = fmt(EM[key]); }; };
    sl('#emB', '#emVb', 'big', v => v + '%'); sl('#emS', '#emVs', 'speed', v => (v / 100).toFixed(2).replace(/0$/, '') + '×');
    PALS.slice(0, 18).forEach(p => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = p[0]; b.onclick = () => { EM.colors = p[1].slice(); EM.saved = false; emSync(); }; $('#emPal').appendChild(b); });
    $$('#emDev button').forEach(b => b.onclick = () => { EM.dev = b.dataset.d; EM.size = null; emBuild(); });
    $('#emSize').onchange = () => { EM.size = $('#emSize').value; };
    if (!TOUCH) $('#emLoop').after(loopQSel());
    $('#emLoop').onclick = () => recordLoop(emD(), EM.dev === 'phone' ? 'phone' : 'desk');
    $('#emLive').onclick = () => saveBlob(new Blob([liveHTML(emD())], { type: 'text/html' }), 'emoji-live.html');
    $('#emStill').onclick = () => download(emD(), EM.dev, $('#emSize').value);
    if (TOUCH) $('#emLive').hidden = true;
    root.dataset.built = '1';
  }
  emBuild();
}
function emSync() {
  $('#emB').value = EM.big; $('#emVb').textContent = EM.big + '%'; $('#emS').value = EM.speed; $('#emVs').textContent = (EM.speed / 100).toFixed(2).replace(/0$/, '') + '×';
  $$('#emEyes .chip').forEach(b => b.classList.toggle('on', !EM.shape && !EM.sys && b.dataset.v === EM.eyes)); $$('#emMouth .chip').forEach(b => b.classList.toggle('on', !EM.shape && !EM.sys && b.dataset.v === EM.mouth));
  $$('#emRot .chip').forEach(b => b.classList.toggle('on', +b.dataset.v === EM.rot)); $$('#emSkin button').forEach(b => b.style.outline = +b.dataset.i === EM.skin ? '2px solid currentColor' : 'none');
  [['#emBlush', 'blush'], ['#emTear', 'tear'], ['#emBob', 'bob'], ['#emGlow', 'glow'], ['#emRing', 'ring']].forEach(([id, k]) => { $(id).textContent = $(id).dataset.l + (EM[k] ? ' ✓' : ''); });
  $('#emOrbit').value = EM.orbit; $('#emOShape').value = EM.orbitShape; $('#emSys').value = EM.sys; $('#emBuild').style.opacity = EM.shape || EM.sys ? .45 : 1;
  $$('#emDev button').forEach(b => b.classList.toggle('on', b.dataset.d === EM.dev)); $('#emName').textContent = EM.name;
  const sv = $('#emSave'); sv.textContent = EM.saved ? 'Saved ✓ View in Saved' : 'Save to collection'; sv.onclick = EM.saved ? () => { location.hash = '#saved'; } : emSave;
}
function emBuild() {
  stopAnim('emoji'); emSync(); fillSizes($('#emSize'), EM.dev, EM.size);
  const st = $('#emStage'), [W, H] = DIM[EM.dev];
  st.innerHTML = '<div class="' + (EM.dev === 'phone' ? 'frame-p' : 'frame-d') + '"><canvas id="emCv" width="' + W + '" height="' + H + '"></canvas></div>';
  startAnim('emoji', $('#emCv'), emD, 30, EM.dev === 'desk' ? { menubar: true } : null);
}
if (location.hash.slice(1) === 'emoji') initEmoji();
