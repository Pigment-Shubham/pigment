/* ---------- glowing cursor + hover effects ---------- */
(function () {
  const fine = matchMedia('(pointer:fine)').matches && matchMedia('(hover:hover)').matches;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = document.createElement('style');
  css.textContent = `
html.cc,html.cc *{cursor:none!important}
html.cc input,html.cc textarea,html.cc [contenteditable="true"]{cursor:text!important}
html.cc.cc-off,html.cc.cc-off *{cursor:auto!important}
#cur,#curfx{position:fixed;left:0;top:0;pointer-events:none;z-index:2147483000}
#curfx{inset:0;width:100vw;height:100vh}
#cur i{position:absolute;left:0;top:0;border-radius:50%;pointer-events:none;will-change:transform}
#cur .gl{width:150px;height:150px;margin:-75px 0 0 -75px;background:radial-gradient(circle,var(--cc1) 0%,transparent 68%);opacity:.24;filter:blur(6px);transition:opacity .3s,width .3s,height .3s,margin .3s}
#cur .rg{width:34px;height:34px;margin:-17px 0 0 -17px;border:1.6px solid var(--cc1);box-shadow:0 0 16px var(--cc1),inset 0 0 10px color-mix(in srgb,var(--cc1) 40%,transparent);transition:width .25s,height .25s,margin .25s,opacity .25s,border-width .2s}
#cur .dt{width:8px;height:8px;margin:-4px 0 0 -4px;background:#fff;box-shadow:0 0 10px 2px var(--cc1),0 0 22px 4px var(--cc2);transition:width .2s,height .2s,margin .2s,opacity .2s}
#cur.hov .rg{width:58px;height:58px;margin:-29px 0 0 -29px;border-width:1.2px}
#cur.hov .gl{opacity:.4;width:210px;height:210px;margin:-105px 0 0 -105px}
#cur.hov .dt{width:5px;height:5px;margin:-2.5px 0 0 -2.5px}
#cur.dn .rg{width:22px;height:22px;margin:-11px 0 0 -11px}
#cur.txt .rg,#cur.txt .gl,#cur.txt .dt{opacity:0}
#cur.off{opacity:0}
body.saving #cur,body.saving #curfx{display:none}
#cur .rg{animation:ccp 2.6s ease-in-out infinite}@keyframes ccp{50%{scale:1.08}}
@media (prefers-reduced-motion:reduce){#cur .rg{animation:none}}
.spot{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .25s;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.28),transparent 46%);mix-blend-mode:soft-light}
.card:hover .spot{opacity:1}
.pill,.chip{transition:translate .25s cubic-bezier(.2,.9,.3,1.3)}
`;
  document.head.appendChild(css);

  /* spotlight on cards + magnetic pills work with any pointer that hovers */
  if (matchMedia('(hover:hover)').matches && !reduce) {
    document.addEventListener('pointermove', e => {
      const c = e.target.closest && e.target.closest('.card');
      if (c) { let s = c.querySelector(':scope > .spot'); if (!s) { s = document.createElement('span'); s.className = 'spot'; c.appendChild(s); } const r = c.getBoundingClientRect(); s.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); s.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%'); }
      const m = e.target.closest && e.target.closest('.pill,.chip');
      if (m && !m.disabled) { const r = m.getBoundingClientRect(); m.style.translate = ((e.clientX - r.left - r.width / 2) * .14).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * .22).toFixed(1) + 'px'; }
    }, { passive: true });
    document.addEventListener('pointerout', e => { const m = e.target.closest && e.target.closest('.pill,.chip'); if (m) m.style.translate = ''; }, { passive: true });
  }

  if (!fine) return;
  const root = document.documentElement, host = document.createElement('div'); host.id = 'cur'; host.className = 'off';
  const gl = document.createElement('i'), rg = document.createElement('i'), dt = document.createElement('i'); gl.className = 'gl'; rg.className = 'rg'; dt.className = 'dt'; host.append(gl, rg, dt);
  const fx = document.createElement('canvas'); fx.id = 'curfx'; document.body.append(fx, host); const fc = fx.getContext('2d');
  let W = 0, H = 0; const size = () => { W = fx.width = innerWidth; H = fx.height = innerHeight; }; size(); addEventListener('resize', size);
  const on = () => LS.get('pg_cursor', 'on') !== 'off';
  const apply = () => { const v = on(); root.classList.toggle('cc', v); host.style.display = v ? '' : 'none'; fx.style.display = v ? '' : 'none'; };
  apply();
  const hex = s => { const m = /^#?([0-9a-f]{6})$/i.exec((s || '').trim()); return m ? m[1] : null; };
  let x = -100, y = -100, rx = x, ry = y, gx = x, gy = y, vx = 0, vy = 0, down = false, seen = false, hue = 0, raf = 0, pts = [], rip = [], c1 = '#ff6b4a', c2 = '#7a5cff';
  const colours = () => { const a = getComputedStyle(root).getPropertyValue('--accent').trim() || '#ff6b4a'; c1 = a; host.style.setProperty('--cc1', c1); host.style.setProperty('--cc2', c2); };
  colours(); new MutationObserver(colours).observe(root, { attributes: true, attributeFilter: ['data-theme', 'style'] });
  const isInt = el => el && el.closest && el.closest('a,button,.card,[role="button"],.chip,.pill,select,summary,label,input[type=range],input[type=checkbox]');
  const isTxt = el => el && el.closest && el.closest('input:not([type=range]):not([type=checkbox]):not([type=radio]),textarea,[contenteditable="true"]');
  addEventListener('pointermove', e => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    vx = e.clientX - x; vy = e.clientY - y; x = e.clientX; y = e.clientY; if (!seen) { seen = true; rx = gx = x; ry = gy = y; host.classList.remove('off'); }
    const t = e.target; host.classList.toggle('hov', !!isInt(t)); host.classList.toggle('txt', !!isTxt(t));
    if (!reduce && on()) { const sp = Math.hypot(vx, vy), n = Math.min(3, Math.floor(sp / 14)); for (let i = 0; i < n; i++) pts.push({ x: x - vx * Math.random(), y: y - vy * Math.random(), vx: (Math.random() - .5) * .8, vy: (Math.random() - .5) * .8 + .15, l: 1, r: 1.5 + Math.random() * 2.5, h: hue + Math.random() * 40 }); }
    kick();
  }, { passive: true });
  document.addEventListener('pointerdown', e => { if (e.pointerType && e.pointerType !== 'mouse') return; down = true; host.classList.add('dn'); if (!reduce) { rip.push({ x: e.clientX, y: e.clientY, r: 8, l: 1 }); for (let i = 0; i < 10; i++) { const a = Math.random() * 6.283, s = 1.5 + Math.random() * 3; pts.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, r: 1.5 + Math.random() * 2, h: hue + Math.random() * 60 }); } } kick(); }, true);
  addEventListener('pointerup', () => { down = false; host.classList.remove('dn'); }, true);
  document.addEventListener('mouseleave', () => host.classList.add('off')); document.addEventListener('mouseenter', () => { if (seen) host.classList.remove('off'); });
  const hsl = (h, l, a) => 'hsla(' + (h % 360) + ',90%,' + l + '%,' + a + ')';
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }
  function tick() {
    raf = 0; if (!on()) return; hue = (hue + .6) % 360;
    rx += (x - rx) * (reduce ? 1 : .22); ry += (y - ry) * (reduce ? 1 : .22); gx += (x - gx) * (reduce ? 1 : .09); gy += (y - gy) * (reduce ? 1 : .09);
    dt.style.transform = 'translate(' + x + 'px,' + y + 'px)'; rg.style.transform = 'translate(' + rx + 'px,' + ry + 'px)'; gl.style.transform = 'translate(' + gx + 'px,' + gy + 'px)';
        c2 = 'hsl(' + hue + ',90%,62%)'; host.style.setProperty('--cc2', c2);
    fc.clearRect(0, 0, W, H); fc.globalCompositeOperation = 'lighter';
    for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; p.x += p.vx; p.y += p.vy; p.l -= .03; if (p.l <= 0) { pts.splice(i, 1); continue; } const g = fc.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4); g.addColorStop(0, hsl(p.h, 65, p.l * .9)); g.addColorStop(1, hsl(p.h, 65, 0)); fc.fillStyle = g; fc.beginPath(); fc.arc(p.x, p.y, p.r * 4, 0, 7); fc.fill(); }
    for (let i = rip.length - 1; i >= 0; i--) { const r = rip[i]; r.r += 5; r.l -= .04; if (r.l <= 0) { rip.splice(i, 1); continue; } fc.strokeStyle = hsl(hue + 30, 70, r.l * .8); fc.lineWidth = 2.2 * r.l + .5; fc.beginPath(); fc.arc(r.x, r.y, r.r, 0, 7); fc.stroke(); }
    fc.globalCompositeOperation = 'source-over';
    if (Math.abs(x - rx) > .3 || Math.abs(y - ry) > .3 || Math.abs(x - gx) > .3 || pts.length || rip.length) raf = requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else kick(); });
  /* footer toggle */
  const ft = $('#footNote'); if (ft) { const b = document.createElement('button'); b.className = 'authlink'; b.type = 'button'; const lab = () => { b.textContent = 'Cursor: ' + (on() ? 'glow' : 'normal'); }; lab(); b.onclick = () => { LS.set('pg_cursor', on() ? 'off' : 'on'); apply(); lab(); toast(on() ? 'Glow cursor on' : 'Normal cursor'); if (on()) kick(); }; ft.after(b); }
  kick();
})();
