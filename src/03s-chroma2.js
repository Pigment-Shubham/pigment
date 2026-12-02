/* ---------- Chroma 2: slats, feathers, chevrons, silk, blades, coil, mirror ring ---------- */
function drawChromaSlats(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, diag = Math.hypot(w, h), n = Math.round(24 + o.detail * .2), hs = diag / n, pal = ramp(C.slice(1), 12), K = 40;
  ctx.fillStyle = '#050507'; ctx.fillRect(0, 0, w, h); ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(-.62);
  for (let i = 0; i < n; i++) {
    const y = -diag / 2 + i * hs, g = ctx.createLinearGradient(-diag / 2, 0, diag / 2, 0);
    for (let k = 0; k <= K; k++) { const x = k / K, v = Math.min(1, Math.pow(vnoise(x * 4.2 + Math.cos(a) * 1.4 + i * .06, i * .31 + Math.sin(a) * 1.4, d.seed), 2.4) * 1.8), hi = mix('#ffffff', pal[(k + i) % 12], .38); g.addColorStop(x, mix('#0a0a0d', hi, v)); }
    ctx.fillStyle = g; ctx.fillRect(-diag / 2, y, diag, hs * .88);
    const vg = ctx.createLinearGradient(0, y, 0, y + hs * .88); vg.addColorStop(0, 'rgba(0,0,0,.65)'); vg.addColorStop(.35, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = vg; ctx.fillRect(-diag / 2, y, diag, hs * .88);
  }
  ctx.restore();
}
function drawChromaFeathers(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, K = 18 + Math.round(o.detail / 6), m = Math.max(w, h);
  ctx.fillStyle = '#040406'; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = Math.max(1, m / 900);
  for (let k = -h; k < w + h; k += m / 55) { ctx.beginPath(); ctx.moveTo(k, h); ctx.lineTo(k + h * 1.1, 0); ctx.stroke(); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let f = 0; f < 3; f++) for (let k = 0; k < K; k++) {
    const u = k / (K - 1), ang = -1.95 + 1.35 * u + .1 * Math.sin(a + f + k * .4), env = .12 + .88 * Math.pow(Math.max(0, Math.sin(a + f * 2.1 + u * 5)), 1.5), L = h * (.3 + .22 * Math.sin(u * 4 + f * 1.7)), W = L * .12;
    ctx.save(); ctx.translate(w * (.18 + .32 * f), h * (1.02 - .22 * f)); ctx.rotate(ang);
    const g = ctx.createLinearGradient(0, 0, L, 0), col = C[1 + (k + f) % 4]; g.addColorStop(0, rgba(col, env * .5)); g.addColorStop(.55, rgba(mix(col, '#ffffff', .5), env * .8)); g.addColorStop(1, rgba('#ffffff', env));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(L * .45, -W, L, 0); ctx.quadraticCurveTo(L * .45, W, 0, 0); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
function drawChromaChevrons(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, s = Math.min(h * .55, w * .3), n = 6, dw = s * .95, dh = s * 1.15, pal = ramp(C.slice(1), n);
  ctx.fillStyle = '#020203'; ctx.fillRect(0, 0, w, h); ctx.lineJoin = 'round';
  for (let i = n - 1; i >= 0; i--) {
    const x = w / 2 + (i - (n - 1) / 2) * dw * .5, y = h / 2 + Math.sin(a + i * .7) * s * .03, col = pal[i], pulse = .65 + .35 * Math.sin(a + i * .9);
    ctx.beginPath(); ctx.moveTo(x, y - dh / 2); ctx.lineTo(x + dw / 2, y); ctx.lineTo(x, y + dh / 2); ctx.lineTo(x - dw / 2, y); ctx.closePath();
    const g = ctx.createLinearGradient(0, y - dh / 2, 0, y + dh / 2); g.addColorStop(0, 'rgba(0,0,0,.95)'); g.addColorStop(.45, 'rgba(0,0,0,.9)'); g.addColorStop(1, rgba(col, pulse)); ctx.fillStyle = g; ctx.fill();
    const sg = ctx.createLinearGradient(x - dw / 2, y - dh / 2, x + dw / 2, y + dh / 2); sg.addColorStop(0, '#f4f6fb'); sg.addColorStop(.35, '#7d8290'); sg.addColorStop(.6, '#e9ecf4'); sg.addColorStop(1, '#8a90a2');
    ctx.strokeStyle = sg; ctx.lineWidth = s * .05; ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = s * .012; ctx.stroke();
  }
}
function drawChromaSilk(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, m = Math.max(w, h), K = 9 + Math.round(o.detail / 20), step = Math.max(4, w / 140);
  ctx.fillStyle = '#030304'; ctx.fillRect(0, 0, w, h); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let k = 0; k < K; k++) {
    const p = k / (K - 1), col = C[1 + k % 4], gap = p * h * .95;
    const path = () => { ctx.beginPath(); for (let x = -step; x <= w + step; x += step) { const nx = x / w, y = h * .95 - nx * h * .75 + gap * (1 - nx * .6) + Math.sin(nx * 3.4 + a) * h * .1 * (.4 + p) + Math.sin(nx * 6 - a * 2 + d.seed) * h * .02; x < 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } };
    for (let q = 0; q < 8; q++) { path(); ctx.lineWidth = m * (.025 + .07 * p) * (1 - q / 8.5); ctx.strokeStyle = rgba(q > 5 ? mix(col, '#ffffff', .45) : col, .02 + q * .016); ctx.stroke(); }
  }
  ctx.restore();
}
function drawChromaBlades(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, diag = Math.hypot(w, h), rh = diag / (26 + o.detail * .14), bw = rh * 3.2, pal = ramp(C.slice(1), 16);
  ctx.fillStyle = '#030304'; ctx.fillRect(0, 0, w, h); ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(-.7);
  for (let j = -diag / 2; j < diag / 2; j += rh) for (let i = -diag / 2 - bw; i < diag / 2; i += bw) {
    const x = i + (Math.round((j + diag / 2) / rh) % 2) * bw / 2, cx = Math.sin(a) * diag * .12, v = Math.exp(-Math.pow((j - cx) / (diag * .13), 2)) * (.55 + .45 * vnoise(x * .01, j * .01 + Math.cos(a), d.seed)), pc = pal[Math.floor(clamp((x + diag / 2) / diag, 0, 1) * 15)];
    const base = v > .5 ? mix(pc, '#ffffff', (v - .5) * 1.6) : mix('#0b0b0e', pc, v * 1.6);
    const g = ctx.createLinearGradient(x, j, x + bw, j); g.addColorStop(0, mix(base, '#000000', .5)); g.addColorStop(.6, base); g.addColorStop(1, mix(base, '#ffffff', .25));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, j); ctx.lineTo(x + bw * .9, j - rh * .25); ctx.lineTo(x + bw, j + rh * .6); ctx.lineTo(x + bw * .1, j + rh * .9); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function drawChromaCoil(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, S = c3mesh('ring', 90, 36), n = 9, tint = h2r(C[2] || C[1]), ms = []; c3bg(ctx, w, h, C, true);
  for (let i = 0; i < n; i++) ms.push(c3xf(S, c3rotm(.9 + i * .28 + a, .35, 0), [(i - (n - 1) / 2) * .27, 0, 0]));
  c3render(ctx, w, h, ms, Math.min(h * .36, w * .2), 0, 0, nn => c3mirror(nn, tint, true));
}
function drawMirrorRing(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, S = c3mesh('mring', 120, 40), dark = lum(C[0]) < .45, tint = h2r(C[2] || C[1]); c3bg(ctx, w, h, C, dark);
  c3render(ctx, w, h, [c3xf(S, c3rotm(.85 + Math.sin(a) * .2, Math.sin(a) * .8, .3))], Math.min(h * .42, w * .24), 0, 0, nn => c3mirror(nn, tint, dark));
}
