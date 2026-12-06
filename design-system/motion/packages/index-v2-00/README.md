# Home · One connection. A million+ travel experiences, matched to every customer.

Package `index-v2-00` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/?version=2#home). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/index-v2-00/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- Scroll drives one continuous film (assets/hero-world/take-d.mp4 on desktop and tablet, take-m.mp4 on phones): storm, grid, cable, the camera follows the cable to a phone; at the top a 5s storm loop (loop.mp4) plays; it starts and ends on the film's first frame. On the first scroll it speeds up smoothly (to 4x within 0.35s) to its own last frame and hands over to the film there, so the same cards carry on; back at the very top the loop takes over again from its start; the phone screen shows the White-Label Marketplace store itself (marketplace.html?embed=phone: the store alone, no settings panel or browser bar, a 390x824 page scaled into the 300x634 screen); it comes on as the camera arrives (film 20.2s), positioned on the phone screen measured in every frame of the film (PATH, 18.0-23.04s) and the frame actually shown; when the store comes on, the customer types Paris and taps Search, and the store switches to the results: a wide Louvre card, then Seine | food tour and live music | weather (marketplace-customization.js embed hook window.__mk); desktop and tablet: a glass chip beside the phone, 'Try a brand' and four colours, rises in once the results show; every 3.2s it presses the next colour visibly and the store rebrands (Your brand, Horizon, Roam, Afterhours); a visitor's click pauses this for 9s; scrolling back, the store fades out in 0.3s and stays out; it builds again when the visitor comes forward to the phone; desktop and tablet: the header shows only the logo while the film plays and opens again with the store (rule.header-hero); reduce motion: one screen with the last frame (end.jpg) and the store already on; no video loads and the scroll is never held; phone: the Hub sorts itself from the tangle into order, then the buttons rise in (label, title and intro, tangle, sort, buttons).

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (573 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `hero-v2.js`: from `hero-v2.js`.
- `hero-funnel-v2.js`: from `hero-funnel-v2.js`.
- `hero-stack-v3.js`: from `hero-stack-v3.js`.
- `wide__pages__index-v2.js`: from `wide/pages/index-v2.js`.
- `mobile/`: from `mobile/load.js`.
- `hero-world.js`: from `hero-world.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
