/* About · mobile (≤599): the friend's phone design stays (map, hub, mission scenes); this layer only adds the
   site-wide phone rules and folds the long paragraphs (Read more opens them). Folding, not removing (18 Nov 2026). */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches) return;
  const $ = (q, r = document) => r.querySelector(q);
  A.fold($('#hbx .ab-hbx-p'), 3);
})();

/* Owner, 5 Dec 2026: Our mission on phones is a held section like the others. The tag and title stay; under them the
   three steps (01 02 03, our pills, built by about-us-tablet.js), the words of the chosen step and its diagram; the
   page's scroll moves from one step to the next. */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches) return;
  const s = document.querySelector('#story'); if (!s) return;
  const go = () => { const bar = s.querySelector('.ab-tabs'), cap = s.querySelector('.ab-cap'), ms = s.querySelector('.ms'), h2 = s.querySelector('h2');
    if (!bar || !cap || !ms) return false;
    const btns = [...bar.querySelectorAll('button')];
    A.pin([bar, cap, ms], {steps: btns.length, per: .5, className: 'ad-ab-pin', title: h2, onStep: i => btns[i] && btns[i].click()}); return true; };
  if (!go()) addEventListener('load', go);
})();

/* Owner, 5 Dec 2026: the hero works like the other held sections. The tag and title stay; the intro and buttons move
   up with the page and slide out under the title; the globe scene arrives under the title and is held a moment. */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches) return;
  const wm = document.querySelector('#top .wm'), h1 = document.querySelector('#top h1');
  if (wm && h1) A.pin([wm], {steps: 2, per: .35, className: 'ad-wm-pin', title: h1});
})();

/* About hero on phones: the scene comes in last (about-us.css). It waits until the hero copy has come in and the scene
   is on screen, then: the 1M+ line, the map, its pins one by one, Bridgify, the three tiles one by one, the caption. */
(() => {
  const A = window.BridgifyAdaptive; if (!A || !A.MQ.mobile.matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const wm = document.querySelector('#top .wm'); if (!wm) return;
  document.documentElement.classList.add('ad-wm-seq');
  const pins = [...wm.querySelectorAll('.wm-pin')], brands = [...wm.querySelectorAll('.wm-brand')];
  let done = false;
  const play = () => {
    if (done) return; done = true;
    const at = (ms, f) => setTimeout(f, ms);
    at(0, () => wm.classList.add('wm-s1'));
    at(450, () => wm.classList.add('wm-s2'));
    pins.forEach((p, i) => at(750 + i * 120, () => p.classList.add('wm-in')));
    const t3 = 750 + pins.length * 120 + 150;
    at(t3, () => wm.classList.add('wm-s3'));
    at(t3 + 450, () => wm.classList.add('wm-s4'));
    brands.forEach((b, i) => at(t3 + 550 + i * 160, () => b.classList.add('wm-in')));
    at(t3 + 550 + brands.length * 160 + 200, () => wm.classList.add('wm-s5'));
  };
  /* after the hero copy's own entrance (about 1.4s), and once the scene's top is on screen */
  const t0 = performance.now();
  const check = () => {
    if (done) return;
    const r = wm.getBoundingClientRect();
    if (performance.now() - t0 > 1400 && r.top < innerHeight * .9) play();
  };
  addEventListener('scroll', check, {passive: true}); setTimeout(check, 1450);
  setTimeout(() => { if (!done && wm.getBoundingClientRect().top < innerHeight) play(); }, 4000);
})();
