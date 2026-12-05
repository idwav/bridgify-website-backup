# Home · One connection. A million+ travel experiences, matched to every customer.

Package `index-v2-00` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/?version=2#home). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/index-v2-00/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- Scroll drives one continuous film (assets/hero-world/take-d.mp4 on desktop and tablet, take-m.mp4 on phones): storm, grid, cable, the camera follows the cable to a phone; the White-Label store comes on inside the phone once the camera stops (screen position tracked frame by frame in hero-world.js), and the page holds on the hero until it has built; a short loop (loop.mp4) plays while waiting; a thin coral line shows how much of the film has arrived on a slow connection; reduce motion: one screen with the last frame (end.jpg) and the store already on; no video loads and the scroll is never held; phone: the Hub sorts itself from the tangle into order, then the buttons rise in (label, title and intro, tangle, sort, buttons).

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (560 rules), with media queries,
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
