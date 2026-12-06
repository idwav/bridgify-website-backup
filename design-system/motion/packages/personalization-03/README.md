# AIyelet · AI-powered personalization for tours and activities, inside your product

Package `personalization-03` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/personalization.html?version=2#section-4). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/personalization-03/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- CSS loop; entrance when it comes into view.
- CSS animation: brand-coral-flow · 5s · loops · linear
- CSS animation: embed-ai-plan · 0.52s · once · linear
- CSS animation: embed-ai-rec · 0.72s · once · linear
- CSS animation: web-animation · 1s · once · linear

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (323 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `page-scroll-motion.js`: from `page-scroll-motion.js`.
- `wide__pages__personalization.js`: from `wide/pages/personalization.js`.
- `brand-flow-motion.js`: from `brand-flow-motion.js`.
- `personalization-embedded.js`: from `personalization-embedded.js`.
- `brand-section-labels.js`: from `brand-section-labels.js`.
- `brand-consistency.js`: from `brand-consistency.js`.
- `mobile/`: from `mobile/load.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
