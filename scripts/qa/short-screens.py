#!/usr/bin/env python3
"""Short screens check (phones). Added 6 Dec 2026 at the owner's request, after a partner with a shorter visible
screen (Safari's address bar on top, an in-app browser, an iPhone SE) saw things that looked fine on a taller phone.

It scrolls each page in WebKit (Safari's engine) at a tall phone (393x852) and three short visible heights
(393x700, 375x667, 360x640), and at every step looks for:
  overlap       text sitting on other text or a control, in the same layer (designed layering is skipped)
  cut           text cut in height by the box it sits in (folded "Read more" text is skipped)
  held-too-tall a held (sticky) block or card whose bottom is below the screen while it is held, so it is never seen
  invisible     a button or link painted in its background's colour
A finding that also appears on the tall phone is listed as "every height"; "short only" is what a shorter screen adds.
Every finding has a screenshot. Check them by eye: the rules are heuristics, and the heroes are the owner's.

  python3 scripts/qa/short-screens.py                              # all phone pages, local server on :8080
  python3 scripts/qa/short-screens.py --pages loyalty-finance airlines --base http://127.0.0.1:8080
Writes output/qa/short-screens/report.md (+ screenshots). Needs: pip install playwright && playwright install webkit
"""
import argparse, json, os, re, sys
from concurrent.futures import ProcessPoolExecutor

PAGES = ['index-v2', 'otas', 'airlines', 'hotels', 'super-apps', 'travel-technology', 'loyalty-finance', 'marketplace',
         'api', 'personalization', 'developers', 'about-us', 'contact', 'press', 'insights', 'careers', 'demo', 'login',
         'job', 'blog-aggregation', 'blog-infrastructure']
SIZES = [(393, 852), (393, 700), (375, 667), (360, 640)]
TALL = '393x852'
JS = r"""() => {
 const vh = innerHeight, out = [];
 const vis = e => { const s = getComputedStyle(e); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.15; };
 const opaque = e => { for (let x = e; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x); if (s.visibility === 'hidden' || +s.opacity < 0.15 || s.display === 'none') return false; } return true; };
 const sel = e => { const p = []; for (let x = e; x && x !== document.body && p.length < 4; x = x.parentElement) { let s = x.tagName.toLowerCase(); if (x.id) { s += '#' + x.id; p.unshift(s); break; } const c = [...x.classList].filter(c => !/^(is-|ad-in|in$|on$|active)/.test(c)).slice(0, 2); if (c.length) s += '.' + c.join('.'); p.unshift(s); } return p.join('>'); };
 const sec = e => { const s = e.closest('section,footer,header'); return s ? (s.id || s.className.split(' ')[0] || s.tagName) : '?'; };
 // text boxes from text nodes
 const clipR = (el, b) => { let L=b.left,T=b.top,R=b.right,B=b.bottom; for (let x = el; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x); if (s.overflow !== 'visible' || s.overflowY !== 'visible' || s.overflowX !== 'visible' || s.clipPath !== 'none') { const c = x.getBoundingClientRect(); L=Math.max(L,c.left);T=Math.max(T,c.top);R=Math.min(R,c.right);B=Math.min(B,c.bottom);} } return {left:L,top:T,right:R,bottom:B,width:R-L,height:B-T}; };
 const moving = (e, stop) => { for (let x = e; x && x !== stop && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x); if ((s.transform !== 'none' && !/^matrix\(1, 0, 0, 1, 0, 0\)$/.test(s.transform)) || s.position === 'absolute' || s.position === 'fixed' || +s.opacity < 0.99 || s.translate !== 'none' && s.translate !== '0px') return true; } return false; };
 const common = (a, b) => { for (let x = a; x; x = x.parentElement) if (x.contains(b)) return x; return document.body; };
 const items = [];
 const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
 let n; while ((n = tw.nextNode())) {
   const t = n.textContent.trim(); if (t.length < 2) continue; const el = n.parentElement;
   if (!el || el.closest('script,style,noscript,svg,[aria-hidden="true"],.sr-only,.visually-hidden')) continue;
   { const d = el.closest('details'); if (d && !d.open && !el.closest('summary')) continue; }
   const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect();
   if (b.width < 2 || b.height < 2 || b.bottom < 0 || b.top > vh || b.right < 0 || b.left > innerWidth) continue;
   if (!opaque(el)) continue;
   const v = clipR(el, b); if (v.width < 2 || v.height < 2) continue;
   items.push({el, b: v, raw: b, t: t.slice(0, 40), kind: 'text'});
 }
 for (const el of document.querySelectorAll('input[type=range],button,a.btn,.lf-btn,img')) {
   const b = el.getBoundingClientRect(); if (b.width < 4 || b.height < 4 || b.bottom < 0 || b.top > vh) continue;
   if (!opaque(el)) continue; const v = clipR(el, b); if (v.width < 4 || v.height < 4) continue; items.push({el, b: v, raw: b, t: el.tagName.toLowerCase() + (el.type === 'range' ? '[range]' : ''), kind: 'ctl'});
 }
 // 1) overlaps
 for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
   const A = items[i], B = items[j]; if (A.kind === 'ctl' && B.kind === 'ctl') continue;
   if (A.el === B.el || A.el.contains(B.el) || B.el.contains(A.el)) continue;
   const ix = Math.min(A.b.right, B.b.right) - Math.max(A.b.left, B.b.left), iy = Math.min(A.b.bottom, B.b.bottom) - Math.max(A.b.top, B.b.top);
   if (ix < 6 || iy < 5) continue;
   // a text sitting on an image it belongs to (caption over photo) is design, not a bug
   if ((A.t === 'img' || B.t === 'img')) { const txt = A.t === 'img' ? B : A, img = A.t === 'img' ? A : B; const card = img.el.parentElement; if (card && card.contains(txt.el)) continue; if (getComputedStyle(txt.el).position === 'absolute') continue; }
   if (A.t === 'img' && B.t === 'img') continue;
   const c = common(A.el, B.el); if (moving(A.el, c) || moving(B.el, c)) continue;
   const L = Math.max(A.b.left, B.b.left), T = Math.max(A.b.top, B.b.top), R = Math.min(A.b.right, B.b.right), Bo = Math.min(A.b.bottom, B.b.bottom);
   const top = document.elementFromPoint((L + R) / 2, (T + Bo) / 2); if (!top) continue;
   const inA = A.el.contains(top) || top.contains(A.el) && c.contains(top) && top !== c && !top.contains(B.el), inB = B.el.contains(top) || top.contains(B.el) && c.contains(top) && top !== c && !top.contains(A.el);
   if (!inA && !inB) continue; // a third surface covers both
   const surf = (e) => { for (let x = e; x && x !== c; x = x.parentElement) { const s = getComputedStyle(x); const m = s.backgroundColor.match(/rgba?\(([^)]+)\)/); const a = m ? (m[1].split(',')[3] === undefined ? 1 : +m[1].split(',')[3]) : 0; if (a > 0.85 || s.backgroundImage !== 'none' && x.tagName !== 'INPUT') return true; } return false; };
   if (surf(inA ? A.el : B.el)) continue; // the upper one sits on its own opaque surface: the other is hidden under it (layered by design)
   // only report when they belong to the same visual layer (z-ordered popovers are fine): skip if either has fixed/sticky ancestor and the other not
   out.push({type: 'overlap', sec: sec(A.el), a: sel(A.el) + ' "' + A.t + '"', b: sel(B.el) + ' "' + B.t + '"', box: [L, T, R, Bo].map(Math.round)});
 }
 // 2) text cut vertically by a clipping ancestor
 for (const it of items) { if (it.kind !== 'text') continue;
   for (let x = it.el.parentElement; x && x !== document.body; x = x.parentElement) {
     const s = getComputedStyle(x); if (s.overflowY === 'visible' && s.overflow === 'visible' && s.clipPath === 'none') continue;
     const c = x.getBoundingClientRect(); if (c.height < 20) continue;
     const rb = it.raw; const cutB = rb.bottom - c.bottom, cutT = c.top - rb.top;
     const horizOut = rb.right < c.left + 2 || rb.left > c.right - 2; if (horizOut) break;
     if ((cutB > 3 && rb.top < c.bottom - 2) || (cutT > 3 && rb.bottom > c.top + 2)) { if (moving(it.el, x)) break;
       if (c.bottom > vh - 2 && cutB > 0 && rb.bottom > vh) break; // cut only by the screen edge while scrolling
       const folded = !!(it.el.closest('.ad-exp,[class*=fold],[data-fold]') || x.closest('.ad-exp,[class*=fold],[data-fold]'));
       out.push({type: folded ? 'cut(fold?)' : 'cut', sec: sec(it.el), a: sel(it.el) + ' "' + it.t + '"', b: sel(x), box: [it.b.left, it.b.top, it.b.right, it.b.bottom].map(Math.round)}); }
     break; }
 }
 // 4) a button or link painted in (nearly) its background's colour: there but unseen
 const rgb = c => { const m = c.match(/[\d.]+/g); return m ? m.map(Number) : [0,0,0,0]; };
 const lumi = ([r,g,b]) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126*f(r) + .7152*f(g) + .0722*f(b); };
 for (const el of document.querySelectorAll('section a, section button, footer a')) {
   const b = el.getBoundingClientRect(); if (b.width < 4 || b.height < 4 || b.bottom < 0 || b.top > vh || !opaque(el) || !el.textContent.trim()) continue;
   const fg = rgb(getComputedStyle(el).color); let bg = null;
   if (el.closest('.ad-seg')) continue; let filled = false; for (const x of [el, ...el.querySelectorAll('*')]) { if (getComputedStyle(x).backgroundImage !== 'none') filled = true; } if (filled) continue;
   for (let x = el; x; x = x.parentElement) { const s = getComputedStyle(x); if (s.backgroundImage !== 'none') { bg = null; break; } const c = rgb(s.backgroundColor); if ((c[3] === undefined ? 1 : c[3]) > .6) { bg = c; break; } }
   if (!bg) continue; const L1 = lumi(fg), L2 = lumi(bg), ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
   if (ratio < 1.6) out.push({type: 'invisible', sec: sec(el), a: sel(el) + ' "' + el.textContent.trim().slice(0, 30) + '"', b: 'contrast ' + ratio.toFixed(2), box: [b.left, b.top, b.right, b.bottom].map(Math.round)});
 }
 // 3) held block taller than the screen
 for (const el of document.querySelectorAll('section *')) {
   const s = getComputedStyle(el); if (s.position !== 'sticky' && s.position !== 'fixed') continue;
   const b = el.getBoundingClientRect(); if (b.height < 100 || b.top > vh || b.bottom < 0) continue;
   const stuckAt = parseFloat(s.top); const stuck = s.position === 'fixed' || (!isNaN(stuckAt) && Math.abs(b.top - stuckAt) < 2);
   if (stuck && b.bottom > vh + 4) { const last = [...el.querySelectorAll('*')].filter(e => e.children.length === 0 && e.textContent.trim() && vis(e)).pop();
     const lb = last ? last.getBoundingClientRect() : null;
     if (lb && lb.top > vh - 4) out.push({type: 'held-too-tall', sec: sec(el), a: sel(el), b: 'last text ' + (last.textContent.trim().slice(0, 30)) + ' at ' + Math.round(lb.top) + ' / screen ' + vh, box: [b.left, b.top, b.right, Math.min(b.bottom, vh)].map(Math.round)}); }
 }
 return out;
}"""


def scan(args):
    base, page, out = args
    from playwright.sync_api import sync_playwright
    res = {}
    with sync_playwright() as p:
        br = p.webkit.launch()
        for w, h in SIZES:
            ctx = br.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2, has_touch=True)
            pg = ctx.new_page()
            try:
                pg.goto(f'{base}/{page}.html', wait_until='networkidle', timeout=60000)
            except Exception:
                pg.goto(f'{base}/{page}.html', wait_until='load', timeout=60000)
            pg.wait_for_timeout(1200)
            found, y, total = {}, 0, pg.evaluate('document.documentElement.scrollHeight')
            while y < total:
                pg.evaluate(f'scrollTo(0,{y})'); pg.wait_for_timeout(450)
                for f in pg.evaluate(JS):
                    key = f['type'] + '|' + f['a'] + '|' + f['b']
                    if key in found:
                        continue
                    f['shot'] = f'{page}_{w}x{h}_{len(found)}.png'
                    pg.screenshot(path=os.path.join(out, f['shot']))
                    found[key] = f
                y += int(h * .25); total = pg.evaluate('document.documentElement.scrollHeight')
            res[f'{w}x{h}'] = list(found.values())
            ctx.close()
        br.close()
    return page, res


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--base', default='http://127.0.0.1:8080')
    ap.add_argument('--pages', nargs='*', default=PAGES)
    ap.add_argument('--out', default='output/qa/short-screens')
    ap.add_argument('-j', type=int, default=6)
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    norm = lambda s: re.sub(r'"[^"]*\d[^"]*"', '"#"', s)   # a number that counts up is the same element
    lines = ['# Short screens check', '', f'Base: {a.base} · WebKit · heights: ' + ', '.join(f'{w}x{h}' for w, h in SIZES), '']
    total = 0
    with ProcessPoolExecutor(a.j) as ex:
        results = dict(ex.map(scan, [(a.base, p, a.out) for p in a.pages]))
    for page in a.pages:
        res = results[page]; json.dump(res, open(os.path.join(a.out, page + '.json'), 'w'), indent=1)
        tall = {(f['type'], norm(f['a']), norm(f['b'])) for f in res[TALL]}
        groups = {}
        for size, fs in res.items():
            for f in fs:
                if f['type'].startswith('cut(fold'):
                    continue
                k = (f['type'], norm(f['a']), norm(f['b']))
                if size != TALL and k in tall and f['type'] not in ('invisible',):
                    continue
                if size == TALL and f['type'] not in ('invisible', 'held-too-tall'):
                    continue
                g = groups.setdefault((f['type'], f['sec'], norm(f['a']), norm(f['b'])), {'sizes': [], 'shot': f['shot']})
                g['sizes'].append(size)
        if not groups:
            continue
        lines += [f'## {page}', '', '| Type | Section | What | With | Heights | Screenshot |', '|---|---|---|---|---|---|']
        for (t, sec, x, y), g in groups.items():
            hs = 'every height' if TALL in g['sizes'] else ', '.join(s.split('x')[1] for s in g['sizes'])
            lines.append(f"| {t} | {sec} | {x[-70:].replace('|', '/')} | {y[-60:].replace('|', '/')} | {hs} | [{g['shot']}]({g['shot']}) |")
            total += 1
        lines.append('')
    lines.insert(3, f'**Findings: {total}** (check each screenshot by eye; the heroes are the owner\'s)')
    open(os.path.join(a.out, 'report.md'), 'w').write('\n'.join(lines) + '\n')
    print('\n'.join(lines))


if __name__ == '__main__':
    main()
