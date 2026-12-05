# Airlines · Offer experiences through your own channels

Package `airlines-03` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/airlines.html?version=2#section-4). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/airlines-03/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- scroll-driven (pinned) on phone; entrance when it comes into view.
- CSS animation: transform · 0.5s · once · cubic-bezier(0.16, 1, 0.3, 1)
- CSS animation: opacity · 0.3s · once · ease

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (251 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `airlines.js`: from `airlines.js`.
- `brand-section-labels.js`: from `brand-section-labels.js`.
- `brand-consistency.js`: from `brand-consistency.js`.
- `brand-flow-motion.js`: from `brand-flow-motion.js`.
- `airlines-polish.js`: from `airlines-polish.js`.
- `airlines-phone-hero.js`: from `airlines-phone-hero.js`.
- `experience-choice-v2.js`: from `experience-choice-v2.js`.
- `mobile/`: from `mobile/load.js`.
- `wide__pages__airlines.js`: from `wide/pages/airlines.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
