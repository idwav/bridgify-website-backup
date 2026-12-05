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

/* (5 Dec 2026, owner) the hero is not held on phones: it scrolls with the page. */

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
    /* (5 Dec 2026, owner) quick: the whole scene is in within about a second */
    at(0, () => wm.classList.add('wm-s1', 'wm-s2'));
    pins.forEach((p, i) => at(80 + i * 50, () => p.classList.add('wm-in')));
    at(200, () => wm.classList.add('wm-s3'));
    at(380, () => wm.classList.add('wm-s4'));
    brands.forEach((b, i) => at(420 + i * 70, () => b.classList.add('wm-in')));
    at(420 + brands.length * 70 + 80, () => wm.classList.add('wm-s5'));
  };
  /* starts right after the page shows, wherever the scene is */
  setTimeout(play, 250);
})();
