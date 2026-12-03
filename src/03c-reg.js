const STYLES = [
  ['grain', 'Grain', drawGrain, true, 'Soft colour fields with film grain', 'Sorbet'], 
  ['dunes', 'Dunes', drawDunes, true, 'Layered hills under a low sun', 'Lagoon'], ['halftone', 'Halftone', drawHalftone, true, 'A dot screen that breathes', 'Candy'],
  ['aurora', 'Aurora', drawAurora, true, 'Curtains of light swaying overhead', 'Forest'], ['ripples', 'Ripples', drawRipples, true, 'Rings spreading from two drops', 'Deep Sea'],
  ['contours', 'Contours', drawContours, true, 'Topographic lines that slowly shift', 'Sand'], ['waves', 'Waves', drawWaves, true, 'Fine lines rolling in a gradient', 'Lilac'],
  ['bubbles', 'Bubbles', drawBubbles, true, 'Glassy bubbles bouncing off the walls', 'Cotton'], 
  ['mosaic', 'Mosaic', drawMosaic, true, 'Rounded tiles that pulse in colour', 'Mint'], ['bars', 'Bars', drawBars, true, 'Soft pills rising and falling', 'Rose Gold'],
  ['bloom', 'Bloom', drawBloom, true, 'A sunflower spiral that turns', 'Ember'], 
  ['shapes', 'Shapes', drawShapes, false, 'Flat Bauhaus tiles', 'Poster'],
  ['metaballs', 'Metaballs', drawMetaballs, true, 'Gooey blobs that merge and split', 'Candy'],
  ['silk', 'Silk', drawSilk, true, 'Flowing satin ribbons', 'Rose Gold'], ['sungrid', 'Retro Sun', drawSungrid, true, 'Synthwave sun over a rolling grid', 'Neon'],
  ['kaleido', 'Kaleidoscope', drawKaleido, true, 'Mirrored petals that slowly turn', 'Midnight'], 
  ['fireflies', 'Fireflies', drawFireflies, true, 'Glowing fireflies over dark grass', 'Forest'],
  

  ['chromethorns', 'Chrome Thorns', drawChromeThorns, true, 'Silver horns, slowly turning. Detail sets the number of horns', 'Winter Frost'],
  ['chromaslats', 'Chrome Slats', drawChromaSlats, true, 'Diagonal metal slats catching coloured light', 'Mono Silver'], ['chromafeathers', 'Chrome Feathers', drawChromaFeathers, true, 'Fans of glowing feathers on black', 'Electric Blue'], ['chromachevrons', 'Chevron Stack', drawChromaChevrons, true, 'A row of glass diamonds glowing from below', 'Violet'], ['chromasilk', 'Chroma Silk', drawChromaSilk, true, 'Satin folds of light drifting across the dark', 'Crimson'],
  ['chromablades', 'Chrome Blades', drawChromaBlades, true, 'Stepped blades lit by a moving colour band', 'Crimson'], ['chromacoil', 'Chrome Coil', drawChromaCoil, true, 'A ribbed chrome spiral, slowly twisting', 'Violet'], ['mirrorring', 'Mirror Ring', drawMirrorRing, true, 'A twisted black mirror ring, turning', 'Winter Frost'], ['chromeloop', 'Glass Loop', drawChromeLoop, true, 'A glowing figure-eight loop of glass', 'Dusk'],
  ['chromeknot', 'Chrome Knot', drawChromeKnot, true, 'An iridescent glass knot, slowly turning', 'Blueberry'], ['chromeloop', 'Glass Loop', drawChromeLoop, true, 'A glowing figure-eight loop of glass', 'Dusk'], ['chromerings', 'Chrome Rings', drawChromeRings, true, 'Twisting chrome rings in a row', 'Graphite'], ['chromethorns', 'Chrome Thorns', drawChromeThorns, true, 'Sharp chrome horns on a soft backdrop', 'Winter Frost'],
  ['brandlogo', 'Pigment Logo', drawBrandLogo, true, 'The Pigment drop and name, floating', 'Sorbet'],
  ['brandtype', 'Pigment Type', drawBrandType, true, 'Big PIGMENT lettering sliding in rows', 'Poster'], ['branddrops', 'Pigment Drops', drawBrandDrops, true, 'A field of breathing drops', 'Candy'],
  ['eq', 'Equalizer', drawEQ, true, 'Music bars that dance to a steady beat', 'Neon'], ['pulse', 'Beat Pulse', drawPulse, true, 'Rings thump out on every beat', 'Ember'],
  ['vinyl', 'Vinyl', drawVinyl, true, 'A spinning record with a glow', 'Midnight'], ['wavebeat', 'Soundwave', drawWavebeat, true, 'Glowing waveforms that swell with the beat', 'Deep Sea'],
  ['marble', 'Marble', drawMarble, true, 'Swirling marbled ink', 'Lilac'], ['sunburst', 'Sunburst', drawSunburst, true, 'Retro rays turning around a sun', 'Sorbet'],
  ['hexgrid', 'Hex Grid', drawHexgrid, true, 'A honeycomb that ripples with colour', 'Mint'], ['orbits', 'Orbits', drawOrbits, true, 'Little worlds circling a glow', 'Midnight'],
  ['confetti', 'Confetti', drawConfetti, true, 'Paper confetti drifting down', 'Candy'], ['constellation', 'Constellation', drawConstellation, true, 'Stars joined by drifting lines', 'Dusk'],
  
  ['frosted', 'Frosted Glass', drawFrosted, true, 'Frosted panes drifting over glowing colour', 'Blueberry'], 
  
  ['paper', 'Paper Layers', drawPaperLayers, true, 'Cut-paper waves with soft shadows', 'Sorbet'], 
  
  
  
  
  ['liquid', 'Liquid Satin', drawLiquid, true, 'Glossy satin ribbons that flow across the screen', 'Lilac'],
  ['pillrow', 'Pill Row', drawPillRow, true, 'Overlapping soft pills that breathe in a wave', 'Lilac'],
  ['pillwave', 'Pill Wave', drawPillWave, true, 'Pills sliding up and down in a gentle wave', 'Lagoon'],
  ['pillfan', 'Pill Fan', drawPillFan, true, 'Pills tilting slowly like a fan', 'Sorbet'],
  ['pillnight', 'Pill Night', drawPillNight, true, 'Glowing neon pills on black', 'Neon'],
  ['liquidmetal', 'Liquid Metal', drawLiquidMetal, true, 'Chrome blobs that melt and drift like mercury', 'Midnight'],
  ['lavalamp', 'Lava Lamp', drawLavaLamp, true, 'Soft glowing blobs rising and sinking', 'Dusk'],
  ['weathersky', 'Weather Sky', drawWeatherSky, true, 'A sky that follows your real time of day, with drifting clouds', 'Sorbet'],
  ['tarot', 'Tarot Sun', drawTarot, false, 'A tarot card poster with a rayed sun', 'Sand'],
  ['rosewindow', 'Stained Glass', drawRoseWindow, false, 'A round stained glass window', 'Ember'],
  ['rainwindow', 'Rainy Window', drawRainWindow, true, 'Rain streaking down glass with soft city lights', 'Neon'],
  ['campfire', 'Campfire', drawCampfire, true, 'A flickering fire under the stars', 'Ember'],
  ['moonphase', 'Moon Phase', drawMoonPhase, true, "Tonight's real moon phase", 'Midnight'],
  ['leaves', 'Autumn Leaves', drawLeaves, true, 'Leaves tumbling past in warm light', 'Autumn Harvest'],
  ['pixeldusk', 'Pixel Dusk', drawPixelDusk, true, 'A pixel art sunset over pines', 'Dusk'],
  
  
  
  ['stormhills', 'Storm Hills', drawStormHills, true, 'Rain, rolling clouds and lightning over dark hills', 'Deep Sea'], 
  
  
  
  
  ['lake', 'Moonlit Lake', drawLake, true, 'Layered mountains, drifting mist and a rippling reflection', 'Dusk'], 
  ['sea', 'Sunset Sea', drawSeaSunset, true, 'Rolling waves and sun glitter at golden hour', 'Ember'], ['blossom', 'Blossom Night', drawBlossom, true, 'Cherry petals falling past a full moon', 'Spring Blossom'],
  ['fireworks', 'Fireworks', drawFireworks, true, 'Bursts of light over a quiet skyline', 'Midnight'], ['warp', 'Warp Speed', drawWarp, true, 'Stars streaking past at light speed', 'Blueberry'],
  
];
const PHOTO_ENTRY = ['photo', 'Photo', drawPhoto, false, 'Your own picture, fitted to the screen', 'Sorbet'];
/* vibes: browse by look and feel */
const VIBES = [['Soft', 'grain silk marble frosted paper aurora waves bubbles'], ['Retro', 'sungrid vinyl sunburst halftone'], ['Nature', 'dunes contours ripples fireflies aurora'], ['Tech', 'hexgrid constellation orbits metaballs bloom'], ['Craft', 'paper mosaic shapes bars'], ['Music', 'eq pulse vinyl wavebeat'], ['Scenes', 'weathersky campfire rainwindow moonphase leaves pixeldusk stormhills lake sea blossom fireworks warp aurora'], ['Designer', 'liquidmetal lavalamp tarot rosewindow liquid frosted grain silk'], ['Pills', 'pillrow pillwave pillfan pillnight'], ['Pigment', 'brandlogo brandtype branddrops'], ['Chroma', 'chromethorns chromaslats chromafeathers chromachevrons chromasilk chromablades chromacoil mirrorring chromeloop']];
const CUSTOM_ENTRY = ['custom', 'Custom', drawRecipe, true, 'A one-off composition invented by the assistant', 'Sorbet'];
const styleOf = k => k === 'photo' ? PHOTO_ENTRY : k === 'custom' ? CUSTOM_ENTRY : STYLES.find(s => s[0] === k);
/* Calm strip along the top edge so a Mac menu bar stays readable on desktop wallpapers. */
function menuBand(ctx, w, h, c) {
  /* extend the wallpaper's own top colour upward, so the menu bar area matches whatever is underneath */
  const s = h * .034, f = Math.ceil(h * .09), y0 = Math.min(h - 3, f + 1), N = Math.max(24, Math.min(256, Math.round(w / 12)));
  let px = null; try { px = ctx.getImageData(0, y0, w, 3).data; } catch (e) { }
  const sc = makeCanvas(N, 1), sx = sc.getContext('2d'), im = sx.createImageData(N, 1), cc = h2r(c), sw = w / N;
  for (let i = 0; i < N; i++) {
    let r = cc[0], g = cc[1], b = cc[2];
    if (px) { r = g = b = 0; let n = 0; const x0 = Math.floor(i * sw), x1 = Math.max(x0, Math.min(w - 1, Math.floor((i + 1) * sw) - 1)); for (let row = 0; row < 3; row++) for (let x = x0; x <= x1; x++) { const k = (row * w + x) * 4; r += px[k]; g += px[k + 1]; b += px[k + 2]; n++; } r /= n; g /= n; b /= n; }
    im.data[i * 4] = r; im.data[i * 4 + 1] = g; im.data[i * 4 + 2] = b; im.data[i * 4 + 3] = 255;
  }
  sx.putImageData(im, 0, 0);
  const oc = makeCanvas(w, f), ox = oc.getContext('2d'); ox.imageSmoothingEnabled = true; ox.imageSmoothingQuality = 'high'; ox.drawImage(sc, 0, 0, w, f);
  ox.globalCompositeOperation = 'destination-in'; const gr = ox.createLinearGradient(0, 0, 0, f); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(Math.min(1, s / f), 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); ox.fillStyle = gr; ox.fillRect(0, 0, w, f);
  ctx.drawImage(oc, 0, 0);
}
function render(ctx, w, h, d, t, o) { o = Object.assign({ detail: 50, grain: 45, speed: 1 }, d.o || {}, o || {}); ctx.save(); styleOf(d.style)[2](ctx, w, h, d, (t || 0) * o.speed, o); ctx.restore(); if (window.__art && d.style !== 'vinyl' && typeof MUSIC !== 'undefined' && MUSIC.includes(d.style)) drawArtCard(ctx, w, h); if (o.menubar) { ctx.save(); menuBand(ctx, w, h, d.colors[0]); ctx.restore(); } if (o.text) drawText(ctx, w, h, d.colors, o); if (o.widgets && w < h) { const c = d.colors[0], g = ctx.createLinearGradient(0, h * .1, 0, h * .46); g.addColorStop(0, rgba(c, 0)); g.addColorStop(.25, rgba(c, .62)); g.addColorStop(.75, rgba(c, .62)); g.addColorStop(1, rgba(c, 0)); ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, h * .1, w, h * .36); ctx.restore(); } if (o.calm && w < h) { const c = d.colors[0], g = ctx.createLinearGradient(0, 0, 0, h * .4); g.addColorStop(0, rgba(c, .78)); g.addColorStop(.55, rgba(c, .4)); g.addColorStop(1, rgba(c, 0)); ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h * .4); ctx.restore(); } }

function drawText(ctx, w, h, C, o) {
  const F = { sans: '"Bricolage Grotesque","Arial Narrow",system-ui,sans-serif', serif: 'Georgia,"Times New Roman",serif', mono: 'ui-monospace,Menlo,Consolas,monospace' }, fam = F[o.font] || F.sans, txt = String(o.text).slice(0, 60);
  let fs = Math.min(w, h) * (w < h ? .1 : .075); ctx.save(); ctx.font = '800 ' + fs + 'px ' + fam; const tw = ctx.measureText(txt).width, mw = w * .84; if (tw > mw) fs *= mw / tw;
  ctx.font = '800 ' + fs + 'px ' + fam; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const light = lum(C[0]) > .5; ctx.fillStyle = light ? '#111114' : '#ffffff'; ctx.shadowColor = light ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.35)'; ctx.shadowBlur = fs * .2; ctx.fillText(txt, w / 2, w < h ? h * .68 : h * .76); ctx.restore();
}
/* ---------- palettes and the wallpapers ---------- */
const PALS = [
  ['Sorbet', ['#fff3e8', '#ff6b4a', '#ffb25b', '#ff4f8b', '#7a5cff']], ['Lagoon', ['#e8faf6', '#11b5a4', '#2b7de9', '#8fe6d2', '#0b2a4a']],
  ['Moss', ['#f4f1e2', '#5f7f3a', '#cfc95c', '#e9a53d', '#2d3a21']], ['Dusk', ['#1c1838', '#ff6b8b', '#ffb36b', '#7b61ff', '#3ad1ff']],
  ['Candy', ['#fff0f6', '#ff5fa2', '#ffd166', '#6bd6ff', '#a78bfa']], ['Poster', ['#f3f2ee', '#111114', '#e5342f', '#2a4bd7', '#f2c14e']],
  ['Deep Sea', ['#06223a', '#0f6ba8', '#1fb6c1', '#7ae0d0', '#e8fff7']], ['Ember', ['#1a0f14', '#ff4d2e', '#ff9a3c', '#ffd166', '#c0206a']],
  ['Lilac', ['#f3eeff', '#8b6cf0', '#c9b6ff', '#ff9ccf', '#4b2fb8']], ['Sand', ['#f6ead6', '#d99f63', '#b5653a', '#efc58c', '#6b3b22']],
  ['Mint', ['#effcf3', '#2fc67a', '#a6f0c4', '#ffe27a', '#0f6b4a']], ['Midnight', ['#0a0f24', '#4c6fff', '#9aa8ff', '#ff7ac6', '#27e3c3']],
  ['Cotton', ['#fdf6ff', '#ff9ad5', '#9ad7ff', '#c3f584', '#ffd37a']], ['Forest', ['#0d1f17', '#2fbf71', '#9be564', '#e8f7a0', '#1f7a8c']],
  ['Rose Gold', ['#2a1a22', '#e8a598', '#f4d0c4', '#b76e79', '#fff1e8']], ['Neon', ['#0b0b14', '#ff2bd6', '#00f0ff', '#b6ff3b', '#ffe600']],
  ['Spring Blossom', ['#fff5f8', '#ff8fb3', '#ffc8dd', '#a8e6a1', '#7a5cff']], ['Summer Mango', ['#fff7e0', '#ffb300', '#ff6f3c', '#2ec4b6', '#0b4f6c']],
  ['Autumn Harvest', ['#2a1810', '#d9822b', '#a63d2f', '#e9b44c', '#6b705c']], ['Winter Frost', ['#eef6ff', '#7fb7ff', '#cfe6ff', '#9aa8ff', '#1f3a64']], ['Holiday', ['#10231a', '#d62839', '#2e8b57', '#f2c14e', '#f7f3e8']],
  ['Peach Fizz', ['#fff1e6', '#ff9e7d', '#ffd1a1', '#ff6f91', '#845ec2']], ['Blueberry', ['#12122b', '#4d5bff', '#8f9bff', '#c77dff', '#52e0ff']],
  ['Crimson', ['#050204', '#ff1a1a', '#c40010', '#ff5a3c', '#ffd0c0']], ['Violet', ['#05030a', '#8a2bff', '#5a1fd0', '#c77dff', '#f0e0ff']], ['Electric Blue', ['#02040a', '#2b7bff', '#1450d0', '#6fb4ff', '#ffffff']], ['Amber', ['#060301', '#ff9a1a', '#e06a00', '#ffc24d', '#fff2d0']], ['Mono Silver', ['#030304', '#d8dce6', '#8b90a0', '#f2f4fa', '#ffffff']],
  ['Matcha', ['#f1f5e4', '#7fa650', '#c7d98a', '#3f5d2a', '#e9b872']], ['Graphite', ['#17181c', '#8a8f9c', '#c5c9d3', '#f2f3f6', '#ff6b4a']]
];
const ALL = [];
STYLES.forEach(([sk, sl], si) => PALS.forEach((p, pi) => ALL.some(x => x.id === sk + '-' + slug(p[0])) || ALL.push({ id: sk + '-' + slug(p[0]), style: sk, pal: p[0], name: p[0] + ' ' + sl, colors: p[1], seed: 11 + si * 17 + pi * 5 })));
const byId = id => ALL.find(d => d.id === id);
