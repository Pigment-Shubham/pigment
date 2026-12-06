/* ---------- Battle-royale inspired (original art, no logos or characters) ---------- */
function gfield(ctx, w, h, res, fn) {
  const rw = Math.max(32, Math.round(Math.min(w, res))), rh = Math.max(18, Math.round(rw * h / w)), img = new ImageData(rw, rh), D = img.data;
  for (let y = 0; y < rh; y++) for (let x = 0; x < rw; x++) { const c = fn(x / rw, y / rh), i = (y * rw + x) * 4; D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; D[i + 3] = 255; }
  const tmp = makeCanvas(rw, rh); tmp.getContext('2d').putImageData(img, 0, 0); ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(tmp, 0, 0, w, h); ctx.restore();
}
function drawGameStorm(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, asp = w / h, s = d.seed, sea = h2r(mix(C[1], '#1d78c8', .8)), sand = h2r('#e8d49a'), grass = h2r(mix(C[2], '#4fae4e', .8)), hill = h2r(mix(C[3], '#8a8f96', .75)), storm = h2r('#7a2cff'), R = .36 + .1 * Math.cos(a), cx = .5 + .06 * Math.sin(a), cy = .5;
  gfield(ctx, w, h, 520, (u, v) => {
    const x = u * asp * 3, y = v * 3, n = vnoise(x, y, s) * .6 + vnoise(x * 2.1, y * 2.1, s + 1) * .3 + vnoise(x * 4.3, y * 4.3, s + 2) * .1;
    let c = n < .44 ? sea : n < .48 ? sand : n < .7 ? grass : hill; const sh = .86 + .3 * (vnoise(x * 5 + 1, y * 5, s + 3) - .5); c = [c[0] * sh, c[1] * sh, c[2] * sh];
    if (n >= .44 && n < .48) c = sand; if (n < .44) { const k = .8 + .3 * n; c = [sea[0] * k, sea[1] * k, sea[2] * k]; }
    const dd = Math.hypot((u - cx) * asp, v - cy), e = dd - R; if (e > 0) { const sw = .5 + .5 * vnoise(u * 7 + Math.cos(a) * 2, v * 7 + Math.sin(a) * 2, s + 5), al = clamp(.35 + e * 3, 0, .7) * (.8 + .2 * sw); c = [c[0] * (1 - al) + storm[0] * al * (.7 + .5 * sw), c[1] * (1 - al) + storm[1] * al * (.7 + .5 * sw), c[2] * (1 - al) + storm[2] * al * (.7 + .5 * sw)]; }
    const g = Math.exp(-Math.pow(e / .006, 2)); c = [Math.min(255, c[0] + 210 * g), Math.min(255, c[1] + 140 * g), Math.min(255, c[2] + 255 * g)]; return c;
  });
}
function drawGameBeams(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, R = rng(d.seed), K = ['#9aa0a6', '#3ddc4a', '#2d8cff', '#a855ff', '#ffb300'], n = 10 + Math.round(o.detail / 10);
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, mix(C[0], '#000000', .55)); g.addColorStop(1, mix(C[0], C[2], .35)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) {
    const col = K[Math.floor(R() * 5)], x = (.06 + .88 * (i + R() * .5) / n) * w, bw = w * (.02 + R() * .035), top = h * (.12 + R() * .45), pulse = .6 + .4 * Math.sin(a * (1 + i % 2) + i * 1.7), by = h * .92;
    const gv = ctx.createLinearGradient(0, top, 0, by); gv.addColorStop(0, rgba(col, 0)); gv.addColorStop(.7, rgba(col, .45 * pulse)); gv.addColorStop(1, rgba(col, .9 * pulse)); ctx.fillStyle = gv; ctx.fillRect(x - bw / 2, top, bw, by - top);
    const gh = ctx.createLinearGradient(x - bw * 1.6, 0, x + bw * 1.6, 0); gh.addColorStop(0, rgba(col, 0)); gh.addColorStop(.5, rgba(col, .22 * pulse)); gh.addColorStop(1, rgba(col, 0)); ctx.fillStyle = gh; ctx.fillRect(x - bw * 1.6, top, bw * 3.2, by - top);
    const gg = ctx.createRadialGradient(x, by, 0, x, by, bw * 3.5); gg.addColorStop(0, rgba(col, .8 * pulse)); gg.addColorStop(1, rgba(col, 0)); ctx.fillStyle = gg; ctx.fillRect(x - bw * 4, by - bw * 4, bw * 8, bw * 8);
    for (let k = 0; k < 7; k++) { const p = (t / 16 * (1 + k % 2) + R()) % 1, px = x + Math.sin(p * 6 + k + i) * bw * .9, py = by - p * (by - top) * .9; ctx.fillStyle = rgba('#ffffff', (1 - p) * .8); ctx.beginPath(); ctx.arc(px, py, Math.max(1, h * .003), 0, 7); ctx.fill(); }
  }
  ctx.restore(); const gr = ctx.createLinearGradient(0, h * .9, 0, h); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.6)'); ctx.fillStyle = gr; ctx.fillRect(0, h * .9, w, h * .1);
}
function drawGameDrop(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, R = rng(d.seed), m = Math.min(w, h), g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, C[1]); g.addColorStop(.7, mix(C[1], C[2], .6)); g.addColorStop(1, mix(C[3], '#ffffff', .4)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 7; i++) { const cx = ((R() + t / 16 * (i % 2 ? 1 : -1) * .5 + 2) % 1.3 - .15) * w, cy = h * (.1 + R() * .5), r = m * (.1 + R() * .12); const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); cg.addColorStop(0, 'rgba(255,255,255,.55)'); cg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.8, r * .8, 0, 0, 7); ctx.fill(); }
  const hill = (base, amp, col, sd) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, h); const r2 = rng(sd); const N = 9; let px = 0, py = base; ctx.lineTo(0, base); for (let i = 1; i <= N; i++) { const x = w * i / N, y = base - amp * r2(); ctx.lineTo(x, y); } ctx.lineTo(w, h); ctx.closePath(); ctx.fill(); };
  hill(h * .78, h * .2, mix(C[3], '#000000', .35), d.seed + 3); hill(h * .88, h * .14, mix(C[2], '#000000', .55), d.seed + 4);
  const crates = 5 + Math.round(o.detail / 40);
  for (let i = 0; i < crates; i++) {
    const k = i % 2 + 1, p = (R() + t / 16 * k * (i % 3 ? 1 : 1)) % 1, y = -h * .2 + p * h * .95, x = w * (.1 + .8 * (i + .5) / crates) + Math.sin(p * 6.28 * k + i) * w * .02, s = m * (.045 + .03 * ((i * 7) % 3) / 2), col = [C[4], C[3], C[2], '#ffb300', '#ff5a8a'][i % 5];
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = Math.max(1, m * .002); ctx.beginPath(); ctx.moveTo(x - s * 1.5, y - s * 2.2); ctx.lineTo(x - s * .5, y); ctx.moveTo(x + s * 1.5, y - s * 2.2); ctx.lineTo(x + s * .5, y); ctx.moveTo(x, y - s * 2.6); ctx.lineTo(x, y); ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y - s * 2.2, s * 1.7, s * 1.2, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.beginPath(); ctx.ellipse(x - s * .6, y - s * 2.4, s * .5, s * .6, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = mix(col, '#000000', .35); ctx.fillRect(x - s * .6, y, s * 1.2, s * 1.1); ctx.fillStyle = rgba('#ffffff', .85); ctx.fillRect(x - s * .6, y + s * .45, s * 1.2, s * .2); ctx.fillRect(x - s * .1, y, s * .2, s * 1.1);
  }
}
function drawGameIslands(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, R = rng(d.seed), m = Math.min(w, h), g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, C[0]); g.addColorStop(1, mix(C[1], C[2], .5)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const sg = ctx.createRadialGradient(w * .75, h * .22, 0, w * .75, h * .22, m * .5); sg.addColorStop(0, rgba('#fff4c2', .8)); sg.addColorStop(1, rgba('#fff4c2', 0)); ctx.fillStyle = sg; ctx.fillRect(0, 0, w, h);
  const n = 4 + Math.round(o.detail / 30), L = [];
  for (let i = 0; i < n; i++) L.push({ x: w * (.12 + .76 * (i + .3 + R() * .4) / n), y: h * (.3 + R() * .4), s: m * (.1 + R() * .12), ph: R() * 6.28 });
  L.sort((p, q) => p.s - q.s);
  for (const I of L) {
    const y = I.y + Math.sin(a + I.ph) * m * .02, x = I.x, s = I.s, N = 7, top = [], bot = [];
    for (let k = 0; k <= N; k++) { const an = k / N * Math.PI; top.push([x - Math.cos(an) * s, y - Math.sin(an) * s * .16]); }
    ctx.fillStyle = mix(C[3], '#3a2418', .6); ctx.beginPath(); ctx.moveTo(x - s, y); const R2 = rng(Math.floor(I.ph * 100)); for (let k = 1; k < 5; k++) ctx.lineTo(x - s + 2 * s * k / 5, y + s * (.25 + .5 * Math.sin(k / 5 * Math.PI) * (.6 + R2() * .4))); ctx.lineTo(x, y + s * 1.05); ctx.lineTo(x + s, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s, y); ctx.lineTo(x, y + s * 1.05); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mix(C[2], '#4caf50', .6); ctx.beginPath(); ctx.ellipse(x, y, s, s * .17, 0, 0, 7); ctx.fill(); ctx.fillStyle = mix(C[2], '#a5e08a', .5); ctx.beginPath(); ctx.ellipse(x - s * .1, y - s * .02, s * .75, s * .11, 0, 0, 7); ctx.fill();
    for (let k = 0; k < 3; k++) { const tx = x + (k - 1) * s * .35, th = s * (.25 + .1 * k % 2); ctx.fillStyle = mix(C[2], '#1f6b34', .6); ctx.beginPath(); ctx.moveTo(tx - s * .08, y - s * .02); ctx.lineTo(tx, y - th); ctx.lineTo(tx + s * .08, y - s * .02); ctx.closePath(); ctx.fill(); }
  }
}
