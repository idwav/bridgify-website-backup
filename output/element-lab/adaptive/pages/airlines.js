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
    const hd = $('#section-1 .aj-heading');
    const hh = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ad-header-h')) || 52;
    if (j) A.pin([hd, j, j.nextElementSibling && j.nextElementSibling.classList.contains('ad-dots') ? j.nextElementSibling : null],
      {steps: j.children.length, per: .45, className: 'ad-aj-pin',
       top: () => { const st = j.closest('.ad-pin-stage'); return Math.round(Math.min(hh() + 56, Math.max(hh() + 8, innerHeight - (st ? st.offsetHeight : 0) - 8))); },
       onProgress: p => { if (j.closest('.ad-pin-free')) return; j.scrollLeft = p * (j.scrollWidth - j.clientWidth); }});
    A.fold($('#section-2 .ar-heading > p'), 4);
    A.scroller($('#section-2 .ar-layout'), {card: '90%'});
    /* Owner, 4 Dec 2026: "Earn beyond the flight" looked odd on phones (taller than the screen, two panels of different
       heights, a sideways swipe). Same handling as the hero: the section is one held screen and the scroll moves from
       the trip to the bookings. */
    const ar = $('#section-2 .ar-layout'), arh = $('#section-2 .ar-heading');
    if (ar && arh) A.pin([arh, ar, ar.nextElementSibling && ar.nextElementSibling.classList.contains('ad-dots') ? ar.nextElementSibling : null].filter(Boolean),
      {steps: ar.children.length, per: .9, className: 'ad-ar-pin',
       top: () => { const st = ar.closest('.ad-pin-stage'); return Math.round(Math.min(hh() + 12, Math.max(hh() + 8, innerHeight - (st ? st.offsetHeight : 0) - 8))); },
       onProgress: p => { if (ar.closest('.ad-pin-free')) return; const q = Math.min(1, Math.max(0, (p - .2) / .6)); ar.scrollLeft = q * q * (3 - 2 * q) * (ar.scrollWidth - ar.clientWidth); }});   // held on the trip, moves, held on the bookings
    /* (6 Dec 2026, owner) Read more inside these two held blocks opens like everywhere else: the text stays where it
       is and everything under it moves down. While it is open the block is let go of the hold (the page is moved by
       exactly what was scrolled inside it, so nothing jumps) and scrolls like ordinary content; closing it puts the
       block back in the hold at the same point. */
    ['#section-1 .ad-aj-pin', '#section-2 .ad-ar-pin'].forEach(q => { const w = $(q), st = w && w.querySelector('.ad-pin-stage'), more = st && st.querySelector('.ad-more'); if (!more) return;
      let y0 = 0, p0 = 0; const at = y => scrollTo({top: Math.round(y), behavior: 'instant'});
      more.parentElement.addEventListener('click', e => { if (!e.target.closest('.ad-more')) return; y0 = st.getBoundingClientRect().top;
        if (!w.classList.contains('ad-pin-free')) { const run = Math.max(1, w.offsetHeight - st.offsetHeight); p0 = Math.min(1, Math.max(0, (y0 - w.getBoundingClientRect().top) / run)); } }, true);
      more.addEventListener('click', () => { const open = more.getAttribute('aria-expanded') === 'true';
        if (open) { w.classList.add('ad-pin-free'); at(scrollY + st.getBoundingClientRect().top - y0); }
        else { w.classList.remove('ad-pin-free'); void w.offsetHeight; requestAnimationFrame(() => requestAnimationFrame(() => { const run = Math.max(1, w.offsetHeight - st.offsetHeight); at(w.getBoundingClientRect().top + scrollY - (parseFloat(st.style.top) || 0) + run * p0); })); } }); });
    A.fold($('#section-3 .al-loyalty > p'), 2);
    /* Round 6: Passenger journey as on desktop: the phone leads and stays on screen; the four touchpoints run above it
       and the page's scroll moves from one to the next, the phone showing each in turn. */
    const tp = $('#section-3 .al-touchpoints'), ph = $('#section-3 .al-phone');
    if (tp && ph) {
      const tabs = [...tp.querySelectorAll('button')];
      A.pin([tp, ph], {steps: tabs.length, per: .5, className: 'ad-jp-pin', title: document.querySelector('#section-3 h2'), titleGap: -16, onStep: i => {
        tabs[i].click();
        const c = tabs[i]; tp.scrollTo({left: c.offsetLeft - tp.offsetLeft - (tp.clientWidth - c.offsetWidth) / 2, behavior: 'smooth'});
      }});
    }
  }
  /* Choose how: the two product cards stack as on the homepage (patterns.js "Product cards as a stack"). */
})();
