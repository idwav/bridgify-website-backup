/* Home on a standard tablet (600-900px): tabs for Why Bridgify (moved by the page's scroll, held on screen) and Products (one part at a time, switching every 6 seconds until touched),
   and Security + FAQ wrapped to share one screen. Outside that width the tab bars are hidden by CSS and the wrapper is taken apart. */
(() => {
  if (window.__htTablet) return; window.__htTablet = true;
  const MQ = matchMedia('(min-width:600px) and (max-width:900px)'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  function tabs(rootSel, itemSel, hostSel, labels, pinned) {
    const root = $(rootSel), items = $$(itemSel, root), host = $(hostSel, root); if (!root || !items.length || !host) return;
    if (host.querySelector('.ht-tabs')) return;  // the tab bar is built only once
    const bar = document.createElement('div'); bar.className = 'ht-tabs'; bar.setAttribute('role', 'tablist');
    let cur = 0, timer = 0, visible = false, touched = false;
    const show = i => { cur = i; items.forEach((e, j) => e.classList.toggle('ht-on', j === i)); $$('button', bar).forEach((b, j) => b.setAttribute('aria-selected', String(j === i))); };
    labels.slice(0, items.length).forEach((t, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = t; b.addEventListener('click', () => { touched = true; clearInterval(timer); if (pin && pin.on()) pin.go(i); else show(i); }); bar.append(b); });
    host.append(bar); show(0);  // last child of the section header: spacing rules count positions, so nothing before it may shift
    /* Scroll-driven, like the desktop and the phone (owner, 4 Dec 2026): the heading, the step row and the open step hold
       on screen, centred under the header, and the page's scroll moves through the steps; after the last one the page
       goes on. A tap on a step scrolls to it. With reduced motion the tabs stay as they were, without the hold. */
    let pin = null;
    const track = pinned && $(pinned[0], root), sticky = pinned && $(pinned[1], root);
    if (track && sticky) {
      const HEAD = 64, PER = .5, n = items.length; let on = false, top = HEAD;
      const set = (e, k, v) => v == null ? e.style.removeProperty(k) : e.style.setProperty(k, v, 'important');
      const lay = () => {
        on = MQ.matches && !reduce;
        if (!on) { set(track, 'height'); set(sticky, 'position'); set(sticky, 'top'); return; }
        const h = sticky.offsetHeight;
        top = Math.round(HEAD + Math.max(8, (innerHeight - HEAD - h) / 2));
        set(sticky, 'position', 'sticky'); set(sticky, 'top', top + 'px'); set(track, 'height', Math.round(h + n * PER * innerHeight) + 'px');
        onScroll();
      };
      const span = () => Math.max(1, track.offsetHeight - sticky.offsetHeight);
      const onScroll = () => {
        if (!on) return;
        const q = Math.min(.9999, Math.max(0, (top - track.getBoundingClientRect().top) / span())), i = Math.floor(q * n);
        if (i !== cur) show(i);
      };
      pin = {on: () => on, go: i => scrollTo({top: track.getBoundingClientRect().top + scrollY - top + span() * (i + .5) / n, behavior: 'smooth'})};
      addEventListener('scroll', onScroll, {passive: true}); addEventListener('resize', lay); addEventListener('load', lay);
      MQ.addEventListener('change', lay);
      if (window.ResizeObserver) new ResizeObserver(lay).observe(sticky);
      lay();
    }
    const tick = () => { if (!touched && MQ.matches && visible && !reduce && !(pin && pin.on())) show((cur + 1) % items.length); };
    timer = setInterval(tick, 6000);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, {threshold: .3}).observe(root);
  }
  function merge() {
    const sec = $('#security'), faq = $('#faq'); if (!sec || !faq) return;
    const wrapped = sec.parentElement.classList.contains('ht-merge');
    if (MQ.matches && !wrapped) { const w = document.createElement('div'); w.className = 'ht-merge'; sec.parentElement.insertBefore(w, sec); w.append(sec, faq); }
    else if (!MQ.matches && wrapped) { sec.parentElement.replaceWith(sec, faq); }
  }
  tabs('#why-bridgify', '.wy-step', '.wy-head', ['Aggregate', 'Normalize', 'Distribute', 'Personalize'], ['.wy-track', '.wy-sticky']);
  tabs('#products', '.pr-card', '.pr-head', ['Experiences API', 'White-Label Marketplace', 'AIyelet']);
  // every Why Bridgify step keeps the text block of the tallest step, so the diagram under it never moves when you switch
  function syncCopy() {
    const why = $('#why-bridgify'); if (!why) return;
    why.style.setProperty('--ht-copy-h', '0px');
    if (!MQ.matches) return;
    const h = Math.max(0, ...$$('.wy-copy', why).map(e => e.getBoundingClientRect().height));
    why.style.setProperty('--ht-copy-h', Math.ceil(h) + 'px');
  }
  syncCopy(); addEventListener('resize', syncCopy); addEventListener('load', syncCopy); document.fonts && document.fonts.ready.then(syncCopy);
  merge(); MQ.addEventListener('change', () => { merge(); syncCopy(); });
})();
