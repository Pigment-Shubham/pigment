/* ---- gaming pack: original laptop-RGB and battle-genre looks ---- */
function drawLegionEdge(ctx, w, h, d, t, o) {
  const C = d.colors, p = (t / 16) % 1, a = p * Math.PI * 2, dk = mix(C[0], '#000000', .75), s = Math.min(w, h);
  ctx.fillStyle = dk; ctx.fillRect(0, 0, w, h);
  const poly = (pts, f) => { ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0] * w, q[1] * h) : ctx.moveTo(q[0] * w, q[1] * h)); ctx.closePath(); ctx.fillStyle = f; ctx.fill(); };
  const sh = (y0, y1, c0, c1) => { const g = ctx.createLinearGradient(0, y0 * h, 0, y1 * h); g.addColorStop(0, c0); g.addColorStop(1, c1); return g; };
  poly([[0, 0], [1, 0], [1, .34], [.62, .34], [.5, .5], [0, .5]], sh(0, .5, mix(dk, '#ffffff', .1), mix(dk, '#ffffff', .03)));
  poly([[0, .5], [.5, .5], [.62, .34], [1, .34], [1, 1], [0, 1]], sh(.34, 1, mix(dk, '#ffffff', .05), mix(dk, '#000000', .4)));
  /* vent slats */
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
  for (let i = 0; i < 18; i++) { const y = h * (.58 + i * .022); ctx.fillStyle = 'rgba(0,0,0,' + (.35 - i * .01) + ')'; ctx.beginPath(); ctx.moveTo(w * .08, y); ctx.lineTo(w * .46, y); ctx.lineTo(w * .46 - h * .02, y + h * .012); ctx.lineTo(w * .08 - h * .02, y + h * .012); ctx.fill(); }
  ctx.restore();
  /* RGB light strips along the angular cut */
  const path = [[0, .5], [.5, .5], [.62, .34], [1, .34]], L = [], tot = path.reduce((q, v, i) => i ? q + Math.hypot((v[0] - path[i - 1][0]) * w, (v[1] - path[i - 1][1]) * h) : 0, 0);
  const at = u => { let r = u * tot; for (let i = 1; i < path.length; i++) { const A = path[i - 1], B = path[i], l = Math.hypot((B[0] - A[0]) * w, (B[1] - A[1]) * h); if (r <= l) return [(A[0] + (B[0] - A[0]) * r / l) * w, (A[1] + (B[1] - A[1]) * r / l) * h]; r -= l; } return [w, .34 * h]; };
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  const seg = 60; for (let i = 0; i < seg; i++) {
    const u0 = i / seg, u1 = (i + 1) / seg, A = at(u0), B = at(u1), ph = (u0 - p + 1) % 1, k = (Math.sin(ph * Math.PI * 2) + 1) / 2, col = mix(C[1], C[3], (Math.sin(a + u0 * 6.283) + 1) / 2);
    ctx.strokeStyle = rgba(col, .25 + .75 * k); ctx.shadowColor = col; ctx.shadowBlur = s * .03; ctx.lineWidth = s * .007; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
  }
  ctx.shadowBlur = 0;
  /* glow wash under the cut */
  const g = ctx.createLinearGradient(0, .34 * h, 0, .74 * h); g.addColorStop(0, rgba(C[2], .16)); g.addColorStop(1, rgba(C[2], 0)); ctx.fillStyle = g; ctx.fillRect(0, .34 * h, w, .4 * h);
  /* logo-less badge: an original angular mark */
  const cx = w * .8, cy = h * .66, r = s * .13, pulse = .6 + .4 * Math.sin(a * 2);
  ctx.strokeStyle = rgba(C[1], .9); ctx.lineWidth = s * .012; ctx.shadowColor = C[1]; ctx.shadowBlur = s * .05 * pulse; ctx.beginPath(); ctx.moveTo(cx - r, cy + r * .8); ctx.lineTo(cx - r * .2, cy - r); ctx.lineTo(cx + r, cy - r * .2); ctx.lineTo(cx + r * .3, cy + r); ctx.closePath(); ctx.stroke();
  ctx.strokeStyle = rgba(C[3], .8); ctx.lineWidth = s * .006; ctx.beginPath(); ctx.moveTo(cx - r * .4, cy + r * .4); ctx.lineTo(cx, cy - r * .35); ctx.lineTo(cx + r * .5, cy); ctx.stroke();
  ctx.restore();
}
function drawCircuitRush(ctx, w, h, d, t, o) {
  const C = d.colors, p = (t / 16) % 1, R = rng(d.seed), s = Math.min(w, h), cell = s / (9 + o.detail / 14), cols = Math.ceil(w / cell) + 1, rows = Math.ceil(h / cell) + 1;
  ctx.fillStyle = mix(C[0], '#000000', .8); ctx.fillRect(0, 0, w, h);
  const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.hypot(w, h) / 2); g.addColorStop(0, rgba(C[2], .12)); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const paths = [], n = 26 + Math.round(o.detail / 3);
  for (let i = 0; i < n; i++) {
    let x = Math.floor(R() * cols), y = Math.floor(R() * rows), dir = Math.floor(R() * 4), pts = [[x, y]], len = 6 + Math.floor(R() * 12);
    for (let k = 0; k < len; k++) { if (R() < .35) dir = (dir + (R() < .5 ? 1 : 3)) % 4; const dx = [1, 0, -1, 0][dir], dy = [0, 1, 0, -1][dir]; x += dx * (1 + Math.floor(R() * 2)); y += dy * (1 + Math.floor(R() * 2)); pts.push([x, y]); }
    paths.push({ pts, col: [C[1], C[2], C[3], C[4]][i % 4], sp: 1 + (i % 2), off: R() });
  }
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  paths.forEach(P => {
    ctx.strokeStyle = rgba(P.col, .22); ctx.lineWidth = cell * .09; ctx.beginPath(); P.pts.forEach((q, i) => i ? ctx.lineTo(q[0] * cell, q[1] * cell) : ctx.moveTo(q[0] * cell, q[1] * cell)); ctx.stroke();
    const e = P.pts[P.pts.length - 1]; ctx.fillStyle = mix(C[0], '#000000', .8); ctx.strokeStyle = rgba(P.col, .6); ctx.lineWidth = cell * .06; ctx.beginPath(); ctx.arc(e[0] * cell, e[1] * cell, cell * .16, 0, 7); ctx.fill(); ctx.stroke();
  });
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  paths.forEach(P => {
    const segs = [], tot = P.pts.reduce((q, v, i) => { if (!i) return 0; const l = Math.hypot(v[0] - P.pts[i - 1][0], v[1] - P.pts[i - 1][1]); segs.push(l); return q + l; }, 0), head = ((p * P.sp + P.off) % 1) * tot * 1.25;
    ctx.strokeStyle = P.col; ctx.shadowColor = P.col; ctx.shadowBlur = cell * .5; ctx.lineWidth = cell * .12;
    ctx.beginPath(); let acc = 0, started = false;
    for (let i = 1; i < P.pts.length; i++) { const A = P.pts[i - 1], B = P.pts[i], l = segs[i - 1], a0 = Math.max(0, head - tot * .22 - acc), a1 = Math.min(l, head - acc); if (a1 > a0) { const f = v => [(A[0] + (B[0] - A[0]) * v / l) * cell, (A[1] + (B[1] - A[1]) * v / l) * cell], q0 = f(a0), q1 = f(a1); if (!started) { ctx.moveTo(q0[0], q0[1]); started = true; } else ctx.lineTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); } acc += l; }
    ctx.stroke();
  });
  ctx.restore();
}
function drawRGBDeck(ctx, w, h, d, t, o) {
  const C = d.colors, p = (t / 16) % 1, a = p * Math.PI * 2, s = Math.min(w, h), rows = 5, cols = Math.round(11 + o.detail / 20), kw = w * 1.15 / cols, kh = kw * .92;
  ctx.fillStyle = mix(C[0], '#000000', .85); ctx.fillRect(0, 0, w, h);
  ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(-.12); ctx.translate(-w / 2, -h / 2);
  const ox = (w - cols * kw) / 2, oy = (h - rows * kh * 1.1) / 2, ramp4 = [C[1], C[2], C[3], C[4]];
  for (let r = -2; r < rows + 2; r++) for (let c = -1; c < cols + 1; c++) {
    const x = ox + c * kw + (r % 2) * kw * .25, y = oy + r * kh * 1.1, ph = (c / cols * 2 + r * .12), k = (Math.sin(a * 2 - ph * 3.2) + 1) / 2, hue = (((c / cols + p) % 1 + 1) % 1) * ramp4.length, i0 = Math.floor(hue) % 4, col = mix(ramp4[i0], ramp4[(i0 + 1) % 4], hue % 1);
    const rx = x + kw * .06, ry = y + kh * .06, rw = kw * .88, rh = kh * .88, rad = kw * .16;
    ctx.fillStyle = mix(C[0], '#000000', .55); ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, rad); ctx.fill();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.shadowColor = col; ctx.shadowBlur = kw * (.1 + .5 * k); ctx.strokeStyle = rgba(col, .25 + .75 * k); ctx.lineWidth = kw * .05; ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, rad); ctx.stroke();
    const g = ctx.createRadialGradient(rx + rw / 2, ry + rh / 2, 0, rx + rw / 2, ry + rh / 2, rw * .7); g.addColorStop(0, rgba(col, .35 * k)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, rad); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
function drawHexCore(ctx, w, h, d, t, o) {
  const C = d.colors, p = (t / 16) % 1, a = p * Math.PI * 2, s = Math.min(w, h), hr = s / (8 + o.detail / 12), hw = hr * Math.sqrt(3);
  ctx.fillStyle = mix(C[0], '#000000', .82); ctx.fillRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2, maxD = Math.hypot(w, h) / 2;
  const hex = (x, y, r) => { ctx.beginPath(); for (let i = 0; i < 6; i++) { const an = Math.PI / 6 + i * Math.PI / 3; ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(an) * r, y + Math.sin(an) * r); } ctx.closePath(); };
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let r = -1; r < h / (hr * 1.5) + 2; r++) for (let c = -1; c < w / hw + 2; c++) {
    const x = c * hw + (r & 1 ? hw / 2 : 0), y = r * hr * 1.5, dist = Math.hypot(x - cx, y - cy) / maxD, wave = (Math.sin((dist * 3 - p) * Math.PI * 2) + 1) / 2, k = Math.pow(wave, 5), col = mix(C[1], C[3], dist);
    ctx.strokeStyle = rgba(C[2], .08 + .06 * (1 - dist)); ctx.lineWidth = Math.max(1, hr * .04); hex(x, y, hr * .94); ctx.stroke();
    if (k > .05) { ctx.fillStyle = rgba(col, k * .5); hex(x, y, hr * .88); ctx.fill(); ctx.strokeStyle = rgba(col, k); ctx.shadowColor = col; ctx.shadowBlur = hr * .5; ctx.lineWidth = hr * .06; hex(x, y, hr * .94); ctx.stroke(); ctx.shadowBlur = 0; }
  }
  ctx.shadowBlur = 0; for (let i = 0; i < 3; i++) { const r = s * (.12 + i * .07), sp = (i % 2 ? -1 : 1) * a * (1 + i); ctx.strokeStyle = rgba(i % 2 ? C[1] : C[3], .75); ctx.lineWidth = s * .006; ctx.setLineDash([r * .9, r * .5, r * .2, r * .4]); ctx.lineDashOffset = -sp * r; ctx.beginPath(); ctx.arc(cx, cy, r, sp, sp + Math.PI * 2); ctx.stroke(); }
  ctx.setLineDash([]); const gl = ctx.createRadialGradient(cx, cy, 0, cx, cy, s * .16); gl.addColorStop(0, rgba(C[2], .7)); gl.addColorStop(1, rgba(C[2], 0)); ctx.fillStyle = gl; ctx.fillRect(cx - s * .2, cy - s * .2, s * .4, s * .4);
  ctx.restore();
}
function drawBuildFight(ctx, w, h, d, t, o) {
  const C = d.colors, p = (t / 16) % 1, a = p * Math.PI * 2, s = Math.min(w, h), R = rng(d.seed);
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, mix(C[0], '#000000', .35)); g.addColorStop(1, mix(C[0], C[2], .5)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const u = s * .085, ox = w / 2, oy = h * .78, iso = (x, y, z) => [ox + (x - y) * u * .87, oy + (x + y) * u * .5 - z * u];
  const face = (pts, col, al) => { ctx.beginPath(); pts.forEach((q, i) => ctx[i ? 'lineTo' : 'moveTo'](q[0], q[1])); ctx.closePath(); ctx.fillStyle = rgba(col, al); ctx.fill(); ctx.strokeStyle = rgba('#ffffff', .55); ctx.lineWidth = Math.max(1, s * .003); ctx.stroke(); };
  /* floor grid */
  ctx.strokeStyle = rgba('#ffffff', .12); ctx.lineWidth = 1; for (let i = -8; i <= 8; i++) { let A = iso(i, -8, 0), B = iso(i, 8, 0); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); A = iso(-8, i, 0); B = iso(8, i, 0); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); }
  const n = 26 + Math.round(o.detail / 4), pieces = [];
  for (let i = 0; i < n; i++) { const x = Math.floor(R() * 8) - 4, y = Math.floor(R() * 8) - 4, k = Math.floor(R() * 3), z = Math.floor(R() * 3) + k * .5, ph = R(), col = [C[1], C[2], C[3], C[4]][i % 4]; pieces.push({ x, y, k, z, ph, col }); }
  pieces.sort((A, B) => (A.x + A.y) - (B.x + B.y) || A.z - B.z);
  pieces.forEach(P => {
    const gr = Math.min(1, Math.max(0, ((Math.sin(a + P.ph * 6.283) + 1) / 2) * 1.6 - .1)), z0 = P.z, x = P.x, y = P.y, W = 1, Hh = 1.5 * Math.min(1, gr);
    ctx.globalAlpha = .7 + .3 * Math.min(1, gr);
    if (P.k === 0) { /* wall */ face([iso(x, y, z0), iso(x + W, y, z0), iso(x + W, y, z0 + Hh), iso(x, y, z0 + Hh)], P.col, .5); face([iso(x + W, y, z0), iso(x + W, y + W, z0), iso(x + W, y + W, z0 + Hh), iso(x + W, y, z0 + Hh)], mix(P.col, '#000000', .3), .55); }
    else if (P.k === 1) { /* floor tile */ const zz = z0 + Hh * .6; face([iso(x, y, zz), iso(x + W, y, zz), iso(x + W, y + W, zz), iso(x, y + W, zz)], P.col, .5); }
    else { /* ramp */ face([iso(x, y, z0), iso(x + W, y, z0), iso(x + W, y + W, z0 + Hh), iso(x, y + W, z0 + Hh)], P.col, .5); face([iso(x + W, y, z0), iso(x + W, y + W, z0 + Hh), iso(x + W, y + W, z0), iso(x + W, y, z0)], mix(P.col, '#000000', .35), .55); }
    ctx.globalAlpha = 1;
  });
}
/* ---- scenic game-art looks (original scenes) ---- */
function drawMoonIsland(ctx, w, h, d, t, o) {
  const C = d.colors, p = (t / 16) % 1, a = p * Math.PI * 2, s = Math.min(w, h), R = rng(d.seed + 7), hz = h * .66, mx = w * .5, my = h * .36, mr = s * .27;
  const top = mix(C[0], '#000000', .55), dk = mix(C[0], '#000000', .88), glow = C[1], bl = mix(C[2], '#ffffff', .15);
  let g = ctx.createLinearGradient(0, 0, 0, hz); g.addColorStop(0, top); g.addColorStop(.6, mix(C[0], C[2], .45)); g.addColorStop(1, mix(C[2], '#ffffff', .12)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, hz);
  /* stars */
  for (let i = 0; i < 260; i++) { const x = R() * w, y = R() * hz * .9, r = (.4 + R() * R() * 1.8) * s / 1000 * 1.6, k = 1 + Math.floor(R() * 3), ph = R() * 6.283, tw = .55 + .45 * Math.sin(a * k + ph); ctx.fillStyle = rgba('#ffffff', (.25 + .6 * R()) * tw * (1 - y / hz * .6)); ctx.beginPath(); ctx.arc(x, y, r + .3, 0, 7); ctx.fill(); }
  /* moon glow */
  const pul = 1 + .04 * Math.sin(a);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  g = ctx.createRadialGradient(mx, my, mr * .8, mx, my, mr * 3.2 * pul); g.addColorStop(0, rgba(glow, .55)); g.addColorStop(.35, rgba(glow, .16)); g.addColorStop(1, rgba(glow, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, hz + 40);
  ctx.restore();
  /* moon body */
  ctx.save(); ctx.beginPath(); ctx.arc(mx, my, mr, 0, 7); ctx.clip();
  g = ctx.createRadialGradient(mx - mr * .3, my - mr * .35, mr * .1, mx, my, mr); g.addColorStop(0, mix(glow, '#ffffff', .75)); g.addColorStop(.7, mix(glow, '#ffffff', .35)); g.addColorStop(1, mix(glow, C[2], .35)); ctx.fillStyle = g; ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
  for (let i = 0; i < 26; i++) { const an = R() * 6.283, rr = Math.sqrt(R()) * mr * .95, cx = mx + Math.cos(an) * rr, cy = my + Math.sin(an) * rr, cr = mr * (.04 + R() * .16); g = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr); g.addColorStop(0, rgba(mix(glow, C[2], .6), .35)); g.addColorStop(.8, rgba(mix(glow, C[2], .6), .12)); g.addColorStop(1, rgba(mix(glow, '#ffffff', .5), .2)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, cr, 0, 7); ctx.fill(); }
  ctx.restore();
  /* horizon haze */
  g = ctx.createLinearGradient(0, hz - s * .06, 0, hz + s * .02); g.addColorStop(0, rgba(bl, 0)); g.addColorStop(1, rgba(bl, .85)); ctx.fillStyle = g; ctx.fillRect(0, hz - s * .06, w, s * .08);
  /* sea */
  g = ctx.createLinearGradient(0, hz, 0, h); g.addColorStop(0, mix(C[2], '#ffffff', .1)); g.addColorStop(.12, mix(C[0], C[2], .5)); g.addColorStop(1, mix(C[0], '#000000', .6)); ctx.fillStyle = g; ctx.fillRect(0, hz, w, h - hz);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const rows = 200; for (let i = 0; i < rows; i++) { const u = i / rows, y = hz + (h - hz) * Math.pow(u, 1.5), hh = (h - hz) * (Math.pow((i + 1) / rows, 1.5) - Math.pow(u, 1.5)) + 1, wob = Math.sin(u * 30 - a * 2) * s * .02 * (.3 + u) + Math.sin(u * 17 + a) * s * .012, ww = mr * (1.3 - u * .6) * (.6 + .4 * Math.sin(u * 55 + a * 3 + 1)); ctx.fillStyle = rgba(glow, (.55 - u * .45) * (.6 + .4 * Math.sin(u * 33 - a * 2))); ctx.fillRect(mx + wob - ww / 2, y, ww, hh); }
  for (let i = 0; i < 70; i++) { const u = R(), y = hz + (h - hz) * Math.pow(u, 1.4), x = R() * w, l = (.03 + R() * .15) * w * (.3 + u), k = (Math.sin(a * (1 + i % 2) + i) + 1) / 2; ctx.fillStyle = rgba(bl, .35 * k * (1 - u * .5)); ctx.fillRect(x - l / 2, y, l, Math.max(1, s * .0016 * (1 + u * 2))); }
  ctx.restore();
  /* island */
  const ix = w * .5, iy = hz + s * .045, iw = s * 1.0;
  const rim = (fn) => { ctx.save(); ctx.translate(-s * .004, -s * .004); ctx.fillStyle = rgba(mix(glow, '#ffffff', .2), .55); fn(); ctx.restore(); ctx.fillStyle = dk; fn(); };
  const rock = () => { ctx.beginPath(); ctx.moveTo(ix - iw * .56, iy); for (let i = 0; i <= 40; i++) { const u = i / 40, x = ix - iw * .56 + u * iw * 1.12, bump = Math.sin(u * 22 + 1) * .05 + Math.sin(u * 9 + 2) * .12 + Math.sin(u * 47) * .02, hh = Math.pow(Math.sin(u * Math.PI), .7) * s * (.13 + bump * .3); ctx.lineTo(x, iy - hh); } ctx.lineTo(ix + iw * .56, iy + 2); ctx.closePath(); ctx.fill(); };
  rim(rock);
  const trees = [[-.28, .8, .17], [-.16, .93, .2], [.06, 1, .22], [.2, .9, .17], [.33, .78, .13], [-.04, .95, .12]];
  trees.forEach(([tx, ty, th], i) => {
    const bx = ix + tx * iw, by = iy - s * .12 * ty * (1 - Math.abs(tx) * .6) - s * .02, hgt = th * s, spread = hgt * (.85 + (i % 3) * .12), cl = [];
    const dr = () => { ctx.lineCap = 'round'; ctx.lineWidth = hgt * .055; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + (i % 2 ? -1 : 1) * hgt * .06, by - hgt * .5, bx, by - hgt * .75); ctx.stroke(); for (let k = 0; k < 4; k++) { const sd = k % 2 ? 1 : -1, ex = bx + sd * spread * (.3 + k * .12), ey = by - hgt * (.85 + k * .02); ctx.lineWidth = hgt * .03; ctx.beginPath(); ctx.moveTo(bx, by - hgt * (.55 + k * .06)); ctx.quadraticCurveTo(bx + sd * spread * .15, by - hgt * (.75 + k * .04), ex, ey); ctx.stroke(); }
      for (let k = 0; k < 18; k++) { const u = (k / 17 - .5) * 2, cx = bx + u * spread * .78, cy = by - hgt * (.88 + .1 * (1 - u * u)) + Math.sin(k * 2.3 + i) * hgt * .03, cr = hgt * (.15 + .06 * (1 - Math.abs(u))); ctx.beginPath(); ctx.ellipse(cx, cy, cr * 1.35, cr * .8, 0, 0, 7); ctx.fill(); } };
    ctx.save(); ctx.translate(-s * .0035, -s * .0035); ctx.fillStyle = ctx.strokeStyle = rgba(mix(glow, '#ffffff', .25), .5); dr(); ctx.restore(); ctx.fillStyle = ctx.strokeStyle = dk; dr();
  });
  /* palm bits */
  ctx.strokeStyle = dk; ctx.lineWidth = s * .004; for (let k = 0; k < 7; k++) { const px = ix + s * .1 + k * 0, an = -1.1 + k * .35 + Math.sin(a + k) * .02; ctx.beginPath(); ctx.moveTo(ix + s * .09, iy - s * .17); ctx.quadraticCurveTo(ix + s * .09 + Math.cos(an) * s * .05, iy - s * .17 + Math.sin(an) * s * .05 - s * .02, ix + s * .09 + Math.cos(an) * s * .09, iy - s * .17 + Math.sin(an) * s * .06 + s * .02); ctx.stroke(); }
  /* island reflection */
  ctx.save(); ctx.globalAlpha = .35; ctx.beginPath(); ctx.rect(0, iy, w, h - iy); ctx.clip(); ctx.translate(0, iy * 2 + s * .02); ctx.scale(1, -.5); ctx.translate(0, -iy * 1); ctx.fillStyle = dk; for (let r = 0; r < 20; r++) { }; ctx.restore();
  g = ctx.createLinearGradient(0, iy - 2, 0, iy + s * .12); g.addColorStop(0, rgba(dk, .85)); g.addColorStop(1, rgba(dk, 0)); ctx.fillStyle = g; ctx.fillRect(ix - iw * .5, iy - 2, iw, s * .12);
}
function drawSkyRealm(ctx, w, h, d, t, o) {
  const C = d.colors, p = (t / 16) % 1, a = p * Math.PI * 2, s = Math.min(w, h), R = rng(d.seed + 3), N = (u, k) => Math.sin(u * k * 1.7 + k) * .5 + Math.sin(u * k * 3.1 + 2 * k) * .3 + Math.sin(u * k * 7.3 + k * 4) * .2;
  let g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, mix(C[0], '#000000', .15)); g.addColorStop(.5, mix(C[0], C[2], .55)); g.addColorStop(1, mix(C[2], '#ffffff', .55)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const cloud = (x, y, r, tint, al) => { for (let k = 0; k < 7; k++) { const cx = x + (k - 3) * r * .55, cy = y - Math.sin(k * 1.9 + x) * r * .28 - Math.abs(k - 3) * -r * .05, cr = r * (.55 + .25 * Math.sin(k * 2.7 + y)); const gg = ctx.createRadialGradient(cx, cy - cr * .3, cr * .1, cx, cy, cr); gg.addColorStop(0, rgba(mix('#ffffff', tint, .0), al)); gg.addColorStop(.6, rgba(mix('#ffffff', tint, .35), al * .8)); gg.addColorStop(1, rgba(mix('#ffffff', tint, .7), 0)); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(cx, cy, cr, 0, 7); ctx.fill(); } };
  const clouds = (n, y0, y1, r0, drift, al, tint, seed) => { const Q = rng(seed); for (let i = 0; i < n; i++) { const bx = Q() * w, y = y0 + Q() * (y1 - y0), r = r0 * (.6 + Q() * .8), x = ((bx + p * drift * w) % (w * 1.3)) - w * .15; cloud(x, y, r, tint, al); } };
  /* portal */
  const px = w * .3, py = h * .2, pr = s * .3;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  g = ctx.createRadialGradient(px, py, 0, px, py, pr * 1.6); g.addColorStop(0, rgba('#ffffff', .8)); g.addColorStop(.12, rgba(C[3], .35)); g.addColorStop(1, rgba(C[3], 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h * .6);
  for (let i = 0; i < 26; i++) { const k = i / 26, sc = .55 + k * .5, ph = a + k * 1.2; ctx.strokeStyle = rgba(mix(C[1], C[3], (Math.sin(k * 9) + 1) / 2), .5); ctx.lineWidth = Math.max(1, s * .0025); ctx.beginPath(); for (let j = 0; j <= 120; j++) { const u = j / 120 * Math.PI * 2, den = 1 + Math.sin(u) * Math.sin(u), x = Math.cos(u) / den, y = Math.sin(u) * Math.cos(u) / den, wob = 1 + .05 * Math.sin(u * 3 + ph), X = px + (x * wob * Math.cos(.3) - y * Math.sin(.3) * .8) * pr * sc, Y = py + (x * wob * Math.sin(.3) + y * Math.cos(.3) * 1.1) * pr * sc * .8; j ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); }
  for (let r = 0; r < 12; r++) { const an = r * Math.PI / 6 + a * .5, l = pr * (r % 2 ? .7 : 1.4); const gl = ctx.createLinearGradient(px, py, px + Math.cos(an) * l, py + Math.sin(an) * l); gl.addColorStop(0, rgba('#ffffff', .7)); gl.addColorStop(1, rgba('#ffffff', 0)); ctx.strokeStyle = gl; ctx.lineWidth = s * .003; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(an) * l, py + Math.sin(an) * l); ctx.stroke(); }
  ctx.restore();
  clouds(4, h * .2, h * .45, s * .2, 1, .3, C[1], 11);
  /* distant peaks */
  const peaks = (base, n, hh, col, sn, al) => { for (let i = 0; i < n; i++) { const x = (i + .5) / n * w + (R() - .5) * w / n, ph = hh * (.4 + R() * .6), bw = w / n * (.8 + R() * .8); const gg = ctx.createLinearGradient(x, base - ph, x, base); gg.addColorStop(0, rgba(sn, al)); gg.addColorStop(.35, rgba(mix(sn, col, .5), al)); gg.addColorStop(1, rgba(col, al)); ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(x - bw, base); ctx.lineTo(x - bw * .2, base - ph * .7); ctx.lineTo(x, base - ph); ctx.lineTo(x + bw * .25, base - ph * .6); ctx.lineTo(x + bw, base); ctx.fill(); ctx.fillStyle = rgba(mix(col, '#000000', .35), al * .45); ctx.beginPath(); ctx.moveTo(x, base - ph); ctx.lineTo(x + bw * .25, base - ph * .6); ctx.lineTo(x + bw, base); ctx.lineTo(x + bw * .1, base); ctx.fill(); } };
  peaks(h * .5, 9, h * .24, mix(C[0], C[2], .55), '#ffffff', .6);
  clouds(5, h * .46, h * .58, s * .22, 1, .45, C[2], 21);
  /* beam */
  const bx = w * .62, pu = .6 + .4 * Math.sin(a * 2); ctx.save(); ctx.globalCompositeOperation = 'lighter'; g = ctx.createLinearGradient(0, 0, 0, h * .5); g.addColorStop(0, rgba(C[3], 0)); g.addColorStop(1, rgba('#ffffff', .8 * pu)); ctx.fillStyle = g; ctx.fillRect(bx - s * .0022, 0, s * .0044, h * .5); g = ctx.createLinearGradient(bx - s * .02, 0, bx + s * .02, 0); g.addColorStop(0, rgba(C[3], 0)); g.addColorStop(.5, rgba(C[3], .25 * pu)); g.addColorStop(1, rgba(C[3], 0)); ctx.fillStyle = g; ctx.fillRect(bx - s * .02, 0, s * .04, h * .5); ctx.restore();
  /* the realm: land with rim of mountains */
  const cx = w * .5, cy = h * .66, rx = w * .4, ry = h * .21;
  const land = () => { ctx.beginPath(); for (let i = 0; i <= 80; i++) { const u = i / 80 * Math.PI * 2, e = 1 + N(i / 80, 6) * .18; ctx[i ? 'lineTo' : 'moveTo'](cx + Math.cos(u) * rx * e, cy + Math.sin(u) * ry * e); } ctx.closePath(); };
  ctx.save(); land(); ctx.shadowColor = rgba(mix(C[0], '#000000', .5), .5); ctx.shadowBlur = s * .05; ctx.shadowOffsetY = s * .04; g = ctx.createLinearGradient(0, cy - ry, 0, cy + ry); g.addColorStop(0, mix('#3a8a3a', C[2], .15)); g.addColorStop(.6, '#5fbf3f'); g.addColorStop(1, mix('#3a8a3a', C[0], .2)); ctx.fillStyle = g; ctx.fill(); ctx.restore();
  ctx.save(); land(); ctx.clip();
  const pat = (col, n, sz, y0, y1) => { for (let i = 0; i < n; i++) { const x = cx + (R() * 2 - 1) * rx, y = cy + (y0 + R() * (y1 - y0)) * ry; ctx.fillStyle = rgba(col, .85); ctx.beginPath(); ctx.ellipse(x, y, sz, sz * .8, 0, 0, 7); ctx.fill(); ctx.fillStyle = rgba('#ffffff', .15); ctx.beginPath(); ctx.ellipse(x - sz * .25, y - sz * .3, sz * .45, sz * .3, 0, 0, 7); ctx.fill(); } };
  for (let k = 0; k < 4; k++) { const lx = cx + (R() * 1.6 - .8) * rx, ly = cy + (R() * 1.2 - .5) * ry; ctx.fillStyle = rgba('#3fb0e8', .9); ctx.beginPath(); ctx.ellipse(lx, ly, rx * (.07 + R() * .1), ry * (.09 + R() * .12), R(), 0, 7); ctx.fill(); }
  pat('#2f8f34', 260, s * .006, -1, 1); pat('#e0b020', 60, s * .006, -.6, .6); pat('#d6402e', 70, s * .006, -.4, .5); pat('#9a5cff', 45, s * .006, -.2, .7); pat('#f2e8a0', 80, s * .0035, 0, 1);
  for (let i = 0; i < 28; i++) { const x = cx + (R() * 1.6 - .8) * rx, y = cy + (R() * 1.3 - .4) * ry, bw = s * (.006 + R() * .008); ctx.fillStyle = rgba('#c9c2b8', .9); ctx.fillRect(x, y, bw, bw * .7); ctx.fillStyle = rgba('#a34a3a', .9); ctx.fillRect(x, y - bw * .35, bw, bw * .35); }
  ctx.restore();
  /* wall and gate */
  const wy = cy - ry * .85, wl = rx * 1.2; ctx.fillStyle = '#b9ab98'; ctx.fillRect(cx - wl / 2, wy - s * .05, wl, s * .05); ctx.fillStyle = '#8f8272'; ctx.fillRect(cx - wl / 2, wy - s * .05, wl, s * .006);
  for (let i = 0; i <= 14; i++) { const x = cx - wl / 2 + i / 14 * wl; ctx.fillStyle = '#a89a86'; ctx.fillRect(x - s * .006, wy - s * .06, s * .012, s * .062); }
  ctx.fillStyle = '#6a5d50'; ctx.fillRect(cx - s * .012, wy - s * .04, s * .024, s * .04); ctx.save(); const wf = ctx.createLinearGradient(0, wy - s * .04, 0, wy + s * .04); wf.addColorStop(0, rgba('#ffffff', .9)); wf.addColorStop(1, rgba('#9ad8ff', .3)); ctx.fillStyle = wf; ctx.fillRect(cx - s * .008, wy - s * .04, s * .016, s * .08); ctx.restore();
  /* mountain rim */
  const mt = (x, y, hh, bw) => { ctx.fillStyle = '#7d7a8a'; ctx.beginPath(); ctx.moveTo(x - bw, y); ctx.lineTo(x - bw * .15, y - hh); ctx.lineTo(x + bw * .1, y - hh * .85); ctx.lineTo(x + bw, y); ctx.fill(); ctx.fillStyle = '#56526a'; ctx.beginPath(); ctx.moveTo(x + bw * .05, y - hh * .9); ctx.lineTo(x + bw * .1, y - hh * .85); ctx.lineTo(x + bw, y); ctx.lineTo(x + bw * .1, y); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(x - bw * .15, y - hh); ctx.lineTo(x + bw * .1, y - hh * .85); ctx.lineTo(x + bw * .3, y - hh * .52); ctx.lineTo(x + bw * .05, y - hh * .6); ctx.lineTo(x - bw * .1, y - hh * .45); ctx.lineTo(x - bw * .3, y - hh * .6); ctx.fill(); };
  [[-.95, .15, .2, .09], [-.78, .3, .14, .07], [-.6, -.15, .1, .06], [.95, .1, .2, .09], [.75, .28, .15, .07], [.58, -.2, .1, .06], [-.35, -.55, .08, .05], [.35, -.6, .09, .05]].forEach(([mx, my, hh, bw]) => mt(cx + mx * rx, cy + my * ry, s * hh * 1.6, s * bw * 1.5));
  clouds(5, h * .88, h * 1.0, s * .3, 1, .6, C[2], 31); clouds(3, h * .98, h * 1.08, s * .35, 2, .75, '#ffffff', 41);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 40; i++) { const x = R() * w, y = R() * h, k = (Math.sin(a * (1 + i % 3) + i) + 1) / 2; ctx.fillStyle = rgba('#ffffff', .25 * k); ctx.beginPath(); ctx.arc(x, y, s * .0025, 0, 7); ctx.fill(); } ctx.restore();
}
