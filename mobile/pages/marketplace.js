/* White-Label Marketplace · mobile (≤599): one section ≈ one screen. Folding, not removing. */
(() => {
  const A = window.BridgifyAdaptive; if (!A) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* 1 · Hero: copy first; the live store demo takes whatever is left of the first screen. */
  /* Concept · one responsive component: below 1024 the brand settings sit above the store as their own panel,
     and the store keeps its natural size. No zoom. */

  /* Round 2 · the hero lead folds so the store demo gets the rest of the screen. */
  /* Phone hero rise restored as before 4-5 Dec (owner, 6 Dec 2026): the visual rises over the copy and covers the first screen. */
  if (A.MQ.mobile.matches) A.fold($('#section-1 .block-copy > p.lead'), 4);

  /* 2 · Discovery to checkout: intro folds; the four-stage store fits a 420px budget. */
  A.fold($('#section-2 header > p'), 3);
  A.zoomFit($('#section-2 .presentation'), 420);

  /* 3 · Branding: intro folds; the preview fits under the three control rows. */
  A.fold($('#section-3 .wl-heading > p'), 3);
  A.zoomFit($('#section-3 .wl-preview-stage'), 330);

  /* 4 · What runs underneath: intro folds. */
  A.fold($('#section-4 .wo-heading > p'), 3);

  /* 5 · Live in 3 days: lead folds; the days scroll sideways; the store preview fits 360px. */
  A.fold($('#section-5 .launch-heading p.lead'), 3);
  /* The three days are a sequence: they stack as a list on phones (no sideways scroll). */
  A.zoomFit($('#section-5 .launch-store'), 300);

  /* 6 · Build or buy: one side at a time. */
  const bb = $('#build-or-buy');
  if (bb) A.tabs(bb, $$('.bc-card', bb), {when: A.MQ.mobile, before: $('.bc-comparison', bb), label: 'Build or buy', start: 1});
})();

/* Round 7 */
(() => {
  const A = window.BridgifyAdaptive; if (!A) return;
  const $ = (s, r = document) => r.querySelector(s);
  /* Hero: the copy behind the rising store steps back (down to 94%, dimmer) by how much of it is covered. */
  const copy = $('#section-1 .block-copy'), demo = $('#section-1 .market-demo');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (copy && demo) {
    let raf = 0;
    const paint = () => { raf = 0;
      if (!A.MQ.mobile.matches || reduced.matches) { copy.style.removeProperty('scale'); copy.style.removeProperty('filter'); return; }
      const c = copy.getBoundingClientRect(), d = demo.getBoundingClientRect();
      const cov = Math.max(0, Math.min(1, (c.bottom - d.top) / c.height));
      copy.style.setProperty('scale', String(1 - cov * .06)); copy.style.setProperty('filter', `brightness(${1 - cov * .5})`);
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(paint); }, {passive: true}); paint();
  }
  /* Live in 3 days: the timeline overlaps half of the store, whatever the store's height. */
  const store = $('#section-5 .launch-store');
  if (store) { const set = () => document.documentElement.style.setProperty('--ad-store-h', store.offsetHeight + 'px'); set();
    if (window.ResizeObserver) new ResizeObserver(set).observe(store); }
  /* Discovery to checkout: on phones the tour moves on to the next screen after 3.6s instead of 5–6.5s. It presses the
     tour's own next button, so the tour's animation and state stay its own. */
  const tour = $('.market-product-tour'), nav = tour && [...tour.querySelectorAll('.stages button')];
  if (tour && nav && nav.length > 1 && A.MQ.mobile.matches && !reduced.matches) {
    let seen = false, at = performance.now(), cur = -1;
    new IntersectionObserver(es => { seen = es[0].isIntersecting; at = performance.now(); }, {threshold: .3}).observe(tour);
    setInterval(() => {
      const i = nav.findIndex(b => b.getAttribute('aria-pressed') === 'true');
      if (i !== cur) { cur = i; at = performance.now(); }
      if (seen && !document.hidden && performance.now() - at > 3600) { nav[(i + 1) % nav.length].click(); at = performance.now(); }
    }, 200);
  }
})();

/* Round 8: the store in "Live in 3 days" sticks while the timeline passes over it; touch shows the pressed rows. */
(() => {
  const st = document.querySelector('#section-5 .launch-store');
  if (st) for (let a = st.parentElement; a && a !== document.body; a = a.parentElement) {
    const c = getComputedStyle(a); if (/hidden|auto|scroll/.test(c.overflowX + c.overflowY)) a.style.setProperty('overflow', 'clip', 'important');
  }
  document.addEventListener('touchstart', () => {}, {passive: true});
})();

/* Round 19 (17 Nov 2026), phones: Your brand, your markets, your currencies. The settings are not for tapping on a
   phone: they change by themselves while the section is on screen, and the store under them follows, both in view
   at once (the card and the preview fit one screen together). */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches) return;
  const lay = document.querySelector('#section-3 .wl-layout'); if (!lay) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const btn = (g, i) => { const grp = lay.querySelector(`.wl-group[data-group="${g}"]`); return grp && grp.querySelectorAll('button')[i]; };
  const seq = [['mode', 1], ['lang', 1], ['currency', 1], ['mode', 2], ['lang', 2], ['currency', 2], ['mode', 0], ['lang', 0], ['currency', 0]];
  lay.querySelectorAll('.wl-group button').forEach(b => b.setAttribute('tabindex', '-1'));
  let vis = false, k = 0;
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; }, {threshold: .6}).observe(lay);
  setInterval(() => {
    if (!vis || document.hidden || reduced.matches) return;
    const [g, i] = seq[k % seq.length]; k++; const b = btn(g, i); if (b) b.click();
  }, 2200);
})();

/* Owner, 22 Nov 2026 (phones): the store window in "From discovery to checkout" is as tall as its tallest screen, and the
   phone preview's background in "Your brand, your markets" runs the width of the settings card above it. */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches) return;
  const root = document.documentElement;
  const screens = document.querySelector('#section-2 .screens');
  const tourFit = () => {
    if (!screens || !A.MQ.mobile.matches) return;
    let hi = 0;
    screens.querySelectorAll('article.screen').forEach(a => {
      const t = a.getBoundingClientRect().top;
      a.querySelectorAll('*').forEach(e => { const g = getComputedStyle(e); if (g.display === 'none') return;
        const r = e.getBoundingClientRect(); if (r.height) hi = Math.max(hi, r.bottom - t); });
    });
    if (hi) root.style.setProperty('--ad-tour-h', Math.ceil(hi + 20) + 'px');
  };
  const stage = document.querySelector('#section-3 .wl-preview-stage'), card = document.querySelector('#section-3 .wl-controls');
  const stageFit = () => {
    if (!stage || !card || !A.MQ.mobile.matches) return;
    const z = parseFloat(getComputedStyle(stage).zoom) || 1, cs = getComputedStyle(card);
    /* lengths on the zoomed stage are multiplied by its zoom: divide, so it renders at the card's width and radius */
    root.style.setProperty('--ad-stage-w', (card.getBoundingClientRect().width / z).toFixed(1) + 'px');
    root.style.setProperty('--ad-stage-r', (parseFloat(cs.borderTopLeftRadius) / z).toFixed(1) + 'px');
    root.style.setProperty('--ad-stage-mt', (24 / z).toFixed(1) + 'px');
  };
  const fit = () => { tourFit(); stageFit(); };
  fit(); addEventListener('load', () => setTimeout(fit, 300)); addEventListener('resize', fit);
})();

/* (5 Dec 2026, owner) phones: From discovery to checkout is held; the scroll plays Search, Experience, Reviews,
   Checkout (marketplace-journey.js takes the progress). The pill row slides to the current step. */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches || !A.pin) return;
  const sec = document.querySelector('#section-2'), tour = sec && sec.querySelector('.tour'), h2 = sec && sec.querySelector('.tour-title'), nav = tour && tour.querySelector('.stages');
  if (!tour || !h2 || !nav || !window.BridgifyTour) return;
  /* (6 Dec 2026, owner) the title stays on a short phone too and only the running text glides up under it (as on
     OTAs): the window takes the height the screen leaves under the kept tag and title. */
  const screens = tour.querySelector('.screens'), tag = sec.querySelector('.tour-eyebrow, [class*=eyebrow]');
  const hh = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ad-header-h')) || 64;
  /* short phones (under 760 of visible height): the tag gives its place to the window, the store's dots bar is
     dropped and the gaps tighten, so every screen shows whole at real size (no shrinking) */
  const sizeTour = () => { if (!screens) return;
    const short = window.BridgifyVH() < 820; sec.classList.toggle('ad-tour-short', short);
    const tH = h2.offsetHeight, gH = tag && !short ? tag.offsetHeight + 16 : 0, other = tour.offsetHeight - screens.offsetHeight;
    const h = Math.round(Math.max(340, Math.min(520, window.BridgifyVH() - hh() - 8 - gH - tH + 8 - other - 24)));
    screens.style.setProperty('height', h + 'px', 'important'); };
  sizeTour(); addEventListener('load', sizeTour); addEventListener('resize', sizeTour); [400, 1500].forEach(ms => setTimeout(sizeTour, ms));
  /* (6 Dec 2026, owner: "why is there no animation in Search") the search types and its result arrives in the first
     ~2s of a 5.2s step, which on a phone was over in a flick. On the held scroll the typing gets about half the step
     and the result the next part, so they are seen. The other steps keep their times. */
  const slowSearch = p => { if (p >= .25) return p; const f = p * 4, K = [[0, 0], [.08, 350], [.5, 1550], [.66, 2300], [1, 5200]];
    for (let i = 1; i < K.length; i++) if (f <= K[i][0]) { const [f0, t0] = K[i - 1], [f1, t1] = K[i]; return (t0 + (f - f0) / (f1 - f0) * (t1 - t0)) / 5200 / 4; }
    return p; };
  A.pin([tour], {steps: 4, per: .7, className: 'ad-tour-pin', title: h2, titleGap: -8, /* the pills carry their own 20px (rhythm) + 4px stage pad: 16px under the title once the text is gone */ onProgress: p => window.BridgifyTour.drive(slowSearch(p))});
  new MutationObserver(() => { const b = nav.querySelector('[aria-pressed="true"]'); if (b) nav.scrollTo({left: b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2, behavior: 'smooth'}); })
    .observe(nav, {subtree: true, attributes: true, attributeFilter: ['aria-pressed']});
})();

/* (5 Dec 2026, owner) phones: You bring the brand is held at one screen: tag and title stay, the intro slides out
   under the title, and the two lists (You bring, Bridgify runs) sit together under it. */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches || !A.pin) return;
  const sec = document.querySelector('#section-4'), stack = sec && sec.querySelector('.wo-stack'), h2 = sec && sec.querySelector('#commerce-title');
  if (!stack || !h2) return;
  A.pin([stack], {steps: 2, per: .35, className: 'ad-wo-pin', title: h2});
})();

/* (5 Dec 2026, owner) phones: Your brand, your markets is held for a short stretch under its kept tag and title, so
   the settings card and the store are read as one screen. The settings keep changing by themselves. */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches || !A.pin) return;
  const sec = document.querySelector('#section-3'), lay = sec && sec.querySelector('.wl-layout'), h2 = sec && sec.querySelector('.wl-heading h2');
  if (!lay || !h2) return;
  A.pin([lay], {steps: 2, per: .35, className: 'ad-wl-pin', title: h2});
})();

/* (5 Dec 2026, owner) phones: Live in 3 business days is held as one screen under its kept tag and title */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches || !A.pin) return;
  const sec = document.querySelector('#section-5'), ws = sec && sec.querySelector('.launch-workspace'), h2 = sec && sec.querySelector('#launch-title');
  if (!ws || !h2) return;
  A.pin([ws], {steps: 2, per: .35, className: 'ad-launch-pin', title: h2});
})();

/* (5 Dec 2026, owner) phones: Activation and growth is held like the other sections. The tag stays, the 01-04 pills
   sit on top and the page's scroll walks through the four items (marketplace-activation.js opens them). Each item
   shows three lines of its text. Read more opens the full text and its link under the scene, which stays: while it
   is open the block is let go of the hold (the page is moved by exactly what was scrolled inside it, so nothing
   jumps) and scrolls like ordinary content; Read less, or a pill, puts it back at the same item. */
(() => {
  const A = window.BridgifyAdaptive, Act = window.BridgifyAct; if (!A || !A.MQ.mobile.matches || !A.pin || !Act) return;
  const sec = document.querySelector('#marketplace-activation'), nums = sec && sec.querySelector('.act-nums'), body = sec && sec.querySelector('.act-body');
  if (!nums || !body) return;
  const pills = [...nums.children], n = pills.length, PER = .55; let pin = null, st = null, cur = 0;
  const jumpTo = (y, smooth) => scrollTo({top: Math.round(y), behavior: smooth ? 'smooth' : 'instant'});
  const stepY = i => pin.getBoundingClientRect().top + scrollY - (parseFloat(st.style.top) || 0) + Math.round(window.BridgifyVH() * PER) * i;
  const more = document.createElement('button'); more.type = 'button'; more.className = 'ad-more act-more';
  const label = on => { more.setAttribute('aria-expanded', on); more.innerHTML = (on ? 'Read less ' : 'Read more ') + '<span aria-hidden="true">+</span>'; };
  const isOpen = () => sec.classList.contains('act-more-open');
  const set = on => { if (on === isOpen() || !pin) return;
    if (!on) { sec.classList.remove('act-more-open'); label(false); void pin.offsetHeight; jumpTo(stepY(cur)); } };
  /* opening: keep the top of the block where it was */
  const openMore = () => { const y = st.getBoundingClientRect().top; sec.classList.add('act-more-open'); label(true); jumpTo(scrollY + st.getBoundingClientRect().top - y); };
  more.addEventListener('click', () => { if (!pin) return; if (isOpen()) set(false); else openMore(); }); label(false); body.append(more);
  pills.forEach((b, i) => b.addEventListener('click', e => { if (!pin) return; e.stopImmediatePropagation();
    if (isOpen()) { sec.classList.remove('act-more-open'); label(false); void pin.offsetHeight; }
    jumpTo(stepY(i), true); }, true));
  A.pin([nums, body], {steps: n, per: PER, className: 'ad-act-pin', title: sec.querySelector('.ma-eyebrow'), onStep: i => { if (isOpen()) return; cur = i; Act.open(i); }});
  pin = sec.querySelector('.ad-act-pin'); st = pin && pin.querySelector('.ad-pin-stage'); Act.open(0);
  /* (6 Dec 2026, owner: "everything inside the box is cut") the held block fits the visible screen: the scene gives up
     height when the pills, title, three lines and Read more need it (marketplace-activation.js scales the scene to fit
     and centres it), so nothing runs under the bottom of the screen */
  const scene = sec.querySelector('.act-stage');
  const fitScene = () => { if (!st || !scene || isOpen()) return; scene.style.removeProperty('height'); scene.style.removeProperty('aspect-ratio');
    const nat = scene.offsetHeight, rest = st.offsetHeight - nat, hh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ad-header-h')) || 64;
    const h = Math.round(Math.max(240, Math.min(nat, window.BridgifyVH() - hh - 12 - 16 - rest)));
    if (h < nat) { scene.style.setProperty('aspect-ratio', 'auto', 'important'); scene.style.setProperty('height', h + 'px', 'important'); } };
  fitScene(); addEventListener('load', fitScene); addEventListener('resize', fitScene); [300, 1200].forEach(ms => setTimeout(fitScene, ms));
  sec.addEventListener('act:open', () => requestAnimationFrame(fitScene));
})();
