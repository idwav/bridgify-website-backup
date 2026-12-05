/* API · Keep the customer experience in your product (#customer-experience).
   Auto-plays one booking inside the partner's app; the Bridgify base logs each call. Brand changes every loop.
   Ported from output/element-lab/cj.js (approved 14 Nov 2026). Illustrative data, made-up brands. */
(() => {
  const root = document.querySelector('#customer-experience [data-cj]'); if (!root) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
  const BRANDS = ['YourAir', 'YourBank', 'YourApp'];
  const CALLS = [[.7, 1.9, 'search'], [4.5, 5.7, 'availability'], [7.9, 9.1, 'book']];
  const STEPS = [3.6, 6.2, 8.6], DUR = 13;
  const port = $('.cj-port'), call = $('.cj-call'), steps = $$('.cj-steps li'), logs = $$('.cj-log li');
  const pick = $('.cj-row'), slot = $$('.cj-slots span')[1];
  let t = reduce ? DUR : 0, raf = 0, last = 0, playing = !reduce, visible = false, brand = -1, active = null, step = 0;

  const setBrand = i => {
    brand = i % BRANDS.length; root.dataset.brand = brand;
    $$('[data-brand-name]').forEach(el => { el.textContent = BRANDS[brand]; });
  };
  const apply = () => {
    $$('[data-at]').forEach(p => p.classList.toggle('is-on', t >= +p.dataset.at && !(p.dataset.off && t >= +p.dataset.off)));
    const s = 1 + STEPS.filter(x => t >= x).length;
    if (s !== step) {
      step = s; root.dataset.step = s;
      steps.forEach((li, i) => { li.classList.toggle('is-done', i + 1 < s); li.classList.toggle('is-now', i + 1 === s); });
    }
    const c = CALLS.findIndex(([a, b]) => t >= a && t < b);
    if (c !== active) {
      active = c;
      port.classList.toggle('is-up', c >= 0 && !reduce);
      if (c >= 0) call.textContent = `Bridgify API · ${CALLS[c][2]}`;
    }
    logs.forEach((li, i) => { li.classList.toggle('is-now', i === c); li.classList.toggle('is-done', t >= CALLS[i][1]); });
    pick.classList.toggle('is-pick', t >= 2.9 && s === 1);
    slot.classList.toggle('is-on', t >= 5.1);
  };
  const snap = () => { root.classList.add('cj-snap'); apply(); void root.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('cj-snap'))); };
  const pinMQ = matchMedia('(min-width:600px) and (min-height:640px) and (prefers-reduced-motion: no-preference)') /* 5 Dec 2026, owner: iPad upright is held and scroll-played too */, sec = root.closest('section');
  const pinned = () => pinMQ.matches && !reduce;
  let ext = false; /* driven from outside (the phone layer's scroll hold) */
  const live = () => playing && visible && !reduce && !document.hidden && !pinned() && !ext;
  const frame = now => {
    raf = 0; if (!live()) return;
    t += Math.min((now - last) / 1000, .1); last = now;
    if (t >= DUR) { t = 0; setBrand(brand + 1); snap(); }
    apply(); raf = requestAnimationFrame(frame);
  };
  const sync = () => {
    root.classList.toggle('is-paused', !live() && !reduce && !pinned());
    if (live() && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  };


  new IntersectionObserver(es => { visible = es[0].isIntersecting; sync(); }, {threshold: .2}).observe(root);
  document.addEventListener('visibilitychange', sync);
  setBrand(0); apply();
  // Pinned: scrolling drives the timeline (t). The stage is centred in the visible area under the site header, with equal room above and below.
  const headerH = () => 64; // the site header is 64px tall once the page is scrolled (88px at the very top)
  const GAP = 64;
  const padFor = () => headerH() + Math.max(GAP, (innerHeight - headerH() - root.offsetHeight) / 2);
  const place = () => {
    if (pinned()) { const pad = padFor(), below = pad - headerH(); root.style.top = pad + 'px'; sec.style.setProperty('padding-top', below + 'px', 'important'); sec.style.setProperty('padding-bottom', below + 'px', 'important'); }
    else { root.style.top = ''; sec.style.removeProperty('padding-top'); sec.style.removeProperty('padding-bottom'); }
  };
  let maxP = 0;
  const onScroll = () => {
    if (!pinned()) return;
    const r = sec.getBoundingClientRect(), below = padFor() - headerH(), range = sec.offsetHeight - innerHeight + headerH() - below; if (range <= 0) return;
    const p = Math.min(.999, Math.max(0, (-r.top + headerH() - 0) / range));
    // the brand changes on every pass (as in the self-playing loop): when the story is scrolled back to its start after being played
    if (p > .9) maxP = 1; if (p < .12 && maxP) { maxP = 0; setBrand(brand + 1); snap(); }
    const nt = p * DUR; if (Math.abs(nt - t) > .001) { t = nt; apply(); }
  };
  /* (5 Dec 2026) phones: the held section passes its scroll progress (0-1) here; same rules as the pinned desktop story */
  let extMax = 0;
  window.BridgifyCJ = {drive(p) { if (reduce) return; if (!ext) { ext = true; cancelAnimationFrame(raf); raf = 0; root.classList.remove('is-paused'); }
    p = Math.min(.999, Math.max(0, p)); if (p > .9) extMax = 1; if (p < .05 && extMax) { extMax = 0; setBrand(brand + 1); snap(); }
    const nt = p * DUR; if (Math.abs(nt - t) > .001) { t = nt; apply(); } }};
  addEventListener('scroll', onScroll, {passive: true});
  addEventListener('resize', () => { place(); onScroll(); sync(); });
  pinMQ.addEventListener('change', () => { place(); onScroll(); sync(); });
  place(); onScroll(); sync();
})();
