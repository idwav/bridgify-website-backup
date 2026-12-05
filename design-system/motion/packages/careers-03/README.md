# Careers · What makes Bridgify Bridgify

Package `careers-03` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/careers.html?version=2#what-makes-bridgify). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/careers-03/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- scroll-driven (pinned) on desktop; CSS loop.
- CSS animation: cm-flag · 4.4s · loops · linear
- CSS animation: cm-fdot · 4.4s · loops · linear
- CSS animation: cm-bad · 4.4s · loops · linear
- CSS animation: cm-fix · 4.4s · loops · linear

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (150 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `brand-section-labels.js`: from `brand-section-labels.js`.
- `brand-consistency.js`: from `brand-consistency.js`.
- `brand-flow-motion.js`: from `brand-flow-motion.js`.
- `careers-motion.js`: from `careers-motion.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
