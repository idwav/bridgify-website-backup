/* Super apps on a standard tablet (600-900px): the three numbered steps of "Connect experiences to what users are planning" follow the scroll.
   Outside that width nothing changes. */
(() => {
  if (window.__saTablet) return; window.__saTablet = true;
  const MQ = matchMedia('(min-width:600px) and (max-width:900px)'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sec = document.querySelector('#section-3'), steps = sec ? [...sec.querySelectorAll('.up-story-steps > *')] : [];
  if (!sec || steps.length < 2) return;
  /* Owner, 5 Dec 2026: on iPad the three steps follow the scroll (as on desktop and phone) instead of a 5 s timer. The
     section is tall and its content is held on screen (super-apps-tablet.css); the scroll position picks the step, and
     pressing a step scrolls to it. Short or reduced-motion screens keep the plain tabs. */
  const PIN = matchMedia('(min-width:600px) and (max-width:900px) and (min-height:701px) and (prefers-reduced-motion:no-preference)');
  let cur = -1, raf = 0, auto = false;
  const set = () => { sec.classList.toggle('sa-st-pin', PIN.matches); sec.style.setProperty('--sa-st-steps', steps.length); };
  const upd = () => { raf = 0; if (!PIN.matches) return; const d = sec.offsetHeight - innerHeight; if (d <= 0) return;
    const p = Math.max(0, Math.min(.999, -sec.getBoundingClientRect().top / d)), i = Math.floor(p * steps.length);
    if (i !== cur) { cur = i; auto = true; steps[i].click(); auto = false; } };
  const req = () => { if (!raf) raf = requestAnimationFrame(upd); };
  steps.forEach((b, i) => b.addEventListener('click', () => { if (auto || !PIN.matches) return; const d = sec.offsetHeight - innerHeight;
    scrollTo({top: scrollY + sec.getBoundingClientRect().top + d * (i + .5) / steps.length, behavior: 'smooth'}); }));
  set(); PIN.addEventListener('change', () => { set(); cur = -1; req(); });
  addEventListener('scroll', req, {passive: true}); addEventListener('resize', req); req();
})();
