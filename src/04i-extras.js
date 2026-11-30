/* ---------- extras: day and night live file, wallpaper wall ---------- */
(function () {
  /* 1. one live wallpaper that slowly turns from day to night with the computer's clock */
  function dayNightHTML(d) {
    let h = playlistHTML([d], 60);
    const inj = 'const BASE = L[0].colors.slice(); function tone() { const n = new Date(), hr = n.getHours() + n.getMinutes() / 60, b = Math.cos((hr - 13) / 24 * 2 * Math.PI), k = Math.max(0, Math.min(.88, .35 - .65 * b)); L[0].colors = BASE.map((c, i) => mix(c, "#0a0b12", k * (i === 0 ? 1 : .7))); } tone(); setInterval(tone, 30000);\n';
    const i = h.lastIndexOf('requestAnimationFrame(frame);'); if (i < 0) return h;
    return h.slice(0, i) + inj + h.slice(i);
  }
  const _is = window.initSaved;
  window.initSaved = function () {
    _is(); const box = $('#plBox'); if (!box || TOUCH) return;
    const b = document.createElement('button'); b.className = 'pill line sm'; b.textContent = 'Day and night file (.html)';
    b.onclick = () => { const l = saved().filter(d => styleOf(d.style)[3]), d = l[0] || dailyPicks()[0]; saveBlob(new Blob([dayNightHTML(d)], { type: 'text/html' }), 'pigment-day-night-live.html'); toast('Brightens in the day and darkens at night' + (l[0] ? ' (using your newest saved live wallpaper)' : ' (using today\'s pick, since you have no saved live ones)')); };
    box.appendChild(b);
  };

  /* 2. wallpaper wall: a screen full of live wallpapers; hover one to watch it move, click to open it */
  PAGES.push('mosaic'); const sec = document.createElement('section'); sec.className = 'page'; sec.id = 'p-mosaic'; sec.hidden = true; $('#p-custom').after(sec);
  const nv = document.createElement('a'); nv.href = '#mosaic'; nv.dataset.p = 'mosaic'; nv.textContent = 'Wall'; $('#nav a[data-p="saver"]').before(nv);
  function initMosaic() {
    sec.textContent = ''; const hd = document.createElement('div'); hd.className = 'head'; hd.innerHTML = '<div><div class="kick">Wall</div><h2 class="h2" style="margin-top:8px">A wall of moving wallpapers</h2></div>';
    const act = document.createElement('div'); act.className = 'acts'; const sh = document.createElement('button'); sh.className = 'pill'; sh.type = 'button'; sh.textContent = 'Shuffle'; act.appendChild(sh); hd.appendChild(act); sec.appendChild(hd);
    const gal = document.createElement('div'); gal.className = 'gal'; sec.appendChild(gal);
    const fill = () => { gal.textContent = ''; const live = ALL.filter(a => styleOf(a.style)[3] && !/glass|tube|arches/i.test(a.style)), out = [], used = new Set(); while (out.length < 12 && used.size < live.length) { const a = live[Math.floor(Math.random() * live.length)]; if (used.has(a)) continue; used.add(a); out.push(a); } out.forEach((d, i) => gal.appendChild(card(d, 'desk', openView, i))); };
    sh.onclick = fill; fill();
  }
  const go = () => { if (location.hash === '#mosaic') initMosaic(); };
  addEventListener('hashchange', go); if (location.hash === '#mosaic') route(), go();
})();
