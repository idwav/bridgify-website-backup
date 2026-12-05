# Experiences API · Keep the customer experience in your product

Package `api-03` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/api.html?version=2#customer-experience). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/api-03/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- scroll-driven (pinned) on desktop; CSS loop.
- CSS animation: cj-in-l · 3.2s · loops · linear
- CSS animation: cj-in-r · 3.2s · loops · linear
- CSS animation: cj-port · 0.9s · loops · linear

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (209 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `brand-section-labels.js`: from `brand-section-labels.js`.
- `brand-consistency.js`: from `brand-consistency.js`.
- `brand-flow-motion.js`: from `brand-flow-motion.js`.
- `api-your-product.js`: from `api-your-product.js`.
- `mobile/`: from `mobile/load.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
