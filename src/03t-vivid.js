/* ---------- Vivid: saturated, glowing styles ---------- */
function c4field(ctx, w, h, res, fn) {
  const rw = Math.max(32, Math.round(Math.min(w, res))), rh = Math.max(18, Math.round(rw * h / w)), img = new ImageData(rw, rh), D = img.data;
  for (let y = 0; y < rh; y++) for (let x = 0; x < rw; x++) { const c = fn(x / rw, y / rh, rw, rh), i = (y * rw + x) * 4; D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; D[i + 3] = 255; }
  const tmp = makeCanvas(rw, rh); tmp.getContext('2d').putImageData(img, 0, 0); ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(tmp, 0, 0, w, h); ctx.restore();
}
function c4lut(C, n) { const st = [C[0]].concat(C.slice(1)), L = []; for (let i = 0; i < n; i++) { const t = i / (n - 1) * (st.length - 1), k = Math.min(Math.floor(t), st.length - 2), c = h2r(mix(st[k], st[k + 1], t - k)); L.push(c); } return L; }
function drawVividPlasma(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, L = c4lut(C, 256), s = d.seed, ca = Math.cos(a) * .9, sa = Math.sin(a) * .9, asp = w / h;
  c4field(ctx, w, h, 380, (u, v) => {
    const x = u * 2.2 * asp, y = v * 2.2, qx = vnoise(x + ca, y + sa, s), qy = vnoise(x - sa + 5, y + ca + 3, s + 1), n = vnoise(x + qx * 2.4 + 2 * ca, y + qy * 2.4 - 2 * sa, s + 2) * .7 + vnoise(x * 2 - qy * 2, y * 2 + qx * 2 + sa, s + 3) * .3, k = clamp((n - .3) * 2.3, 0, 1), e = Math.pow(k, 1.7) * .9;
    return L[Math.floor(e * 255)];
  });
}
function drawVividBlobs(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, B = [], R = rng(d.seed), asp = w / h, pal = c4lut(C, 256), bg = h2r(mix(C[0], '#000000', .55));
  for (let i = 0; i < 5; i++) B.push({ x: .5 + (R() - .5) * .4, y: .5 + (R() - .5) * .4, ax: .1 + R() * .18, ay: .08 + R() * .16, k: 1 + Math.floor(R() * 2), ph: R() * 6.28, r: .13 + R() * .08 });
  const F = (u, v) => { let s = 0; for (const b of B) { const dx = (u - b.x - Math.cos(a * b.k + b.ph) * b.ax) * asp, dy = v - b.y - Math.sin(a * b.k + b.ph * 1.3) * b.ay; s += b.r * b.r / (dx * dx + dy * dy + 1e-4); } return s; };
  c4field(ctx, w, h, 460, (u, v, rw) => {
    const f = F(u, v), e = 1.5 / rw, gl = Math.min(1, Math.pow(f, 1.5) * .35), glc = pal[150];
    if (f < 1) return [bg[0] + glc[0] * gl * .8, bg[1] + glc[1] * gl * .8, bg[2] + glc[2] * gl * .8];
    const nx = F(u + e, v) - F(u - e, v), ny = F(u, v + e) - F(u, v - e), l = Math.hypot(nx, ny) + 1e-6, tt = clamp((f - 1) / 2.6, 0, 1), c = pal[Math.floor(70 + tt * 185)], lam = clamp((nx * .55 + ny * .8) / l, -1, 1), rim = Math.exp(-(f - 1) * 3), m = .45 + .4 * tt + .2 * lam * rim, sp = Math.pow(clamp(-lam, 0, 1), 5) * rim * 200;
    return [clamp(c[0] * m + sp, 0, 255), clamp(c[1] * m + sp, 0, 255), clamp(c[2] * m + sp, 0, 255)];
  });
}
function drawVividTunnel(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, N = 16 + Math.round(o.detail / 12), f = (t / 16 * 3) % 1, pal = ramp(C.slice(1), 24), m = Math.min(w, h);
  ctx.fillStyle = mix(C[0], '#000000', .6); ctx.fillRect(0, 0, w, h); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round'; ctx.translate(w / 2, h / 2);
  for (let k = N; k >= 0; k--) {
    const p = (k + 1 - f) / N, s = Math.pow(p, 2.1), rw = w * .98 * s, rh = h * .98 * s, rot = Math.sin(a) * .12 * (1 - p) + (k + 2 - f) * .0, col = pal[Math.floor(clamp(p, 0, 1) * 23)], al = clamp(1.1 - p * .6, 0, 1) * clamp(p * 6, 0, 1);
    if (rw < 2) continue; ctx.save(); ctx.rotate(rot);
    for (const [lw, aa] of [[m * .03 * s + 2, .16], [m * .012 * s + 1.4, .45], [m * .004 * s + .8, 1]]) { ctx.lineWidth = lw; ctx.strokeStyle = rgba(aa > .9 ? mix(col, '#ffffff', .5) : col, aa * al); ctx.beginPath(); ctx.roundRect(-rw / 2, -rh / 2, rw, rh, Math.min(rw, rh) * .2); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
}
function drawVividWeave(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, K = 4 + Math.round(o.detail / 40), m = Math.min(w, h);
  ctx.fillStyle = mix(C[0], '#000000', .6); ctx.fillRect(0, 0, w, h); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.translate(w / 2, h / 2);
  for (let k = 0; k < K; k++) {
    const col = C[1 + k % 4], A = 3 + (k % 3), B = 2 + (k % 2) + 1, ph = k * .7, sx = w * .42, sy = h * .4, path = () => { ctx.beginPath(); for (let i = 0; i <= 360; i++) { const th = i / 360 * Math.PI * 2; const x = Math.sin(A * th + ph + a) * sx * (.7 + .3 * Math.cos(th * 2 + a)), y = Math.sin(B * th + a * 2 + ph) * sy; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); };
    for (const [lw, aa] of [[m * .04, .06], [m * .016, .22], [m * .005, .9]]) { path(); ctx.lineWidth = lw; ctx.strokeStyle = rgba(aa > .5 ? mix(col, '#ffffff', .12) : col, aa); ctx.stroke(); }
  }
  ctx.restore();
}
function drawVividSphere(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, N = 14 + Math.round(o.detail / 10), pal = ramp(C.slice(1), N), R = Math.min(w, h) * .38, m = Math.min(w, h), tilt = .35 + Math.sin(a) * .12;
  ctx.fillStyle = mix(C[0], '#000000', .65); ctx.fillRect(0, 0, w, h); const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, R * 1.5); g.addColorStop(0, rgba(C[1], .22)); g.addColorStop(1, rgba(C[1], 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(w / 2, h / 2); ctx.rotate(-.35 + Math.sin(a) * .1);
  for (let i = 0; i < N; i++) { const ph = a + i / N * Math.PI, ry = R * Math.abs(Math.cos(ph)), col = pal[i]; ctx.save(); ctx.rotate(tilt * Math.sin(ph)); for (const [lw, aa] of [[m * .02, .1], [m * .007, .4], [m * .0025, .95]]) { ctx.lineWidth = lw; ctx.strokeStyle = rgba(aa > .9 ? mix(col, '#ffffff', .45) : col, aa); ctx.beginPath(); ctx.ellipse(0, 0, R, Math.max(.5, ry), 0, 0, Math.PI * 2); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}
