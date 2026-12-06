/* Loyalty and finance · mobile (≤599): one section ≈ one screen. Folding, not removing. */
(() => {
  const A = window.BridgifyAdaptive; if (!A) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  if (A.MQ.mobile.matches) {
    A.fold($('#section-1 .lf-heading > div > p'), 3);
    A.scroller($('#section-2 .lp-demo'), {card: '88%'});
    $$('#section-3 .lu-explanation p').forEach(p => A.fold(p, 3));
    A.fold($('#we-started-here > header > p'), 3);
  }
  /* Choose how: the two product cards stack as on the homepage (patterns.js "Product cards as a stack"). */
})();

/* Round 11 (17 Nov 2026), phones */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches) return;
  const $ = (q, r = document) => r.querySelector(q);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clip = el => { for (let a = el && el.parentElement; a && a !== document.body; a = a.parentElement) {
    const c = getComputedStyle(a); if (/hidden|auto|scroll/.test(c.overflowX + c.overflowY)) a.style.setProperty('overflow', 'clip', 'important'); } };
  /* Hero, as OTAs and White-Label: the copy stays and steps back; the rewards demo rises over it, then the page goes on. */
  const copy = $('#section-1 .lf-heading'), demo = $('#section-1 .lr-demo');
  if (copy && demo) {
    clip(copy); let raf = 0;
    const paint = () => { raf = 0;
      if (reduced.matches) { copy.style.removeProperty('scale'); copy.style.removeProperty('filter'); return; }
      const c = copy.getBoundingClientRect(), d = demo.getBoundingClientRect(), cov = Math.max(0, Math.min(1, (c.bottom - d.top) / c.height));
      copy.style.setProperty('scale', String(1 - cov * .06)); copy.style.setProperty('filter', `brightness(${1 - cov * .5})`); };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(paint); }, {passive: true}); paint();
  }
  /* The redemption problem: points leave the ledger and become a reward. The two cards are a sequence, so the page's
     scroll carries the reader from one to the other (pinned), instead of a sideways swipe. */
  const lp = $('#section-2 .lp-demo');
  if (lp) {
    /* Owner, 5 Dec 2026: the tag and title stay; the two paragraphs move up and slide out under the title; the demo is
       held under it and the scroll carries the ledger card to the reward card. Points redeemed / Outstanding points
       sit inside the ledger card, as on iPad and desktop. The cards take the height the screen leaves. */
    const sec = lp.closest('section'), h2 = $('#section-2 h2'), tag = $('#section-2 .eyebrow');
    const res = $('#section-2 .lp-result'), bal = $('#section-2 .lp-ledger [data-balance]');
    if (res && bal && res.parentElement !== bal.parentElement) bal.after(res);
    const dots = lp.nextElementSibling && lp.nextElementSibling.classList.contains('ad-dots') ? lp.nextElementSibling : null;
    const hh = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ad-header-h')) || 52;
    /* (owner, 6 Dec 2026) on short screens (visible height under ~710px) the card was given less height than its own
       content, so the slider was squeezed onto "Outstanding points". The card never goes below what the ledger needs. */
    const ledger = $('#section-2 .lp-ledger');
    const need = () => { if (!ledger) return 300; const was = ledger.style.getPropertyValue('height');
      ledger.style.setProperty('height', 'auto', 'important'); const n = Math.ceil(ledger.getBoundingClientRect().height);
      if (was) ledger.style.setProperty('height', was); else ledger.style.removeProperty('height'); return n; };
    const size = () => { const head = (h2 ? h2.offsetHeight : 0) + (tag ? tag.offsetHeight + 16 : 0);
      sec.style.setProperty('--lp-h', Math.round(Math.max(300, need(), Math.min(580, window.BridgifyVH() - hh() - 8 - head - 16 - 38 - 52))) + 'px'); };
    size(); addEventListener('resize', size); if (document.fonts) document.fonts.ready.then(size);
    const sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    A.pin([lp, dots], {steps: 2, per: .7, className: 'ad-lp-pin', title: h2,
      onProgress: p => { lp.scrollLeft = sm((p - .15) / .7) * (lp.scrollWidth - lp.clientWidth); }});
    size(); requestAnimationFrame(size);
  }
})();

/* Round 20 (17 Nov 2026), phones */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches) return;
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  /* Hero: as the rewards card arrives, the points fill. The balance counts up to 84,000 and the "pay with points"
     slider runs from cash to points (the page's own slider, so "12,000 pts" and "72,000 pts left" follow it). */
  const demo = $('#section-1 .lr-demo'), bal = $('#section-1 .lr-balance strong'), share = $('#lr-share');
  if (demo && bal && share && !reduced.matches) {
    const txt = [...bal.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.data));
    const target = txt ? parseInt(txt.data.replace(/\D/g, ''), 10) : 0, end = +share.value || 100;
    const set = k => {
      if (txt) txt.data = (Math.round(target * k / 100) * 100).toLocaleString('en-US') + ' ';
      share.value = String(Math.round(end * Math.max(0, (k - .25) / .75) / 5) * 5); share.dispatchEvent(new Event('input', {bubbles: true}));
    };
    set(0); let done = false;
    const go = () => { if (done) return; const r = demo.getBoundingClientRect(); if (r.top > innerHeight * .7) return; done = true;
      const t0 = performance.now(), D = 1600, ease = x => 1 - Math.pow(1 - x, 3);
      const f = now => { const k = Math.min(1, (now - t0) / D); set(ease(k)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    addEventListener('scroll', go, {passive: true}); setTimeout(go, 600);
  }

  /* Experiences for cardholders: the three choices sit together, the preview directly under them (so a tap shows
     the preview change on the same screen), and the chosen case's explanation follows the preview. */
  const panels = $('#section-3 .lu-panels'), choices = $$('#section-3 .lu-choice');
  if (panels && choices.length) {
    const box = document.createElement('div'); box.className = 'ad-lu-exp'; panels.after(box);
    // the page's own tab script looks for an explanation inside each choice: an empty stand-in stays there
    const exps = choices.map(c => { const e = $('.lu-explanation', c); if (e) { const k = document.createElement('div'); k.className = 'lu-explanation ad-stand-in'; k.hidden = true; e.before(k); box.append(e); } return e; });
    const sync = () => choices.forEach((c, i) => exps[i] && exps[i].classList.toggle('ad-on', c.classList.contains('is-active')));
    sync(); choices.forEach(c => new MutationObserver(sync).observe(c, {attributes: true, attributeFilter: ['class']}));
  }
  /* Banks are building travel brands (owner, 5 Dec 2026): on phones the three cases (travel sites, apps, cards) were
     one long column. The tag and title stay, the intro moves up and slides out under the title, and the three cases
     are three separate cards at full size: the scroll brings each one up over the one before (the earlier card's edge
     stays visible above it). Each card plays its own short story as it arrives. The closing strip follows the hold. */
  const msSec = $('#market-signal'), msBox = $('#market-signal .lm4-cols'), msCols = $$('#market-signal .lm4-col'), msStage = $('#market-signal .lm4-stage');
  if (msSec && msBox && msStage && msCols.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const h2 = $('#market-signal h2'), n = msCols.length;
    const hh = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ad-header-h')) || 52;
    /* the cards are drawn as large as the screen leaves under the tag and title (full size on a tall phone) */
    const size = () => msSec.style.setProperty('--ms-z', Math.max(.7, Math.min(1, (window.BridgifyVH() - hh() - 8 - (h2 ? h2.offsetHeight + 35 : 0) - 16 - 24 - 30) / 520)).toFixed(3));
    size(); addEventListener('resize', size);
    const sm = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
    let cur = -1, tm = [], seen = false;
    /* the page's own script tells one 9s story across the three; here each card tells its part when it is the one on top */
    const story = i => { const S = window.__lm4; if (!S) return; tm.forEach(clearTimeout); tm = []; const at = (ms, f) => tm.push(setTimeout(f, ms)); S.aim();
      if (i === 0) { S.reset(''); at(300, () => S.set('site-move')); at(1000, () => S.set('site-click')); at(1150, () => S.set('site-done')); }
      if (i === 1) { S.reset('site-move site-done'); at(300, () => S.set('app-tap')); at(550, () => S.set('app-done')); }
      if (i === 2) { S.reset('site-move site-done app-done'); at(450, () => S.set('card-toast')); at(850, () => { S.set('card-pay'); S.count(84000, 72000, 900); }); } };
    const place = p => { let on = 0; msCols.forEach((c, i) => {
        const t = i ? sm((p * n - (i - .55)) / .5) : 1, h = c.offsetHeight + 80;
        c.style.setProperty('transform', `translate3d(0,${Math.round(i * 14 + (1 - t) * h)}px,0)`, 'important');
        c.classList.toggle('ad-ms-in', t > .02); if (t > .55) on = i; });
      if (on !== cur) { cur = on; if (seen) story(on); } };
    msStage.dataset.manual = '1';
    place(0);
    A.pin([msBox], {steps: n, per: .55, className: 'ad-ms-pin', title: h2, onProgress: place});
    new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was) story(Math.max(0, cur)); }, {threshold: .4}).observe(msBox);
  }
})();
