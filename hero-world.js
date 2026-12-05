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
  fx.forEach((el, i) => el.style.transitionDelay = `${.32 + i * .07}s`);

  const DUR = 23.0;                                        // take length (s)
  // the lit screen tracked frame by frame in the take as the camera approaches: [time, x, y, w, h], fractions of the video
  // (18.375-19.125 added 6 Dec 2026 from the lit screen in the film, with the same proportions, so the store can stay on
  // the phone further back when the visitor scrolls up)
  const PATH = [[18.375,0.7938,0.3345,0.0367,0.1377],[18.5,0.7922,0.3327,0.0383,0.1437],[18.625,0.7898,0.3225,0.0414,0.1553],[18.75,0.7875,0.3177,0.0438,0.1643],[18.875,0.7867,0.3147,0.0453,0.1700],[19.0,0.7844,0.3141,0.0477,0.1790],[19.125,0.7797,0.3066,0.0523,0.1962],[19.25,.7772,.3014,.0548,.2056],[19.5,.7721,.3049,.0599,.2248],[19.75,.7645,.3037,.0672,.252],[20,.7564,.2895,.0748,.2805],[20.125,.7517,.2814,.0791,.2968],[20.25,.7471,.2734,.0834,.3127],[20.375,.7422,.2645,.0879,.3299],[20.5,.7371,.2551,.0927,.3479],[20.625,.7316,.2454,.0978,.3667],[20.75,.7262,.2361,.1026,.3847],[20.875,.721,.2272,.1073,.4023],[21,.7156,.2178,.1121,.4203],[21.125,.7099,.2076,.1172,.4396],[21.25,.7048,.199,.1218,.4567],[21.375,.6998,.1912,.1261,.4731],[21.5,.695,.1834,.1304,.489],[21.625,.69,.1752,.1348,.5057],[21.75,.6855,.1675,.139,.5212],[21.875,.6811,.1594,.1429,.5359],[22,.6773,.1525,.1463,.5489],[22.125,.6737,.1459,.1497,.5614],[22.25,.6706,.1404,.1523,.5715],[22.375,.6681,.1354,.1546,.5798],[22.5,.6664,.1313,.1562,.5861],[22.625,.6656,.1310,.1565,.5868],[23,.6656,.1325,.1563,.5861]];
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
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    if (!loop.getAttribute("src") && loop.dataset.src) { loop.src = loop.dataset.src; loop.play().catch(() => {}); }
    take.preload = "auto";
    take.src = mobile() ? "assets/hero-world/take-m.mp4" : "assets/hero-world/take-d.mp4";
    take.load();
    // iOS loads little more than metadata until a video has played once; a muted play/pause starts the download
    const prime = () => { const pr = take.play(); if (pr && pr.then) pr.then(() => take.pause()).catch(() => {}); };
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
  const LOOP_OUT = .9;
  const KEEP_LO = PATH[0][0], KEEP_HI = PATH[0][0] + .35;
  let seenStore = false, lastKeep = 1, hdrMini = false;
  const hdr = document.querySelector("header.site-header-common");
  let leftTopAt = 0, lastLoop = 1;
  var cur = still ? DUR : 0; let vel = 0, last = performance.now(), onAt = 0, ready = still;
  const held = () => !ready && scrollY >= filmEnd() - 2;
  let scrolledAt = 0, touching = false;
  addEventListener("scroll", () => { scrolledAt = performance.now(); }, { passive: true });
  addEventListener("touchstart", () => { touching = true; }, { passive: true });
  addEventListener("touchend", () => { touching = false; }, { passive: true });
  addEventListener("touchcancel", () => { touching = false; }, { passive: true });
  addEventListener("wheel", e => { if (e.deltaY > 0 && held() && e.cancelable) e.preventDefault(); }, { passive: false });
  addEventListener("keydown", e => { if (["PageDown", "ArrowDown", " ", "End"].includes(e.key) && held()) e.preventDefault(); });
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const p = progress(), want = timeAt(clamp(p / END)), have = loadedTo();
    const target = have >= DUR ? want : Math.min(want, Math.max(0, have - .2));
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
    // the storm loop plays until the first scroll, then dissolves into the film (owner, 6 Dec 2026: a hard cut read as
    // the cards vanishing and coming back). The loop is not the film's opening, so it fades over LOOP_OUT seconds while
    // the film starts under it, and stops once it is gone.
    const atTop = cur < .04 && p < .004;
    if (atTop) leftTopAt = 0; else if (!leftTopAt) leftTopAt = now;
    const lo = atTop ? 1 : 1 - clamp((now - leftTopAt) / 1000 / LOOP_OUT), loe = lo * lo * (3 - 2 * lo);
    if (loe !== lastLoop && (Math.abs(loe - lastLoop) > .004 || loe === 0 || loe === 1)) { lastLoop = loe; loop.style.opacity = loe.toFixed(3); }
    if (atTop && loop.paused) loop.play().catch(() => {});
    else if (!atTop && loe === 0 && !loop.paused) loop.pause();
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
    // the store comes on while the camera is still approaching, and rides the screen in. Once it has come on it stays
    // (owner, 6 Dec 2026): scrolling back it keeps riding the screen and only fades out where the film's screen is no
    // longer tracked (below PATH's first time); it builds again only after the visitor has gone back near the start.
    const was = app.classList.contains("on");
    if (!was && cur > REVEAL_AT) { app.classList.add("on"); onAt = now; seenStore = true; }
    if (seenStore && cur < 15) { seenStore = false; app.classList.remove("on"); }
    const keep = seenStore ? clamp((cur - KEEP_LO) / (KEEP_HI - KEEP_LO)) : 1;
    if (keep !== lastKeep && (Math.abs(keep - lastKeep) > .004 || keep === 0 || keep === 1)) { lastKeep = keep; app.style.opacity = keep < 1 ? keep.toFixed(3) : ""; app.style.visibility = keep <= 0 ? "hidden" : ""; }
    const on = app.classList.contains("on") && keep > 0;
    if (on || cur > HIDE_AT - .3) place(cur);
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
  if (still) app.classList.add("on");   // the store is already on the phone; nothing runs per frame
  else requestAnimationFrame(frame);
  window.__HW = () => ({ p: progress(), extra, cur, ready: take.readyState, loaded: +loadedTo().toFixed(2), on: app.classList.contains("on") });
})();
