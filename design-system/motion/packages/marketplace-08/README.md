# Marketplace · Activation and growth

Package `marketplace-08` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/marketplace.html?version=2#marketplace-activation). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/marketplace-08/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- numbered accordion beside a stage: the open item's scene plays and its coral bar fills over 7s, then the next item opens; stops out of view, on hover or focus, and with Pause; reduce motion: bars full, no autoplay; without JavaScript the first item is open with its scene shown; the scroll walks through steps 01-04 on every device, with 01-04 pills on phone and iPad; the four scenes are redrawn (weeks, emails, a Gantt on a grid, a link to an offer); on phones Read more keeps the scene (Idan, 6 Dec 2026).

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (343 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `brand-flow-motion.js`: from `brand-flow-motion.js`.
- `marketplace-activation.js`: from `marketplace-activation.js`.
- `mobile/`: from `mobile/load.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
