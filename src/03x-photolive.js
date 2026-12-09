/* ---- animate your own picture: twinkle, glow, water shimmer, drifting mist ---- */
function plPrep(im) {
  if (im.__pl) return im.__pl;
  const W = 200, H = Math.max(40, Math.round(200 * im.height / im.width)), c = makeCanvas(W, H), x = c.getContext('2d'); x.drawImage(im, 0, 0, W, H);
  const px = x.getImageData(0, 0, W, H).data, L = new Float32Array(W * H); let r = 0, g = 0, b = 0;
  for (let i = 0; i < W * H; i++) { const R = px[i * 4], G = px[i * 4 + 1], B = px[i * 4 + 2]; L[i] = (.2126 * R + .7152 * G + .0722 * B) / 255; r += R; g += G; b += B; }
  const n = W * H, stars = [];
  for (let y = 3; y < H * .62; y++) for (let xx = 3; xx < W - 3; xx++) {
    const v = L[y * W + xx]; if (v < .6) continue; let mx = true, sum = 0, cnt = 0;
    for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const q = L[(y + j) * W + xx + i]; if ((i || j) && q > v) mx = false; if (Math.max(Math.abs(i), Math.abs(j)) === 2) { sum += q; cnt++; } }
    if (mx && v - sum / cnt > .16) stars.push([xx / W, y / H, v]);
  }
  stars.sort((p, q) => q[2] - p[2]); stars.length = Math.min(stars.length, 150);
  const bw = 64, bh = Math.max(16, Math.round(64 * im.height / im.width)), bc = makeCanvas(bw, bh), bx = bc.getContext('2d'); bx.drawImage(im, 0, 0, bw, bh);
  const bd = bx.getImageData(0, 0, bw, bh), q = bd.data; for (let i = 0; i < bw * bh; i++) { const v = (.2126 * q[i * 4] + .7152 * q[i * 4 + 1] + .0722 * q[i * 4 + 2]) / 255, k = Math.max(0, (v - .5) / .5); q[i * 4] *= k; q[i * 4 + 1] *= k; q[i * 4 + 2] *= k; } bx.putImageData(bd, 0, 0);
  let cx = 0, cy = 0, cw = 0; for (let y = 0; y < H; y++) for (let xx = 0; xx < W; xx++) { const v = Math.pow(L[y * W + xx], 4); cx += xx * v; cy += y * v; cw += v; }
  return im.__pl = { stars, bloom: bc, avg: r2h(r / n, g / n, b / n), cx: cw ? cx / cw / W : .5, cy: cw ? cy / cw / H : .5 };
}
function drawPhotoLive(ctx, w, h, d, t, o) {
  ctx.fillStyle = d.colors[0]; ctx.fillRect(0, 0, w, h); const im = (d.photo && window.PHOTOS && window.PHOTOS[d.photo]) || window.__photo; if (!im || !im.width || im.complete === false) return;
  const fx = Object.assign({ stars: 1, glow: 1, mist: 1, fly: 1, sway: 1 }, o.fx || {}), P = plPrep(im), k = (o.detail == null ? 50 : o.detail) / 50, p = (t / 16) % 1, a = p * Math.PI * 2, s = Math.min(w, h);
  const tr = o.trim || [0, 0, 0, 0], sx = tr[2] * im.width, sy = tr[0] * im.height, sw = Math.max(8, im.width * (1 - tr[2] - tr[3])), sh = Math.max(8, im.height * (1 - tr[0] - tr[1])), foc = o.focus || [.5, .5];
  const sc = Math.max(w / sw, h / sh) * (1.045 + .02 * Math.sin(a) * k * fx.sway), dw = sw * sc, dh = sh * sc, dx = (w - dw) * foc[0] + Math.sin(a) * w * .011 * k * fx.sway, dy = (h - dh) * foc[1] + Math.cos(a) * h * .007 * k * fx.sway;
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im, sx, sy, sw, sh, dx, dy, dw, dh);
  if (o.water) { const wy = h * (o.horizon || .66), step = Math.max(2, Math.round(h / 400)); for (let y = wy; y < h; y += step) { const u = (y - wy) / (h - wy), off = (Math.sin(u * 38 - a * 2) * .6 + Math.sin(u * 17 + a) * .4) * w * .0045 * (.15 + u) * k; ctx.drawImage(im, sx, sy + (y - dy) / sc, sw, step / sc, dx + off, y, dw, step + 1); } }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  if (fx.glow) { ctx.globalAlpha = Math.min(.5, (.3 + .15 * Math.sin(a * 2)) * k); ctx.drawImage(P.bloom, tr[2] * P.bloom.width, tr[0] * P.bloom.height, P.bloom.width * (1 - tr[2] - tr[3]), P.bloom.height * (1 - tr[0] - tr[1]), dx, dy, dw, dh); ctx.globalAlpha = 1; }
  if (fx.stars) P.stars.forEach((st, i) => { const u0 = (st[0] - tr[2]) / (1 - tr[2] - tr[3]), v0 = (st[1] - tr[0]) / (1 - tr[0] - tr[1]); if (u0 < 0 || u0 > 1 || v0 < 0 || v0 > 1) return; const tw = Math.pow(.5 + .5 * Math.sin(a * (1 + i % 3) + i * 1.7), 2), x = dx + u0 * dw, y = dy + v0 * dh, r = s / 300 * (1 + st[2] * 1.5), al = Math.min(1, 1.1 * tw * k);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3); g.addColorStop(0, rgba('#ffffff', al)); g.addColorStop(1, rgba('#ffffff', 0)); ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
    if (i < 14) { ctx.strokeStyle = rgba('#ffffff', al * .6); ctx.lineWidth = Math.max(1, r * .22); ctx.beginPath(); ctx.moveTo(x - r * 5 * tw, y); ctx.lineTo(x + r * 5 * tw, y); ctx.moveTo(x, y - r * 5 * tw); ctx.lineTo(x, y + r * 5 * tw); ctx.stroke(); } });
  const tint = mix(P.avg, '#ffffff', .5);
  if (fx.mist) for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const x = (((i + j * .37) / 5 + (j % 2 ? p : -p) + 2) % 1) * w * 1.4 - w * .2, y = h * (.5 + j * .17) + Math.sin(a + i + j) * h * .01, rr = w * .18, g = ctx.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, rgba(tint, .17 * Math.min(k, 1.6))); g.addColorStop(1, rgba(tint, 0)); ctx.fillStyle = g; ctx.save(); ctx.translate(x, y); ctx.scale(1, .32); ctx.translate(-x, -y); ctx.fillRect(x - rr, y - rr, rr * 2, rr * 2); ctx.restore(); }
  const R = rng(d.seed + 5); if (fx.fly) for (let i = 0; i < 60; i++) { const bx = R(), by = R(), sp = 1 + Math.floor(R() * 2), ph = R() * 6.283, y = (((by - p * sp) % 1) + 1) % 1 * h, x = bx * w + Math.sin(a * 2 + ph) * w * .012, tw = .4 + .6 * Math.sin(a * 3 + ph) ** 2, r = s / 220 * (.6 + R()); const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3); g.addColorStop(0, rgba(tint, .95 * tw * Math.min(k, 1.4))); g.addColorStop(1, rgba(tint, 0)); ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); }
  if (o.fall && o.fall !== 'none') { const Q = rng(d.seed + 9), kind = o.fall, n = kind === 'rain' ? 220 : kind === 'snow' ? 180 : 90; for (let i = 0; i < n; i++) { const bx = Q(), by = Q(), sp = 1 + Math.floor(Q() * 3), ph = Q() * 6.283, sz = .5 + Q();
      if (kind === 'rain') { const y = (((by + p * sp * 3) % 1) + 1) % 1 * (h * 1.2) - h * .1, x = bx * w * 1.2 - w * .1 + (y / h) * w * .04; ctx.strokeStyle = rgba(tint, .4 * Math.min(1.6, k)); ctx.lineWidth = Math.max(1.5, s / 600 * sz); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - s * .006, y + s * .045 * sz); ctx.stroke(); }
      else if (kind === 'snow') { const y = (((by + p * sp) % 1) + 1) % 1 * h, x = bx * w + Math.sin(a * 2 + ph) * w * .02, r = s / 220 * sz; ctx.fillStyle = rgba('#ffffff', .9 * Math.min(1, k)); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
      else if (kind === 'embers') { const y = h - (((by + p * sp) % 1) + 1) % 1 * h, x = bx * w + Math.sin(a * 3 + ph) * w * .02, r = s / 240 * sz, g = ctx.createRadialGradient(x, y, 0, x, y, r * 3); g.addColorStop(0, rgba('#ffb060', .9 * Math.min(1, k))); g.addColorStop(1, rgba('#ff5a20', 0)); ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); }
      else { const y = (((by + p * sp) % 1) + 1) % 1 * h, x = bx * w + Math.sin(a * 2 + ph) * w * .04, r = s / 120 * sz; ctx.save(); ctx.translate(x, y); ctx.rotate(a * sp + ph); ctx.fillStyle = rgba('#ffc2d4', .7 * Math.min(1, k)); ctx.beginPath(); ctx.ellipse(0, 0, r, r * .5, 0, 0, 7); ctx.fill(); ctx.restore(); } } }
  ctx.restore();
}
/* find a screenshot's menu bar and dock, and where the picture's bright subject sits */
function plDetect(im) {
  const W = 360, H = Math.max(60, Math.round(360 * im.height / im.width)), c = makeCanvas(W, H), x = c.getContext('2d'); x.drawImage(im, 0, 0, W, H); const px = x.getImageData(0, 0, W, H).data, L = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) L[i] = (.2126 * px[i * 4] + .7152 * px[i * 4 + 1] + .0722 * px[i * 4 + 2]) / 255;
  const E = new Float32Array(H); for (let y = 0; y < H; y++) { let e = 0; for (let xx = 1; xx < W; xx++) e += Math.abs(L[y * W + xx] - L[y * W + xx - 1]); E[y] = e / W; }
  const mid = Array.from(E.slice(Math.round(H * .12), Math.round(H * .5))).sort((p, q) => p - q), M = mid[Math.floor(mid.length / 2)] || 0, thr = Math.max(M * 2.4, .012);
  let top = 0; for (let y = 0; y < H * .07; y++) if (E[y] > thr) top = y + 1;
  let bottom = 0; if (im.width / im.height > 1.2) for (let y = Math.round(H * .82); y < H * .985; y++) { let run = 0; for (let j = 0; j < 6 && y + j < H; j++) if (E[y + j] > thr) run++; if (run >= 4) { bottom = (H - y) / H + .014; break; } }
  const t = top ? Math.max(top / H + .006, .024) : 0;
  const P = plPrep(im); return { trim: [t, bottom, 0, 0], focus: [Math.min(1, Math.max(0, .3 + P.cx * .4)), Math.min(1, Math.max(0, .3 + P.cy * .4))] };
}
