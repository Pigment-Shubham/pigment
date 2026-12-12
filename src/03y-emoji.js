// ---- Emoji wallpapers ----
var EMO_SETS = {
  smile: ['😀','😎','🥳','😍','🤩','😂','🥰','😜','🤪','😇','😏','🤗'],
  space: ['🚀','🌙','⭐','🪐','☄️','👽','🛸','🌍','✨','🌟','🌌','🛰️'],
  food: ['🍕','🍔','🍟','🍩','🍦','🍓','🍉','🥑','🌮','🍪','🧁','🍑'],
  nature: ['🌸','🌿','🍃','🌻','🍄','🦋','🌈','🌼','🍀','🌺','🐝','🌷'],
  hearts: ['❤️','🧡','💛','💚','💙','💜','💖','💗','💝','💞','🩷','🩵'],
  animals: ['🐱','🐶','🦊','🐼','🐸','🐙','🦄','🐧','🐨','🐰','🦋','🐻'],
  gaming: ['🎮','🕹️','👾','🏆','⚔️','🛡️','💎','🔥','⚡','🎯','👑','💀'],
  party: ['🎉','🎈','🎂','🎁','🪩','🥂','🎊','✨','🎵','🍾','🎀','🎶']
};
var EMO_KEYS = ['smile','space','food','nature','hearts','animals','gaming','party'];
var EMO_CACHE = {};
function emoSprite(e, px) {
  px = Math.max(24, Math.min(256, Math.round(px / 8) * 8));
  var k = e + '|' + px;
  if (EMO_CACHE[k]) return EMO_CACHE[k];
  var c = document.createElement('canvas'); c.width = c.height = px;
  var x = c.getContext('2d');
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = Math.round(px * 0.8) + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  x.fillText(e, px / 2, px / 2 + px * 0.04);
  return (EMO_CACHE[k] = c);
}
function emoList(d, o) {
  var s = (o && o.emoji) ? String(o.emoji) : '';
  var arr = [];
  if (s) { try { arr = Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s), function (g) { return g.segment; }); } catch (_) { arr = Array.from(s); } arr = arr.filter(function (g) { return g.trim() && !/^[\x00-\x7f]$/.test(g); }); }
  if (arr.length) return arr;
  var r = rng(d.seed || 1);
  return EMO_SETS[EMO_KEYS[Math.floor(r() * EMO_KEYS.length)]];
}
function emoBG(ctx, w, h, C) {
  var g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, C[0]); g.addColorStop(1, mix(C[0], C[1] || C[0], 0.55));
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
}
// falling rain of emoji
function drawEmojiRain(ctx, w, h, d, t, o) {
  var C = d.colors, a = t / 16 * Math.PI * 2, E = emoList(d, o), r = rng(d.seed || 1), m = Math.min(w, h);
  emoBG(ctx, w, h, C);
  var n = 46;
  for (var i = 0; i < n; i++) {
    var sz = m * (0.05 + r() * 0.1), x0 = r() * w, ph = r(), lap = 1 + Math.floor(r() * 2), sw = r() * 6.28, e = E[i % E.length], rot = (r() - .5) * .8;
    var u = (ph + t / 16 * lap) % 1, y = -sz + u * (h + sz * 2);
    var x = x0 + Math.sin(a * 1 + sw) * sz * 0.4;
    ctx.save(); ctx.globalAlpha = 0.55 + 0.45 * (sz / (m * 0.15));
    ctx.translate(x, y); ctx.rotate(rot + Math.sin(a + sw) * 0.25);
    var spr = emoSprite(e, sz * 1.2); ctx.drawImage(spr, -sz / 2, -sz / 2, sz, sz); ctx.restore();
  }
}
// tidy tiled pattern with gentle bob
function drawEmojiPattern(ctx, w, h, d, t, o) {
  var C = d.colors, a = t / 16 * Math.PI * 2, E = emoList(d, o), m = Math.min(w, h);
  emoBG(ctx, w, h, C);
  var cell = m * 0.16, cols = Math.ceil(w / cell) + 2, rows = Math.ceil(h / (cell * 0.9)) + 2, k = 0;
  var sc = Math.min(1, cell / 80);
  var shift = (t / 16) * cell * 2;
  for (var j = -1; j < rows; j++) for (var i = -1; i < cols; i++) {
    var ox = (j & 1) ? cell / 2 : 0;
    var x = i * cell + ox + (shift % (cell * 2)) - cell, y = j * cell * 0.9;
    var idx = (((i + 40) + j * 3) % E.length + E.length) % E.length;
    var ph = (i * 0.7 + j * 1.3);
    var bob = Math.sin(a * 2 + ph) * cell * 0.06, rot = Math.sin(a + ph) * 0.12;
    var s = cell * 0.62 * (1 + Math.sin(a * 2 + ph * 1.7) * 0.05);
    ctx.save(); ctx.globalAlpha = 0.95; ctx.translate(x, y + bob); ctx.rotate(rot);
    ctx.drawImage(emoSprite(E[idx], s * 1.2), -s / 2, -s / 2, s, s); ctx.restore();
  }
}
// big soft bubbles drifting with parallax
function drawEmojiFloat(ctx, w, h, d, t, o) {
  var C = d.colors, a = t / 16 * Math.PI * 2, E = emoList(d, o), r = rng(d.seed || 1), m = Math.min(w, h);
  emoBG(ctx, w, h, C);
  var n = 18;
  for (var L = 0; L < 3; L++) for (var i = 0; i < n / 3 * 1; i++) {
    var depth = 0.45 + L * 0.3, sz = m * (0.09 + r() * 0.12) * depth * 1.6;
    var x0 = r() * w, y0 = r() * h, ax = (0.4 + r()) * sz * 0.6, ay = (0.4 + r()) * sz * 0.8, sw = r() * 6.28, hx = 1 + Math.floor(r() * 2);
    var x = x0 + Math.sin(a * hx + sw) * ax, y = y0 + Math.cos(a * 1 + sw) * ay;
    var e = E[(i + L * 3) % E.length];
    ctx.save(); ctx.globalAlpha = 0.35 + depth * 0.65;
    ctx.shadowColor = rgba(C[2] || '#fff', 0.5); ctx.shadowBlur = sz * 0.35 * depth;
    ctx.translate(x, y); ctx.rotate(Math.sin(a + sw) * 0.2);
    ctx.drawImage(emoSprite(e, sz * 1.2), -sz / 2, -sz / 2, sz, sz); ctx.restore();
  }
}
// grid where a wave of scale rolls across
function drawEmojiWave(ctx, w, h, d, t, o) {
  var C = d.colors, a = t / 16 * Math.PI * 2, E = emoList(d, o), m = Math.min(w, h);
  emoBG(ctx, w, h, C);
  var cell = m * 0.12, cols = Math.ceil(w / cell) + 1, rows = Math.ceil(h / cell) + 1;
  var ox = (w - (cols - 1) * cell) / 2, oy = (h - (rows - 1) * cell) / 2;
  for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
    var x = ox + i * cell, y = oy + j * cell;
    var dist = Math.sqrt(Math.pow(x - w / 2, 2) + Math.pow(y - h / 2, 2)) / m;
    var wv = Math.sin(a - dist * 9), s = cell * (0.55 + 0.4 * (wv * .5 + .5));
    var e = E[((i * 5 + j * 3) % E.length + E.length) % E.length];
    ctx.save(); ctx.globalAlpha = 0.45 + 0.55 * (wv * .5 + .5); ctx.translate(x, y); ctx.rotate(wv * 0.18);
    ctx.drawImage(emoSprite(e, s * 1.2), -s / 2, -s / 2, s, s); ctx.restore();
  }
}
// ---- Big vector emoji (sharp at any size, own designs) ----
function emoHeart(x, s) { x.beginPath(); x.moveTo(0, s * .38); x.bezierCurveTo(-s * .75, -.02 * s, -s * .45, -s * .6, 0, -s * .22); x.bezierCurveTo(s * .45, -s * .6, s * .75, -.02 * s, 0, s * .38); x.closePath(); }
function emoStar(x, s) { x.beginPath(); for (var i = 0; i < 10; i++) { var r = i % 2 ? s * .22 : s * .5, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); }
// o: face parts {eyes,mouth,blush,skin,shape,sys}, motion {rot,bob,glow,ring,orbit,orbitShape}
function drawEmojiBig(ctx, w, h, d, t, o) {
  var C = d.colors, a = t / 16 * Math.PI * 2, m = Math.min(w, h);
  var SK = [['#fff3a6', '#ffc933', '#e8921a'], ['#ffe0ec', '#ff9ec2', '#d9588a'], ['#d6f4ff', '#6cc7f5', '#2a86c9'], ['#e3ffd0', '#8bdc5a', '#3f9a2a'], ['#f0dcff', '#b98cf5', '#7a45c9'], ['#ffd9c2', '#ff9a5c', '#d4611f'], ['#e9e9ee', '#b4b6c4', '#737689']];
  var sk = SK[(o.skin | 0) % SK.length], eyes = o.eyes || 'dot', mouth = o.mouth || 'smile', rot = o.rot == null ? 1 : o.rot, bob = o.bob == null ? 1 : o.bob, glow = o.glow == null ? 1 : o.glow, ring = o.ring == null ? 1 : o.ring, orbit = o.orbit | 0, size = o.size || 62;
  var g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * .7);
  g.addColorStop(0, mix(C[0], C[1] || C[0], .35)); g.addColorStop(1, C[0]); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  var s = m * size / 100;
  for (var k = 0; k < 3 && ring; k++) { var u = ((t / 16 * 2 + k / 3) % 1); ctx.strokeStyle = rgba(C[2] || '#fff', (1 - u) * .24 * glow); ctx.lineWidth = m * .008; ctx.beginPath(); ctx.arc(w / 2, h / 2, s * (.5 + u * .9), 0, 6.283); ctx.stroke(); }
  for (var i = 0; i < orbit; i++) { var aa = a + i / orbit * 6.283, rr = s * .78; ctx.save(); ctx.translate(w / 2 + Math.cos(aa) * rr * 1.25, h / 2 + Math.sin(aa) * rr * .55); ctx.fillStyle = rgba(C[3] || '#fff', .92); if (o.orbitShape === 'heart') { ctx.fillStyle = rgba(C[1] || '#f66', .95); emoHeart(ctx, m * .09); } else emoStar(ctx, m * .075); ctx.fill(); ctx.restore(); }
  ctx.save();
  ctx.translate(w / 2, h / 2 + Math.sin(a * 2) * s * .035 * bob);
  var sq = 1 + Math.sin(a * 2) * .025 * bob; ctx.scale(sq, 1 / sq);
  if (rot === 1) ctx.rotate(Math.sin(a) * .16); else if (rot >= 2 && rot <= 4) ctx.rotate(a * [0, 0, 1, 2, 4][rot]); else if (rot === 5) ctx.scale(Math.cos(a), 1); else if (rot === 6) ctx.rotate(Math.sin(a) * .5);
  var R = s / 2;
  ctx.shadowColor = rgba(C[1] || '#fff', .55 * glow); ctx.shadowBlur = R * .5 * glow; ctx.shadowOffsetY = R * .08;
  function body(c1, c2, c3) { var b = ctx.createRadialGradient(-R * .3, -R * .4, R * .1, 0, 0, R * 1.05); b.addColorStop(0, c1); b.addColorStop(.7, c2); b.addColorStop(1, c3); ctx.fillStyle = b; }
  if (o.sys) {
    ctx.font = Math.round(s * .95) + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.sys, 0, s * .04);
  } else if (o.shape === 'heart' || o.shape === 'star') {
    if (o.shape === 'heart') body('#ff9ab0', '#ff3d6e', '#b8123e'); else body('#fff2a0', '#ffc928', '#e08a00');
    (o.shape === 'heart' ? emoHeart : emoStar)(ctx, s * 1.5); ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.beginPath(); ctx.ellipse(-R * .35, -R * .35, R * .22, R * .12, -.7, 0, 6.283); ctx.fill();
  } else {
    body(sk[0], sk[1], sk[2]); ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.283); ctx.fill(); ctx.shadowColor = 'transparent';
    var hl = ctx.createLinearGradient(0, -R, 0, 0); hl.addColorStop(0, 'rgba(255,255,255,.45)'); hl.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = hl; ctx.beginPath(); ctx.ellipse(0, -R * .5, R * .72, R * .42, 0, 0, 6.283); ctx.fill();
    var ink = '#3b2210', blink = Math.max(0, 1 - Math.abs(((t / 16 * 2) % 1) - .5) * 40);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    function arc(sx, up) { ctx.strokeStyle = ink; ctx.lineWidth = R * .075; ctx.beginPath(); ctx.arc(sx * R * .34, up ? R * .05 : -R * .02, R * .13, up ? Math.PI * 1.1 : Math.PI * .1, up ? Math.PI * 1.9 : Math.PI * .9); ctx.stroke(); }
    function dot(sx) { ctx.save(); ctx.translate(sx * R * .34, -R * .12); ctx.fillStyle = ink; ctx.beginPath(); ctx.ellipse(0, 0, R * .1, R * .15, 0, 0, 6.283); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-R * .03, -R * .06, R * .035, 0, 6.283); ctx.fill(); ctx.restore(); }
    function eyeAt(sx, kind) {
      if (kind === 'wink' && sx > 0) { arc(sx, 1); return; }
      if (blink > .3 && kind !== 'shades' && kind !== 'heart' && kind !== 'star') { arc(sx, 1); return; }
      if (kind === 'happy') { arc(sx, 1); return; } if (kind === 'closed') { arc(sx, 0); return; }
      if (kind === 'heart') { ctx.save(); ctx.translate(sx * R * .36, -R * .1); var p = 1 + Math.sin(a * 4) * .08; ctx.scale(p, p); ctx.fillStyle = '#ff2f5f'; emoHeart(ctx, R * .6); ctx.fill(); ctx.restore(); return; }
      if (kind === 'star') { ctx.save(); ctx.translate(sx * R * .36, -R * .1); ctx.rotate(a * 2); ctx.fillStyle = '#ffb400'; emoStar(ctx, R * .7); ctx.fill(); ctx.strokeStyle = '#b86a00'; ctx.lineWidth = R * .03; ctx.stroke(); ctx.restore(); return; }
      if (kind === 'big') { ctx.save(); ctx.translate(sx * R * .34, -R * .1); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, R * .17, 0, 6.283); ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = R * .04; ctx.stroke(); ctx.fillStyle = ink; ctx.beginPath(); ctx.arc(Math.sin(a) * R * .05, 0, R * .08, 0, 6.283); ctx.fill(); ctx.restore(); return; }
      dot(sx);
    }
    if (eyes === 'shades') {
      ctx.fillStyle = '#17171f'; [-1, 1].forEach(function (sx) { ctx.beginPath(); ctx.roundRect(sx * R * .36 - R * .27, -R * .26, R * .54, R * .36, R * .12); ctx.fill(); });
      ctx.fillRect(-R * .1, -R * .2, R * .2, R * .06); ctx.fillStyle = 'rgba(255,255,255,.35)'; [-1, 1].forEach(function (sx) { ctx.beginPath(); ctx.ellipse(sx * R * .36 - R * .1, -R * .15, R * .08, R * .04, -.5, 0, 6.283); ctx.fill(); });
    } else { eyeAt(-1, eyes); eyeAt(1, eyes); }
    if (o.blush) { ctx.fillStyle = 'rgba(255,90,110,.38)'; [-1, 1].forEach(function (sx) { ctx.beginPath(); ctx.ellipse(sx * R * .6, R * .2, R * .13, R * .085, 0, 0, 6.283); ctx.fill(); }); }
    ctx.strokeStyle = ink; ctx.lineWidth = R * .075;
    if (mouth === 'smile') { ctx.beginPath(); ctx.moveTo(-R * .4, R * .3); ctx.quadraticCurveTo(0, R * .74, R * .4, R * .3); ctx.stroke(); }
    else if (mouth === 'grin') { ctx.beginPath(); ctx.moveTo(-R * .48, R * .24); ctx.quadraticCurveTo(0, R * .95, R * .48, R * .24); ctx.closePath(); ctx.fillStyle = '#6b1d1d'; ctx.fill(); ctx.stroke(); ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-R * .5, R * .2, R, R * .16); ctx.restore(); }
    else if (mouth === 'tongue') { ctx.beginPath(); ctx.moveTo(-R * .42, R * .3); ctx.quadraticCurveTo(0, R * .65, R * .42, R * .3); ctx.stroke(); ctx.fillStyle = '#ff6f8a'; ctx.beginPath(); ctx.ellipse(R * .08, R * .5, R * .13, R * .17 + Math.sin(a * 3) * R * .02, 0, 0, 6.283); ctx.fill(); }
    else if (mouth === 'o') { ctx.fillStyle = '#6b1d1d'; ctx.beginPath(); ctx.ellipse(0, R * .42, R * .12, R * .16 + Math.sin(a * 2) * R * .015, 0, 0, 6.283); ctx.fill(); }
    else if (mouth === 'flat') { ctx.beginPath(); ctx.moveTo(-R * .3, R * .42); ctx.lineTo(R * .3, R * .42); ctx.stroke(); }
    else if (mouth === 'sad') { ctx.beginPath(); ctx.moveTo(-R * .32, R * .52); ctx.quadraticCurveTo(0, R * .26, R * .32, R * .52); ctx.stroke(); }
    else if (mouth === 'smirk') { ctx.beginPath(); ctx.moveTo(-R * .3, R * .4); ctx.quadraticCurveTo(R * .1, R * .6, R * .42, R * .3); ctx.stroke(); }
    if (o.tear) { var ty = ((t / 16 * 2) % 1); ctx.fillStyle = 'rgba(120,200,255,.85)'; ctx.beginPath(); ctx.ellipse(R * .5, R * .05 + ty * R * .5, R * .055, R * .09, 0, 0, 6.283); ctx.fill(); }
  }
  ctx.restore();
}
