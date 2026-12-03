/* ---------- Liquid glass: refractive glass shapes over a colourful moving backdrop ---------- */
function c4gb(C, a, seed, asp) {
  const R = rng(seed), P = [], base = h2r(C[0]);
  for (let i = 0; i < 6; i++) P.push({ c: h2r(C[1 + i % 4]), x: .15 + R() * .7, y: .15 + R() * .7, ax: .08 + R() * .14, ay: .08 + R() * .14, k: 1 + Math.floor(R() * 2), ph: R() * 6.28, s: .05 + R() * .07 });
  return (u, v) => {
    let r = base[0] * .3, g = base[1] * .3, b = base[2] * .3;
    for (const p of P) { const dx = (u - p.x - Math.cos(a * p.k + p.ph) * p.ax) * asp, dy = v - p.y - Math.sin(a * p.k + p.ph * 1.2) * p.ay, e = Math.exp(-(dx * dx + dy * dy) / p.s); r += p.c[0] * e; g += p.c[1] * e; b += p.c[2] * e; }
    return [255 * (1 - Math.exp(-r / 190)), 255 * (1 - Math.exp(-g / 190)), 255 * (1 - Math.exp(-b / 190))];
  };
}
function c4gl(bg, u, v, nx, ny, th, k) {
  const ca = bg(u - nx * th * k, v - ny * th * k), cb = bg(u - nx * th * k * 1.07, v - ny * th * k * 1.07), cc = bg(u - nx * th * k * 1.14, v - ny * th * k * 1.14), edge = Math.pow(1 - th, 2.2), sp = Math.pow(Math.max(0, -(nx * .5 + ny * .75)), 5) * Math.pow(1 - th, 1.2) * 1.1, sp2 = Math.pow(Math.max(0, nx * .5 + ny * .75), 7) * Math.pow(1 - th, 1.2) * .5, w = 255 * (edge * .45 + sp + sp2 + .06);
  return [Math.min(255, ca[0] * 1.05 + w), Math.min(255, cb[1] * 1.05 + w), Math.min(255, cc[2] * 1.05 + w)];
}
function drawGlassDrops(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, asp = w / h, R = rng(d.seed + 7), bg = c4gb(C, a, d.seed, asp), B = [], n = 3 + Math.round(o.detail / 30);
  for (let i = 0; i < n; i++) B.push({ x: .5 + (R() - .5) * .5, y: .5 + (R() - .5) * .4, ax: .1 + R() * .15, ay: .08 + R() * .14, k: 1 + Math.floor(R() * 2), ph: R() * 6.28, r: .11 + R() * .07 });
  const F = (u, v) => { let s = 0; for (const b of B) { const dx = (u - b.x - Math.cos(a * b.k + b.ph) * b.ax) * asp, dy = v - b.y - Math.sin(a * b.k + b.ph * 1.3) * b.ay; s += b.r * b.r / (dx * dx + dy * dy + 1e-4); } return s; };
  c4field(ctx, w, h, 480, (u, v, rw) => {
    const f = F(u, v); if (f < 1) return bg(u, v); const e = 1 / rw, gx = F(u + e, v) - F(u - e, v), gy = F(u, v + e) - F(u, v - e), l = Math.hypot(gx, gy) + 1e-6, th = Math.min(1, Math.sqrt(clamp((f - 1) / 1.6, 0, 1)));
    const q = 1 - th * .9; return c4gl(bg, u, v, -gx / l * q, -gy / l * q, th, .1);
  });
}
function drawGlassPills(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, asp = w / h, bg = c4gb(C, a + 1, d.seed, asp), Q = [[.5, .32, .3, .11, 1], [.42, .62, .24, .1, -1], [.66, .8, .16, .075, 1]];
  const sd = (u, v, q) => { const cx = q[0] + Math.sin(a + q[4]) * .1 * q[4], cy = q[1] + Math.cos(a * 1 + q[0] * 6) * .03, dx = Math.abs(u - cx) * asp - (q[2] * asp - q[3]), dy = Math.abs(v - cy) - (q[3] - q[3]) , ex = Math.max(dx, 0), ey = Math.abs(v - cy); return Math.hypot(ex, ey) + Math.min(Math.max(dx, ey), 0) - q[3]; };
  c4field(ctx, w, h, 480, (u, v, rw) => {
    let best = null, bd = 0; for (const q of Q) { const s = sd(u, v, q); if (s < bd) { bd = s; best = q; } }
    if (!best) return bg(u, v); const e = 1 / rw, gx = sd(u + e, v, best) - sd(u - e, v, best), gy = sd(u, v + e, best) - sd(u, v - e, best), l = Math.hypot(gx, gy) + 1e-6, tt = clamp(-bd / (best[3] * .9), 0, 1), th = Math.sqrt(1 - Math.pow(1 - tt, 2));
    return c4gl(bg, u, v, gx / l, gy / l, th, .11);
  });
}
function drawGlassRipple(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, asp = w / h, bg = c4gb(C, a, d.seed, asp), s = d.seed;
  const H = (u, v) => Math.sin(u * 9 * asp + v * 3 + a) * .5 + Math.sin(v * 11 - u * 4 * asp - a * 2 + s) * .35 + Math.sin((u * asp + v) * 17 + a * 3) * .15;
  c4field(ctx, w, h, 480, (u, v, rw) => {
    const e = 1 / rw, gx = H(u + e, v) - H(u - e, v), gy = H(u, v + e) - H(u, v - e), l = Math.hypot(gx, gy) + 1e-6, m = Math.min(1, l * rw * .06);
    return c4gl(bg, u, v, gx / l, gy / l, 1 - m * .6, .1 * m + .01);
  });
}
function drawGlassOrb(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, asp = w / h, bg = c4gb(C, a, d.seed, asp), O = [[.5 + Math.sin(a) * .08, .5 + Math.cos(a) * .06, .3], [.5 + Math.cos(a + 1) * .3, .5 + Math.sin(a * 2) * .2, .11]];
  c4field(ctx, w, h, 480, (u, v) => {
    for (let i = 0; i < 2; i++) { const q = O[i], dx = (u - q[0]) * asp, dy = v - q[1], r = Math.hypot(dx, dy) / q[2]; if (r < 1) { const th = Math.sqrt(1 - r * r), nx = dx / q[2] / asp * 0 + dx / q[2], ny = dy / q[2]; const l = Math.hypot(nx, ny) + 1e-6, cc = c4gl((uu, vv) => bg(q[0] + (uu - q[0]) * .55, q[1] + (vv - q[1]) * .55), u, v, nx / l / asp, ny / l, th, .0); const k = 1 - th; return [Math.min(255, cc[0] + 40 * Math.pow(k, 3)), Math.min(255, cc[1] + 40 * Math.pow(k, 3)), Math.min(255, cc[2] + 40 * Math.pow(k, 3))]; } }
    return bg(u, v);
  });
}
/* ---------- Iridescent glass on a plain backdrop ---------- */
function c4ir(L, bgc, nx, ny, th, ph, body) {
  const e = 1 - th, ix = (th * .6 + (ny * .5 + .5) * .35 + ph) % 1, c = L[Math.floor((ix < 0 ? ix + 1 : ix) * 255)], glow = .42 + 1.2 * Math.pow(e, 1.3) + .12 * th * th, sp = Math.pow(Math.max(0, -(nx * .5 + ny * .75)), 5) * Math.pow(e, .8), rim = Math.pow(e, 3) * .6, al = clamp(body + .55 * e, 0, .95);
  const w = (rim * .7 + sp * .9) * 255, g = glow * al;
  return [Math.min(255, bgc[0] * (1 - al) + c[0] * g + w * (.55 + c[0] / 600)), Math.min(255, bgc[1] * (1 - al) + c[1] * g + w * (.55 + c[1] / 600)), Math.min(255, bgc[2] * (1 - al) + c[2] * g + w * (.55 + c[2] / 600))];
}
function c4halo(bc, c, k) { return [Math.min(255, bc[0] + c[0] * k), Math.min(255, bc[1] + c[1] * k), Math.min(255, bc[2] + c[2] * k)]; }
function c4plain(C) { const b = h2r(mix(C[0], '#000000', .85)); return (u, v) => { const k = 1 + .5 * (1 - Math.min(1, Math.hypot(u - .5, v - .5) * 1.6)); return [b[0] * k, b[1] * k, b[2] * k]; }; }
function c4irl(C) { return c4lut([C[1]].concat(C.slice(1)), 256); }
function drawNeonDrops(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, asp = w / h, R = rng(d.seed + 7), bg = c4plain(C), L = c4irl(C), B = [], n = 3 + Math.round(o.detail / 30);
  for (let i = 0; i < n; i++) B.push({ x: .5 + (R() - .5) * .5, y: .5 + (R() - .5) * .4, ax: .1 + R() * .15, ay: .08 + R() * .14, k: 1 + Math.floor(R() * 2), ph: R() * 6.28, r: .11 + R() * .07 });
  const F = (u, v) => { let s = 0; for (const b of B) { const dx = (u - b.x - Math.cos(a * b.k + b.ph) * b.ax) * asp, dy = v - b.y - Math.sin(a * b.k + b.ph * 1.3) * b.ay; s += b.r * b.r / (dx * dx + dy * dy + 1e-4); } return s; };
  c4field(ctx, w, h, 480, (u, v, rw) => {
    const f = F(u, v), bc = c4halo(bg(u, v), L[170], Math.pow(Math.min(1, f), 3) * .45); if (f < .985) return bc; const e = 1 / rw, gx = F(u + e, v) - F(u - e, v), gy = F(u, v + e) - F(u, v - e), l = Math.hypot(gx, gy) + 1e-6, th = Math.min(1, Math.sqrt(clamp((f - 1) / 1.6, 0, 1))), q = 1 - th * .9;
    const cv = clamp((f - .985) * 25, 0, 1), s = c4ir(L, bc, -gx / l * q, -gy / l * q, th, Math.sin(a) * .15, .16); return [bc[0] + (s[0] - bc[0]) * cv, bc[1] + (s[1] - bc[1]) * cv, bc[2] + (s[2] - bc[2]) * cv];
  });
}
function drawNeonPills(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, asp = w / h, bg = c4plain(C), L = c4irl(C), Q = [[.5, .32, .3, .11, 1], [.42, .62, .24, .1, -1], [.66, .8, .16, .075, 1]];
  const sd = (u, v, q) => { const cx = q[0] + Math.sin(a + q[4]) * .1 * q[4], cy = q[1] + Math.cos(a + q[0] * 6) * .03, dx = Math.abs(u - cx) * asp - (q[2] * asp - q[3]), ex = Math.max(dx, 0), ey = Math.abs(v - cy); return Math.hypot(ex, ey) + Math.min(Math.max(dx, ey), 0) - q[3]; };
  c4field(ctx, w, h, 480, (u, v, rw) => {
    let best = null, bd = 0, mn0 = 1; for (const q of Q) { const s = sd(u, v, q); mn0 = Math.min(mn0, s); if (s < bd) { bd = s; best = q; } } const bc = c4halo(bg(u, v), L[180], Math.exp(-Math.max(0, mn0) * 14) * .5); if (!best) return bc;
    const e = 1 / rw, gx = sd(u + e, v, best) - sd(u - e, v, best), gy = sd(u, v + e, best) - sd(u, v - e, best), l = Math.hypot(gx, gy) + 1e-6, tt = clamp(-bd / (best[3] * .9), 0, 1), th = Math.sqrt(1 - Math.pow(1 - tt, 2));
    const cv = clamp(-bd * rw / asp, 0, 1), s = c4ir(L, bc, gx / l, gy / l, th, Math.sin(a + best[0] * 5) * .12, .3); return [bc[0] + (s[0] - bc[0]) * cv, bc[1] + (s[1] - bc[1]) * cv, bc[2] + (s[2] - bc[2]) * cv];
  });
}
function drawNeonOrbs(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, asp = w / h, bg = c4plain(C), L = c4irl(C), O = [[.5 + Math.sin(a) * .08, .5 + Math.cos(a) * .06, .3], [.5 + Math.cos(a + 1) * .3, .5 + Math.sin(a * 2) * .2, .11], [.5 + Math.sin(a + 3) * .32, .5 + Math.cos(a * 2 + 1) * .22, .07]];
  c4field(ctx, w, h, 480, (u, v, rw) => {
    let hl = 0; for (const q of O) { const r = Math.hypot((u - q[0]) * asp, v - q[1]) / q[2]; hl += Math.exp(-Math.max(0, r - 1) * 5) * .35 * q[2] * 3; } const bc = c4halo(bg(u, v), L[190], Math.min(.6, hl)); for (const q of O) { const dx = (u - q[0]) * asp, dy = v - q[1], r = Math.hypot(dx, dy) / q[2]; if (r < 1.03) { const rr = Math.min(r, 1), th = Math.sqrt(1 - rr * rr), cv = clamp((1 - r) * q[2] * rw / asp, 0, 1), s = c4ir(L, bc, dx / q[2] / asp * asp, dy / q[2], th, Math.sin(a + q[2] * 9) * .12, .22); return [bc[0] + (s[0] - bc[0]) * cv, bc[1] + (s[1] - bc[1]) * cv, bc[2] + (s[2] - bc[2]) * cv]; } }
    return bc;
  });
}
function drawNeonBubbles(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, asp = w / h, bg = c4plain(C), L = c4irl(C), R = rng(d.seed), n = 8 + Math.round(o.detail / 12), B = [];
  for (let i = 0; i < n; i++) B.push({ x: R(), y: R(), r: .04 + Math.pow(R(), 2) * .14, k: 1 + Math.floor(R() * 2), px: R() * 6.28, ay: .03 + R() * .06, ph: R() });
  c4field(ctx, w, h, 480, (u, v, rw) => {
    const bc = bg(u, v); let out = bc;
    for (const b of B) { const cx = b.x + Math.sin(a * b.k + b.px) * .04, cy = b.y + Math.cos(a * b.k + b.px) * b.ay, dx = (u - cx) * asp, dy = v - cy, r = Math.hypot(dx, dy) / b.r; if (r < 1.03) { const th = Math.sqrt(1 - Math.min(r, 1) ** 2), cv = clamp((1 - r) * b.r * rw / asp, 0, 1), s = c4ir(L, out, dx / b.r, dy / b.r, th, b.ph + Math.sin(a + b.px) * .1, .05); out = [out[0] + (s[0] - out[0]) * cv, out[1] + (s[1] - out[1]) * cv, out[2] + (s[2] - out[2]) * cv]; } }
    return out;
  });
}
