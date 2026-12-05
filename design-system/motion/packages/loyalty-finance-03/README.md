# Loyalty, rewards and financial services · Choose a marketplace or integrate into your product

Package `loyalty-finance-03` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/loyalty-finance.html?version=2#section-4). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/loyalty-finance-03/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- scroll-driven (pinned) on phone; entrance when it comes into view.
- CSS animation: transform · 0.5s · once · cubic-bezier(0.16, 1, 0.3, 1)
- CSS animation: opacity · 0.3s · once · ease

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (248 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `loyalty-redemption-hero.js`: from `loyalty-redemption-hero.js`.
- `loyalty-points-story.js`: from `loyalty-points-story.js`.
- `brand-section-labels.js`: from `brand-section-labels.js`.
- `brand-consistency.js`: from `brand-consistency.js`.
- `brand-flow-motion.js`: from `brand-flow-motion.js`.
- `scroll-entrances.js`: from `scroll-entrances.js`.
- `experience-choice-v2.js`: from `experience-choice-v2.js`.
- `mobile/`: from `mobile/load.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
