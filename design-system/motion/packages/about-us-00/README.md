# About · Bringing the world’s experiences to the brands people use, and the right ones to

Package `about-us-00` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/about-us.html?version=2#top). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/about-us-00/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- JavaScript-driven loop; phone: the hero scene opens after the copy, in order: the 1M+ line, the map, the pins, Bridgify, the three partner tiles, the caption; a slowly turning dotted globe behind the scene (about-globe.js); land is a soft texture, no country is readable; phone: the globe-and-cards scene with the title kept above, no facts row (Idan, 5 Dec 2026).

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (213 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `brand-flow-motion.js`: from `brand-flow-motion.js`.
- `about-globe.js`: from `about-globe.js`.
- `about-motion.js`: from `about-motion.js`.
- `mobile/`: from `mobile/load.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
