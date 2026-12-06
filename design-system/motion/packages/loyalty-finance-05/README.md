# Loyalty, rewards and financial services · Banks are building travel brands. Every one of them needs redemption options.

Package `loyalty-finance-05` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/loyalty-finance.html?version=2#market-signal). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/loyalty-finance-05/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: still.
- scroll-driven (pinned) on desktop; entrance when it comes into view.
- CSS animation: box-shadow · 0.4s · once · ease

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (193 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `loyalty-market-signal.js`: from `loyalty-market-signal.js`.
- `brand-section-labels.js`: from `brand-section-labels.js`.
- `brand-consistency.js`: from `brand-consistency.js`.
- `brand-flow-motion.js`: from `brand-flow-motion.js`.
- `scroll-entrances.js`: from `scroll-entrances.js`.
- `mobile/`: from `mobile/load.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
