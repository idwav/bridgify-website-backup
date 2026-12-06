/* Hotels · mobile (≤599): one section ≈ one screen. Folding, not removing. */
(() => {
  const A = window.BridgifyAdaptive; if (!A) return;
  const $ = (s, r = document) => r.querySelector(s);
  if (A.MQ.mobile.matches) {
    A.fold($('#section-1 .hm-intro > p'), 3);
    A.fold($('#section-2 .hr-heading > p'), 3);
    A.fold($('#section-2 .hr-footer > p'), 2);
  }
  /* Choose how: the two product cards stack as on the homepage (patterns.js "Product cards as a stack"). */
})();

/* Round 11 (17 Nov 2026), phones */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches) return;
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  /* Hero: the map used to stretch (its drawing was squeezed into the phone's frame); it now keeps its proportions and
     is cropped instead. Round 12: from the first scroll, "Your hotel" and the map rise together, as one block, over
     the heading, which stays and steps back (as on OTAs and White-Label). */
  /* Owner, 4 Dec 2026: the redrawn map is not cropped on phones any more; the whole city is fitted to the stage, so the
     markers sit on their streets and the route follows the roads (see hotels-map-glass.css). */
  const head = $('#section-1 .hm-heading'), lay = $('#section-1 .hm-layout'), stay = $('#section-1 .hm-stay'), map = $('#section-1 .hm-map');
  if (head && lay) {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)'); let raf = 0;
    const paint = () => { raf = 0;
      if (reduced.matches) { head.style.removeProperty('scale'); head.style.removeProperty('filter'); return; }
      const c = head.getBoundingClientRect(), d = lay.getBoundingClientRect(), cov = Math.max(0, Math.min(1, (c.bottom - d.top) / c.height));
      head.style.setProperty('scale', String(1 - cov * .06)); head.style.setProperty('filter', `brightness(${1 - cov * .5})`); };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(paint); }, {passive: true}); paint();
  }
  /* Owner, 5 Dec 2026: the map moves from one experience to the next by itself (the page's own timer), not with the
     scroll. The tag and title stay while the card passes; the card is held only for a moment, then the page goes on. */
  if (lay) {
    const hh = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ad-header-h')) || 52;
    /* (6 Dec 2026, owner) now as the OTAs hero: the whole copy stays and steps back, the card rises over it, is caught
       under the header and held a moment (cover). */
    A.pin([lay], {steps: 2, per: .3, className: 'ad-hm-pin', cover: true, title: document.querySelector('#section-1 h1'), titleGap: -32,
      top: () => { const st = lay.closest('.ad-pin-stage'), h = st ? st.offsetHeight : 0; return Math.round(Math.max(hh() + 8 - 48, hh() + (window.BridgifyVH() - hh() - h - 48) / 2)); }});
  }
  /* Make experiences part of the stay: the three moments are stations. The preview leads and stays on screen; the
     steps run above it as one row, and the page's scroll moves from one to the next. */
  const steps = $('#section-3 .hs-steps'), prev = $('#section-3 .hs-preview');
  if (steps && prev) {
    const tabs = $$('button', steps);
    A.pin([steps, prev], {steps: tabs.length, per: .5, className: 'ad-hs-pin', title: document.querySelector('#section-3 h2'), onStep: i => {
      tabs[i].click();
      steps.scrollTo({left: tabs[i].offsetLeft - steps.offsetLeft - (steps.clientWidth - tabs[i].offsetWidth) / 2, behavior: 'smooth'});
    }});
  }
})();

/* Owner, 22 Nov 2026 (phones): Make experiences part of the stay. Each preview (the pre-arrival email, check-in, the app)
   fits the held stage whole instead of being cut at its bottom: a preview taller than the stage is scaled down from its
   top edge, centred. */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches) return;
  const pv = document.querySelector('#section-3 .hs-preview'); if (!pv) return;
  const panels = [...pv.querySelectorAll('.hs-panel')];
  const fit = () => {
    const room = pv.clientHeight - 2;
    panels.forEach(p => {
      p.style.removeProperty('scale'); p.style.removeProperty('transform-origin');
      const h = p.offsetHeight; if (!h || !room) return;
      const k = Math.min(1, room / h);
      if (k < 1) { p.style.setProperty('scale', k.toFixed(3), 'important'); p.style.setProperty('transform-origin', '50% 0', 'important'); }
    });
  };
  fit(); addEventListener('resize', fit); addEventListener('load', () => setTimeout(fit, 300));
  if (window.ResizeObserver) { const ro = new ResizeObserver(() => requestAnimationFrame(fit)); ro.observe(pv); panels.forEach(p => ro.observe(p)); }
})();
