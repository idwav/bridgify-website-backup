#!/usr/bin/env python3
"""Render pages exactly as on devices: WebKit (Safari engine) with the real viewport, pixel ratio, touch and mobile emulation.
Usage: python3 scripts/device-preview.py   (server on :8080). Writes PNGs and output/device-preview/index.html."""
import asyncio, html, pathlib
from playwright.async_api import async_playwright
OUT = pathlib.Path('output/device-preview'); OUT.mkdir(parents=True, exist_ok=True)
BASE = 'http://localhost:8080/'
PAGES = [('otas-hero','otas.html?version=2','#section-1'),('otas-aggregation','otas.html?version=2','#section-2'),('otas-recommend','otas.html?version=2','#section-3'),
 ('loyalty-market-signal','loyalty-finance.html?version=2','#market-signal'),('developers-performance','developers.html?version=2','#performance'),
 ('careers-hero','careers.html?version=2',None),('careers-problems','careers.html?version=2','#problems')]
DEVICES = [('Phone','iPhone 390x844',390,844,3,True),('iPad','portrait 834x1112',834,1112,2,True),('iPad Pro','portrait 1024x1366',1024,1366,2,True),
 ('iPad','landscape 1194x834',1194,834,2,True),('Desktop','1440x900',1440,900,1,False)]
async def main():
    async with async_playwright() as p:
        b = await p.webkit.launch()
        for key, url, sel in PAGES:
            for name, desc, w, h, dpr, mobile in DEVICES:
                ctx = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=dpr, is_mobile=mobile, has_touch=mobile)
                pg = await ctx.new_page()
                await pg.goto(BASE + url, wait_until='networkidle'); await pg.wait_for_timeout(1200)
                if sel:
                    go = "s=>{const e=document.querySelector(s);document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,e.getBoundingClientRect().top+scrollY-(innerWidth>=1024?64:0))}"
                    for _ in range(3):
                        await pg.evaluate(go, sel); await pg.wait_for_timeout(900)
                await pg.wait_for_timeout(2200)
                f = f"{key}-{name.lower().replace(' ','')}-{w}.png"
                await pg.screenshot(path=str(OUT / f))
                await ctx.close()
        await b.close()
    cells = ''
    for key, url, sel in PAGES:
        cells += f'<h2>{html.escape(key)}</h2><div class="r">' + ''.join(f'<figure><figcaption>{n} <small>{d}</small></figcaption><img src="{key}-{n.lower().replace(" ","")}-{w}.png" width="{max(120,int(w*.3))}"></figure>' for n, d, w, h, _, _ in DEVICES) + '</div>'
    (OUT / 'index.html').write_text('<!doctype html><meta charset=utf-8><title>Device renders</title><style>body{background:#0d0908;color:#eee9de;font:14px sans-serif;margin:20px}h2{color:#FFB194;margin:28px 0 8px}.r{display:flex;gap:20px;align-items:flex-start;overflow-x:auto}figure{margin:0;flex:none}figcaption{color:#C7B5A5;margin-bottom:6px}small{color:#8d7f76}img{display:block;border:1px solid #f6c8b566;border-radius:8px}</style>' + cells)
asyncio.run(main())
