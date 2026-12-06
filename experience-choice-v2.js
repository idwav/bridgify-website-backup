// Shared "Choose your path" section: plays the API request, then shows the result in the partner's app,
// and cycles the brand colour of the White-Label store. Starts when the section scrolls into view.
(() => {
  const root = document.querySelector('.xc');
  if (!root) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lines = [...root.querySelectorAll('.xc-code pre>span, .pr-code pre>span')];
  const app = root.querySelector('.xc-app');
  const link = root.querySelector('.xc-link');
  const store = root.querySelector('.xc-store, .pr-store');
  const swatches = [...root.querySelectorAll('.xc-swatches i, .pr-swatches i')];
  let timers = [], cycle = 0, played = false;

  const showAll = () => { lines.forEach((l) => l.classList.add('is-on')); app && app.classList.add('is-on'); };
  function play() {
    if (played) return;
    played = true;
    lines.forEach((l, i) => timers.push(setTimeout(() => l.classList.add('is-on'), 250 + i * 260)));
    const done = 250 + lines.length * 260;
    if (link) timers.push(setTimeout(() => link.classList.add('is-run'), done));
    if (app) timers.push(setTimeout(() => app.classList.add('is-on'), done + 700));
  }
  let s = 0;
  const setBrand = (i) => {
    if (!store || !swatches[i]) return;
    swatches.forEach((w, j) => w.classList.toggle('is-on', j === i));
    store.style.setProperty('--brand', swatches[i].style.background);
  };
  const startCycle = () => { if (!cycle) cycle = setInterval(() => { s = (s + 1) % swatches.length; setBrand(s); }, 2400); };
  const stopCycle = () => { clearInterval(cycle); cycle = 0; };

  if (reduced) { showAll(); return; }
  if (!('IntersectionObserver' in window)) { showAll(); startCycle(); return; }
  new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { play(); startCycle(); } else stopCycle();
  }), { threshold: 0.25 }).observe(root);
})();

/* Tablets (600-900), owner 4 Dec 2026: the two product cards pile up as on phones. The first card stops in the middle
   of the screen (--xc-top), the second 16px lower, and the covered card steps back. Phones do this in mobile/patterns.js. */
(() => {
  const grid = document.querySelector('.xc .xc-grid'); if (!grid) return;
  const mq = matchMedia('(min-width:600px) and (max-width:900px)'), reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const cards = [...grid.children], head = grid.parentElement.querySelector('.xc-head'); let raf = 0, clipped = false, lastTop = 0;
  const place = () => {
    if (!mq.matches) { if (head) { head.style.removeProperty('--xc-top'); head.style.removeProperty('translate'); } cards.forEach(c => { c.style.removeProperty('--xc-top'); c.style.removeProperty('scale'); c.style.removeProperty('filter'); }); return; }
    if (!clipped) { clipped = true;
      for (let a = grid.parentElement; a && a !== document.body; a = a.parentElement) { const c = getComputedStyle(a); if (/hidden|auto|scroll/.test(c.overflowX + c.overflowY)) a.style.setProperty('overflow', 'clip', 'important'); } }
    /* the label and title stay with the pile: title and first card are held together in the middle of the screen */
    const all = head ? [head, ...cards] : cards;
    all.forEach(c => c.style.setProperty('position', 'static', 'important'));
    const hr = head ? head.getBoundingClientRect() : null, c0 = cards[0].getBoundingClientRect();
    const lead = hr ? c0.top - hr.top : 0, T = Math.max(64 + 24, Math.round((innerHeight - lead - c0.height) / 2));
    all.forEach(c => c.style.removeProperty('position'));
    if (head) head.style.setProperty('--xc-top', T + 'px');
    cards.forEach((c, i) => { const t = T + lead + i * 16; c.style.setProperty('--xc-top', t + 'px'); if (i === cards.length - 1) lastTop = t; });
  };
  const paint = () => { raf = 0; if (!mq.matches) return;
    cards.forEach((c, i) => { const n = cards[i + 1];
      if (reduced.matches || !n) { c.style.removeProperty('scale'); c.style.removeProperty('filter'); return; }
      const r = c.getBoundingClientRect(), q = n.getBoundingClientRect(), p = Math.max(0, Math.min(1, (r.bottom - q.top) / r.height));
      c.style.setProperty('scale', String(1 - p * .06)); c.style.setProperty('filter', `brightness(${1 - p * .45})`); });
    if (head) { const d = cards[cards.length - 1].getBoundingClientRect().top - lastTop;   // the last card is carried away: the title goes with it
      if (d < -0.5) head.style.setProperty('translate', `0 ${d.toFixed(1)}px`); else head.style.removeProperty('translate'); }
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(paint); }, {passive: true});
  addEventListener('resize', () => { place(); paint(); }); mq.addEventListener('change', () => { place(); paint(); });
  addEventListener('load', () => { place(); paint(); }); place(); paint();
})();
