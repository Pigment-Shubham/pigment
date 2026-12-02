/* ---------- Chroma: glowing lines and light on dark ---------- */
function chromaBg(ctx, w, h, C) { const base = mix(C[0], '#000000', lum(C[0]) > .45 ? .84 : .5), g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, base); g.addColorStop(1, mix(base, '#000000', .55)); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); }
function drawChromaCurtains(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, N = 26 + Math.round(o.detail * .36), seg = 44, pal = ramp(C.slice(1), N); chromaBg(ctx, w, h, C);
  for (let pass = 0; pass < 2; pass++) {
    ctx.globalCompositeOperation = pass ? 'lighter' : 'source-over';
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1), base = (u * 1.25 - .125) * w, Lp = [], Rp = [];
      for (let s = 0; s <= seg; s++) {
        const v = s / seg, y = (v * 1.2 - .1) * h, cx0 = base + Math.sin(v * 3.1 + i * .33 + a) * w * .035 + Math.cos(v * 6 - i * .2 + 2 * a) * w * .012, sw = Math.pow(.5 + .5 * Math.sin(u * 7 + v * 2.4 - a), 3), wd = (w / N) * (.06 + (pass ? .35 : .7) * sw);
        Lp.push([cx0 - wd, y]); Rp.push([cx0 + wd, y]);
      }
      ctx.beginPath(); Lp.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); for (let k = Rp.length - 1; k >= 0; k--) ctx.lineTo(Rp[k][0], Rp[k][1]); ctx.closePath();
      const g = ctx.createLinearGradient(0, 0, 0, h), lite = mix(pal[i], '#ffffff', .3); g.addColorStop(0, rgba(pal[i], pass ? .25 : .9)); g.addColorStop(.5, rgba(lite, pass ? .35 : .95)); g.addColorStop(1, rgba(pal[i], pass ? .25 : .85)); ctx.fillStyle = g; ctx.fill();
    }
  }
  ctx.globalCompositeOperation = 'source-over';
}
function drawChromaStrands(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, N = 120 + Math.round(o.detail * 2.8), pal = ramp(C.slice(1), 24), r = rng(d.seed || 5), k = w / 1920; chromaBg(ctx, w, h, C); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  const ang = (px, py) => Math.sin(px * 2.1 + a) + Math.cos(py * 2.6 - a) + Math.sin((px + py) * 1.6 + 2 * a) * .7;
  for (let i = 0; i < N; i++) {
    const sx = r() * 1.2 - .1, sy = r() * 1.2 - .1, col = pal[Math.floor(r() * 24)];
    for (let p = 0; p < 2; p++) { ctx.beginPath(); let qx = sx, qy = sy; ctx.moveTo(qx * w, qy * h); for (let s = 0; s < 64; s++) { const an = ang(qx, qy); qx += Math.cos(an) * .011; qy += Math.sin(an) * .011 * (w / h); ctx.lineTo(qx * w, qy * h); } ctx.strokeStyle = rgba(col, p ? .9 : .09); ctx.lineWidth = (p ? 2.2 : 6) * k; ctx.stroke(); }
  }
  ctx.globalCompositeOperation = 'source-over';
}
function drawChromaPrism(ctx, w, h, d, t, o) {
  const C = d.colors, a = t / 16 * Math.PI * 2, M = 70 + Math.round(o.detail), pal = ramp(C.slice(1), M), ox = w * .08, oy = h * 1.08, R = Math.hypot(w, h) * 1.15; chromaBg(ctx, w, h, C); ctx.globalCompositeOperation = 'lighter';
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < M; i++) {
    const u = i / (M - 1), an = -(.08 + u * 1.38) + Math.sin(a) * .04, pw = .004 + .01 * Math.pow(.5 + .5 * Math.sin(u * 9 + a), 2) * (pass ? .5 : 1.4), col = pal[Math.max(0, Math.min(M - 1, Math.round((u + .12 * Math.sin(a + u * 5)) * (M - 1))))];
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + Math.cos(an - pw) * R, oy + Math.sin(an - pw) * R); ctx.lineTo(ox + Math.cos(an + pw) * R, oy + Math.sin(an + pw) * R); ctx.closePath();
    const g = ctx.createLinearGradient(ox, oy, ox + Math.cos(an) * R, oy + Math.sin(an) * R); g.addColorStop(0, rgba(col, 0)); g.addColorStop(.35, rgba(col, pass ? .22 : .06)); g.addColorStop(1, rgba(mix(col, '#ffffff', .25), pass ? .45 : .1)); ctx.fillStyle = g; ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
}
