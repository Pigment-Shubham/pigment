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
  for (let f = 0; f < 4; f++) for (let k = 0; k < K; k++) {
    const u = k / (K - 1), ang = -1.65 + .8 * u + .1 * Math.sin(a + f + k * .4), env = .3 + .7 * Math.pow(Math.max(0, Math.sin(a + f * 2.1 + u * 5)), 1.2), L = h * (.5 + .3 * Math.sin(u * 4 + f * 1.7)), W = L * .09;
    ctx.save(); ctx.translate(w * (.05 + .26 * f), h * (1.05 - .2 * f)); ctx.rotate(ang);
    const g = ctx.createLinearGradient(0, 0, L, 0), col = C[1 + (k + f) % 4]; g.addColorStop(0, rgba(col, env * .5)); g.addColorStop(.55, rgba(mix(col, '#ffffff', .5), env * .8)); g.addColorStop(1, rgba('#ffffff', env));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(L * .45, -W, L, 0); ctx.quadraticCurveTo(L * .45, W, 0, 0); ctx.fill(); ctx.fillStyle = rgba('#ffffff', env * .55); ctx.beginPath(); ctx.moveTo(L * .1, 0); ctx.quadraticCurveTo(L * .5, -W * .35, L * .95, 0); ctx.quadraticCurveTo(L * .5, W * .35, L * .1, 0); ctx.fill(); ctx.restore();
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
  const C = d.colors, a = t / 16 * Math.PI * 2, L = c4lut(C, 256), asp = w / h, n = 4 + o.detail * .05;
  c4field(ctx, w, h, 560, (u, v) => {
    const x = u * asp, p = (1 - v) * 1.0 - x * .55 + .2 * Math.sin(x * 2.6 + a) + .08 * Math.sin(x * 6 - a * 2 + d.seed), q = p + .45 * x * x * .6, s = q * n, f = s - Math.floor(s);
    const gap = Math.min(1, f / .07) * Math.min(1, (1 - f) / .07), sh = Math.pow(Math.sin(Math.PI * f), .55) * (.55 + .45 * Math.sin(s * .9 + x * 3 + a)), env = clamp(.2 + 1.5 * (.5 + .5 * Math.sin(x * 2.3 - (1 - v) * 3.2 + a + d.seed)) - .5, 0, 1), e = clamp(sh * gap * env * 1.3, 0, 1), c = L[Math.floor(Math.pow(e, 1.35) * 235)], k = .88 + .12 * vnoise(u * 500, v * 500, 3);
    return [c[0] * k, c[1] * k, c[2] * k];
  });
}
function drawChromaBlades(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, diag = Math.hypot(w, h), rh = diag / (44 + o.detail * .2), bw = rh * 7, pal = ramp(C.slice(1), 16);
  ctx.fillStyle = '#030304'; ctx.fillRect(0, 0, w, h); ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(-.7);
  for (let j = -diag / 2; j < diag / 2; j += rh) for (let i = -diag / 2 - bw; i < diag / 2; i += bw) {
    const x = i + (Math.round((j + diag / 2) / rh) % 2) * bw / 2, cx = Math.sin(a) * diag * .12, v = Math.exp(-Math.pow((j - cx) / (diag * .13), 2)) * (.55 + .45 * vnoise(x * .01, j * .01 + Math.cos(a), d.seed)), pc = pal[Math.floor(clamp((x + diag / 2) / diag, 0, 1) * 15)];
    const base = v > .5 ? mix(pc, '#ffffff', (v - .5) * 1.6) : mix('#0b0b0e', pc, v * 1.6);
    const g = ctx.createLinearGradient(x, j, x + bw, j); g.addColorStop(0, mix(base, '#000000', .5)); g.addColorStop(.6, base); g.addColorStop(1, mix(base, '#ffffff', .25));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, j + rh * .85); ctx.lineTo(x + bw * .92, j - rh * .05); ctx.lineTo(x + bw, j + rh * .2); ctx.lineTo(x + bw * .08, j + rh * 1.05); ctx.closePath(); ctx.fill();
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
