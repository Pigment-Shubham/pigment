/* ---------- Customise: cursor, colours, fonts, shape, motion, sound ---------- */
(function () {
  const root = document.documentElement;
  const D = { accent: '', cursor: true, cSize: 26, cDot: 38, cFill: 'solid', cColor: 'accent', cCustom: '#ff6b4a', cGlow: 60, cSpread: 70, cLag: 30, cGrow: 170, cRipple: false, cPulse: true, cShape: 'circle', hFont: 'bricolage', bFont: 'dm', radius: 20, gap: 18, cardMin: 220, trans: 'fade', transMs: 320, spot: true, magnet: true, lift: true, grain: 0, gradH: false, sound: 'off', vol: 35, reduce: false };
  const get = () => Object.assign({}, D, LS.get('pg_custom', {}) || {});
  let S = get();
  const store = () => LS.set('pg_custom', S);
  const fine = matchMedia('(pointer:fine)').matches && matchMedia('(hover:hover)').matches;
  const OSRED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const calm = () => S.reduce || OSRED;

  const HF = { bricolage: ['Bricolage Grotesque', '"Bricolage Grotesque","Arial Narrow",system-ui,sans-serif', null], space: ['Space Grotesk', '"Space Grotesk",system-ui,sans-serif', 'Space+Grotesk:wght@500;700'], fraunces: ['Fraunces', '"Fraunces",Georgia,serif', 'Fraunces:opsz,wght@9..144,600;9..144,800'], dmserif: ['DM Serif Display', '"DM Serif Display",Georgia,serif', 'DM+Serif+Display'], mono: ['JetBrains Mono', '"JetBrains Mono",ui-monospace,Menlo,monospace', 'JetBrains+Mono:wght@500;800'], rounded: ['Nunito', '"Nunito",system-ui,sans-serif', 'Nunito:wght@600;900'], system: ['System', 'system-ui,-apple-system,"Segoe UI",sans-serif', null] };
  const BF = { dm: ['DM Sans', '"DM Sans",system-ui,-apple-system,sans-serif', null], inter: ['Inter', '"Inter",system-ui,sans-serif', 'Inter:wght@400;500;700'], serif: ['Source Serif', '"Source Serif 4",Georgia,serif', 'Source+Serif+4:wght@400;600'], mono: ['JetBrains Mono', '"JetBrains Mono",ui-monospace,Menlo,monospace', 'JetBrains+Mono:wght@400;700'], system: ['System', 'system-ui,-apple-system,"Segoe UI",sans-serif', null] };
  const loaded = new Set(); const loadFont = q => { if (!q || loaded.has(q)) return; loaded.add(q); const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=' + q + '&display=swap'; document.head.appendChild(l); };

  const st = document.createElement('style'); st.id = 'pgcs'; document.head.appendChild(st);
  const base = document.createElement('style');
  base.textContent = `
html.cc,html.cc *{cursor:none!important}
html.cc input,html.cc textarea,html.cc [contenteditable="true"]{cursor:text!important}
#cur{position:fixed;left:0;top:0;pointer-events:none;z-index:2147483000}
#cur .gl,#cur .bd{position:absolute;left:0;top:0;border-radius:50%;pointer-events:none;will-change:transform}
#cur .gl{background:radial-gradient(circle,var(--cc) 0%,transparent 68%);filter:blur(5px)}
#cur .bd{display:grid;place-items:center;transition:scale .22s cubic-bezier(.2,.9,.3,1.2),opacity .2s;box-sizing:border-box}
#cur .bd i{display:block;border-radius:50%;background:var(--cd);box-shadow:0 0 0 1px rgba(0,0,0,.12)}
#cur.sq .bd,#cur.sq .gl{border-radius:36%}
#cur.fs .bd{background:var(--cc);border:2px solid var(--cb);box-shadow:0 0 var(--cg) var(--cc),0 2px 8px rgba(0,0,0,.25)}
#cur.fr .bd{background:transparent;border:3px solid var(--cc);box-shadow:0 0 var(--cg) var(--cc),inset 0 0 0 1px rgba(0,0,0,.08)}
#cur.fr .bd i{box-shadow:0 0 10px var(--cc)}
#cur.hov .bd{scale:var(--cgrow)}#cur.hov .bd i{scale:.8}
#cur.dn .bd{scale:.8}
#cur.txt,#cur.off{opacity:0}
#cur.rgb{animation:ccrgb 5s linear infinite}@keyframes ccrgb{to{filter:hue-rotate(360deg)}}
#cur.pul .gl{animation:ccp 2.8s ease-in-out infinite}@keyframes ccp{50%{scale:1.12;opacity:.8}}
body.saving #cur{display:none}
.ccrip{position:fixed;pointer-events:none;border-radius:50%;border:2px solid var(--cc,#ff6b4a);z-index:2147482999;animation:ccr .55s ease-out forwards}@keyframes ccr{from{width:10px;height:10px;margin:-5px;opacity:.9}to{width:90px;height:90px;margin:-45px;opacity:0}}
.spot{position:absolute;inset:0;border-radius:var(--sr,20px);pointer-events:none;opacity:0;transition:opacity .25s;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.28),transparent 46%);mix-blend-mode:soft-light}
.card:hover .spot{opacity:1}
.pill,.chip{transition:translate .25s cubic-bezier(.2,.9,.3,1.3)}
#pggrain{position:fixed;inset:0;pointer-events:none;z-index:2147482000;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='160' height='160' filter='url(%23n)' opacity='.9'/></svg>");mix-blend-mode:multiply}
@keyframes pgfade{from{opacity:0}to{opacity:1}}@keyframes pgslide{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}@keyframes pgzoom{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}
@keyframes pgsh{to{background-position:200% center}}
.cz{display:grid;gap:26px;max-width:860px}.cz section{border:1px solid var(--line);border-radius:24px;padding:20px 22px;display:grid;gap:16px;background:var(--card)}
.cz h3{margin:0;font:800 22px/1.1 var(--display);letter-spacing:-.02em}.cz .sub{color:var(--mute);margin:-8px 0 0}
.cz .row{display:grid;gap:8px}.cz .row>label{font-weight:700;display:flex;justify-content:space-between;gap:10px}.cz .row>label em{font-style:normal;color:var(--mute);font-weight:500}
.cz input[type=range]{width:100%;accent-color:var(--accent)}.cz .sw{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.cz .sw button:not(.chip){width:34px;height:34px;border-radius:50%;border:2px solid var(--line);padding:0}.cz .sw button:not(.chip).on{outline:3px solid var(--fg);outline-offset:2px}.cz input[type=color]{width:42px;height:34px;border:none;background:none;padding:0}
.czprev{display:grid;place-items:center;min-height:120px;border-radius:18px;background:var(--soft);color:var(--mute);border:1px dashed var(--line)}
.czbar{position:sticky;top:64px;z-index:5;display:flex;gap:8px;flex-wrap:wrap;background:var(--barbg);backdrop-filter:blur(12px);padding:10px 0}
`;
  document.head.appendChild(base);

  /* ---------- apply everything ---------- */
  function apply() {
    if (S.accent) root.style.setProperty('--accent', S.accent); else root.style.removeProperty('--accent');
    const h = HF[S.hFont] || HF.bricolage, b = BF[S.bFont] || BF.dm; loadFont(h[2]); loadFont(b[2]);
    if (S.hFont === 'bricolage') root.style.removeProperty('--display'); else root.style.setProperty('--display', h[1]);
    if (S.bFont === 'dm') root.style.removeProperty('--body'); else root.style.setProperty('--body', b[1]);
    root.style.setProperty('--sr', S.radius + 'px');
    let css = '@media(min-width:701px){.gal{grid-template-columns:repeat(auto-fill,minmax(' + S.cardMin + 'px,1fr))!important}}.gal{gap:' + S.gap + 'px!important}.card .cv{border-radius:' + S.radius + 'px!important}.lookpop,.cz section,.kbd>div{border-radius:' + Math.max(8, S.radius + 4) + 'px}';
    if (!S.lift) css += '.card:hover .cv{transform:none!important;box-shadow:0 0 0 2px var(--accent)!important}';
    if (S.gradH) css += '.h1,.h2{background:linear-gradient(90deg,var(--fg),var(--accent),var(--fg));background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:pgsh 9s linear infinite}';
    if (calm()) css += '.card{animation:none!important}.h1,.h2{animation:none!important}';
    st.textContent = css;
    let g = $('#pggrain'); if (S.grain > 0) { if (!g) { g = document.createElement('div'); g.id = 'pggrain'; document.body.appendChild(g); } g.style.opacity = (S.grain / 100 * .38).toFixed(3); } else if (g) g.remove();
    cursorApply();
  }

  /* ---------- cursor ---------- */
  const host = document.createElement('div'); host.id = 'cur'; host.className = 'off';
  const gl = document.createElement('i'), bd = document.createElement('div'), dt = document.createElement('i'); gl.className = 'gl'; bd.className = 'bd'; bd.appendChild(dt); host.append(gl, bd);
  let x = -100, y = -100, bx = x, by = y, gx = x, gy = y, seen = false, raf = 0, on = false;
  const ink = c => { try { return lum(/^#[0-9a-f]{6}$/i.test(c) ? c : '#ff6b4a') > .72 ? '#111114' : '#ffffff'; } catch (e) { return '#fff'; } };
  function cursorApply() {
    on = fine && S.cursor; root.classList.toggle('cc', on); if (!on) { host.remove(); return; } if (!host.isConnected) document.body.appendChild(host);
    const acc = (getComputedStyle(root).getPropertyValue('--accent') || '#ff6b4a').trim(), col = S.cColor === 'white' ? '#ffffff' : S.cColor === 'custom' ? S.cCustom : acc;
    const sz = S.cSize, ds = Math.round(sz * S.cDot / 100), gs = Math.round(sz * (1.2 + S.cSpread / 40));
    host.style.setProperty('--cc', col); host.style.setProperty('--cb', col === '#ffffff' ? '#e6e6ec' : '#ffffff'); host.style.setProperty('--cd', S.cFill === 'solid' ? (S.cColor === 'white' ? '#111114' : '#ffffff') : '#ffffff'); host.style.setProperty('--cg', (S.cGlow / 100 * 26).toFixed(0) + 'px'); host.style.setProperty('--cgrow', (S.cGrow / 100).toFixed(2));
    if (S.cFill === 'ring' && S.cColor === 'white') host.style.setProperty('--cd', '#ffffff');
    bd.style.width = bd.style.height = sz + 'px'; bd.style.margin = -sz / 2 + 'px 0 0 ' + -sz / 2 + 'px'; dt.style.width = dt.style.height = ds + 'px';
    gl.style.width = gl.style.height = gs + 'px'; gl.style.margin = -gs / 2 + 'px 0 0 ' + -gs / 2 + 'px'; gl.style.opacity = (S.cGlow / 100 * .75).toFixed(2); gl.style.display = S.cGlow > 0 ? '' : 'none';
    host.classList.toggle('fs', S.cFill === 'solid'); host.classList.toggle('fr', S.cFill === 'ring'); host.classList.toggle('sq', S.cShape === 'squircle'); host.classList.toggle('rgb', S.cColor === 'rainbow'); host.classList.toggle('pul', !!S.cPulse && !calm());
    if (S.cColor === 'rainbow') { host.style.setProperty('--cc', '#ff4a6b'); }
    kick();
  }
  const isInt = el => el && el.closest && el.closest('a,button,.card,[role="button"],.chip,.pill,select,summary,label,input[type=range],input[type=checkbox],input[type=color]');
  const isTxt = el => el && el.closest && el.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]):not([type=color]),textarea,[contenteditable="true"]');
  function kick() { if (!raf && on) raf = requestAnimationFrame(tick); }
  function tick() {
    raf = 0; if (!on) return; const f = calm() ? 1 : Math.max(.08, 1 - S.cLag / 100 * .92), f2 = Math.max(.05, f * .55);
    bx += (x - bx) * f; by += (y - by) * f; gx = bx; gy = by;
    bd.style.transform = 'translate(' + bx.toFixed(1) + 'px,' + by.toFixed(1) + 'px)'; gl.style.transform = 'translate(' + gx.toFixed(1) + 'px,' + gy.toFixed(1) + 'px)';
    if (Math.abs(x - bx) > .2 || Math.abs(y - by) > .2 || false) raf = requestAnimationFrame(tick);
  }
  addEventListener('pointermove', e => {
    if (e.pointerType && e.pointerType !== 'mouse') return; x = e.clientX; y = e.clientY;
    if (on) { if (!seen) { seen = true; bx = gx = x; by = gy = y; host.classList.remove('off'); } host.classList.toggle('hov', !!isInt(e.target)); host.classList.toggle('txt', !!isTxt(e.target)); kick(); }
    if (fine && !calm()) {
      const c = e.target.closest && e.target.closest('.card');
      if (c && S.spot) { let s = c.querySelector(':scope > .spot'); if (!s) { s = document.createElement('span'); s.className = 'spot'; c.appendChild(s); } const r = c.getBoundingClientRect(); s.style.setProperty('--mx', ((x - r.left) / r.width * 100) + '%'); s.style.setProperty('--my', ((y - r.top) / r.height * 100) + '%'); }
      const m = e.target.closest && e.target.closest('.pill,.chip');
      if (m && S.magnet && !m.disabled) { const r = m.getBoundingClientRect(); m.style.translate = ((x - r.left - r.width / 2) * .14).toFixed(1) + 'px ' + ((y - r.top - r.height / 2) * .22).toFixed(1) + 'px'; }
    }
  }, { passive: true });
  document.addEventListener('pointerout', e => { const m = e.target.closest && e.target.closest('.pill,.chip'); if (m) m.style.translate = ''; }, { passive: true });
  document.addEventListener('pointerdown', e => {
    if (e.pointerType && e.pointerType !== 'mouse') return; if (on) { host.classList.add('dn'); if (S.cRipple && !calm()) { const r = document.createElement('div'); r.className = 'ccrip'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px'; r.style.setProperty('--cc', host.style.getPropertyValue('--cc')); document.body.appendChild(r); setTimeout(() => r.remove(), 600); } }
    if (S.sound !== 'off' && e.target.closest && e.target.closest('a,button,.card,.chip,.pill,[role="button"],select,label')) blip(S.sound);
  }, true);
  addEventListener('pointerup', () => host.classList.remove('dn'), true);
  document.addEventListener('mouseleave', () => host.classList.add('off')); document.addEventListener('mouseenter', () => { if (seen) host.classList.remove('off'); });
  new MutationObserver(() => { if (on) cursorApply(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  /* ---------- sounds (made with the browser's audio, no files) ---------- */
  let ac = null;
  function blip(kind) {
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(), v = S.vol / 100 * .25;
      const P = { click: ['square', 1300, 900, .03], pop: ['sine', 380, 820, .11], soft: ['sine', 520, 520, .22], tick: ['triangle', 2100, 1800, .018], chime: ['sine', 880, 1320, .3] }[kind] || ['sine', 600, 600, .08];
      o.type = P[0]; o.frequency.setValueAtTime(P[1], t); o.frequency.exponentialRampToValueAtTime(Math.max(40, P[2]), t + P[3]); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + P[3] + .04); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + P[3] + .06); } catch (e) { }
  }

  /* ---------- page transitions ---------- */
  addEventListener('hashchange', () => {
    if (S.trans === 'none' || calm()) return; const p = document.querySelector('.page:not([hidden])'); if (!p) return;
    p.style.animation = 'none'; void p.offsetWidth; p.style.animation = 'pg' + S.trans + ' ' + S.transMs + 'ms cubic-bezier(.2,.8,.2,1)'; setTimeout(() => { p.style.animation = ''; }, S.transMs + 50);
  });

  /* ---------- presets ---------- */
  const PRESETS = [
    ['Pigment', {}],
    ['Midnight neon', { accent: '#7c5cff', cColor: 'accent', cGlow: 90, cSpread: 90, gradH: true, grain: 12, radius: 26, sound: 'soft' }],
    ['Paper', { accent: '#111114', hFont: 'fraunces', bFont: 'serif', radius: 6, cFill: 'ring', cGlow: 0, lift: false, cLag: 10 }],
    ['Terminal', { accent: '#22c55e', hFont: 'mono', bFont: 'mono', radius: 2, cShape: 'squircle', cFill: 'ring', cGlow: 70, sound: 'tick', grain: 6 }],
    ['Candy', { accent: '#ec4899', hFont: 'rounded', radius: 32, gradH: true, cColor: 'rainbow', cGlow: 80, cRipple: true, sound: 'pop', trans: 'zoom' }],
    ['Calm', { accent: '#14b8a6', hFont: 'dmserif', radius: 24, cGlow: 25, cLag: 55, trans: 'fade', transMs: 600, spot: false, magnet: false }]
  ];
  const ACCENTS = ['#ff6b4a', '#3b82f6', '#8b5cf6', '#22c55e', '#ec4899', '#f59e0b', '#14b8a6', '#ef4444', '#111114'];

  /* ---------- the page ---------- */
  window.initCustom = function () {
    const host = $('#p-custom'); host.textContent = ''; const sy = scrollY;
    const head = document.createElement('div'); head.className = 'head'; head.innerHTML = '<div><div class="kick">Customise</div><h2 class="h2" style="margin-top:8px">Make Pigment yours</h2></div>'; host.appendChild(head);
    const root2 = document.createElement('div'); root2.className = 'cz'; host.appendChild(root2);
    const set = (k, v, redraw) => { S[k] = v; store(); apply(); if (redraw) initCustom(); };
    const sec = (t, sub) => { const s = document.createElement('section'); const h = document.createElement('h3'); h.textContent = t; s.appendChild(h); if (sub) { const p = document.createElement('p'); p.className = 'sub'; p.textContent = sub; s.appendChild(p); } root2.appendChild(s); return s; };
    const row = (s, label, val) => { const r = document.createElement('div'); r.className = 'row'; const l = document.createElement('label'); const sp = document.createElement('span'); sp.textContent = label; l.appendChild(sp); let em = null; if (val != null) { em = document.createElement('em'); em.textContent = val; l.appendChild(em); } r.appendChild(l); s.appendChild(r); return [r, em]; };
    const chips = (s, label, items, key, extra) => { const [r] = row(s, label); const w = document.createElement('div'); w.className = 'chips'; items.forEach(([v, l, f]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (S[key] === v ? ' on' : ''); b.textContent = l; if (f) b.style.fontFamily = f; b.onclick = () => { set(key, v, true); if (extra) extra(v); }; w.appendChild(b); }); r.appendChild(w); };
    const tog = (s, label, key) => chips(s, label, [[true, 'On'], [false, 'Off']], key);
    const range = (s, label, key, min, max, unit, step) => { const [r, em] = row(s, label, S[key] + (unit || '')); const i = document.createElement('input'); i.type = 'range'; i.min = min; i.max = max; i.step = step || 1; i.value = S[key]; i.setAttribute('aria-label', label); i.oninput = () => { S[key] = +i.value; em.textContent = S[key] + (unit || ''); store(); apply(); }; r.appendChild(i); };
    const colour = (s, label, key, allowNone) => { const [r] = row(s, label); const w = document.createElement('div'); w.className = 'sw'; if (allowNone) { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (!S[key] ? ' on' : ''); b.textContent = 'Default'; b.onclick = () => set(key, '', true); w.appendChild(b); } ACCENTS.forEach(c => { const b = document.createElement('button'); b.type = 'button'; b.style.background = c; b.setAttribute('aria-label', c); if (S[key] === c) b.className = 'on'; b.onclick = () => set(key, c, true); w.appendChild(b); }); const ci = document.createElement('input'); ci.type = 'color'; ci.value = /^#[0-9a-f]{6}$/i.test(S[key]) ? S[key] : '#ff6b4a'; ci.setAttribute('aria-label', 'Custom colour'); ci.oninput = () => { S[key] = ci.value; store(); apply(); }; ci.onchange = () => initCustom(); w.appendChild(ci); r.appendChild(w); };

    const bar = document.createElement('div'); bar.className = 'czbar'; root2.before(bar);
    const rs = document.createElement('button'); rs.className = 'pill line sm'; rs.type = 'button'; rs.textContent = 'Reset everything'; rs.onclick = () => { S = Object.assign({}, D); store(); apply(); initCustom(); toast('Back to the default look'); };
    const rd = document.createElement('button'); rd.className = 'pill sm'; rd.type = 'button'; rd.textContent = 'Surprise me'; rd.onclick = () => { const pick = a => a[Math.floor(Math.random() * a.length)]; S = Object.assign({}, D, { accent: pick(ACCENTS.slice(0, 8)), hFont: pick(Object.keys(HF)), radius: pick([4, 12, 20, 28, 34]), cGlow: pick([30, 60, 90]), cColor: pick(['accent', 'accent', 'rainbow']), gradH: Math.random() > .5, trans: pick(['fade', 'slide', 'zoom']), grain: pick([0, 0, 10]) }); store(); apply(); initCustom(); };
    const ex = document.createElement('button'); ex.className = 'pill line sm'; ex.type = 'button'; ex.textContent = 'Copy my settings'; ex.onclick = () => { const t = JSON.stringify(S); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Settings copied'), () => toast('Could not copy')); };
    const im = document.createElement('button'); im.className = 'pill line sm'; im.type = 'button'; im.textContent = 'Paste settings'; im.onclick = () => { (navigator.clipboard && navigator.clipboard.readText ? navigator.clipboard.readText() : Promise.reject()).then(t => { const o = JSON.parse(t); S = Object.assign({}, D, o); store(); apply(); initCustom(); toast('Settings applied'); }, () => toast('Copy settings first, then allow pasting')); };
    bar.append(rd, rs, ex, im);

    const s0 = sec('Presets', 'One tap sets a whole look. You can change anything after.'); { const w = document.createElement('div'); w.className = 'chips'; PRESETS.forEach(([n, o]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = n; b.onclick = () => { S = Object.assign({}, D, o); store(); apply(); initCustom(); toast(n + ' applied'); }; w.appendChild(b); }); s0.appendChild(w); }

    const sc = sec('Cursor', fine ? 'Your mouse pointer. Try it by moving around this page.' : 'These settings only show on a computer with a mouse.');
    tog(sc, 'Custom cursor', 'cursor');
    chips(sc, 'Style', [['solid', 'Solid disc'], ['ring', 'Ring']], 'cFill');
    chips(sc, 'Shape', [['circle', 'Circle'], ['squircle', 'Rounded square']], 'cShape');
    { const [r] = row(sc, 'Colour'); const w = document.createElement('div'); w.className = 'sw'; [['accent', 'Match accent'], ['white', 'White'], ['rainbow', 'Rainbow']].forEach(([v, l]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (S.cColor === v ? ' on' : ''); b.textContent = l; b.onclick = () => set('cColor', v, true); w.appendChild(b); }); const ci = document.createElement('input'); ci.type = 'color'; ci.value = S.cCustom; ci.setAttribute('aria-label', 'Custom cursor colour'); ci.oninput = () => { S.cCustom = ci.value; S.cColor = 'custom'; store(); apply(); }; ci.onchange = () => initCustom(); w.appendChild(ci); if (S.cColor === 'custom') { const t = document.createElement('span'); t.style.color = 'var(--mute)'; t.textContent = 'Custom colour on'; w.appendChild(t); } r.appendChild(w); }
    range(sc, 'Size', 'cSize', 16, 64, ' px'); range(sc, 'White dot size', 'cDot', 15, 70, '%'); range(sc, 'Glow strength', 'cGlow', 0, 100, '%'); range(sc, 'Glow spread', 'cSpread', 0, 100, '%');
    range(sc, 'Smoothness (how much it lags behind)', 'cLag', 0, 100, '%'); range(sc, 'Grow over buttons', 'cGrow', 100, 260, '%');
    tog(sc, 'Glow pulse', 'cPulse'); tog(sc, 'Click ripple', 'cRipple');
    { const pv = document.createElement('div'); pv.className = 'czprev'; pv.textContent = 'Move your mouse here'; sc.appendChild(pv); }

    const sa = sec('Colours', 'The accent colour is used for buttons, highlights and the cursor.'); colour(sa, 'Accent colour', 'accent', true); tog(sa, 'Gradient headings', 'gradH');
    const sf = sec('Fonts'); chips(sf, 'Headings', Object.keys(HF).map(k => [k, HF[k][0], HF[k][1]]), 'hFont'); chips(sf, 'Text', Object.keys(BF).map(k => [k, BF[k][0], BF[k][1]]), 'bFont');
    const ss = sec('Shape and layout'); range(ss, 'Corner roundness', 'radius', 0, 40, ' px'); range(ss, 'Gap between wallpapers', 'gap', 6, 40, ' px'); range(ss, 'Wallpaper card size (computers)', 'cardMin', 150, 380, ' px'); range(ss, 'Film grain over the whole app', 'grain', 0, 100, '%');
    const sm = sec('Motion', 'How the app moves.'); chips(sm, 'Page change', [['none', 'None'], ['fade', 'Fade'], ['slide', 'Slide up'], ['zoom', 'Zoom']], 'trans'); range(sm, 'Page change speed (shorter is faster)', 'transMs', 120, 900, ' ms', 20); tog(sm, 'Lift cards on hover', 'lift'); tog(sm, 'Light that follows the mouse on cards', 'spot'); tog(sm, 'Buttons lean toward the mouse', 'magnet'); tog(sm, 'Calm mode (turns off most animation)', 'reduce');
    const sn = sec('Sounds', 'Small sounds when you tap things. They are made by your browser and are off by default.'); chips(sn, 'Click sound', [['off', 'Off'], ['click', 'Click'], ['pop', 'Pop'], ['soft', 'Soft'], ['tick', 'Tick'], ['chime', 'Chime']], 'sound', v => { if (v !== 'off') blip(v); }); range(sn, 'Volume', 'vol', 5, 100, '%');
    scrollTo(0, sy);
  };
  /* settings travel with the profile backup */
  window.pgCustomGet = () => S; window.pgCustomSet = o => { S = Object.assign({}, D, o || {}); store(); apply(); };

  apply();
  if (location.hash === '#custom') route();
})();
