// About hero globe: a slowly turning dotted Earth. Land is only a soft texture, so no country is readable.
(() => {
  const cv = document.querySelector('[data-globe]'); if (!cv) return;
  const ctx = cv.getContext('2d'); let dome = false, half = false, tablet = false, cardW = 40, cardH = 40; let W = 696, H = 294, R = 125, cx = W / 2, cy = H / 2, S = 1, phone = false, mode = 'side';
    const mapEl = cv.parentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const pts = []; // [lon, lat, land]
  const build = land => {
    const N = 2400, ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) { const la = Math.asin(1 - 2 * (i + .5) / N); pts.push([((i * ga + Math.PI) % (2 * Math.PI)) - Math.PI, la, 0, i % 41 === 0 ? 1 : 0]); }
    const cell = new Set(land.map(([lo, la]) => Math.round(lo * 12 / Math.PI) + ',' + Math.round(la * 12 / Math.PI)));
    pts.forEach(p => { if (cell.has(Math.round(p[0] * 12 / Math.PI) + ',' + Math.round(p[1] * 12 / Math.PI))) p[2] = 1; });
  };
  const svg = document.querySelector('.wm-xwires'), pinEl = document.querySelector('.wm-pin');
  const base = svg ? [...svg.querySelectorAll('path:not(.f)')] : [], fl = svg ? [...svg.querySelectorAll('path.f')] : [];
  const starts = base.map(p => p.getAttribute('d').match(/M([\d.]+) ([\d.]+)/).slice(1).map(Number));
  const flows = base.map((p, k) => ({ k, geo: null, base: p, p: fl[k], left: starts[k][0] < cx, sx: starts[k][0], sy: starts[k][1], card: null, cyc: -1, lo: 0, la: 0, x: cx, y: cy, alpha: 0, glow: 0, ripple: -1, len: 1 }));
  const ANCH = flows;
  const NS = 'http://www.w3.org/2000/svg';
  flows.forEach(f => { f.p.style.display = 'none'; f.node = document.createElementNS(NS, 'circle'); f.node.setAttribute('class', 'wm-node'); svg.append(f.node); });
  flows.forEach(f => { f.end = document.createElementNS(NS, 'circle'); f.end.setAttribute('r', 2.6); f.end.setAttribute('class', 'wm-head'); f.end.style.opacity = 0; svg.append(f.end); });
  flows.forEach(f => { f.head = document.createElementNS(NS, 'circle'); f.head.setAttribute('r', 3.2); f.head.setAttribute('class', 'wm-head'); svg.append(f.head); });
  let CYCLE = 9500, DRIFT = .0045 * 30 * (CYCLE / 1000) + .1; const TRAVEL = 2000;
  let lon0 = .3; const lat0 = .38;
  const project = (lo, la, l0) => { const dl = lo - l0, cosc = Math.sin(lat0) * Math.sin(la) + Math.cos(lat0) * Math.cos(la) * Math.cos(dl); return { cosc, x: cx + R * Math.cos(la) * Math.sin(dl), y: cy - R * (Math.cos(lat0) * Math.sin(la) - Math.sin(lat0) * Math.cos(la) * Math.cos(dl)) }; };
  // each wire ends on one real dot of the globe; a dot is picked on the side of its card and stays visible while the globe turns
  const pick = f => {
    f.ok = false;
    for (let n = 0; n < (dome ? 900 : half ? 600 : 200); n++) {
      const p = pts[(Math.random() * pts.length) | 0], s0 = project(p[0], p[1], lon0), s1 = project(p[0], p[1], lon0 + DRIFT);
      if (s0.cosc < .45 || s1.cosc < .3) continue;
      if (dome) { const T = tablet ? [[-.66, -.32], [-.22, -.84], [.22, -.56], [.66, -.28]] : [[-.66, -.42], [-.28, -.8], [.28, -.8], [.66, -.42]], tx = cx + T[f.k][0] * R, ty = cy + T[f.k][1] * R; if (Math.hypot(s0.x - tx, s0.y - ty) > (tablet ? 36 : 28) || s0.cosc < .5 || s1.cosc < .4 || s1.y > cy - 24 || Math.abs(s1.x - cx) > .92 * R) continue; f.lo = p[0]; f.la = p[1]; f.ok = true; return; }
      if (half && (s0.y > cy - 18 || s1.y > cy - 18)) continue;
      const side = f.left ? (s0.x < cx - 15 * S && s0.x > cx - 90 * S) : (s0.x > cx + 15 * S && s0.x < cx + 90 * S);
      if (!side || Math.abs(s0.y - f.sy) > 85 * S) continue;
      f.lo = p[0]; f.la = p[1]; f.ok = true; return;
    }
  };
  const POOL = [['v2/08-colosseum-480.jpg', 'Colosseum entry', 'Attraction'], ['v2/30-rome-food-480.jpg', 'Rome food tour', 'Tour'], ['v2/09-florence-480.jpg', 'Florence walk', 'Tour'], ['v2/11-catamaran-480.jpg', 'Catamaran sail', 'Activity'], ['v2/13-santorini-480.jpg', 'Santorini sunset', 'Tour'], ['v2/10-alps-480.jpg', 'Alpine hike', 'Activity'], ['v2/15-maldives-960.jpg', 'Maldives snorkel', 'Activity'], ['v2/02-louvre-480.jpg', 'Louvre entry', 'Attraction']];
  POOL.forEach(e => { const i = new Image(); i.src = 'assets/' + e[0]; });
  const xc = [...document.querySelectorAll('.wm-xcard')];
  xc.forEach(c => { c.dataset.ox = c.style.left; c.dataset.oy = c.style.top; });
  // Phones get their own geometry: a taller stage, a bigger globe, three chips on each side. Wide screens keep the 696 x 294 stage.
  const layout = () => {
    phone = matchMedia('(max-width:599px)').matches; tablet = !phone && matchMedia('(max-width:1023px)').matches; mode = 'side'; dome = false; half = phone || tablet; /* (5 Dec 2026, owner) phones: the experiences leave the globe as cards, as on tablets */
    mapEl.classList.toggle('hv-e', false); mapEl.classList.toggle('hv-t', half); mapEl.classList.toggle('hv-p', phone);
    // phones and tablets (portrait): the top half of the globe across the width, experiences ride its surface, all lines converge on one point that feeds Bridgify
    if (phone) { W = Math.round(mapEl.clientWidth) || 342; R = Math.round(W * .46); cx = W / 2; cy = R + 14; H = cy + 4; /* a wide half globe, as on tablets */ }
    else if (tablet) { W = Math.round(mapEl.clientWidth) || 770; R = Math.round(Math.min(W * .26, 205)); cx = W / 2; cy = R + 16; H = cy + 4; }
    else { W = 696; H = 294; R = 125; cx = W / 2; cy = H / 2; }
    mapEl.style.height = dome || half ? H + 'px' : '';
    CYCLE = phone ? 5600 : 9500; /* (5 Dec 2026, owner) phones: experiences open sooner and follow one another without a pause */ DRIFT = (dome ? .0016 : .0045) * 30 * (CYCLE / 1000) + .1;
    S = R / 125;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    if (pinEl) { pinEl.style.left = (cx / W * 100).toFixed(2) + '%'; pinEl.style.top = (dome || half ? cy / H * 100 : (cy + R) / H * 100).toFixed(2) + '%'; }
    xc.forEach((c, k) => {
      c.style.width = c.style.height = ''; c.style.right = 'auto';
      if (dome) { c.style.left = '0px'; c.style.top = '0px'; c.style.width = cardW + 'px'; c.style.height = cardH + 'px'; return; }
      if (half) { const col = k < 3 ? 0 : 1, row = k % 3; c.style.left = col ? (W - c.offsetWidth) + 'px' : '0px'; const ch = phone ? 50 : 56; if (phone) { c.style.width = '122px'; c.style.height = ch + 'px'; c.style.left = col ? (W - 122) + 'px' : '0px'; } c.style.top = ([4, Math.round((H - ch) / 2), H - ch - (phone ? 4 : 8)][row]) + 'px'; return; }
      c.style.left = c.dataset.ox; c.style.top = c.dataset.oy;
    });
    flows.forEach((f, k) => {
      const c = f.card; if (!c) return; f.off = dome && k >= 4;
      if (dome) { f.left = false; f.sx = cx; f.sy = cy; return; }
      f.left = c.offsetLeft + c.offsetWidth / 2 < mapEl.clientWidth / 2;
      const kx = W / mapEl.clientWidth, ky = H / mapEl.clientHeight, cl = c.offsetLeft * kx, cw = c.offsetWidth * kx, inset = Math.min(24, cw * .4);
      f.sx = f.left ? cl + cw - inset : cl + inset; f.sy = (c.offsetTop + c.offsetHeight / 2) * ky;
    });
  };
  flows.forEach((f, k) => { f.card = xc[k]; if (f.card && !reduced) { f.card.style.opacity = 0; f.card.style.visibility = 'hidden'; f.card.style.scale = '.92'; } });
  const setCard = f => {
    const shown = xc.map(c => c.querySelector('b').textContent), opts = POOL.filter(e => !shown.includes(e[1]));
    const e = opts[(Math.random() * opts.length) | 0]; if (!e || !f.card) return;
    f.card.querySelector('img').src = 'assets/' + e[0]; f.card.querySelector('b').textContent = e[1]; f.card.querySelector('small').textContent = e[2];
  };
  const clamp = v => Math.max(0, Math.min(1, v)), ease = v => v * v * (3 - 2 * v);
  // Order of one cycle: a dot on the globe lights up, a ripple leaves it, a line grows out of it and an experience opens at the end of the line.
  const flow = t => flows.forEach((f, k) => {
    if (f.off) { f.alpha = 0; f.base.style.opacity = 0; f.node.style.opacity = 0; f.head.style.opacity = 0; if (f.card) f.card.style.visibility = 'hidden'; return; }
    const raw = t + 2400 + (phone ? [0, 1900, 3700, 900, 4600, 2800] : [0, 3100, 5400, 1700, 7300, 4200])[k], cyc = Math.floor(raw / CYCLE), local = raw % CYCLE;
    if (cyc !== f.cyc) { f.cyc = cyc; pick(f); if (!reduced) setCard(f); }
    if (!f.ok) pick(f);
    if (!f.ok) { f.alpha = 0; f.base.style.opacity = 0; f.node.style.opacity = 0; f.head.style.opacity = 0; f.end.style.opacity = 0; if (f.card) f.card.style.visibility = 'hidden'; return; }
    const s = project(f.lo, f.la, lon0); f.x = s.x; f.y = s.y;
    const mx = f.x + (f.sx - f.x) * .45, my = f.y + (f.sy - f.y) * .5, d = dome ? `M${f.x} ${f.y}C${f.x} ${my} ${f.sx} ${my} ${f.sx} ${f.sy}` : `M${f.x} ${f.y}C${mx} ${f.y} ${mx} ${f.sy} ${f.sx} ${f.sy}`;
    f.base.setAttribute('d', d);
    const out = reduced ? 1 : clamp((CYCLE - local) / 500), live = s.cosc > .1 ? 1 : 0;
    f.alpha = reduced ? 1 : clamp(local / 300) * out * live;
    const p = reduced ? 1 : Math.min(ease(clamp((local - (phone ? 250 : 800)) / (phone ? 600 : 1000))), ease(clamp((CYCLE - 900 - local) / 900))), len = f.base.getTotalLength();
    f.base.style.strokeDasharray = len; f.base.style.strokeDashoffset = len * (1 - p);
    f.base.style.opacity = f.alpha * .55;
    f.node.setAttribute('cx', f.x); f.node.setAttribute('cy', f.y); f.node.setAttribute('r', (4.6 * Math.max(.8, S) * (reduced ? 1 : .8 + .4 * (.5 + .5 * Math.sin(t / 1800 * 2 * Math.PI + k)))).toFixed(2)); f.node.style.opacity = f.alpha;
    f.glow = reduced ? .4 : (local < 900 ? local / 900 : Math.max(.15, 1 - (local - 900) / 2600));
    const q = (local - 100) / 1500; f.ripple = reduced ? -1 : (q >= 0 && q < 1 ? q : -1);
    if (f.card && !reduced) { const ca = ease(clamp((local - (dome ? 200 : phone ? 700 : 1500)) / (dome ? 400 : phone ? 350 : 500))) * clamp((CYCLE - 1400 - local) / 500) * (f.alpha > .2 ? 1 : 0); f.card.style.opacity = ca; f.card.style.visibility = ca > 0 ? 'visible' : 'hidden'; f.card.style.scale = (.92 + .08 * ca).toFixed(3); if (dome) f.card.style.transform = `translate(${(f.x - cardW / 2).toFixed(1)}px,${(f.y - cardH / 2).toFixed(1)}px)`; }
    if (dome) { f.end.style.opacity = 0; f.node.style.opacity = 0; } else if (phone) { f.end.setAttribute('cx', f.sx); f.end.setAttribute('cy', f.sy); f.end.style.opacity = p > .97 && f.card ? f.card.style.opacity : 0; } else f.end.style.opacity = 0;
    if (reduced) { f.head.style.opacity = 0; return; }
    const hp = f.base.getPointAtLength(len * p); f.head.setAttribute('cx', hp.x); f.head.setAttribute('cy', hp.y); f.head.style.opacity = p > 0 && p < 1 && local < CYCLE / 2 ? f.alpha : 0;
  });
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    const g = ctx.createRadialGradient(cx - 40, cy - 45, 10, cx, cy, R * 1.05);
    g.addColorStop(0, 'rgba(244,102,73,.16)'); g.addColorStop(.7, 'rgba(240,201,184,.05)'); g.addColorStop(1, 'rgba(244,102,73,.14)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(246,200,181,.35)'; ctx.lineWidth = 1; ctx.stroke();
    for (const [lo, la, land, lit] of pts) {
      const dl = lo - lon0, cosc = Math.sin(lat0) * Math.sin(la) + Math.cos(lat0) * Math.cos(la) * Math.cos(dl);
      if (cosc <= 0) continue;
      const x = cx + R * Math.cos(la) * Math.sin(dl), y = cy - R * (Math.cos(lat0) * Math.sin(la) - Math.sin(lat0) * Math.cos(la) * Math.cos(dl));
      let gl = 0; for (let k = 0; k < ANCH.length; k++) { const d = Math.hypot(x - ANCH[k].x, y - ANCH[k].y); if (d < 22 * S) gl = Math.max(gl, ANCH[k].glow * ANCH[k].alpha * (1 - d / (22 * S))); }
      const a = (land ? .30 * cosc * cosc + .06 : .07 + .16 * cosc * cosc);
      ctx.fillStyle = gl > 0 ? `rgba(255,214,190,${Math.min(1, a + gl * .9)})` : lit ? `rgba(244,102,73,${Math.min(.85, a * 3.2)})` : `rgba(240,201,184,${a})`;
      ctx.beginPath(); ctx.arc(x, y, (.7 + .8 * cosc) * Math.max(.7, S) + gl * 1.6, 0, 7); ctx.fill();
    }
    const br = reduced ? 1 : .72 + .56 * (.5 + .5 * Math.sin(performance.now() / 1800 * 2 * Math.PI));
    ANCH.forEach(f => {
      if (f.alpha <= 0) return;
      const gw = f.glow, r1 = (12 + 12 * gw) * Math.max(.75, S), r2 = (5 + 4 * gw) * Math.max(.75, S);
      let g2 = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r1); g2.addColorStop(0, `rgba(244,102,73,${(.32 + .4 * gw) * f.alpha})`); g2.addColorStop(1, 'rgba(244,102,73,0)');
      ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(f.x, f.y, r1, 0, 7); ctx.fill();
      g2 = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r2); g2.addColorStop(0, `rgba(255,190,165,${(.5 + .3 * gw) * f.alpha})`); g2.addColorStop(1, 'rgba(255,150,120,0)');
      ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(f.x, f.y, r2, 0, 7); ctx.fill();
      if (f.ripple >= 0) { ctx.strokeStyle = `rgba(244,102,73,${(1 - f.ripple) * .7 * f.alpha})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(f.x, f.y, 4 + 36 * Math.max(.75, S) * f.ripple, 0, 7); ctx.stroke(); }
    });
  };
  let on = true, last = 0;
  const tick = t => { if (on) { flow(t); if (t - last > 33) { lon0 += dome ? .0016 : .0045; last = t; draw(); } } requestAnimationFrame(tick); };
  new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(cv);
  fetch('assets/world-dots.svg').then(r => r.text()).then(t => {
    const land = [...t.matchAll(/cx="([\d.]+)" cy="([\d.-]+)"/g)].map(m => [(+m[1] / 696 * 360 - 180) * Math.PI / 180, (90 - ((+m[2] + 22) / 294) * 180) * Math.PI / 180]);
    build(land); layout(); if (reduced) flow(0); draw(); if (!reduced) requestAnimationFrame(tick);
  }).catch(() => { build([]); layout(); draw(); });
  let rz = 0; new ResizeObserver(() => { clearTimeout(rz); rz = setTimeout(() => { layout(); if (reduced) { flow(0); } draw(); }, 120); }).observe(mapEl);

})();

// Phones: the flow goes on below the globe: globe -> Bridgify -> the six customer types. Lines are drawn from the real element positions.
(() => {
  const wm = document.querySelector('.wm'), hub = wm && wm.querySelector('.wm-hub'), pin = wm && wm.querySelector('.wm-pin'), brands = wm ? [...wm.querySelectorAll('.wm-brand')] : [];
  if (!wm || !hub || !pin || brands.length < 6) return;
  const NS = 'http://www.w3.org/2000/svg', mq = matchMedia('(max-width:599px)'), reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let svg = null, segs = [], on = true;
  const clamp = v => Math.max(0, Math.min(1, v)), ease = v => v * v * (3 - 2 * v);
  const build = () => {
    if (svg) { svg.remove(); svg = null; segs = []; }
    if (!mq.matches) return;
    const o = wm.getBoundingClientRect(), r = el => { const b = el.getBoundingClientRect(); return { l: b.left - o.left, r: b.right - o.left, t: b.top - o.top, b: b.bottom - o.top, x: (b.left + b.right) / 2 - o.left }; };
    const P = r(pin), H = r(hub), B = brands.map(r);
    svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'wm-pflow'); svg.setAttribute('data-managed-contacts', ''); svg.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`); svg.setAttribute('aria-hidden', 'true');
    const bus = (H.b + B[0].t) / 2, py = (P.t + P.b) / 2, ends = [];
    const defs = [
      { d: Math.abs(P.x - H.x) < 2 ? `M${H.x} ${py}V${H.t}` : `M${P.x} ${py}V${(py + H.t) / 2}H${H.x}V${H.t}`, t0: 0, t1: .24, hit: () => hub },
      ...[0, 1, 2].map(i => ({ d: `M${H.x} ${H.b}V${bus}H${B[i].x}V${B[i].t}`, t0: .3, t1: .6, hit: () => brands[i] })),
      ...[0, 1, 2].map(i => ({ d: `M${B[i].x} ${B[i].b}V${B[i + 3].t}`, t0: .68, t1: .86, hit: () => brands[i + 3] }))
    ];
    // the lines are always drawn (connected all the time); only the light travelling along them animates
    segs = defs.map(df => {
      const path = document.createElementNS(NS, 'path'); path.setAttribute('d', df.d); svg.append(path);
      return Object.assign(df, { path, len: path.getTotalLength() });
    });
    [[H.x, H.t], [H.x, H.b], ...B.slice(0, 3).map(b => [b.x, b.t]), ...B.slice(0, 3).map(b => [b.x, b.b]), ...B.slice(3).map(b => [b.x, b.t])].forEach(([x, y]) => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', 3); c.setAttribute('class', 'wm-contact'); svg.append(c); });
    segs.forEach(s => { s.dot = document.createElementNS(NS, 'circle'); s.dot.setAttribute('r', 3); s.dot.style.opacity = 0; svg.append(s.dot); });
    wm.append(svg);
  };
  const CYCLE = 3800; /* (5 Dec 2026, owner) the light keeps travelling, no idle part of the loop */
  const tick = t => {
    if (svg && on) {
      const u = reduced ? 1 : (t % CYCLE) / CYCLE;
      segs.forEach(s => {
        const p = reduced ? 1 : ease(clamp((u - s.t0) / (s.t1 - s.t0)));
        const pt = s.path.getPointAtLength(s.len * p); s.dot.setAttribute('cx', pt.x); s.dot.setAttribute('cy', pt.y);
        s.dot.style.opacity = !reduced && p > 0 && p < 1 ? 1 : 0;
        s.hit().classList.toggle('is-hit', !reduced && u >= s.t1 && u < s.t1 + .12);
      });
    }
    requestAnimationFrame(tick);
  };
  new IntersectionObserver(e => { on = e[0].isIntersecting; }).observe(wm);
  const rebuild = () => { build(); };
  new ResizeObserver(() => { clearTimeout(rebuild.t); rebuild.t = setTimeout(rebuild, 150); }).observe(wm);
  mq.addEventListener('change', rebuild);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { setTimeout(rebuild, 300); requestAnimationFrame(tick); });
})();
