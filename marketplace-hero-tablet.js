/* Marketplace hero on an iPad held upright (owner, 5 Dec 2026): it scrolls like the held sections on phones. The tag
   and the title stay under the header; the sub-title, intro and buttons go on moving with the page and slide out
   under the title's line (soft mask); the store arrives under the title and is held for a moment; then title and
   store leave together. The pieces are carried with `translate`; the section is made taller by the hold. */
(() => {
  const mq = matchMedia('(min-width:600px) and (max-width:900px) and (min-height:701px)'), red = matchMedia('(prefers-reduced-motion: reduce)');
  const sec = document.querySelector('#section-1.page-hero'), copy = sec && sec.querySelector('.block-copy'), demo = sec && sec.querySelector('.market-demo');
  const h1 = copy && copy.querySelector('h1'); if (!h1 || !demo) return;
  const tag = [...copy.children].find(x => x !== h1 && h1.compareDocumentPosition(x) & 2), rest = [...copy.children].filter(x => x !== tag && x !== h1);
  let cT = 0, cS = 0, raf = 0, k = 0;
  const unmask = x => { x.style.removeProperty('mask-image'); x.style.removeProperty('-webkit-mask-image'); x.style.visibility = ''; x.style.pointerEvents = ''; };
  const off = () => { [tag, h1, demo].forEach(x => { if (x) x.style.translate = ''; }); rest.forEach(unmask); sec.style.removeProperty('padding-bottom'); sec.__hold = 0; cT = cS = 0; };
  const paint = () => { raf = 0;
    if (!mq.matches || red.matches) { off(); return; }
    if (!k) { const a = demo.getBoundingClientRect().top - cS; demo.style.translate = '0 100px'; k = (demo.getBoundingClientRect().top - a) / 100 || 1; demo.style.translate = `0 ${cS / k}px`; }
    const base = 64 + 16, gap = 24, hold = Math.round(innerHeight * .35), first = tag || h1;
    if (sec.__hold !== hold) { sec.style.removeProperty('padding-bottom'); const pb = parseFloat(getComputedStyle(sec).paddingBottom) || 0; sec.__hold = hold; sec.style.setProperty('padding-bottom', (pb + hold) + 'px', 'important'); }
    const tTop = first.getBoundingClientRect().top - cT, headH = h1.getBoundingClientRect().bottom - cT - tTop, sTop = demo.getBoundingClientRect().top - cS;
    const D = Math.max(0, sTop - tTop - headH - gap);
    cT = Math.max(0, Math.min(D + hold, base - tTop)); cS = Math.max(0, Math.min(hold, base + headH + gap - sTop));
    [tag, h1].forEach(x => { if (x) { x.style.translate = `0 ${cT}px`; x.style.position = 'relative'; x.style.zIndex = '2'; } });
    demo.style.translate = `0 ${cS / k}px`;
    const line = tTop + cT + headH + 6;
    rest.forEach(x => { const q = x.getBoundingClientRect(), y = line - q.top;
      if (y <= -28) { unmask(x); return; }
      if (y >= q.height) { x.style.visibility = 'hidden'; return; }
      const m = `linear-gradient(to bottom,transparent ${Math.round(y)}px,#000 ${Math.round(y) + 28}px)`;
      x.style.visibility = ''; x.style.pointerEvents = y > 0 ? 'none' : ''; x.style.setProperty('-webkit-mask-image', m); x.style.setProperty('mask-image', m); });
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };
  addEventListener('scroll', ask, {passive: true}); addEventListener('resize', () => { k = 0; ask(); }); addEventListener('load', ask); paint();
})();
