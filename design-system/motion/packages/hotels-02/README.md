# Hotels · Make experiences part of the stay

Package `hotels-02` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/hotels.html?version=2#section-3). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/hotels-02/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- scroll-driven (pinned) on desktop; scroll-driven (pinned) on phone; CSS loop; entrance when it comes into view.
- CSS animation: brand-coral-flow · 5s · loops · linear
- CSS animation: hs-reveal · 0.5s · once · linear

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (376 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `hotels-journey.js`: from `hotels-journey.js`.
- `brand-section-labels.js`: from `brand-section-labels.js`.
- `brand-consistency.js`: from `brand-consistency.js`.
- `brand-flow-motion.js`: from `brand-flow-motion.js`.
- `hotels-polish.js`: from `hotels-polish.js`.
- `hotels-stay-scroll.js`: from `hotels-stay-scroll.js`.
- `mobile/`: from `mobile/load.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
