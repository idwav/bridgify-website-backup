/* Airlines · mobile (≤599): one section ≈ one screen. Folding, not removing. */
(() => {
  const A = window.BridgifyAdaptive; if (!A) return;
  const $ = (s, r = document) => r.querySelector(s);
  if (A.MQ.mobile.matches) {
    A.fold($('#section-1 .aj-intro > p'), 3);
    const j = $('#section-1 .aj-journey'), line = j && j.querySelector(':scope > svg');
    if (line) { line.classList.add('ad-aj-line'); j.after(line); }   // the connector is decoration; it must not count as a card
    A.scroller(j, {card: '86%'});
    /* Round 6: the trip is pinned and the page's scroll carries the reader from one moment to the next
       (flight confirmed → discover → booked), sideways, as on desktop's journey. */
    /* Owner, 4 Dec 2026: the whole hero is the held screen (label, title, intro, buttons and the trip), so it stays one
       full screen while the scroll moves through the three moments; before, only the trip was held and it floated in
       an empty screen. It is held where it already sits (header + 28); if "Read more" makes it taller than the screen
       it slides up under the header as far as needed. */
    /* (6 Dec 2026, owner) Read more must only open the text: the cards stay on the one they were showing. Opening or
       closing it changes where the block is held, which changes the raw scroll progress; `keepAt` remembers what was
       shown and carries the difference, so the cards do not go back to the first. It is cleared once the section
       has left the screen. */
    const S1 = {delta: 0, lock: null, shown: 0}, S2 = {delta: 0, lock: null, shown: 0};
    const keepAt = (S, p, el) => { const w = el.closest('.ad-pin');
      if (w && S.lock == null) { const r = w.getBoundingClientRect(); if (r.top > innerHeight || r.bottom < 0) S.delta = 0; }
      if (S.lock != null) { S.delta = S.lock - p; return S.shown = S.lock; }
      return S.shown = Math.min(1, Math.max(0, p + S.delta)); };
    const hd = $('#section-1 .aj-heading');
    const hh = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ad-header-h')) || 52;
    if (j) A.pin([hd, j, j.nextElementSibling && j.nextElementSibling.classList.contains('ad-dots') ? j.nextElementSibling : null],
      {steps: j.children.length, per: .45, className: 'ad-aj-pin',
       top: () => { const st = j.closest('.ad-pin-stage'); return Math.round(Math.min(hh() + 56, window.BridgifyVH() - (st ? st.offsetHeight : 0) - 8)); },
       onProgress: p => { p = keepAt(S1, p, j); j.scrollLeft = p * (j.scrollWidth - j.clientWidth); }});
    A.fold($('#section-2 .ar-heading > p'), 4);
    A.scroller($('#section-2 .ar-layout'), {card: '90%'});
    /* Owner, 4 Dec 2026: "Earn beyond the flight" looked odd on phones (taller than the screen, two panels of different
       heights, a sideways swipe). Same handling as the hero: the section is one held screen and the scroll moves from
       the trip to the bookings. */
    const ar = $('#section-2 .ar-layout'), arh = $('#section-2 .ar-heading');
    if (ar && arh) A.pin([arh, ar, ar.nextElementSibling && ar.nextElementSibling.classList.contains('ad-dots') ? ar.nextElementSibling : null].filter(Boolean),
      {steps: ar.children.length, per: .9, className: 'ad-ar-pin',
       top: () => { const st = ar.closest('.ad-pin-stage'); return Math.round(Math.min(hh() + 12, window.BridgifyVH() - (st ? st.offsetHeight : 0) - 8)); },
       onProgress: p => { p = keepAt(S2, p, ar); const q = Math.min(1, Math.max(0, (p - .2) / .6)); const e = q * q * (3 - 2 * q);
         if (ar.closest('.ad-pin.is-on')) { /* (6 Dec 2026) not a scroll box while held (its glow was cut): slide until the last card's right edge is on the content line */
           const cur = parseFloat(ar.style.getPropertyValue('--ar-x')) || 0, max = Math.max(0, Math.round(ar.lastElementChild.getBoundingClientRect().right + cur - (innerWidth - 24)));
           ar.scrollLeft = 0; ar.style.setProperty('--ar-x', (e * max) + 'px'); }
         else ar.scrollLeft = e * (ar.scrollWidth - ar.clientWidth); }});   // held on the trip, moves, held on the bookings
    /* (6 Dec 2026, owner) Read more inside these two held blocks opens like everywhere else: the text stays where it
       is and everything under it moves down, and the scroll still plays the block. With the text open the block is
       taller than the screen, so it is held by its bottom edge instead of its top (the top functions above): the page
       scrolls on normally until the block's bottom reaches the screen's, then it holds and the scroll walks through
       it. The moment of opening or closing, the page is moved by the same amount the hold moved, so nothing jumps. */
    [['#section-1 .ad-aj-pin', S1], ['#section-2 .ad-ar-pin', S2]].forEach(([q, S]) => { const w = $(q), st = w && w.querySelector('.ad-pin-stage'), more = st && st.querySelector('.ad-more'); if (!more) return;
      let y0 = 0, raf = 0;
      more.parentElement.addEventListener('click', e => { if (e.target.closest('.ad-more')) { y0 = st.getBoundingClientRect().top; S.lock = S.shown; } }, true);
      more.addEventListener('click', () => { const open = more.getAttribute('aria-expanded') === 'true', t0 = performance.now(); cancelAnimationFrame(raf);
        const keep = () => { const d = st.getBoundingClientRect().top - y0; if (Math.abs(d) > .5 && (open || d < 0)) scrollTo({top: scrollY + d, behavior: 'instant'});
          if (performance.now() - t0 < 900) raf = requestAnimationFrame(keep); else { dispatchEvent(new Event('scroll')); requestAnimationFrame(() => { S.lock = null; }); } };
        keep(); }); });
    A.fold($('#section-3 .al-loyalty > p'), 2);
    /* Round 6: Passenger journey as on desktop: the phone leads and stays on screen; the four touchpoints run above it
       and the page's scroll moves from one to the next, the phone showing each in turn. */
    const tp = $('#section-3 .al-touchpoints'), ph = $('#section-3 .al-phone');
    if (tp && ph) {
      const tabs = [...tp.querySelectorAll('button')];
      /* (6 Dec 2026, owner: nothing cut) short phones (under 760 of visible height) get tighter gaps inside the phone */
      const jsec = $('#section-3'), jshort = () => jsec.classList.toggle('ad-jp-short', window.BridgifyVH() < 760); jshort(); addEventListener('resize', jshort);
      A.pin([tp, ph], {steps: tabs.length, per: .5, className: 'ad-jp-pin', title: document.querySelector('#section-3 h2'), titleGap: -16, onStep: i => {
        tabs[i].click();
        const c = tabs[i]; tp.scrollTo({left: c.offsetLeft - tp.offsetLeft - (tp.clientWidth - c.offsetWidth) / 2, behavior: 'smooth'});
      }});
    }
  }
  /* Choose how: the two product cards stack as on the homepage (patterns.js "Product cards as a stack"). */
})();
