/* Developers · mobile (≤599): one section ≈ one screen. Folding, not removing (18 Nov 2026). */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches) return;
  const $ = (q, r = document) => r.querySelector(q);
  /* What good looks like: the long paragraph folds to three lines (Read more opens it). */
  /* The two moments (Search, Checkout) are two plain blocks, one above the other (the user's choice, 18 Nov 2026). */
})();

/* Hero on phones: as the reader scrolls, the code window rises over the hero copy (which stays and steps back, as on
   OTAs) and opens to the screen edges; then the page goes on. --dv-open goes 0 → 1 while the window's top travels
   from the bottom of the screen to 45% up it. With reduced motion the window simply sits full width. */
(() => {
  const A = window.BridgifyAdaptive; if (!A) return;
  return; /* (5 Dec 2026, owner) switched off: the code window stays inside the page margins and the page simply goes on */
  const v = document.querySelector('#section-1 .ahc-visual'), c = document.querySelector('#section-1 .dev-code-copy'); if (!v || !c) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0;
  const paint = () => {
    raf = 0;
    if (!A.MQ.mobile.matches || reduced.matches) { v.style.removeProperty('--dv-open'); c.style.removeProperty('scale'); c.style.removeProperty('filter'); return; }
    const vr = v.getBoundingClientRect(), cr = c.getBoundingClientRect(), h = innerHeight;
    v.style.setProperty('--dv-open', Math.max(0, Math.min(1, (h - vr.top) / (h * 0.55))).toFixed(3));
    const cov = Math.max(0, Math.min(1, (cr.bottom - vr.top) / cr.height));
    c.style.setProperty('scale', String(1 - cov * 0.06));
    c.style.setProperty('filter', `brightness(${1 - cov * 0.5})`);
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
  addEventListener('scroll', ask, {passive: true}); addEventListener('resize', ask); A.MQ.mobile.addEventListener('change', ask); ask();
})();

/* (5 Dec 2026, owner) phones: What good looks like is held in one screen. Three open pills, the screen, and one line
   under it; the page's scroll (or a tap on a pill) picks the part, and the screen repeats that part's steps. */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches || !A.pin) return;
  const root = document.querySelector('#performance.dp6'), grid = root && root.querySelector('.dp6-grid'); if (!grid) return;
  const boxes = [...root.querySelectorAll('.dp6-box')]; if (!boxes.length) return;
  const bar = document.createElement('div'); bar.className = 'dp6m-steps'; bar.setAttribute('role', 'tablist');
  const btns = boxes.map((b, i) => { const t = document.createElement('button'); t.type = 'button'; t.setAttribute('role', 'tab');
    const n = document.createElement('i'); n.textContent = '0' + (i + 1); t.append(n, (b.querySelector('.dp6-group') || b).textContent.trim()); bar.append(t); return t; });
  grid.prepend(bar);
  let cur = -1;
  const show = i => { if (i === cur) return; cur = i; root.dataset.lockBox = i;
    boxes.forEach((b, k) => b.classList.toggle('is-cur', k === i));
    btns.forEach((b, k) => { b.classList.toggle('is-on', k === i); b.setAttribute('aria-selected', k === i); });
    root.dispatchEvent(new CustomEvent('dp6:box', {detail: i})); };
  btns.forEach((b, i) => b.addEventListener('click', () => show(i)));
  show(0);
  A.pin([grid], {steps: boxes.length, per: .7, className: 'ad-dp-pin', title: root.querySelector('.dev-heading h2'), onStep: show});
})();
