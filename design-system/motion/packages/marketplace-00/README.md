# White-Label Marketplace · White-label travel marketplace for tours, attractions and experiences

Package `marketplace-00` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/marketplace.html?version=2#section-1). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/marketplace-00/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- scroll-driven (pinned) on phone; CSS loop; entrance when it comes into view; Brand settings sit in near-black glass; iPad: the settings panel stays in one place, always open and smaller; tablet and phone keep the title above; the phone toolbar holds still (Idan, 5 Dec 2026).
- CSS animation: opacity · 0.25s · once · ease
- CSS animation: brand-coral-flow · 5s · loops · linear
- CSS animation: market-ambient-breathe · 11s · loops · linear
- CSS animation: market-space-drift · 11s · loops · linear
- CSS animation: hero-caret · 1s · loops · linear
- CSS animation: market-panel-drift · 9s · loops · linear

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (706 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `marketplace-customization.js`: from `marketplace-customization.js`.
- `brand-flow-motion.js`: from `brand-flow-motion.js`.
- `marketplace-entrance.js`: from `marketplace-entrance.js`.
- `mobile/`: from `mobile/load.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
