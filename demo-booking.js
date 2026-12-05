// Book a demo (concept): the industry tabs set the hidden industry field and swap the side panel. Copy is taken from each solution page.
(function () {
  var D = {
    ota: ['OTAs', 'You sold them the flight and the room. Now sell them the days in between.', 'Whether you run an OTA or a B2B travel platform, add 1M+ tours, attractions, activities and events to your offering through one integration with Bridgify, part of HBX Group.'],
    air: ['Airlines', 'Take your customer experience beyond the flight.', 'Your passengers know where they’re going before anyone else does. Offer them 1M+ tours, attractions, activities and events at their destination, under your airline’s brand, with Bridgify, part of HBX Group, running the supply behind it.'],
    hot: ['Hotels', 'Your guests didn’t travel for the room.', 'They came for the city, the beach, the show. Sell the stay and everything around it: 1M+ tours, attractions, activities and events under your hotel brand. Bridgify, part of HBX Group, runs the supply and booking behind it.'],
    loy: ['Loyalty & finance', 'Your members are sitting on points. Give them something worth spending them on.', 'Bridgify, part of HBX Group, gives your travel rewards program 1M+ experiences to redeem on: tours, attractions, activities and events in 180+ countries, inside your rewards flow, under your brand.'],
    tech: ['Travel tech', 'Embed global experiences in the platform you\'re building', 'Every major experiences network in your product through one API, with Bridgify, part of HBX Group. Your team stays on your core product. We handle the suppliers.'],
    app: ['Super apps', 'Bring travel experiences into the app people already use.', 'Your users pay, ride and plan in your app. Add 1M+ tours, attractions, activities and events, and give them a reason to come back. Bridgify, part of HBX Group, runs the supply and booking.'],
    oth: ['Other', 'Tell us what you are building.', 'Share your customers, markets and channels, and we\'ll focus on the supply and the product that matter to you.']
  };
  /* (5 Dec 2026, owner) phone and iPad: the panel is always open and shows, per business type, the headline, the
     subline and three numbered points. Copy: "Book a Demo page: copy by business type" (from Copy v4). */
  var B = {
    ota: ['You sold them the flight and the room. Now sell them the days in between.', 'Keep the traveler for the whole trip, not only the booking, without a new supplier contract per destination.', 'Expand your supply through one integration', 'Recommend experiences throughout the trip', 'Embed it in your platform or launch a branded store'],
    air: ['Take your customer experience beyond the flight.', 'Your passengers know where they’re going before anyone else does.', 'Earn beyond the flight', 'Help passengers plan what to do when they land', 'Offer experiences through your own channels'],
    loy: ['Your members are sitting on points. Give them something worth spending them on.', 'Give members 1M+ tours, attractions and events to redeem points on, under your brand.', 'Experiences for cardholders, wallet users and members', 'Points earning and redemption built in', 'Choose a marketplace or integrate into your product'],
    tech: ['Embed global experiences in the platform you’re building', 'Your team stays on your core product. We handle the suppliers.', 'One integration', 'One schema', 'We maintain it'],
    hot: ['Your guests didn’t travel for the room.', 'They came for the city, the beach, the show.', 'Offer local experiences without managing each supplier', 'Make experiences part of the stay', 'Fit experiences into your guest journey'],
    app: ['Bring travel experiences into the app people already use.', 'Your users pay, ride and plan in your app.', 'A new offering, without the supplier infrastructure', 'Connect experiences to what users are planning', 'Choose how experiences fit your platform'],
    oth: ['One connection. A million travel experiences, matched to every customer.', 'Tell us who your customers are. We’ll show you what they’d book.', '1M+ experiences · 180+ countries · 1 integration', 'Bridgify runs the supply, distribution and personalization.', 'The brand keeps the customer.']
  };
  var tabs = [].slice.call(document.querySelectorAll('.dc-tab')), ind = document.getElementById('df-industry'),
    label = document.querySelector('.dc-seg-label'), title = document.querySelector('.dc-seg-title'), deck = document.querySelector('.dc-seg-deck'),
    chip = document.querySelector('.dc-chip-seg'), panel = document.querySelector('.dc-panel');
  var accent = function (s) { var i = s.indexOf('. '); if (i > 0) return s.slice(0, i + 1) + ' <em>' + s.slice(i + 2) + '</em>'; var w = s.split(' '); return w.slice(0, -3).join(' ') + ' <em>' + w.slice(-3).join(' ') + '</em>'; };
  var points = document.createElement('ol'); points.className = 'dc-points'; deck.after(points);
  function pick(tab, first) {
    var k = tab.dataset.seg, d = D[k];
    tabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
    ind.value = [].map.call(ind.options, function (o) { return o.text; })[tabs.indexOf(tab) + 1];
    var swap = function () {
      var m = inForm() && B[k]; label.textContent = d[0]; title.innerHTML = m ? accent(m[0]) : k === 'oth' ? d[1] : accent(d[1]); deck.textContent = m ? m[1] : d[2];
      points.innerHTML = B[k].slice(2).map(function (t, i) { return '<li><i>0' + (i + 1) + '</i><span>' + t + '</span></li>'; }).join('');
      chip.querySelector('svg').innerHTML = tab.querySelector('svg').innerHTML; chip.querySelector('b').textContent = d[0];
      panel.dataset.k = k; var at = panel.querySelector('.dc-acc-t'); if (at) at.textContent = k === 'oth' ? 'Read more' : 'Read more about ' + d[0];
      panel.classList.remove('is-swap');
      if (window.dcAfterSwap) window.dcAfterSwap(k);
    };
    if (first) swap(); else { panel.classList.add('is-swap'); setTimeout(swap, 180); }
  }
  var tabsEl = document.querySelector('.dc-tabs'), rightEl = document.querySelector('.dc-right'), formEl = document.querySelector('.dc-form'), indLbl = document.createElement('div'), mq = matchMedia('(max-width:599px)');
  indLbl.className = 'dc-ind-label'; indLbl.textContent = 'Your industry';
  var tabB = new URLSearchParams(location.search).get('ipad') !== 'a', mqT = matchMedia('(min-width:600px) and (max-width:1180px)'); if (tabB) document.documentElement.classList.add('dc-ipad-b');
  var inForm = function () { return mq.matches || (tabB && mqT.matches); };
  var place = function () { if (inForm()) { formEl.insertBefore(indLbl, formEl.firstChild); formEl.insertBefore(tabsEl, indLbl.nextSibling); formEl.insertBefore(panel, tabsEl.nextSibling); if (typeof openAcc === 'function') openAcc(panel, !mq.matches); } else { rightEl.insertBefore(tabsEl, rightEl.firstChild); rightEl.insertBefore(panel, tabsEl.nextSibling); if (typeof openAcc === 'function') openAcc(panel, true); if (indLbl.parentNode) indLbl.parentNode.removeChild(indLbl); } };
  place(); var replace = function () { place(); var c = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0]; if (c) pick(c, true); }; mq.addEventListener('change', replace); mqT.addEventListener('change', replace);
  var openAcc = function (box, on) { box.classList.toggle('open', on); var b = box.querySelector('.dc-acc'); if (b) b.setAttribute('aria-expanded', on ? 'true' : 'false'); if (on && box === panel && window.dcAfterSwap) setTimeout(function () { window.dcAfterSwap(panel.dataset.k); }, 30); };
  [].forEach.call(document.querySelectorAll('.dc-acc'), function (b) { b.addEventListener('click', function () { var box = b.parentNode; if (box === panel && !mq.matches) return; openAcc(box, !box.classList.contains('open')); }); });
  openAcc(panel, !mq.matches); /* phone (owner, 5 Dec): closed behind a plus, "Read more about ..."; iPad and desktop always open */
  tabs.forEach(function (t) { t.addEventListener('click', function () { pick(t); { if (!mq.matches) openAcc(panel, true); if (t.scrollIntoView) t.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); } }); });
  var q = new URLSearchParams(location.search).get('industry'), start = tabs[0];
  if (q) tabs.forEach(function (t) { if (t.dataset.seg === q) start = t; });
  pick(start, true);
  // the site's own light: a comet of nine dots rides each wire, contacts sit on the card edges, the card it reaches glows (same values as the mission board)
  var NS = 'http://www.w3.org/2000/svg', still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (x) { return Math.max(0, Math.min(1, x)); }, smooth = function (x) { x = clamp(x); return x * x * (3 - 2 * x); };
  var arrival = function (t) { return Math.pow(Math.sin(Math.PI * clamp(t / 850)), 2); };
  function glowEl(el, g) {
    el.style.filter = g > .02 ? 'drop-shadow(0 0 ' + (g * 5) + 'px rgba(244,102,73,' + (g * .75) + '))' : '';
    el.style.setProperty('border-color', g > .02 ? 'rgb(' + Math.round(246 + 9 * g) + ',' + Math.round(200 - 70 * g) + ',' + Math.round(181 - 90 * g) + ')' : '', 'important');
  }
  var rigs = [];
  function rig(container, nodes, vertical, legs) {
    var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'dc-flow'); svg.setAttribute('data-managed-contacts', ''); svg.setAttribute('aria-hidden', 'true'); container.appendChild(svg);
    var lines = document.createElementNS(NS, 'g'), contacts = document.createElementNS(NS, 'g'), dotsG = document.createElementNS(NS, 'g');
    lines.setAttribute('class', 'dc-flow-lines'); contacts.setAttribute('class', 'dc-flow-contacts'); dotsG.setAttribute('class', 'dc-flow-dots'); svg.append(lines, contacts, dotsG);
    var dots = legs.map(function () { return Array.from({ length: 9 }, function (_, i) { var c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 2.8 - i * .13); c.setAttribute('opacity', '0'); dotsG.appendChild(c); return c; }); });
    var segs = [];
    function layout() {
      var b = container.getBoundingClientRect(); svg.setAttribute('viewBox', '0 0 ' + b.width + ' ' + b.height); lines.replaceChildren(); contacts.replaceChildren(); segs = [];
      legs.forEach(function (lg) {
        var a = nodes[lg[0]].getBoundingClientRect(), z = nodes[lg[1]].getBoundingClientRect(), p, q;
        if (vertical()) { p = [a.left + a.width / 2 - b.left, a.bottom - b.top]; q = [z.left + z.width / 2 - b.left, z.top - b.top]; }
        else { p = [a.right - b.left, a.top + a.height / 2 - b.top]; q = [z.left - b.left, z.top + z.height / 2 - b.top]; }
        var l = document.createElementNS(NS, 'path'); l.setAttribute('d', 'M' + p + 'L' + q); lines.appendChild(l); segs.push({ p: p, q: q });
        [p, q].forEach(function (pt) { var c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', pt[0]); c.setAttribute('cy', pt[1]); c.setAttribute('r', 3.5); contacts.appendChild(c); });
      });
    }
    layout(); var ro = new ResizeObserver(layout); ro.observe(container); if (document.fonts) document.fonts.ready.then(layout);
    var rec = { container: container, nodes: nodes, dots: dots, segs: function () { return segs; }, legs: legs, layout: layout, ro: ro, svg: svg }; rigs.push(rec); return rec;
  }
  var isV = function () { return matchMedia('(max-width:599px)').matches; }, never = function () { return false; };
  var link = document.querySelector('.dc-link'), chips = [].slice.call(link.querySelectorAll('.dc-chip'));
  rig(link, chips, never, [[0, 1]]);
  var stepsEl = document.querySelector('.dc-steps'), cards = [].slice.call(stepsEl.querySelectorAll('li'));
  rig(stepsEl, cards, isV, [[0, 1], [1, 2]]);
  // each industry shows its solution page's own hero story, trimmed to the essentials, at readable sizes; the light runs through the [data-n] nodes in order
  var ic = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var I = { plane: ic('M3 13l18-8-6 16-3-7-9-1Z'), bed: ic('M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5'), check: ic('m5 12.5 4.5 4.5L19 7.5'), layers: ic('m12 4 9 5-9 5-9-5 9-5ZM3 14l9 5 9-5'), arrow: ic('M7 17 17 7M9 7h8v8'), brand: '<img src="assets/bridgify-favicon.svg" alt="">' };
  var im = function (f, c) { return '<img class="' + (c || '') + '" src="assets/v2/' + f + '" alt="" loading="lazy">'; };
  var dots = '<i class="dcn-dots"><s></s><s></s><s></s></i>';
  var SCENES = {
    ota: '<div class="dcn-trow">' +
      '<div class="dcn dcn-z" data-n><small>Already sold</small><p>' + I.plane + 'Flight · Booked</p><p>' + I.bed + 'Hotel · Booked</p></div>' +
      '<div class="dcn dcn-hub" data-n>' + I.brand + '<b>Bridgify</b><small>1 integration</small></div>' +
      '<div class="dcn dcn-z" data-n><small>The days in between</small><div class="dcn-tiles"><span>' + im('12-london-eye-480.jpg') + 'Morning</span><span>' + im('08-colosseum-480.jpg') + 'Afternoon</span><span>' + im('16-live-music-960.jpg') + 'Evening</span></div></div></div>',
    air: '<div class="dcn-row3">' +
      '<div class="dcn-col"><div class="dcn-step"><span>01</span>Flight confirmed</div><div class="dcn dcn-card" data-n><b class="dcn-big">TLV <i>→</i> CDG</b><p>' + I.check + 'Nov 18 · 09:40</p></div></div>' +
      '<div class="dcn-col"><div class="dcn-step"><span>02</span>Discover Paris</div><div class="dcn dcn-photo" data-n>' + im('01-seine-cruise-1600.jpg', 'dcn-cover') + '<span><b>Seine River Cruise</b></span></div></div>' +
      '<div class="dcn-col"><div class="dcn-step"><span>03</span>Experience booked</div><div class="dcn dcn-card" data-n><b>Seine River Cruise</b><p>' + I.check + 'Booking confirmed</p></div></div></div>',
    hot: '<div class="dcn-rowh"><div class="dcn dcn-hotelc" data-n>' + im('17-hotel-london-1600.jpg', 'dcn-hphoto') + '<div><small>Your hotel app</small><p>' + I.check + 'Stay confirmed</p></div></div>' +
      '<div class="dcn dcn-exps" data-n><small>Beyond your room</small>' +
      '<p>' + im('12-london-eye-480.jpg', 'dcn-thumb') + '<b>London Eye</b><u>Book</u></p>' +
      '<p>' + im('07-seine-dinner-480.jpg', 'dcn-thumb') + '<b>Thames dinner</b><u>Book</u></p>' +
      '<p>' + im('16-live-music-960.jpg', 'dcn-thumb') + '<b>Evening show</b><u>Book</u></p></div>' +
      '<div class="dcn dcn-booked" data-n><small>Booked in your app</small><div class="dcn-late"><b>London Eye</b><p>' + I.check + 'Added to your stay</p></div></div></div>',
    loy: '<div class="dcn-rowt dcn-loy">' +
      '<div class="dcn dcn-pts" data-n><small>Your points</small><b class="dcn-big"><span class="dcn-pn">84,000</span> <i>pts</i></b></div>' +
      '<div class="dcn dcn-tour" data-n>' + im('02-louvre-480.jpg', 'dcn-thumb') + '<span><small>Pay with points</small><b>Louvre after-hours tour</b><em class="dcn-cost">12,000 pts</em></span></div>' +
      '<div class="dcn dcn-redeem" data-n><small>Redeem</small><div class="dcn-late"><b>' + I.check + ' Redeemed</b><p>Louvre tour</p></div></div></div>',
    tech: '<div class="dcn-rowt"><div class="dcn dcn-code" data-n><small>Experiences API</small><code>{ "category": "Tours",<br>&nbsp;&nbsp;"booking": true }</code></div>' +
      '<div class="dcn dcn-hub dcn-hubs" data-n>' + I.brand + '<b>Bridgify</b></div>' +
      '<div class="dcn dcn-prod" data-n><div class="dcn-tiles"><span>' + im('02-louvre-480.jpg') + 'Louvre</span><span>' + im('06-wine-cheese-480.jpg') + 'Food</span><span>' + im('16-live-music-960.jpg') + 'Live</span></div></div></div>',
    app: '<div class="dcn-rowt"><div class="dcn dcn-phone" data-n><small>Your app wallet</small><b class="dcn-big">€184.20</b><div class="dcn-ico"><span>Pay</span><span>Ride</span><span class="on">Experiences</span></div></div>' +
      '<div class="dcn dcn-list" data-n><p>' + im('16-live-music-960.jpg', 'dcn-thumb') + '<span><b>Live concert</b><em>Sat · €79</em></span><u>Book</u></p><p>' + im('14-beach-club-480.jpg', 'dcn-thumb') + '<span><b>Beach club day</b><em>Sun · €70</em></span><u>Book</u></p></div></div>'
  };
  var stage = document.querySelector('.dc-stage'), current = null, panelEl = document.querySelector('.dc-panel'), stageRig = null;
  function showStage(k) {
    if (stageRig) { stageRig.ro.disconnect(); stageRig.svg.remove(); rigs.splice(rigs.indexOf(stageRig), 1); stageRig = null; }
    var sc = SCENES[k]; panelEl.classList.toggle('has-stage', !!sc); current = k; stage.innerHTML = ''; panelEl.classList.toggle('no-art', !sc); if (!sc) return;
    var wrap = document.createElement('div'); wrap.className = 'dcn-wrap'; wrap.innerHTML = sc; stage.appendChild(wrap);
    var els = [].slice.call(wrap.querySelectorAll('[data-n]')), legs = els.slice(1).map(function (_, i) { return [i, i + 1]; });
    stageRig = rig(stage, els, isV, legs);
  }
  window.dcAfterSwap = function (k) { showStage(k); if (rigs[0]) setTimeout(function () { rigs[0].layout(); if (stageRig) stageRig.layout(); }, 60); };
  window.dcAfterSwap(tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0].dataset.seg);
  var HOOKS = {
    loy: function (t, st) {
      var n = 84000 - Math.round(12000 * smooth((t - 1700) / 800)), pn = st.querySelector('.dcn-pn'), cost = st.querySelector('.dcn-cost'), late = st.querySelector('.dcn-late'), paid = t > 2500 && t < 5000;
      pn.textContent = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      cost.classList.toggle('is-done', paid); cost.textContent = paid ? '✓ Paid with 12,000 pts' : '12,000 pts';
      late.style.opacity = clamp((t - 3500) / 450) * (1 - clamp((t - 5000) / 300));
    },
    hot: function (t, st) {
      var row = st.querySelector('.dcn-exps p'), u = row.querySelector('u'), late = st.querySelector('.dcn-late'), on = t > 1700 && t < 5000, booked = t > 2350 && t < 5000;
      row.classList.toggle('pick', on); u.classList.toggle('is-done', booked); u.textContent = booked ? '✓ Booked' : 'Book';
      late.style.opacity = clamp((t - 3500) / 450) * (1 - clamp((t - 5000) / 300));
    }
  };
  var elapsed = 0, last = 0, frame = 0, visible = false;
  function draw(t) {
    rigs.forEach(function (r) {
      var segs = r.segs(), n = r.legs.length;
      r.nodes.forEach(function (el) { glowEl(el, 0); });
      r.dots.forEach(function (row, k) {
        var start = k * 2350, s = segs[k]; if (!s) return;
        row.forEach(function (d, i) {
          var local = t - start - i * 90, alpha = 1 - i * .065;
          if (local >= 0 && local < 1600) { var u = smooth(local / 1600); d.setAttribute('cx', s.p[0] + (s.q[0] - s.p[0]) * u); d.setAttribute('cy', s.p[1] + (s.q[1] - s.p[1]) * u); d.setAttribute('opacity', Math.min(1, local / 1600 * 10) * alpha); }
          else d.setAttribute('opacity', 0);
        });
      });
      glowEl(r.nodes[0], arrival(t));
      r.legs.forEach(function (lg, k) { var g = arrival(t - k * 2350 - 1600); if (g > 0) glowEl(r.nodes[lg[1]], g); });
    });
    if (HOOKS[current] && stage.firstChild) HOOKS[current](t, stage);
  }
  function tick(now) { frame = 0; if (!visible || document.hidden || still) { last = 0; return; } if (last) elapsed += Math.min(now - last, 60); last = now; draw(elapsed % 5300); frame = requestAnimationFrame(tick); }
  function resume() { cancelAnimationFrame(frame); frame = 0; last = 0; if (visible && !document.hidden && !still) frame = requestAnimationFrame(tick); }
  new IntersectionObserver(function (e) { visible = e.some(function (x) { return x.isIntersecting; }); resume(); }, { threshold: .1 }).observe(document.querySelector('.dc-wrap'));
  var wrapEl = document.querySelector('.dc-wrap'), barCheck = function () { var r = wrapEl.getBoundingClientRect(); document.documentElement.classList.toggle('dc-bar-off', r.bottom < innerHeight * .8 || r.top > innerHeight); };
  addEventListener('scroll', barCheck, { passive: true }); addEventListener('resize', barCheck); barCheck();
  document.addEventListener('visibilitychange', resume);
  matchMedia('(max-width:599px)').addEventListener('change', function () { rigs.forEach(function (r) { r.layout(); }); });
})();
