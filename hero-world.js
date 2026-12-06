/* 3D-world hero of the homepage (index-v2.html).
   Scroll drives one continuous film (storm → grid → cable → camera follows the cable → phone).
   The White-Label store comes on in the phone once the camera has stopped, and the page holds
   on the hero until it has built.
   With "reduce motion" on, none of that runs: the hero is one screen with the film's last frame
   (end.jpg) and the store already on the phone; no video loads and the scroll is never held. */
(() => {
  const $ = id => document.getElementById(id);
  const track = $("hw-track"), take = $("hw-take"), loop = $("hw-loop"), film = $("hw-film"), app = $("hw-app"), ui = $("hw-ui");
  if (!track || !take) return;
  const hero = $("home");
  const fx = [...ui.querySelectorAll(".hw-fx")];
  // the phone screen: the Marketplace page's own hero demo, loaded once the film is under way (or at once with reduce motion)
  const embed = document.getElementById("hw-embed");
  // Brand chip beside the phone (owner, 6 Dec 2026, a first look): once the store has searched and shows its results,
  // four colours appear beside the phone; each one rebrands the store in the phone (the Marketplace demo's own themes).
  const BRANDS = [["#f46649", "Your brand"], ["#3974db", "Horizon"], ["#24816d", "Roam"], ["#8558bc", "Afterhours"]];
  const chip = document.createElement("div"); chip.className = "hw-brandchip"; chip.setAttribute("role", "group"); chip.setAttribute("aria-label", "Try a brand");
  chip.innerHTML = `<span class="hw-bc-label">Try a brand <b>Your brand</b></span><span class="hw-bc-dots">${BRANDS.map(([c, n], i) => `<button type="button" style="--c:${c}" aria-label="${n}" aria-pressed="${i === 0}"></button>`).join("")}</span>`;
  hero.appendChild(chip);
  const chipName = chip.querySelector("b"), chipDots = [...chip.querySelectorAll("button")];
  const mk = () => { try { return embed && embed.contentWindow && embed.contentWindow.__mk; } catch (e) { return null; } };
  let brandAt = 0, autoTimer = 0, autoHeld = 0;
  const pick = i => {
    brandAt = i; const m = mk(); if (m) m.theme(i);
    chipDots.forEach((x, j) => x.setAttribute("aria-pressed", String(j === i))); chipName.textContent = BRANDS[i][1];
  };
  // the colours press themselves (owner, 6 Dec 2026): every few seconds the next one is pressed, visibly, and the
  // store in the phone changes brand; a visitor's own click pauses this for a while
  const AUTO_MS = 3200, HOLD_MS_AFTER_CLICK = 9000;
  const autoStep = () => {
    clearTimeout(autoTimer);
    if (!chip.classList.contains("on")) return;
    if (performance.now() < autoHeld) { autoTimer = setTimeout(autoStep, autoHeld - performance.now() + 50); return; }
    const next = (brandAt + 1) % BRANDS.length, dot = chipDots[next];
    dot.classList.add("is-pressing"); setTimeout(() => dot.classList.remove("is-pressing"), 420);
    setTimeout(() => pick(next), 180);
    autoTimer = setTimeout(autoStep, AUTO_MS);
  };
  const startAuto = () => { clearTimeout(autoTimer); if (!still) autoTimer = setTimeout(autoStep, 1600); };
  chipDots.forEach((d, i) => d.addEventListener("click", e => {
    pick(i); chip.classList.add("hw-bc-used");
    if (e.isTrusted) { autoHeld = performance.now() + HOLD_MS_AFTER_CLICK; startAuto(); }
  }));
  let chipTimer = 0;
  const showChip = on => {
    clearTimeout(chipTimer);
    if (on) chipTimer = setTimeout(() => { chip.classList.add("on"); startAuto(); }, 5600);   // after the search has landed on the results
    else { chip.classList.remove("on"); clearTimeout(autoTimer); if (brandAt) pick(0); }
  };
  const placeChip = () => {
    if (!chip.classList.contains("on") && !chip.classList.contains("pending")) return;
    const a = app.getBoundingClientRect(), h = hero.getBoundingClientRect();
    chip.style.left = Math.round(a.left - h.left - chip.offsetWidth - 28) + "px";
    chip.style.top = Math.round(a.top - h.top + a.height * .5 - chip.offsetHeight * .5) + "px";
  };
  const loadEmbed = () => { if (embed && !embed.src && embed.dataset.src) { embed.addEventListener("load", () => { embed.classList.add("is-ready"); if (app.classList.contains("on")) { const m = mk(); if (m) m.replay(); } }, { once: true }); embed.src = embed.dataset.src; } };
  fx.forEach((el, i) => el.style.transitionDelay = `${.32 + i * .07}s`);

  const DUR = 23.0;                                        // take length (s)
  // the lit screen measured in every frame of the take (24 per second, 18.0 to the end) as the camera approaches:
  // [time, x, y, w, h], fractions of the video. Measured from the film itself on 6 Dec 2026 (the screen's edge against
  // its dark frame, lightly smoothed); it replaces the earlier hand track, which sat high early in the approach.
  const PATH = [[17.9583,0.7965,0.366,0.0371,0.1301],[18,0.7963,0.3656,0.0373,0.1307],[18.0417,0.7961,0.3653,0.0375,0.1316],[18.0833,0.7981,0.3861,0.0346,0.1224],[18.125,0.8023,0.4289,0.0291,0.1028],[18.1667,0.8088,0.4938,0.0206,0.0724],[18.3333,0.8105,0.5157,0.0186,0.0637],[18.375,0.8076,0.4934,0.0223,0.0769],[18.4167,0.7996,0.4261,0.0323,0.1125],[18.4583,0.7939,0.3804,0.0391,0.137],[18.5,0.7907,0.3569,0.0429,0.1506],[18.5417,0.7901,0.356,0.0435,0.1526],[18.5833,0.7896,0.3551,0.044,0.1548],[18.625,0.789,0.354,0.0446,0.1571],[18.6667,0.7884,0.3528,0.0452,0.1596],[18.7083,0.7878,0.3515,0.0458,0.1619],[18.75,0.7872,0.3503,0.0464,0.1642],[18.7917,0.7866,0.3492,0.047,0.1665],[18.8333,0.7859,0.348,0.0477,0.1691],[18.875,0.7852,0.3469,0.0484,0.1715],[18.9167,0.7844,0.3455,0.0492,0.1742],[18.9583,0.7836,0.344,0.05,0.1773],[19,0.7828,0.3421,0.0508,0.181],[19.0417,0.782,0.3406,0.0516,0.1841],[19.0833,0.7812,0.3392,0.0523,0.1869],[19.125,0.7802,0.338,0.0531,0.1894],[19.1667,0.7792,0.3364,0.0539,0.1924],[19.2083,0.7782,0.3349,0.0547,0.1955],[19.25,0.7773,0.3332,0.0556,0.1991],[19.2917,0.7763,0.3315,0.0565,0.2028],[19.3333,0.7753,0.3296,0.0576,0.2069],[19.375,0.7743,0.3279,0.0585,0.2106],[19.4167,0.7734,0.3261,0.0595,0.2144],[19.4583,0.7724,0.3241,0.0604,0.2181],[19.5,0.7713,0.3218,0.0615,0.2224],[19.5417,0.7701,0.3198,0.0627,0.2264],[19.5833,0.7689,0.3177,0.0639,0.2306],[19.625,0.7677,0.3157,0.0651,0.2347],[19.6667,0.7664,0.3134,0.0664,0.2394],[19.7083,0.7651,0.3113,0.0676,0.2437],[19.75,0.7638,0.309,0.0687,0.2481],[19.7917,0.7624,0.3065,0.0699,0.2528],[19.8333,0.761,0.3039,0.0711,0.2579],[19.875,0.7597,0.3015,0.0723,0.2625],[19.9167,0.7585,0.2992,0.0735,0.2673],[19.9583,0.7572,0.2968,0.0748,0.2721],[20,0.7556,0.294,0.0764,0.2775],[20.0417,0.7541,0.2915,0.0779,0.2823],[20.0833,0.7525,0.289,0.0793,0.2873],[20.125,0.751,0.2866,0.0805,0.2924],[20.1667,0.7495,0.2838,0.0819,0.2983],[20.2083,0.748,0.2812,0.0832,0.3035],[20.25,0.7465,0.2785,0.0847,0.309],[20.2917,0.745,0.2758,0.0863,0.3144],[20.3333,0.7432,0.2727,0.0879,0.3205],[20.375,0.7416,0.2696,0.0894,0.3262],[20.4167,0.7399,0.2665,0.0908,0.3321],[20.4583,0.7383,0.2636,0.0922,0.3378],[20.5,0.7364,0.2606,0.0938,0.344],[20.5417,0.7345,0.258,0.0954,0.3495],[20.5833,0.7327,0.2552,0.097,0.3551],[20.625,0.731,0.2523,0.0987,0.3608],[20.6667,0.7292,0.2491,0.1004,0.367],[20.7083,0.7274,0.246,0.102,0.3728],[20.75,0.7257,0.2429,0.1035,0.3787],[20.7917,0.724,0.2398,0.105,0.3847],[20.8333,0.7221,0.2366,0.1067,0.3912],[20.875,0.7204,0.2335,0.1082,0.3972],[20.9167,0.7187,0.2304,0.1097,0.4032],[20.9583,0.7169,0.2273,0.1113,0.4093],[21,0.7151,0.2241,0.113,0.4156],[21.0417,0.7134,0.221,0.1147,0.4215],[21.0833,0.7116,0.2179,0.1162,0.4272],[21.125,0.7099,0.2148,0.1177,0.433],[21.1667,0.7081,0.2116,0.1194,0.4394],[21.2083,0.7063,0.2085,0.1209,0.4454],[21.25,0.7046,0.2054,0.1225,0.4512],[21.2917,0.7029,0.2023,0.124,0.4569],[21.3333,0.7011,0.1992,0.1254,0.4628],[21.375,0.6996,0.1965,0.1267,0.4682],[21.4167,0.6981,0.1937,0.128,0.4736],[21.4583,0.6964,0.1907,0.1294,0.4793],[21.5,0.6946,0.1875,0.1312,0.4856],[21.5417,0.6928,0.1846,0.133,0.4915],[21.5833,0.6911,0.1816,0.1345,0.4972],[21.625,0.6895,0.1787,0.136,0.5028],[21.6667,0.6878,0.1756,0.1374,0.5086],[21.7083,0.6863,0.173,0.1388,0.5139],[21.75,0.6849,0.1705,0.14,0.5188],[21.7917,0.6835,0.1681,0.1412,0.5238],[21.8333,0.6821,0.1653,0.1424,0.5289],[21.875,0.6807,0.1628,0.1436,0.5335],[21.9167,0.6794,0.1605,0.1448,0.5377],[21.9583,0.678,0.1582,0.1462,0.542],[22,0.6766,0.1557,0.1475,0.5465],[22.0417,0.6753,0.1534,0.1486,0.5506],[22.0833,0.6742,0.1512,0.1495,0.5545],[22.125,0.6732,0.1491,0.1503,0.5583],[22.1667,0.6721,0.1468,0.1513,0.5625],[22.2083,0.6712,0.1448,0.1523,0.5662],[22.25,0.6702,0.1429,0.1532,0.5696],[22.2917,0.6693,0.1414,0.1542,0.5725],[22.3333,0.6683,0.1398,0.155,0.5753],[22.375,0.6675,0.1386,0.1556,0.5776],[22.4167,0.6669,0.1373,0.156,0.5798],[22.4583,0.6664,0.1361,0.1563,0.5819],[22.5,0.6659,0.1349,0.1568,0.584],[22.5417,0.6655,0.134,0.1572,0.5853],[22.5833,0.6651,0.1335,0.1576,0.586],[22.625,0.6649,0.1333,0.1577,0.5861],[22.6667,0.6648,0.1333,0.1578,0.5861],[22.7083,0.6648,0.1333,0.1578,0.5861],[22.75,0.6648,0.1333,0.1578,0.5861],[22.7917,0.6648,0.1333,0.1578,0.5861],[22.8333,0.6648,0.1333,0.1578,0.5861],[22.875,0.6648,0.1333,0.1578,0.5861],[22.9167,0.6648,0.1333,0.1578,0.5861],[22.9583,0.6648,0.1333,0.1578,0.5861],[23.04,0.6648,0.1333,0.1578,0.5861]];
  const REVEAL_AT = 20.2, HIDE_AT = 19.9;                  // the store comes on while the camera is still approaching the phone
  const VW = 1280, VH = 720;
  const SEG = [[0, 6, 1.1], [6, 11, .9], [11, 17, 1.3], [17, 23, 1.1]];   // the camera move along the cable gets more scroll
  const END = .9;                                          // the last 10% of the scroll is the store
  const HOLD_MS = 1300;                                    // the reveal and the staggered build
  const screenAt = t => {
    if (t <= PATH[0][0]) return PATH[0].slice(1);
    for (let i = 1; i < PATH.length; i++) if (t <= PATH[i][0]) {
      const a = PATH[i - 1], b = PATH[i], k = (t - a[0]) / (b[0] - a[0]);
      return [1, 2, 3, 4].map(j => a[j] + (b[j] - a[j]) * k);
    }
    return PATH[PATH.length - 1].slice(1);
  };
  const GLIDE = .55, MAX_SPEED = 6;
  // phones: a vertical crop that follows the action. [time, x and y of the film point to centre (fractions), film height
  // as a multiple of the space above the copy]. The storm and the grid are centred (they span about .42 to 1 of the film), the grid in the middle, the cable leads
  // right to the phone, and at the end the phone screen fills most of that space.
  const FRAME_M = [[0, .71, .45, 1.9], [3, .71, .45, 1.85], [5, .7, .46, 1.5], [11.5, .7, .46, 1.5], [13.6, .66, .47, 1.8],
    [15.5, .55, .52, 1.9], [17, .74, .5, 1.95], [19, .78, .48, 1.9], [21, .75, .45, 1.72], [23, .735, .43, 1.6]];
  // the opening and the grid sit smaller in the frame, so the storm has room around it and the whole grid of twelve
  // fits (nothing cut at the sides); from the plug on (OPEN_FROM) the camera closes in to the usual framing by the cable
  // (OPEN_UNTIL). The film may start up to OPEN_GAP below the top, where it fades into the dark.
  const OPEN_K = .6, OPEN_FROM = 11.5, OPEN_UNTIL = 15.5, OPEN_GAP = 110;
  const frameM = t => {
    if (t <= FRAME_M[0][0]) return FRAME_M[0].slice(1);
    for (let i = 1; i < FRAME_M.length; i++) if (t <= FRAME_M[i][0]) {
      const a = FRAME_M[i - 1], b = FRAME_M[i], k = (t - a[0]) / (b[0] - a[0]), e = k * k * (3 - 2 * k);
      return [1, 2, 3].map(j => a[j] + (b[j] - a[j]) * e);
    }
    return FRAME_M[FRAME_M.length - 1].slice(1);
  };

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const W = SEG.reduce((s, x) => s + x[2], 0);
  const timeAt = p => { let acc = 0; const P = p * W; for (const [a, b, w] of SEG) { if (P <= acc + w) return a + (b - a) * ((P - acc) / w); acc += w; } return DUR; };
  const mobile = () => matchMedia("(max-width:760px)").matches;
  // upright tablets (iPad 768, Air 820, Pro 11 834, Pro 12.9 1024x1366): the site's own stacked tablet hero stays as it is
  // (copy on the content line from 128); the film's action is framed in the stage under the copy, 64 below the proof line
  const tabletP = () => !mobile() && matchMedia("(max-width:1100px) and (orientation:portrait)").matches;
  // [time, x and y of the film point to centre, film height as a multiple of the stage height]
  const FRAME_T = [[0, .7, .5, 1.2], [5, .7, .47, 1.2], [11.5, .7, .47, 1.2], [13.6, .68, .5, 1.3],
    [15.5, .74, .52, 1.45], [17, .76, .5, 1.6], [19, .76, .46, 1.6], [21, .74, .43, 1.5], [23, .735, .42, 1.45]];
  const frameT = t => {
    if (t <= FRAME_T[0][0]) return FRAME_T[0].slice(1);
    for (let i = 1; i < FRAME_T.length; i++) if (t <= FRAME_T[i][0]) {
      const a = FRAME_T[i - 1], b = FRAME_T[i], k = (t - a[0]) / (b[0] - a[0]), e = k * k * (3 - 2 * k);
      return [1, 2, 3].map(j => a[j] + (b[j] - a[j]) * e);
    }
    return FRAME_T[FRAME_T.length - 1].slice(1);
  };
  const proofEl = document.querySelector("#home .bv2-hero-proof");

  // The film streams (phones get a lighter cut). It never runs ahead of what has arrived: on a slow connection the
  // hero stays pinned and the camera moves on as the film comes in, instead of the page passing a frozen frame.
  let still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // A phone in Low Power Mode (or a browser saving data) refuses to play video on its own. iOS then lays its own play
  // button over the film and never loads it, so the hero would pin the page on a frozen frame and the scroll would seem
  // stuck. When the browser refuses, the hero becomes the reduce-motion still instead: the last frame with the store
  // already on the phone, and the page scrolls normally.
  let gaveUp = false;
  const refused = e => { if (!still && !gaveUp && e && e.name === "NotAllowedError") goStill(); };
  const END_IMG = "assets/hero-world/end.jpg";
  let endImg = null;
  if (still) {
    // reduce motion: the last frame as a still, no film, no storm loop (its download is stopped too)
    track.classList.add("hw-still");
    take.preload = "none"; take.poster = END_IMG;
    loop.style.display = "none";   // its file is never requested (the page gives it as data-src)
    endImg = new Image(); endImg.onload = () => layout(); endImg.src = END_IMG;
  } else {
    // the storm loop starts here rather than from the HTML, so a reduce-motion visit never downloads it
    if (!loop.getAttribute("src") && loop.dataset.src) { loop.src = loop.dataset.src; loop.play().catch(refused); }
    take.preload = "auto";
    take.src = mobile() ? "assets/hero-world/take-m.mp4" : "assets/hero-world/take-d.mp4";
    take.load();
    // iOS loads little more than metadata until a video has played once; a muted play/pause starts the download
    const prime = () => { const pr = take.play(); if (pr && pr.then) pr.then(() => take.pause()).catch(refused); };
    take.addEventListener("loadedmetadata", prime, { once: true });
  }
  // how far the film has arrived; it only grows (the browser briefly reports less while it seeks)
  let haveMax = 0;
  const loadedTo = () => {
    if (still) return DUR;
    if (take.readyState >= 2) {
      const b = take.buffered;
      for (let i = 0; i < b.length; i++) if (b.start(i) <= .25) { haveMax = Math.max(haveMax, b.end(i) >= DUR - .1 ? DUR : b.end(i)); break; }
    }
    return haveMax;
  };
  const bar = document.createElement("div"); bar.className = "hw-load"; bar.setAttribute("aria-hidden", "true"); hero.appendChild(bar);

  const eyebrow = hero.querySelector(".bv2-hero-eyebrow"), copyEl = hero.querySelector(".bv2-hero-copy");
  const cue = document.createElement("div"); cue.className = "hw-cue"; cue.setAttribute("aria-hidden", "true"); hero.appendChild(cue);
  if (mobile()) {
    hero.classList.add("hw-m");
    const acts = hero.querySelector(".bv2-hero-actions"); if (acts) acts.classList.add("hf-acts-in");   // our own entrance replaces the site's delayed one
    // the opening starts once the site's page curtain (.page-wipe) has cleared, the hero is laid out full height and
    // the film has a frame to show
    if (still) { hero.classList.add("hw-go", "hw-intro-done"); hero.style.setProperty("--hw-dk", "1"); }
    const t0 = performance.now();
    const wipeGone = () => { const w = document.querySelector(".page-wipe"); if (!w) return true; const r = w.getBoundingClientRect(), c = getComputedStyle(w); return r.top >= innerHeight - 1 || r.bottom <= 1 || c.display === "none" || c.visibility === "hidden" || +c.opacity === 0; };
    const go = () => {
      if (still) return;
      const waited = performance.now() - t0 > 3000;
      if ((wipeGone() || waited) && hero.getBoundingClientRect().height >= innerHeight * .9 && (loop.readyState >= 2 || waited)) {
        hero.classList.add("hw-go"); setTimeout(() => hero.classList.add("hw-intro-done"), 2300);
      } else requestAnimationFrame(go);
    };
    requestAnimationFrame(go);
  } else hero.classList.add("hw-intro-done");

  // phones: size and place the film so the frame follows the action at film time t, above the copy
  function frameMobile(t) {
    const hr = hero.getBoundingClientRect(), vw = hr.width, NAV = 64, tab = hero.classList.contains("hw-t");
    let cx, cy, k, A, ay, H;
    if (tab) {
      // the stage: 64 under the proof line down to 32 above the hero's bottom
      const st = (proofEl ? proofEl.getBoundingClientRect().bottom - hr.top : hr.height * .5) + 64;
      hero.style.setProperty("--hw-st", st + "px");
      A = Math.max(200, hr.height - 32 - st); ay = st + A * .5;
      [cx, cy, k] = frameT(t); H = A * k;
    } else {
      const ct = eyebrow ? eyebrow.getBoundingClientRect().top - hr.top : hr.height * .55;
      hero.style.setProperty("--hw-ct", ct + "px");
      let k0; [cx, cy, k0] = frameM(t); const open = clamp((t - OPEN_FROM) / (OPEN_UNTIL - OPEN_FROM));
      k = k0 * (OPEN_K + (1 - OPEN_K) * open); A = Math.max(160, ct - NAV); ay = NAV + A * .5;
      H = Math.max(A * k, (ay - OPEN_GAP) / cy + 2);
    }
    let Wd = H * VW / VH;
    // wide enough that the point cx can sit in the middle of the screen without the film's edge showing (narrow phones)
    const wMin = vw / (2 * Math.min(cx, 1 - cx));
    if (!tab && Wd < wMin) { Wd = wMin; H = Wd * VH / VW; }
    const left = tab ? vw / 2 - cx * Wd : clamp(vw / 2 - cx * Wd, vw - Wd, 0), top = tab ? ay - cy * H : Math.min(OPEN_GAP, ay - cy * H);
    const css = `${Wd}|${H}|${left}|${top}`;
    if (css !== vidCss) { vidCss = css; for (const v of [take, loop]) Object.assign(v.style, { width: Wd + "px", height: H + "px", transform: `translate(${left}px,${top}px)` }); }
    G = { s: H / VH, dx: left, dy: top };
    // below the film the world goes on: a thin strip just above the film's soft bottom edge, stretched down and heavily
    // blurred, so the table's colour and light carry on without anything recognisable (no reflection). It starts under
    // the film's solid part, so its blurred top edge stays hidden.
    const ax = top + H * REFL_TOP, ch = Math.max(0, hr.height - ax);
    const cw = tab ? vw : Wd, cl = tab ? 0 : left;
    RF = { ax, ch, H, Wd, left };
    const rc = `${cw}|${ch}|${cl}|${ax}`;
    if (rc !== reflCss) {
      reflCss = rc;
      refl.width = 40; refl.height = Math.max(2, Math.round(40 * ch / cw));
      Object.assign(refl.style, { display: "block", width: cw + "px", height: ch + "px", transform: `translate(${cl}px,${ax}px)` });
    }
    if (tab) {
      const gl = Math.max(0, left), gr = Math.max(0, vw - left - Wd), sc = `${gl}|${gr}|${top}|${H}`;
      SD = { gl, gr };
      if (sc !== sideCss) {
        sideCss = sc;
        for (const [c, g, x] of [[sideL, gl, 0], [sideR, gr, vw - gr]]) {
          if (g < 1) { c.style.display = "none"; continue; }
          c.width = 8; c.height = 40;
          Object.assign(c.style, { display: "block", width: g + Wd * .08 + "px", height: H + "px", transform: `translate(${x - (c === sideL ? 0 : Wd * .08)}px,${top}px)` });
        }
      }
    }
    // and above it, when the film starts below the top: the wall behind carries on up the same way
    const th = Math.max(0, top + H * TOP_UNDER);
    RT = top > 0 ? { th } : null;
    const tc = top > 0 ? `${cw}|${th}|${cl}` : "off";
    if (tc !== reflTCss) {
      reflTCss = tc;
      if (RT) { reflT.width = 40; reflT.height = Math.max(2, Math.round(40 * th / cw)); Object.assign(reflT.style, { display: "block", width: cw + "px", height: th + "px", transform: `translate(${cl}px,0)` }); }
      else reflT.style.display = "none";
    }
  }
  let vidCss = "", reflCss = "", reflTCss = "", sideCss = "", RF = null, RT = null, SD = null, lastDk = -1;
  const REFL_TOP = .8, STRIP = [.8, .9];                  // where the continuation below starts, and the film rows it is made from
  const TOP_UNDER = .2, STRIP_T = [0, .05];                // the continuation above reaches this far under the film, from these rows
  const refl = document.createElement("canvas"); refl.className = "hw-refl"; film.insertBefore(refl, film.firstChild);
  const reflT = document.createElement("canvas"); reflT.className = "hw-refl hw-refl-t"; film.insertBefore(reflT, film.firstChild);
  // tablets: the film's outermost columns carried on sideways when the film is narrower than the screen
  const sideL = document.createElement("canvas"); sideL.className = "hw-refl hw-side"; film.insertBefore(sideL, film.firstChild);
  const sideR = document.createElement("canvas"); sideR.className = "hw-refl hw-side"; film.insertBefore(sideR, film.firstChild);
  const lctx = sideL.getContext("2d"), rsctx = sideR.getContext("2d");
  const rctx = refl.getContext("2d"), tctx = reflT.getContext("2d");
  function drawRefl(v) {
    if (still) v = endImg;   // the still mode draws the continuations from the last frame
    if (!v || (still ? !v.naturalWidth : v.readyState < 2 || !v.videoWidth)) return;
    const vw = v.videoWidth || v.naturalWidth, vh = v.videoHeight || v.naturalHeight;
    if (RF && RF.ch) rctx.drawImage(v, 0, vh * STRIP[0], vw, vh * (STRIP[1] - STRIP[0]), 0, 0, refl.width, refl.height);
    if (RT && RT.th) tctx.drawImage(v, 0, vh * STRIP_T[0], vw, vh * (STRIP_T[1] - STRIP_T[0]), 0, 0, reflT.width, reflT.height);
    if (SD && SD.gl) lctx.drawImage(v, vw * .02, 0, vw * .04, vh, 0, 0, 8, 40);
    if (SD && SD.gr) rsctx.drawImage(v, vw * .94, 0, vw * .04, vh, 0, 0, 8, 40);
  }

  function layout() {
    if (baseH || track.offsetHeight) measure();
    const tp = tabletP(), m = mobile() || tp;
    hero.classList.toggle("hw-m", mobile());
    hero.classList.toggle("hw-t", tp);
    film.style.top = ""; film.style.height = "";
    if (m) { frameMobile(cur); place(cur); if (still) drawRefl(take); return; }
    if (vidCss) { vidCss = ""; for (const v of [take, loop]) Object.assign(v.style, { width: "", height: "", transform: "" }); }
    if (reflCss) { reflCss = ""; RF = null; refl.style.display = "none"; }
    if (reflTCss) { reflTCss = ""; RT = null; reflT.style.display = "none"; }
    if (sideCss) { sideCss = ""; SD = null; sideL.style.display = sideR.style.display = "none"; }
    // the film's own size, not its on-screen box: the slow "breathing" scale would otherwise push the store off the phone screen
    const r = { width: film.offsetWidth, height: film.offsetHeight }, s = Math.max(r.width / VW, r.height / VH);
    const over = r.width - VW * s;
    const dx = over * .3;                                  // desktop: keep the scene off the headline
    film.style.setProperty("--hw-pos", `${dx}px 50%`);
    G = { s, dx, dy: (r.height - VH * s) * .5 };
    place(cur);
  }
  // pin the store to the screen at film time t
  let G = null;
  // the film frame on screen: seeking a video lags the scroll by a frame or two, so the store follows the frame that is
  // actually shown (requestVideoFrameCallback), which keeps it locked to the phone while the camera moves
  let shownT = null;
  if (!still && "requestVideoFrameCallback" in take) { const vf = (n, m) => { shownT = m.mediaTime; take.requestVideoFrameCallback(vf); }; take.requestVideoFrameCallback(vf); }
  const storeT = () => (shownT !== null && Math.abs(shownT - cur) < 1.5 ? shownT : cur);
  function place(t) {
    if (!G) return;
    const [fx, fy, fw, fh] = screenAt(t), { s, dx, dy } = G;
    const x = dx + fx * VW * s, y = dy + fy * VH * s, w = fw * VW * s, h = fh * VH * s;
    Object.assign(app.style, { left: x - 1 + "px", top: y - 1 + "px", width: w + 2 + "px", height: h + 2 + "px", borderRadius: `${w * .14}px` });
    ui.style.transform = `scale(${(w + 2) / 300},${(h + 2) / 634})`;
  }

  // The film runs over the first part of the track; the last REST keeps the hero pinned on the finished store.
  // A running wheel or momentum scroll can't be stopped from script, so instead of fighting it the hero absorbs it:
  // while the store is still building, the pinned stretch grows with the scroll, and the next section only arrives
  // once the store is up. The extra length is dropped again when the visitor is back above the hero's end.
  const REST = () => innerHeight * .5;
  let baseH = 0, extra = 0;
  const setExtra = v => { if (v !== extra) { extra = v; track.style.height = v ? baseH + v + "px" : ""; } };
  const measure = () => { track.style.height = ""; baseH = track.offsetHeight; if (extra) track.style.height = baseH + extra + "px"; };
  const filmSpan = () => baseH - innerHeight - REST();
  const filmEnd = () => track.offsetTop + filmSpan();
  const pinEnd = () => track.offsetTop + baseH + extra - innerHeight;   // the hero unpins after this
  const progress = () => clamp((scrollY - track.offsetTop) / filmSpan());
  const HAND_S = .8;                                         // the loop finishes within about this long once scrolling starts
  let loopState = still ? "film" : "play", handAt = 0, handRate = 1;
  const handOver = () => { loopState = "film"; loop.pause(); loop.style.opacity = "0"; };
  const BACK_BY = .25;                                       // how far back (film seconds) counts as scrolling back
  let peak = 0, hiding = false, hdrMini = false;
  const hdr = document.querySelector("header.site-header-common");
  var cur = still ? DUR : 0; let vel = 0, last = performance.now(), onAt = 0, ready = still;
  const held = () => !ready && scrollY >= filmEnd() - 2;
  let scrolledAt = 0, touching = false;
  addEventListener("scroll", () => { scrolledAt = performance.now(); }, { passive: true });
  addEventListener("touchstart", () => { touching = true; }, { passive: true });
  addEventListener("touchend", () => { touching = false; }, { passive: true });
  addEventListener("touchcancel", () => { touching = false; }, { passive: true });
  addEventListener("wheel", e => { if (e.deltaY > 0 && held() && e.cancelable) e.preventDefault(); }, { passive: false });
  addEventListener("keydown", e => { if (["PageDown", "ArrowDown", " ", "End"].includes(e.key) && held()) e.preventDefault(); });
  function goStill() {
    gaveUp = true; still = true;
    track.classList.add("hw-still");
    take.pause(); take.removeAttribute("src"); take.preload = "none"; take.poster = END_IMG; take.load();
    loop.pause(); loop.style.display = "none";
    endImg = new Image(); endImg.onload = () => layout(); endImg.src = END_IMG;
    loopState = "film"; cur = DUR; vel = 0; ready = true; setExtra(0);
    hero.classList.remove("hw-wait", "hw-read");
    if (hdr) { hdrMini = false; hdr.classList.remove("hw-nav-min"); }
    if (hero.classList.contains("hw-m")) { hero.classList.add("hw-go", "hw-intro-done"); hero.style.setProperty("--hw-dk", "1"); }
    app.classList.remove("hw-out"); app.classList.add("on"); loadEmbed();
    layout();
  }
  function frame(now) {
    if (still) return;   // the hero became the still (playback refused): nothing runs per frame
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const p = progress(), want = timeAt(clamp(p / END)), have = loadedTo();
    // The storm loop and the film (owner, 6 Dec 2026): the loop is its own movement of the cards that starts and ends on
    // the film's first frame, so cutting or fading to the film mid-loop shows another scene. On the first scroll the
    // loop instead plays on, faster, to its last frame (the film's first), and only then hands over: the same cards
    // carry straight on. The film waits at its start meanwhile and then glides to where the scroll is.
    const topNow = p < .004;
    if (loopState === "play" && !topNow && !still) {
      const rem = (loop.duration || 5.04) - loop.currentTime;
      if (loop.readyState < 2 || rem < .06) handOver();
      else { loopState = "hand"; handAt = now; loop.loop = false; handRate = clamp(rem / HAND_S * 1.3, 1, 4); if (loop.paused) loop.play().catch(() => {}); }
    }
    if (loopState === "hand") {
      // the cards pick up speed smoothly (no jump in their pace) over the first 0.35s
      const k = clamp((now - handAt) / 350), r = 1 + (handRate - 1) * k * k * (3 - 2 * k);
      if (Math.abs(r - loop.playbackRate) > .05) loop.playbackRate = r;
    }
    if (loopState === "hand" && (loop.ended || loop.currentTime >= (loop.duration || 5.04) - .04 || now - handAt > 2500)) handOver();
    if (loopState === "film" && topNow && cur < .04 && !still) {
      // back at the very top: the film is on its first frame, which is where the loop starts, so the loop takes over again
      loopState = "play"; loop.loop = true; loop.playbackRate = 1; loop.currentTime = 0; loop.style.opacity = "1"; loop.play().catch(() => {});
    }
    if (cur > 8) loadEmbed();
    const holdStart = loopState !== "film";
    const target = holdStart ? 0 : (have >= DUR ? want : Math.min(want, Math.max(0, have - .2)));
    // waiting for the film: a thin coral line shows how much has arrived
    const waiting = want - target > .4;
    hero.classList.toggle("hw-wait", waiting);
    if (waiting) bar.style.transform = `scaleX(${clamp(have / DUR)})`;
    // critically damped follow: the film keeps gliding after the wheel stops
    const omega = 2 / GLIDE, x = omega * dt, ex = 1 / (1 + x + .48*x*x + .235*x*x*x);
    const lim = MAX_SPEED * GLIDE, change = clamp(cur - target, -lim, lim), temp = (vel + omega * change) * dt;
    vel = (vel - omega * temp) * ex; let out = (cur - change) + (change + temp) * ex;
    if ((target - cur > 0) === (out > target)) { out = target; vel = 0; }
    cur = out;
    if (take.readyState >= 2 && !take.seeking && Math.abs(take.currentTime - cur) > 1 / 48) take.currentTime = Math.min(cur, DUR - .04);
    const atTop = loopState !== "film";
    film.style.transform = `scale(${1 + .006 * Math.sin(now / 1000 * .6)})`;
    if (hero.classList.contains("hw-t")) {
      if (p > .006) hero.classList.add("hw-read"); else if (p < .002) hero.classList.remove("hw-read");
      frameMobile(cur); drawRefl(atTop ? loop : take);
    }
    if (hero.classList.contains("hw-m")) {
      // our opening replaces the site's copy entrance (hero-v2.js) on phones: drop its script animations while ours runs
      if (!hero.classList.contains("hw-intro-done") && copyEl) [...copyEl.children].forEach(el => el.getAnimations().forEach(a => { if (a.constructor === Animation) a.cancel(); }));
      // the paragraph steps aside on the first scroll and comes back at the top
      if (p > .006) hero.classList.add("hw-read"); else if (p < .002) hero.classList.remove("hw-read");
      frameMobile(cur);
      drawRefl(atTop ? loop : take);
      // as the camera arrives at the phone, the area under the copy darkens gently so the text stands out
      const dk = clamp((cur - 19) / 3.5), e = dk * dk * (3 - 2 * dk);
      if (Math.abs(e - lastDk) > .002) { lastDk = e; hero.style.setProperty("--hw-dk", e.toFixed(3)); }
    }
    // the store comes on while the camera is still approaching and rides the screen in. Scrolling back (owner, 6 Dec
    // 2026): it does not try to follow the phone in reverse; as soon as the visitor moves back it fades out and stays
    // out, and it builds again when they come forward to the phone. A quick fade first, then the wipe closes unseen.
    if (cur > peak) peak = cur;
    const was = app.classList.contains("on");
    if (!was && !hiding) peak = cur;
    if (!was && !hiding && cur > REVEAL_AT) { app.classList.add("on"); onAt = now; const m = mk(); if (m) m.replay(); chip.classList.add("pending"); showChip(true); }
    if (was && !hiding && peak - cur > BACK_BY) {
      hiding = true; app.classList.add("hw-out"); chip.classList.remove("pending"); showChip(false);
      setTimeout(() => { app.classList.remove("on"); }, 320);
      setTimeout(() => { app.classList.remove("hw-out"); hiding = false; }, 950);
    }
    const on = app.classList.contains("on") && !hiding;
    if (on || hiding || cur > HIDE_AT - .3) { place(storeT()); if (!mobile()) placeChip(); }
    // desktop and tablet: while the film plays, the header steps back to the logo alone; it opens again with the store
    if (hdr) {
      const mini = innerWidth >= 600 && p > .004 && cur < REVEAL_AT && scrollY < pinEnd();
      if (mini !== hdrMini) { hdrMini = mini; hdr.classList.toggle("hw-nav-min", mini); }
    }
    ready = on && now - onAt > HOLD_MS && cur > DUR - .15;
    // hold: keep a screen's height of pinned track ahead of the visitor until the store is up (a fast swipe moves less than that per frame)
    if (!ready && scrollY + innerHeight > pinEnd()) setExtra(Math.ceil(scrollY + innerHeight - (track.offsetTop + baseH - innerHeight)));
    else if (extra && scrollY <= pinEnd()) {
      // the store is up and the hero is still pinned: trim what the hold added so only the usual REST is left ahead
      const keep = scrollY < filmEnd() - innerHeight ? 0 : Math.max(0, Math.ceil(scrollY + REST() - (track.offsetTop + baseH - innerHeight)));
      if (keep < extra) setExtra(keep);
    } else if (extra && ready && !touching && now - scrolledAt > 300) {
      // once the visitor rests past the hero, drop the rest of it and shift the scroll by the same amount: nothing moves on screen
      const y = Math.max(filmEnd(), scrollY - extra);
      setExtra(0);
      if (Math.abs(scrollY - y) > 1) scrollTo({ top: y, behavior: "instant" });
    }
    requestAnimationFrame(frame);
  }
  addEventListener("resize", layout);
  setTimeout(layout, 600); setTimeout(layout, 1600);   // the site's phone layer settles after load
  if (document.fonts) document.fonts.ready.then(layout);
  layout();
  if (still) { app.classList.add("on"); loadEmbed(); }   // the store is already on the phone; nothing runs per frame
  else requestAnimationFrame(frame);
  window.__HW = () => ({ p: progress(), extra, cur, shown: shownT, g: G && { ...G }, ready: take.readyState, loaded: +loadedTo().toFixed(2), on: app.classList.contains("on") });
})();
