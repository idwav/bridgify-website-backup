#!/usr/bin/env python3
"""Build the Bridgify library page (design-system/library.html): every image, film, logo, font, icon and page
illustration the site uses, to look at and download.

Sources (nothing here is typed by hand):
  assets.json    every file the pages load (photos, films, vectors, fonts), the logos and the icon set
  elements.json  every illustration drawn in the pages themselves (inline SVG, canvas, video), exported as
                 assets/elements/<id>.svg (standalone, with the site's styles written on each shape) and
                 img/elements/<id>.webp (how it looks on the page, at 2x)

Run (from the repo root):
  python3 design-system/library.py                  write library.html
  python3 design-system/library.py --check          fail if library.html is stale or a listed file is missing
  python3 design-system/library.py --export <dir>   copy every local file into <dir>/<kind>/ for a hand-over zip
"""
import html, json, os, shutil, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
A = json.load(open(os.path.join(HERE, 'assets.json')))
E = json.load(open(os.path.join(HERE, 'elements.json')))
T = json.load(open(os.path.join(HERE, 'tokens.json')))
esc = html.escape

KIND_LABEL = {'logo': 'Logos', 'image': 'Photos and images', 'video': 'Films', 'vector': 'Vector files',
              'element': 'Page illustrations', 'icon': 'Icons', 'font': 'Fonts'}


def items():
    """One list of everything, each with kind, a path relative to the repo root, a preview and the pages."""
    out, seen = [], set()
    for p in A['logos']:
        st = next((f.get('status', '') for f in A['files'] if f['path'] == p), '')
        out.append({'kind': 'logo', 'path': p, 'pages': ['every page'] if 'hbx-cream' in p else [], 'note': 'Header logo since 30 Nov 2026' if 'hbx-cream' in p else st})
        seen.add(p)
    for f in A['files']:
        p = f['path']
        if p in seen or p.startswith('http') or f.get('external') or 'bridgify-logo' in p or 'bridgify-favicon' in p or f.get('status'):
            continue
        k = f['kind'] if f['kind'] in ('image', 'video', 'vector', 'font') else 'image'
        out.append({'kind': k, 'path': p, 'pages': f.get('pages', []), 'kb': f.get('kb'), 'note': f.get('status') or f.get('note') or ''})
    for i in A['icons']:
        out.append({'kind': 'icon', 'path': i['file'], 'pages': i.get('pages', []), 'name': i['id'], 'note': ('same drawing as ' + i['same_as']) if i.get('same_as') else ''})
    for e in E:
        if e['tag'] == 'video' or not e.get('png'):
            continue  # the hero films are listed under Films; an element with no picture is not useful on its own
        out.append({'kind': 'element', 'path': 'design-system/' + (e.get('svg') or e.get('png', '')), 'png': 'design-system/' + e['png'] if e.get('png') else '',
                    'pages': [e['page']], 'name': e['id'], 'size': f"{e['w']}×{e['h']}",
                    'note': ' · '.join(x for x in [e.get('section_title', ''), {'canvas': 'drawn by script (canvas): see the motion package', 'video': 'film: ' + e.get('src', '').split('/')[-1].split('?')[0]}.get(e['tag'], '')] if x)})
    return out


def rel(p):
    """Path from design-system/library.html to a repo-root path."""
    return p[len('design-system/'):] if p.startswith('design-system/') else '../' + p


def card(it):
    k, p = it['kind'], it['path']
    src = rel(it.get('png') or p)
    if k == 'video':
        prev = f'<video src="{esc(rel(p))}" muted loop playsinline preload="metadata" onmouseenter="this.play()" onmouseleave="this.pause()"></video>'
    elif k == 'font':
        fam = 'Chillax' if 'Chillax' in p else 'Sofia Sans'
        prev = f'<div class="fontprev" style="font-family:\'{fam}\'">Aa Bb 123</div>'
    else:
        prev = f'<img src="{esc(src)}" alt="" loading="lazy">'
    name = it.get('name') or os.path.basename(p)
    meta = ' · '.join(x for x in [it.get('size', ''), f"{it['kb']} KB" if it.get('kb') else '', ', '.join(it['pages'][:4]) + ('…' if len(it['pages']) > 4 else '')] if x)
    links = f'<a href="{esc(rel(p))}" download>{esc(os.path.splitext(p)[1][1:].upper() or "file")}</a>'
    if it.get('png') and it['png'] != p:
        links = f'<a href="{esc(rel(it["png"]))}" download>Image</a> <a href="{esc(rel(p))}" download>SVG layer</a>'
    return (f'<figure class="it k-{k}" data-kind="{k}" data-pages="{esc(" ".join(it["pages"]))}"><div class="pv">{prev}</div>'
            f'<figcaption><b>{esc(name)}</b><span class="m">{esc(meta)}</span>{("<span class=n>" + esc(it["note"]) + "</span>") if it.get("note") else ""}'
            f'<span class="dl">{links}</span><code>{esc(p)}</code></figcaption></figure>')


def page():
    its = items()
    groups = ''
    for k in KIND_LABEL:
        g = [i for i in its if i['kind'] == k]
        if g:
            groups += f'<section id="{k}" data-kind="{k}"><h2>{KIND_LABEL[k]} <span>{len(g)}</span></h2><div class="grid g-{k}">{"".join(card(i) for i in g)}</div></section>'
    pages = sorted({p for i in its for p in i['pages'] if p != 'every page'})
    chips = ''.join(f'<button type="button" data-k="{k}">{v}</button>' for k, v in KIND_LABEL.items())
    opts = ''.join(f'<option>{esc(p)}</option>' for p in pages)
    v = T['meta']['version']
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Bridgify library</title>
<!-- Generated by design-system/library.py from assets.json and elements.json; do not edit by hand. -->
<style>
@font-face{{font-family:Chillax;src:url("../Chillax_Complete/Fonts/OTF/Chillax-Light.otf");font-weight:300}}
@font-face{{font-family:Chillax;src:url("../Chillax_Complete/Fonts/OTF/Chillax-Medium.otf");font-weight:500}}
@font-face{{font-family:"Sofia Sans";src:url("../Sofia_Sans/SofiaSans-VariableFont_wght.ttf");font-weight:100 900}}
:root{{--bg:#180F10;--panel:#221819;--text:#EEE9DE;--body:#D7C9BD;--muted:#B9A99F;--coral:#F46649;--line:rgba(238,233,222,.18)}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--text);font:400 16px/1.5 "Sofia Sans",system-ui,sans-serif}}
header,main{{max-width:1560px;margin:0 auto;padding:0 max(24px,4vw)}}
header{{padding-top:48px;padding-bottom:24px;border-bottom:1px solid var(--line)}}
h1{{font:300 clamp(36px,3vw,44px)/1.1 Chillax,sans-serif;margin:0 0 12px}}h2{{font:300 28px/1.2 Chillax,sans-serif;margin:48px 0 20px}}h2 span{{color:var(--muted);font-size:16px;margin-left:8px}}
.lead{{color:var(--body);max-width:72ch;margin:0 0 8px}}.lead code,code{{font:12px/1.4 ui-monospace,Menlo,monospace;color:var(--muted)}}
a{{color:var(--coral)}}
.bar{{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:20px}}
.bar button,.bar select{{background:transparent;color:var(--text);border:1px solid var(--line);border-radius:10px;padding:8px 14px;font:inherit;font-size:14px;cursor:pointer}}
.bar button.on{{border-color:var(--coral);color:var(--coral)}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px}}
.g-icon{{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}}.g-element,.g-logo{{grid-template-columns:repeat(auto-fill,minmax(320px,1fr))}}
.it{{margin:0;background:var(--panel);border:1px solid var(--line);border-radius:12px;overflow:hidden;display:flex;flex-direction:column}}
.pv{{aspect-ratio:4/3;display:grid;place-items:center;background:#120b0c;overflow:hidden}}.pv.light{{background:#EEE9DE}}
.k-logo .pv{{aspect-ratio:16/7}}.k-icon .pv{{aspect-ratio:1}}.k-icon .pv img{{width:44px;height:44px;object-fit:contain}}
.pv img,.pv video{{width:100%;height:100%;object-fit:contain}}.k-image .pv img{{object-fit:cover}}
.fontprev{{font-size:44px;font-weight:300}}
figcaption{{padding:12px 14px 14px;display:flex;flex-direction:column;gap:4px;font-size:14px}}
figcaption b{{font-weight:600;word-break:break-word}}.m,.n{{color:var(--muted);font-size:13px}}.n{{color:var(--body)}}
.dl{{display:flex;gap:12px;font-size:13px;font-weight:600}}figcaption code{{word-break:break-all}}
[hidden]{{display:none!important}}
@media (max-width:599px){{.grid,.g-element,.g-logo{{grid-template-columns:1fr 1fr}}.g-icon{{grid-template-columns:repeat(3,1fr)}}figcaption code{{display:none}}}}
</style></head><body>
<header><h1>Bridgify library</h1>
<p class="lead">Every image, film, logo, font, icon and page illustration the site uses ({len(its)} items), taken from what the 21 pages load and draw on main. Design system {esc(v)}. Back to the <a href="index.html">design system</a>.</p>
<p class="lead">Page illustrations are the diagrams and visuals inside the pages. The image (WebP, 2x) shows each one whole, as it looks on the page. The SVG holds only the part drawn in SVG, with the site's colours written on each shape: often just the lines and wires, because the boxes, text and photos around them are HTML and CSS. To rebuild a diagram, use its motion package or the page source, and the image as the reference. Animated ones also have a runnable package in <a href="index.html#motion">Motion</a>. For a hand-over folder of every file: <code>python3 design-system/library.py --export &lt;folder&gt;</code>.</p>
<div class="bar"><button type="button" data-k="" class="on">All</button>{chips}<select aria-label="Page"><option value="">Every page</option>{opts}</select></div></header>
<main>{groups}</main>
<script>
const bar=document.querySelector('.bar');let K='',P='';
function apply(){{document.querySelectorAll('.it').forEach(f=>f.hidden=(K&&f.dataset.kind!==K)||(P&&!f.dataset.pages.split(' ').includes(P)));
 document.querySelectorAll('main section').forEach(s=>s.hidden=![...s.querySelectorAll('.it')].some(f=>!f.hidden));}}
bar.addEventListener('click',e=>{{const b=e.target.closest('button');if(!b)return;K=b.dataset.k;bar.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));apply()}});
bar.querySelector('select').addEventListener('change',e=>{{P=e.target.value;apply()}});
</script>
</body></html>
'''


def missing():
    out = []
    for it in items():
        for p in (it['path'], it.get('png')):
            if p and not os.path.exists(os.path.join(ROOT, p)):
                out.append(p)
    return out


def main():
    target = os.path.join(HERE, 'library.html')
    if '--export' in sys.argv:
        dest = sys.argv[sys.argv.index('--export') + 1]
        n = 0
        for it in items():
            for p in {it['path'], it.get('png') or it['path']}:
                src = os.path.join(ROOT, p)
                if os.path.exists(src):
                    d = os.path.join(dest, KIND_LABEL[it['kind']].lower().replace(' ', '-'))
                    os.makedirs(d, exist_ok=True)
                    shutil.copy(src, os.path.join(d, os.path.basename(p))); n += 1
        print(f'{n} files copied to {dest}')
        return
    html_ = page()
    miss = missing()
    if '--check' in sys.argv:
        stale = not os.path.exists(target) or open(target).read() != html_
        if stale or miss:
            print('library.html is stale' if stale else '', *(f'missing: {m}' for m in miss), sep='\n')
            sys.exit(1)
        print('library.html is current; every listed file exists')
        return
    open(target, 'w').write(html_)
    print(f'library.html: {len(items())} items' + (f'; MISSING {miss}' if miss else ''))


if __name__ == '__main__':
    main()
