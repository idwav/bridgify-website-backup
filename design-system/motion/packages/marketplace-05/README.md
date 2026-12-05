# White-Label Marketplace · Is it better to build or buy a travel experiences marketplace?

Package `marketplace-05` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/marketplace.html?version=2#build-or-buy). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/marketplace-05/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- CSS loop; entrance when it comes into view.
- CSS animation: brand-coral-flow · 5s · loops · linear
- CSS animation: bc-fill · 1.6s · once · linear
- CSS animation: web-animation · 1s · once · linear

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (157 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `brand-flow-motion.js`: from `brand-flow-motion.js`.
- `marketplace-entrance.js`: from `marketplace-entrance.js`.
- `brand-section-labels.js`: from `brand-section-labels.js`.
- `brand-consistency.js`: from `brand-consistency.js`.
- `marketplace-build-compare.js`: from `marketplace-build-compare.js`.
- `scroll-entrances.js`: from `scroll-entrances.js`.
- `mobile/`: from `mobile/load.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
