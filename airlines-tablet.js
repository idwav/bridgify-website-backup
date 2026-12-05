/* Airlines on a standard tablet (600-900px): "Offer experiences through your own channels" shows one product at a time (Experiences API / White-Label Marketplace, every 6 s),
   and the passenger-journey steps follow the scroll (held screen). Outside that width the tab bar is hidden by CSS. */
(() => {
  if (window.__atTablet) return; window.__atTablet = true;
  const MQ = matchMedia('(min-width:600px) and (max-width:900px)'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const watch = (root, tick, ms) => { let visible = false, touched = false; const id = setInterval(() => { if (!touched && MQ.matches && visible && !reduce) tick(); }, ms); new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, {threshold: .3}).observe(root); return () => { touched = true; clearInterval(id); }; };
  const xc = $('section.xc'), cards = xc ? $$('.xc-card', xc) : [], head = xc && $('.xc-head', xc);
  if (xc && head && cards.length && !$('.at-tabs', xc)) {
    const bar = document.createElement('div'); bar.className = 'at-tabs'; bar.setAttribute('role', 'tablist'); let cur = 0, stop = () => {};
    const show = i => { cur = i; cards.forEach((e, j) => e.classList.toggle('at-on', j === i)); $$('button', bar).forEach((b, j) => b.setAttribute('aria-selected', String(j === i))); };
    ['Experiences API', 'White-Label Marketplace'].slice(0, cards.length).forEach((t, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = t; b.addEventListener('click', () => { stop(); show(i); }); bar.append(b); });
    head.append(bar); show(0); stop = watch(xc, () => show((cur + 1) % cards.length), 6000);
  }
  const jr = $('#section-3'), steps = jr ? $$('.al-touchpoints > button', jr) : [];
  /* Owner, 4 Dec 2026: on iPad the steps follow the scroll (as on desktop and phone) instead of a timer. The section is
     tall and its content is held on screen (airlines-tablet.css); the scroll position picks the step. */
  if (jr && steps.length) {
    const PIN = matchMedia('(min-width:600px) and (max-width:900px) and (min-height:701px) and (prefers-reduced-motion:no-preference)');
    let cur = -1, raf = 0;
    const set = () => { jr.classList.toggle('at-jp-pin', PIN.matches); jr.style.setProperty('--at-jp-steps', steps.length); };
    const upd = () => { raf = 0; if (!PIN.matches) return; const d = jr.offsetHeight - innerHeight; if (d <= 0) return;
      const p = Math.max(0, Math.min(.999, -jr.getBoundingClientRect().top / d)), i = Math.floor(p * steps.length);
      if (i !== cur) { cur = i; steps[i].click(); } };
    const req = () => { if (!raf) raf = requestAnimationFrame(upd); };
    set(); PIN.addEventListener('change', () => { set(); cur = -1; req(); });
    addEventListener('scroll', req, {passive: true}); addEventListener('resize', req); req();
  }
})();
