/* ---------- Animate tab: bring your own picture to life ---------- */
var AN;
function anD() { return ({ id: 'animate', style: 'photolive', name: 'Animated photo', colors: AN.colors, seed: 7, o: { detail: AN.detail, speed: AN.speed / 100, water: AN.water, horizon: AN.horizon / 100, calm: AN.dev === 'phone' && AN.calm } }); }
function initAnimate() {
  if (!AN) AN = { img: null, colors: PALS[0][1].slice(), dev: 'desk', detail: 50, speed: 100, water: false, horizon: 66, calm: false, size: null };
  const root = $('#p-animate');
  if (!root.dataset.built) {
    root.dataset.built = '1';
    root.innerHTML = '<div class="head"><div><div class="kick">Animate</div><h2 class="h2" style="margin-top:8px">Bring your picture to life</h2></div></div>' +
      '<div class="studio"><div class="panel">' +
      '<div><h4>Your picture</h4><p class="muted" style="margin:0 0 10px">Pick any wallpaper you love. Stars twinkle, the glow breathes, mist drifts and water shimmers. Use a clean image with no menu bar or dock in it.</p><label class="pill accent" style="cursor:pointer;display:inline-flex" id="anPick">Choose a picture<input id="anFile" type="file" accept="image/*" hidden></label></div>' +
      '<div class="sl"><div><span>Strength</span><span id="anVd"></span></div><input type="range" id="anD" min="0" max="100"></div>' +
      '<div class="sl"><div><span>Speed</span><span id="anVs"></span></div><input type="range" id="anS" min="25" max="200" step="5"></div>' +
      '<div class="sl" id="anHz" hidden><div><span>Water starts at</span><span id="anVh"></span></div><input type="range" id="anH" min="30" max="95"></div>' +
      '<div class="acts"><button class="pill line" id="anWater" type="button">Water shimmer</button><button class="pill line" id="anCalm" type="button" hidden>Calm clock area</button><select class="pill line" id="anSize" aria-label="Size"></select></div>' +
      '<div class="acts"><button class="pill accent" id="anLoop" type="button">Loop video</button><button class="pill line" id="anLive" type="button">Live file (.html)</button><button class="pill line" id="anStill" type="button">Still image</button></div>' +
      '<p class="muted" id="anNote" style="margin:0">Loop video is a seamless 16 second mp4 that apps like Wallspace, Plash and Lively can use.</p></div>' +
      '<div class="stagebig"><div style="width:100%;display:flex;flex-direction:column;align-items:center"><div class="stagetop"><div class="kick" id="anName" style="align-self:center">Nothing yet</div><div class="seg" id="anDev"><button data-d="phone">Phone</button><button data-d="desk" class="on">Desktop</button></div></div><div id="anStage" style="width:100%;display:grid;place-items:center"></div></div></div></div>';
    $('#anFile').onchange = e => { const f = e.target.files && e.target.files[0]; if (!f) return; const im = new Image(); im.onload = () => { window.__photo = im; AN.img = im; try { AN.colors = paletteFromImage(im); } catch (x) {} anBuild(); toast('Your picture is moving.'); }; im.onerror = () => toast('Could not open that image.'); im.src = URL.createObjectURL(f); e.target.value = ''; };
    const sl = (id, vid, key, fmt) => { const r = $(id); r.value = AN[key]; $(vid).textContent = fmt(AN[key]); r.oninput = () => { AN[key] = +r.value; $(vid).textContent = fmt(AN[key]); }; };
    sl('#anD', '#anVd', 'detail', v => v); sl('#anS', '#anVs', 'speed', v => (v / 100).toFixed(2).replace(/0$/, '') + '×'); sl('#anH', '#anVh', 'horizon', v => v + '%');
    $('#anWater').onclick = () => { AN.water = !AN.water; anSync(); };
    $('#anCalm').onclick = () => { AN.calm = !AN.calm; anSync(); };
    $$('#anDev button').forEach(b => b.onclick = () => { AN.dev = b.dataset.d; AN.size = null; anBuild(); });
    $('#anSize').onchange = () => { AN.size = $('#anSize').value; };
    const need = () => { if (!AN.img) { toast('Choose a picture first.'); return false; } return true; };
    $('#anLoop').onclick = () => { if (need()) recordLoop(anD(), AN.dev === 'phone' ? 'phone' : 'desk'); };
    $('#anLive').onclick = () => { if (need()) saveBlob(new Blob([liveHTML(anD())], { type: 'text/html' }), 'animated-photo-live.html'); };
    $('#anStill').onclick = () => { if (need()) download(anD(), AN.dev, $('#anSize').value); };
    if (TOUCH) $('#anLive').hidden = true;
  }
  anBuild();
}
function anSync() {
  $('#anWater').textContent = AN.water ? 'Water shimmer ✓' : 'Water shimmer'; $('#anHz').hidden = !AN.water;
  $('#anCalm').hidden = AN.dev !== 'phone'; $('#anCalm').textContent = AN.calm ? 'Calm clock area ✓' : 'Calm clock area';
  $$('#anDev button').forEach(b => b.classList.toggle('on', b.dataset.d === AN.dev));
}
function anBuild() {
  stopAnim('animate'); anSync(); fillSizes($('#anSize'), AN.dev, AN.size);
  const st = $('#anStage'), [W, H] = DIM[AN.dev];
  if (!AN.img) { st.innerHTML = '<div class="empty" style="padding:60px 20px;text-align:center"><p style="margin:0 0 14px">Choose a picture to see it come alive here.</p></div>'; $('#anName').textContent = 'Nothing yet'; return; }
  $('#anName').textContent = 'Animated photo';
  st.innerHTML = '<div class="' + (AN.dev === 'phone' ? 'frame-p' : 'frame-d') + '"><canvas id="anCv" width="' + W + '" height="' + H + '"></canvas></div>';
  startAnim('animate', $('#anCv'), anD, 30, AN.dev === 'desk' ? { menubar: true } : null);
}
