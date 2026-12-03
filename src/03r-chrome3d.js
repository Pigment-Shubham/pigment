/* ---------- Chroma 3D: chrome and glass sculptures drawn as lit surfaces ---------- */
function c3mixr(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function c3ramp(stops, u) { const S = stops.map(h2r), k = clamp(u, 0, 1) * (S.length - 1), i = Math.min(S.length - 2, Math.floor(k)); return c3mixr(S[i], S[i + 1], k - i); }
function c3norm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
function c3crs(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
function c3dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function c3rotm(ax, ay, az) { const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay), cz = Math.cos(az), sz = Math.sin(az); return [[cy * cz, -cy * sz, sy], [sx * sy * cz + cx * sz, -sx * sy * sz + cx * cz, -sx * cy], [-cx * sy * cz + sx * sz, cx * sy * sz + sx * cz, cx * cy]]; }
function c3app(M, p) { return [M[0][0] * p[0] + M[0][1] * p[1] + M[0][2] * p[2], M[1][0] * p[0] + M[1][1] * p[1] + M[1][2] * p[2], M[2][0] * p[0] + M[2][1] * p[1] + M[2][2] * p[2]]; }
function c3grid(nu, nv, f) { const P = [], N = [], T = Math.PI * 2; for (let i = 0; i <= nu; i++) { P[i] = []; N[i] = []; for (let j = 0; j <= nv; j++) { const r = f(i / nu * T, j / nv * T); P[i][j] = r[0]; N[i][j] = r[1]; } } return { P, N, nu, nv }; }
function c3tube(curve, rad, nu, nv, tw) {
  return c3grid(nu, nv, (u, v) => {
    const e = 1e-3, c = curve(u), c1 = curve(u + e), c0 = curve(u - e), T = c3norm([c1[0] - c0[0], c1[1] - c0[1], c1[2] - c0[2]]), acc = [c1[0] + c0[0] - 2 * c[0], c1[1] + c0[1] - 2 * c[1], c1[2] + c0[2] - 2 * c[2]], B = c3norm(c3crs(T, acc)), Nn = c3norm(c3crs(B, T)), twa = tw ? tw(u) : 0, ca = Math.cos(twa), sa = Math.sin(twa), r = typeof rad === 'function' ? rad(u) : rad, a = r[0], b = r[1], lx = Math.cos(v) * a, ly = Math.sin(v) * b, ex = lx * ca - ly * sa, ey = lx * sa + ly * ca;
    const p = [c[0] + Nn[0] * ex + B[0] * ey, c[1] + Nn[1] * ex + B[1] * ey, c[2] + Nn[2] * ex + B[2] * ey], nl = c3norm([Math.cos(v) / a, Math.sin(v) / b, 0]), nx = nl[0] * ca - nl[1] * sa, ny = nl[0] * sa + nl[1] * ca;
    return [p, c3norm([Nn[0] * nx + B[0] * ny, Nn[1] * nx + B[1] * ny, Nn[2] * nx + B[2] * ny])];
  });
}
function c3mesh(key, nu, nv) {
  c3mesh.c = c3mesh.c || {}; const id = key + nu + 'x' + nv; if (c3mesh.c[id]) return c3mesh.c[id]; let m;
  if (key === 'knot') m = c3tube(u => [(Math.sin(u) + 2 * Math.sin(2 * u)) * .34, (Math.cos(u) - 2 * Math.cos(2 * u)) * .34, -Math.sin(3 * u) * .34], [.2, .2], nu, nv, null);
  else if (key === 'loop') m = c3tube(u => [Math.sin(u) * .95, Math.sin(2 * u) * .5, Math.cos(u) * .3], [.16, .3], nu, nv, u => u * 1.5);
  else if (key === 'mring') m = c3tube(u => [Math.cos(u) * .62, Math.sin(u) * .62, 0], [.1, .36], nu, nv, u => u * .5);
  else if (key === 'ring') m = c3tube(u => [Math.cos(u) * .62, Math.sin(u) * .62, 0], [.07, .3], nu, nv, u => u);
  else { const T = Math.PI * 2, mk = (sx, sy, rr, pw, nuu, nvv) => c3tube(u => { const s = u / T; return [Math.pow(s, 1.1) * .9 * sx, -.55 + (s * 1.9 - .49 * s * s) * sy, 0]; }, u => { const s = u / T, r = rr * Math.pow(Math.max(0, 1 - s), pw) + .004; return [r, r]; }, nuu, nvv, null); m = [];
    const put = (g, yaw, lift) => { const R = c3rotm(0, yaw, 0); m.push({ P: g.P.map(r => r.map(p => { const v = c3app(R, p); return [v[0], v[1] + (lift || 0), v[2]]; })), N: g.N.map(r => r.map(p => c3app(R, p))), nu: g.nu, nv: g.nv }); };
    const A = mk(1, 1, .2, .9, nu, nv), B = mk(1.3, .66, .15, .9, Math.round(nu * .8), Math.round(nv * .8)), Cc = mk(1.8, .32, .08, .9, Math.round(nu * .6), Math.round(nv * .6)), D = mk(.55, .98, .12, .9, Math.round(nu * .8), Math.round(nv * .8)), Cap = mk(0, .18, .34, .5, Math.round(nu * .5), nv);
    for (let k = 0; k < 4; k++) put(A, k * T / 4 + .4); for (let k = 0; k < 6; k++) put(B, k * T / 6 + .1, -.02); for (let k = 0; k < 8; k++) put(Cc, k * T / 8 + .3, -.04); for (let k = 0; k < 3; k++) put(D, k * T / 3 + .9, -.01); put(Cap, 0, -.05); }
  return c3mesh.c[id] = m;
}
function c3quads(S, M, out) {
  const Pr = S.P.map(r => r.map(p => c3app(M, p))), Nr = S.N.map(r => r.map(p => c3app(M, p)));
  for (let i = 0; i < S.nu; i++) for (let j = 0; j < S.nv; j++) { const a = Pr[i][j], b = Pr[i + 1][j], c = Pr[i + 1][j + 1], d = Pr[i][j + 1], n0 = Nr[i][j], n1 = Nr[i + 1][j], n2 = Nr[i + 1][j + 1], n3 = Nr[i][j + 1]; out.push({ v: [a, b, c, d], n: c3norm([n0[0] + n1[0] + n2[0] + n3[0], n0[1] + n1[1] + n2[1] + n3[1], n0[2] + n1[2] + n2[2] + n3[2]]), z: (a[2] + b[2] + c[2] + d[2]) / 4 }); }
  return out;
}
function c3draw(x, q, w, h, sc, ox, oy, shader) {
  q.sort((a, b) => b.z - a.z); const f = 4.2, proj = p => { const k = f / (f + p[2]); return [w / 2 + ox + p[0] * sc * k, h / 2 + oy - p[1] * sc * k]; };
  x.lineWidth = Math.max(.8, w / 1100); for (const fc of q) { const c = shader(fc.n), col = 'rgb(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ')'; x.beginPath(); fc.v.forEach((p, k) => { const s = proj(p); k ? x.lineTo(s[0], s[1]) : x.moveTo(s[0], s[1]); }); x.closePath(); x.fillStyle = col; x.strokeStyle = col; x.fill(); x.stroke(); }
}
function c3chrome(n, tint) {
  const nd = -n[2], r = c3norm([2 * nd * n[0], 2 * nd * n[1], 2 * nd * n[2] + 1]), band = Math.pow(.5 + .5 * Math.sin(r[1] * 6.5 + r[0] * 2.5), 4); let v = r[1] > -.05 ? .55 + .45 * r[1] : .05 + .08 * (r[1] + 1); v = v * .6 + band * .55;
  v = clamp(v + Math.pow(clamp(c3dot(r, c3norm([.4, .8, -.4])), 0, 1), 40) * 1.4, 0, 1); v = Math.pow(v, 1.25); const edge = Math.pow(1 - Math.abs(nd), 2.2) * .09; return c3mixr([v * 255, v * 255, v * 255], tint, .12 + edge);
}
function c3satin(n, tint) {
  const nd = -n[2], r = c3norm([2 * nd * n[0], 2 * nd * n[1], 2 * nd * n[2] + 1]), key = clamp(c3dot(n, c3norm([-.45, .6, -.65])), 0, 1), rim = Math.pow(1 - Math.abs(nd), 2.4);
  let v = .08 + .62 * Math.pow(key, 1.5) + .2 * (.5 + .5 * r[1]) + .22 * rim; v += Math.pow(clamp(c3dot(r, c3norm([.35, .75, -.45])), 0, 1), 9) * .35; v = clamp(v, 0, 1);
  return c3mixr([v * 255, v * 255, v * 255], tint, .17 + rim * .1);
}
function c3mirror(n, tint, dark) {
  const nd = -n[2], r = c3norm([2 * nd * n[0], 2 * nd * n[1], 2 * nd * n[2] + 1]), rim = Math.pow(1 - Math.abs(nd), 3);
  const sm = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
  let v = (dark ? .16 : .02) + .9 * sm(.35, .95, r[1]) * .55 + Math.pow(clamp(c3dot(r, c3norm([-.5, .7, -.5])), 0, 1), 5) * .5 + Math.pow(clamp(c3dot(r, c3norm([.6, .3, -.7])), 0, 1), 24) * .8 + rim * .3 * sm(-.3, .5, r[1]) + (dark ? .12 : 0) * sm(-.9, -.2, -r[1]);
  v = clamp(v, 0, 1); const k = Math.pow(v, 1.1), hl = clamp(v * 1.2 - .25, 0, 1) * .3;
  return c3mixr([k * 255, k * 255, k * 255], tint, hl);
}
function c3silver(n, tint) {
  const nd = -n[2], r = c3norm([2 * nd * n[0], 2 * nd * n[1], 2 * nd * n[2] + 1]), y = r[1], sm = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
  let v = .3 + .5 * sm(-.3, .7, y) - .14 * Math.exp(-Math.pow((y + .05) / .08, 2)) + .3 * Math.exp(-Math.pow((r[0] + .3) / .25, 2)) * sm(-.3, .3, y) + .18 * Math.sin(r[0] * 5 + y * 3) + .12 * sm(-1, -.4, -y) + .14 * Math.exp(-Math.pow((r[0] - .35) / .22, 2));
  v += Math.pow(clamp(c3dot(r, c3norm([-.4, .7, -.55])), 0, 1), 14) * .6 + Math.pow(1 - Math.abs(nd), 3) * .12; v = clamp(v, 0, 1);
  const k = v * 255; return c3mixr([k, k * 1.01, k * 1.03], tint, .12);
}
function c3glass(n, pal, shift) {
  const nd = -n[2], fr = Math.pow(1 - Math.abs(nd), 1.6), r = c3norm([2 * nd * n[0], 2 * nd * n[1], 2 * nd * n[2] + 1]), hue = ((fr * 1.1 + r[1] * .35 + r[0] * .25 + shift + 2) % 1), body = .18 + .82 * Math.pow(fr, .8); let c = c3ramp(pal, hue < .5 ? hue * 2 : 2 - hue * 2);
  const sp = Math.pow(clamp(c3dot(r, c3norm([.5, .7, -.5])), 0, 1), 30) + Math.pow(clamp(c3dot(r, c3norm([-.6, -.2, -.6])), 0, 1), 18) * .3; return [clamp(c[0] * body + 255 * sp, 0, 255), clamp(c[1] * body + 255 * sp, 0, 255), clamp(c[2] * body + 255 * sp, 0, 255)];
}
function c3glow(n, pal, shift) {
  const nd = -n[2], rim = Math.pow(1 - Math.abs(nd), 1.8), r = c3norm([2 * nd * n[0], 2 * nd * n[1], 2 * nd * n[2] + 1]);
  const band = Math.pow(.5 + .5 * Math.sin(r[1] * 3.2 + r[0] * 1.4 + shift * 6), 2), up = r[1] > -.05 ? .5 + .5 * r[1] : .06;
  const c = c3ramp(pal, clamp(.5 + .5 * Math.sin(r[0] * 2.4 + r[1] * 1.6 + shift * 5), 0, 1)), m = clamp(up * .5 + band * .6, 0, 1), sp = Math.pow(clamp(c3dot(r, c3norm([.4, .8, -.4])), 0, 1), 30) * .9;
  const g = .6 * rim + .1;
  return [clamp(m * 135 + c[0] * g * 1.5 + 255 * sp, 0, 255), clamp(m * 135 + c[1] * g * 1.5 + 255 * sp, 0, 255), clamp(m * 135 + c[2] * g * 1.5 + 255 * sp, 0, 255)];
}
function c3bloom(x, w, h, k, a) {
  const sw = Math.max(16, Math.round(w / k)), sh = Math.max(9, Math.round(h / k)), c = makeCanvas(sw, sh), cx = c.getContext('2d'); cx.imageSmoothingEnabled = true; cx.drawImage(x.canvas, 0, 0, sw, sh);
  const c2 = makeCanvas(sw >> 1 || 8, sh >> 1 || 8), x2 = c2.getContext('2d'); x2.drawImage(c, 0, 0, c2.width, c2.height);
  x.save(); x.globalCompositeOperation = 'lighter'; x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.globalAlpha = a; x.drawImage(c2, 0, 0, w, h); x.globalAlpha = a * .6; x.drawImage(c, 0, 0, w, h); x.restore();
}
function c3xf(S, M, off) { const o = off || [0, 0, 0]; return { P: S.P.map(r => r.map(p => { const v = c3app(M, p); return [v[0] + o[0], v[1] + o[1], v[2] + o[2]]; })), N: S.N.map(r => r.map(p => c3app(M, p))), nu: S.nu, nv: S.nv }; }
function c3render(ctx, w, h, meshes, sc, ox, oy, shader) {
  const rs = Math.min(1.25, 1100 / Math.max(w, h)), W = Math.max(8, Math.round(w * rs)), H = Math.max(8, Math.round(h * rs)), f = 4.2, zb = new Float32Array(W * H).fill(1e9), nb = new Float32Array(W * H * 3);
  const proj = p => { const k = f / (f + p[2]); return [(w / 2 + ox + p[0] * sc * k) * rs, (h / 2 + oy - p[1] * sc * k) * rs]; };
  const tri = (a, b, c, na, nb_, nc) => {
    const A = proj(a), B = proj(b), Cc = proj(c), x0 = Math.max(0, Math.floor(Math.min(A[0], B[0], Cc[0]))), x1 = Math.min(W - 1, Math.ceil(Math.max(A[0], B[0], Cc[0]))), y0 = Math.max(0, Math.floor(Math.min(A[1], B[1], Cc[1]))), y1 = Math.min(H - 1, Math.ceil(Math.max(A[1], B[1], Cc[1])));
    const den = (B[1] - Cc[1]) * (A[0] - Cc[0]) + (Cc[0] - B[0]) * (A[1] - Cc[1]); if (Math.abs(den) < 1e-9) return;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const px = x + .5, py = y + .5, l0 = ((B[1] - Cc[1]) * (px - Cc[0]) + (Cc[0] - B[0]) * (py - Cc[1])) / den, l1 = ((Cc[1] - A[1]) * (px - Cc[0]) + (A[0] - Cc[0]) * (py - Cc[1])) / den, l2 = 1 - l0 - l1;
      if (l0 < -.002 || l1 < -.002 || l2 < -.002) continue; const z = l0 * a[2] + l1 * b[2] + l2 * c[2], id = y * W + x; if (z >= zb[id]) continue; zb[id] = z;
      nb[id * 3] = l0 * na[0] + l1 * nb_[0] + l2 * nc[0]; nb[id * 3 + 1] = l0 * na[1] + l1 * nb_[1] + l2 * nc[1]; nb[id * 3 + 2] = l0 * na[2] + l1 * nb_[2] + l2 * nc[2];
    }
  };
  for (const S of meshes) for (let i = 0; i < S.nu; i++) for (let j = 0; j < S.nv; j++) {
    const a = S.P[i][j], b = S.P[i + 1][j], c = S.P[i + 1][j + 1], d = S.P[i][j + 1], na = S.N[i][j], nb2 = S.N[i + 1][j], nc = S.N[i + 1][j + 1], nd = S.N[i][j + 1];
    tri(a, b, c, na, nb2, nc); tri(a, c, d, na, nc, nd);
  }
  const img = new ImageData(W, H), D = img.data;
  for (let id = 0; id < W * H; id++) if (zb[id] < 1e8) { const n = c3norm([nb[id * 3], nb[id * 3 + 1], nb[id * 3 + 2]]), c = shader(n); D[id * 4] = c[0]; D[id * 4 + 1] = c[1]; D[id * 4 + 2] = c[2]; D[id * 4 + 3] = 255; }
  const tmp = makeCanvas(W, H); tmp.getContext('2d').putImageData(img, 0, 0); ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(tmp, 0, 0, w, h); ctx.restore();
}
function c3bg(x, w, h, C, dark) {
  const base = dark ? mix(C[0], '#000000', lum(C[0]) > .45 ? .84 : .5) : mix(C[0], '#ffffff', lum(C[0]) > .45 ? .55 : .8), g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, dark ? base : mix(base, '#ffffff', .3)); g.addColorStop(1, dark ? mix(base, '#000000', .5) : mix(base, '#000000', .28)); x.fillStyle = g; x.fillRect(0, 0, w, h);
  const r = x.createRadialGradient(w / 2, h * .5, 0, w / 2, h * .5, h * .8); r.addColorStop(0, dark ? rgba(C[2] || C[1], .2) : 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = r; x.fillRect(0, 0, w, h);
}
function c3dims(o) { return [Math.round(60 + o.detail * 1.8), Math.round(16 + o.detail * .5)]; }
function drawChromeKnot(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, dm = c3dims(o), S = c3mesh('knot', Math.round(dm[0] * 1.7), Math.round(dm[1] * 1.7)), q = []; c3bg(ctx, w, h, C, true); c3quads(S, c3rotm(.5 + Math.sin(a) * .25, a, Math.cos(a) * .2), q); const pal = C.slice(1); c3draw(ctx, q, w, h, Math.min(h * .42, w * .26), 0, 0, n => c3glow(n, pal, Math.sin(a) * .15)); c3bloom(ctx, w, h, 10, .55);
}
function drawChromeLoop(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, S = c3mesh('loop', 110, 44), pal = C.slice(1); c3bg(ctx, w, h, C, true);
  c3render(ctx, w, h, [c3xf(S, c3rotm(.25 + Math.sin(a) * .2, Math.sin(a) * .5, Math.cos(a) * .1))], Math.min(h * .4, w * .26), 0, 0, n => c3glass(n, pal, Math.sin(a) * .1));
}
function drawChromeRings(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, dm = c3dims(o), S = c3mesh('ring', dm[0], dm[1]), q = [], n = 7, dark = lum(C[0]) < .45; c3bg(ctx, w, h, C, dark);
  for (let i = 0; i < n; i++) { const ofs = (i - (n - 1) / 2) * .5, M = c3rotm(.15, .9 + i * .33 + Math.sin(a + i * .5) * .2, a + i * .45), R = { P: S.P.map(r => r.map(p => { const v = c3app(M, p); return [v[0] + ofs * 1.05, v[1] - Math.abs(ofs) * .06, v[2]]; })), N: S.N.map(r => r.map(p => c3app(M, p))), nu: S.nu, nv: S.nv }; c3quads(R, [[1, 0, 0], [0, 1, 0], [0, 0, 1]], q); }
  const tint = h2r(C[2] || C[1]); c3draw(ctx, q, w, h, Math.min(h * .3, w * .19), 0, -h * .02, nn => c3chrome(nn, tint));
}
function c3crown(n, nu, nv) {
  c3crown.c = c3crown.c || {}; const id = n + '_' + nu + '_' + nv; if (c3crown.c[id]) return c3crown.c[id];
  const T = Math.PI * 2, m = [], mk = (sx, sy, rr, pw, a, b) => c3tube(u => { const s = u / T; return [Math.pow(s, 1.1) * .9 * sx, -.55 + (s * 1.9 - .49 * s * s) * sy, 0]; }, u => { const s = u / T, r = rr * Math.pow(Math.max(0, 1 - s), pw) + .004; return [r, r]; }, a, b, null);
  const put = (g, yaw) => { const R = c3rotm(0, yaw, 0); m.push({ P: g.P.map(r => r.map(p => c3app(R, p))), N: g.N.map(r => r.map(p => c3app(R, p))), nu: g.nu, nv: g.nv }); };
  const A = mk(1, 1, .2, .9, nu, nv), B = mk(1.15, .74, .17, .9, nu, nv);
  for (let k = 0; k < n; k++) put(k % 2 ? B : A, k * T / n + .4);
  put(mk(0, .2, .3, .5, Math.round(nu * .5), nv), 0);
  return c3crown.c[id] = m;
}
function drawChromeThorns(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, n = 3 + Math.round((o.detail == null ? 50 : o.detail) * .05), S = c3crown(n, 90, 36), dark = lum(C[0]) < .45, M = c3rotm(.2 + Math.sin(a) * .06, a, 0), tint = h2r(C[2] || C[1]), sc = Math.min(h * .47, w * .28);
  c3bg(ctx, w, h, C, dark); c3render(ctx, w, h, S.map(s => c3xf(s, M)), sc, 0, sc * .14, nn => c3silver(nn, tint));
}
