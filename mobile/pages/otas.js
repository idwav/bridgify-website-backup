/* OTAs · mobile (≤599): one section ≈ one screen. Folding, not removing. */
(() => {
  const A = window.BridgifyAdaptive; if (!A) return;
  const $ = (s, r = document) => r.querySelector(s);
  const m = A.MQ.mobile.matches;
  if (m) {
    const copy = $('#section-1 .ys-copy');
    A.fold($('#section-1 .ys-copy > p'), 3);
    A.zoomFit($('#section-1 .ys-ticket'), () => Math.max(560, window.BridgifyVH() - (copy ? copy.offsetHeight : 420) - 60 - 28 - 24 - 28));
    A.fold($('#section-2 .ms-head > p:not(.sp-sub)'), 3);
    A.zoomFit($("#section-2 .sc"), 470);
    /* Dec 2026: Through the trip shows the six scenes of the desktop stage (.rc-stage), one at a time, as Hotels
       "part of the stay" does on phones. The numbered pills and the scene are pinned; the page's scroll steps through
       the six moments. The scene itself is switched by otas-recommend.js, which listens for "rc-step". */
    const bar = $('#section-3 .rc-stages'), scr = $('#section-3 .rc-stage');
    if (bar && scr) {
      const stops = [...bar.children].filter(e => e.tagName === 'DIV');
      const P = A.pin([bar, scr], {steps: stops.length, per: .5, className: 'ad-rc-pin', title: document.querySelector('#section-3 h2'), titleGap: 8,
        onStep: i => {
          stops.forEach((d, k) => { d.classList.toggle('ad-on', k === i); d.classList.toggle('ad-past', k < i); });
          bar.dispatchEvent(new CustomEvent('rc-step', {detail: i}));
          const d = stops[i]; bar.scrollTo({left: d.offsetLeft - (bar.clientWidth - d.offsetWidth) / 2, behavior: 'smooth'});
        }});
      if (P) stops.forEach((d, i) => d.addEventListener('click', () => { if (P.wrap.classList.contains('is-on')) P.go(i); }));
      bar.classList.add('ad-stops');
    }
  }
  /* Choose how: the two product cards stack as on the homepage (patterns.js "Product cards as a stack"). */
})();

/* Trip ticket on phones: rises over the hero copy and opens to the screen edges (see otas.css "Trip ticket on phones").
   --ys-open goes 0 → 1 while the ticket's top travels from the bottom of the screen to 45% up it. The copy behind
   steps back (down to 94%, dimmer) by how much of it the ticket covers. The photo labels keep only their word. */
(() => {
  const A = window.BridgifyAdaptive; if (!A) return;
  const t = document.querySelector('#section-1 .ys-ticket'), c = document.querySelector('#section-1 .ys-copy'); if (!t || !c) return;
  document.querySelectorAll('#section-1 .ys-photo > span').forEach(s => {
    if (!s.dataset.full) s.dataset.full = s.textContent;
    const word = s.dataset.full.replace(/[^A-Za-z]+/g, ' ').trim();
    s.textContent = A.MQ.mobile.matches ? word : s.dataset.full;
  });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0;
  const paint = () => {
    raf = 0;
    if (!A.MQ.mobile.matches || reduced.matches) { t.style.removeProperty('--ys-open'); c.style.removeProperty('scale'); c.style.removeProperty('filter'); return; }
    const tr = t.getBoundingClientRect(), cr = c.getBoundingClientRect(), h = innerHeight;
    const open = Math.max(0, Math.min(1, (h - tr.top) / (h * 0.55)));
    t.style.setProperty('--ys-open', open.toFixed(3));
    const cov = Math.max(0, Math.min(1, (cr.bottom - tr.top) / cr.height));
    c.style.setProperty('scale', String(1 - cov * 0.06));
    c.style.setProperty('filter', `brightness(${1 - cov * 0.5})`);
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
  addEventListener('scroll', ask, {passive: true}); addEventListener('resize', ask); A.MQ.mobile.addEventListener('change', ask); ask();
})();

/* Enterprise multi-source on phones: the diagram builds with the scroll (otas.css). p runs 0 -> 1 from the moment the
   diagram's top enters the screen until the section is about to fill it. Wires are drawn with a dash that shortens; otas-supply.js rebuilds them on
   resize, so their length is set again on every frame. */
(() => {
  const A = window.BridgifyAdaptive; if (!A) return;
  const sc = document.querySelector('#section-2 [data-sc]'); if (!sc) return;
  const sec = sc.closest('section');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const seg = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  let raf = 0;
  const paint = () => {
    raf = 0;
    const on = A.MQ.mobile.matches && !reduced.matches;
    sc.classList.toggle('ad-sc-build', on);
    const paths = [...sc.querySelectorAll('.sc-wires path')];
    if (!on) { paths.forEach(p => { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; }); sc.classList.remove('ad-sc-full'); return; }
    /* Owner, 4 Dec 2026: the build is finished just before the section fills the screen (its top 10% of a screen away),
       so the experiences are already there when the reader stops on it instead of fading in afterwards. */
    const r = sc.getBoundingClientRect(), h = innerHeight, rest = r.top - sec.getBoundingClientRect().top + h * 0.1;
    const p = seg(h * 0.98 - r.top, 0, Math.max(h * 0.15, h * 0.98 - rest));
    const w1 = seg(p, 0, .3), hub = seg(p, .25, .4), w2 = seg(p, .4, .55), exp = seg(p, .5, .72), count = seg(p, .72, .88);
    paths.forEach((path, i) => { path.setAttribute('pathLength', '1'); path.style.strokeDasharray = '1 1'; path.style.strokeDashoffset = String(1 - (i === paths.length - 1 ? w2 : w1)); });
    sc.style.setProperty('--sc-hub', hub.toFixed(3)); sc.style.setProperty('--sc-exp', exp.toFixed(3)); sc.style.setProperty('--sc-count', count.toFixed(3));
    sc.classList.toggle('ad-sc-full', p >= .99);
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
  addEventListener('scroll', ask, {passive: true}); addEventListener('resize', ask); A.MQ.mobile.addEventListener('change', ask);
  new MutationObserver(ask).observe(sc.querySelector('.sc-wires'), {childList: true});
  ask();
})();
