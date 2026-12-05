(() => {
  const root = document.querySelector('.day-demo');
  if (!root) return;
  const select = root.querySelector('.day-select');
  const stops = [...root.querySelectorAll('.day-stop')];
  const progress = root.querySelector('.day-progress');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let timers = [], visible = false, drawn = 0; /* drawn: how many wires are drawn (desktop) */
  const wireState = () => root.querySelectorAll('.day-branches [data-w]').forEach(e => e.classList.toggle('is-on', +e.dataset.w < drawn));
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  function reset() {
    clear();
    root.classList.remove('is-selected'); drawn = 0; wireState();
    stops.forEach(s => { s.classList.add('is-waiting'); s.classList.remove('is-active'); });
    select.setAttribute('aria-expanded', 'false');
    select.innerHTML = 'Choose Louvre Museum <span>→</span>';
    progress.textContent = 'Choose your starting suggestion to build your day.';
  }
  function reveal() {
    root.classList.add('is-selected');
    select.setAttribute('aria-expanded', 'true');
    select.innerHTML = 'Louvre selected <span>✓</span>';
    progress.textContent = 'Building your day around art & culture in Paris…';
    stops.forEach((stop, i) => {
      const show = () => {
        stop.classList.remove('is-waiting');
        stop.classList.add('is-active');
        if (i === stops.length - 1) progress.textContent = 'Morning, afternoon and evening — in order.';
      };
      /* (5 Dec 2026, owner) one step at a time: the wire is drawn from the suggestion, then its stop opens */
      const wire = () => { drawn = Math.max(drawn, i + 1); wireState(); };
      if (reduced.matches) { wire(); show(); } else { later(wire, 350 + i * 1150); later(show, 350 + i * 1150 + 650); }
    });
  }
  let ext = false; /* driven from outside (the phone layer's scroll hold) */
  function cycle() {
    if (ext) return;
    reset();
    if (reduced.matches) { reveal(); return; }
    later(reveal, 900);
    if (visible && !document.hidden) later(cycle, 10000);
  }
  function sync() {
    if (ext) return;
    clear();
    if (reduced.matches) { reveal(); return; }
    if (visible && !document.hidden) cycle();
  }
  select.addEventListener('click', () => { if (ext) return; reset(); reveal(); if (visible && !reduced.matches) later(cycle, 9000); });
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }, {threshold: .15}).observe(root);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  select.tabIndex = -1; /* shown, not pressed (owner, 5 Dec 2026) */
  reset();
  if (reduced.matches) sync();
  /* (5 Dec 2026, owner) phones: the held section sets how far the day is built: 0 = nothing chosen, 1-3 = stops shown */
  window.BridgifyDay = {set(n) {
    ext = true; clear();
    root.classList.toggle('is-selected', n > 0); select.setAttribute('aria-expanded', n > 0 ? 'true' : 'false');
    select.innerHTML = n > 0 ? 'Louvre selected <span>✓</span>' : 'Choose Louvre Museum <span>→</span>';
    progress.textContent = n === 0 ? 'Choose your starting suggestion to build your day.' : n < stops.length ? 'Building your day around art & culture in Paris…' : 'Morning, afternoon and evening — in order.';
    stops.forEach((s, i) => { s.classList.toggle('is-waiting', i >= n); s.classList.toggle('is-active', i < n); }); drawn = n; wireState();
  }};
  /* (5 Dec 2026, owner) desktop: the wires are measured. They leave the middle of the starting card's edge and arrive
     at the middle of each stop, so nothing comes out of nowhere. */
  const br = root.querySelector('.day-branches'), startEl = root.querySelector('.day-start'), planEl = root.querySelector('.day-plan'), wide = matchMedia('(min-width:1024px)');
  function wires() {
    if (!br || !wide.matches) return; const b = br.getBoundingClientRect(); if (!b.width || !b.height) return;
    const s = startEl.getBoundingClientRect(), pr = planEl.getBoundingClientRect(), W = b.width, y0 = s.top + s.height / 2 - b.top;
    const ys = stops.map(st => pr.top + st.offsetTop + st.offsetHeight / 2 - b.top);
    br.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + b.height + '" preserveAspectRatio="none">' +
      /* (5 Dec 2026, owner) straight wires: one goes straight across, the others go out, turn up or down, then right */
      ys.map(y => { const d = y - y0, m = W / 2, r = Math.min(10, Math.abs(d) / 2), g = d < 0 ? -1 : 1;
        return Math.abs(d) < 14 ? '<path d="M0 ' + y0 + 'H' + W + '"/>'
          : '<path d="M0 ' + y0 + 'H' + (m - r) + 'Q' + m + ' ' + y0 + ' ' + m + ' ' + (y0 + g * r) + 'V' + (y - g * r) + 'Q' + m + ' ' + y + ' ' + (m + r) + ' ' + y + 'H' + W + '"/>'; }).map((t, i) => t.replace('<path ', '<path class="wire" pathLength="100" data-w="' + i + '" ') + t.replace('<path ', '<path class="flow" pathLength="100" data-w="' + i + '" style="animation-delay:' + (1.2 + i * .35) + 's" ')).join('') +
      '<circle cx="0" cy="' + y0 + '" r="3.5"/>' + ys.map((y, i) => '<circle class="end" data-w="' + i + '" cx="' + W + '" cy="' + (Math.abs(y - y0) < 14 ? y0 : y) + '" r="3.5"/>').join('') + '</svg>';
    wireState();
  }
  wires(); addEventListener('resize', wires); addEventListener('load', wires); wide.addEventListener('change', wires);
  if (window.ResizeObserver) { const ro = new ResizeObserver(wires); ro.observe(planEl); ro.observe(startEl); }
  if (document.fonts) document.fonts.ready.then(wires);
})();
