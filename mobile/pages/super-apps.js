/* Super apps · mobile (≤599): one section ≈ one screen. Folding, not removing. */
(() => {
  const A = window.BridgifyAdaptive; if (!A) return;
  const $ = (s, r = document) => r.querySelector(s);
  if (A.MQ.mobile.matches) {
    /* hero intro is open (owner, 5 Dec 2026: no Read more on held sections) */
  }
  /* Choose how: the two product cards stack as on the homepage (patterns.js "Product cards as a stack"). */
})();

/* Round 11 (17 Nov 2026), phones */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches) return;
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  /* Hero, as OTAs, White-Label and Loyalty: the copy stays and steps back; the demo rises over it at its own size,
     then the page goes on. */
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const rise = (copy, demo) => {
    if (!copy || !demo) return;
    for (let a = copy.parentElement; a && a !== document.body; a = a.parentElement) {
      const c = getComputedStyle(a); if (/hidden|auto|scroll/.test(c.overflowX + c.overflowY)) a.style.setProperty('overflow', 'clip', 'important'); }
    let raf = 0;
    const paint = () => { raf = 0;
      if (reduced.matches) { copy.style.removeProperty('scale'); copy.style.removeProperty('filter'); return; }
      const c = copy.getBoundingClientRect(), d = demo.getBoundingClientRect(), cov = Math.max(0, Math.min(1, (c.bottom - d.top) / c.height));
      copy.style.setProperty('scale', String(1 - cov * .06)); copy.style.setProperty('filter', `brightness(${1 - cov * .5})`); };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(paint); }, {passive: true}); paint();
  };

  /* Owner, 5 Dec 2026: the hero works like the other held sections. The tag and title stay; the intro and buttons move
     up with the page and slide out under the title; the phone arrives under the title and is held a moment. */
  { const pv = $('#section-1 .sc-preview'), h1 = $('#section-1 h1');
    /* (6 Dec 2026, owner) now as the OTAs hero: the whole copy stays and steps back, the card rises over it, is caught
       under the header and held a moment (cover). */
    if (pv && h1) A.pin([pv], {steps: 2, per: .35, className: 'ad-sc-pin', cover: true, title: h1}); }
  /* Connect experiences to what users are planning: the three moments are stations. The steps, the words for the
     chosen one and the phone stay on screen; the page's scroll moves from one to the next. */
  const steps = $('#section-3 .up-story-steps'), phone = $('#section-3 .up-story-phone');
  if (steps && phone) {
    const tabs = $$('button', steps), copies = $$('#section-3 .up-story-copy');
    /* Owner, 5 Dec 2026: the tag and title stay above the held block. The three steps sit in one row (no sideways
       scroll), the words for the chosen step keep one height so nothing below them jumps, and the phone is drawn as
       large as the screen leaves. */
    const sec3 = $('#section-3'), h2 = $('#section-3 h2'), tag = $('#section-3 .sc-eyebrow');
    const hh = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ad-header-h')) || 52;
    const size = () => { const head = (h2 ? h2.offsetHeight : 0) + (tag ? tag.offsetHeight + 16 : 0);
      const room = window.BridgifyVH() - hh() - 8 - head - 16 - 24 - (48 + 16 + 132 + 32);
      /* (6 Dec 2026, owner) the scenes are no longer scaled down: they are laid out at phone size (super-apps.css,
         up-real-6dec). The phone is as tall as its scene (BASE), and takes what the screen leaves on top of that. */
      const BASE = 330, h = Math.round(Math.max(BASE, Math.min(room, BASE + 90)));
      sec3.style.setProperty('--up-z', '1'); sec3.style.setProperty('--up-h', h + 'px'); sec3.style.setProperty('--up-x', (h - BASE) + 'px'); };
    size(); addEventListener('resize', size);
    A.pin([steps, ...copies, phone], {steps: tabs.length, per: .5, className: 'ad-up-pin', title: h2, onStep: i => { tabs[i].click();
      /* a step with fewer words (Mobility) leaves a hole above the phone: the phone moves up to the usual 32px under
         the words, and the AIyelet line under the block comes up by the same amount, so they arrive together */
      requestAnimationFrame(() => { const c = copies[i], k = c && c.lastElementChild; if (!k) return;
        const rise = Math.max(0, Math.round(c.getBoundingClientRect().bottom - k.getBoundingClientRect().bottom));
        sec3.style.setProperty('--up-rise', rise + 'px'); if (i === tabs.length - 1) sec3.style.setProperty('--up-foot-rise', rise + 'px'); }); }});
  }
})();
