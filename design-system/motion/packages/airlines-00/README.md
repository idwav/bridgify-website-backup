# Airlines · Take your customer experience beyond the flight.

Package `airlines-00` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/airlines.html?version=2#section-1). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/airlines-00/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- scroll-driven (pinned) on phone; phone: the hero cards are of equal height and the hero is held as one screen, with the title kept above it (Idan, 4-6 Dec 2026).

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (288 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `airlines.js`: from `airlines.js`.
- `airlines-journey-hero.js`: from `airlines-journey-hero.js`.
- `brand-flow-motion.js`: from `brand-flow-motion.js`.
- `airlines-polish.js`: from `airlines-polish.js`.
- `mobile/`: from `mobile/load.js`.
- `wide__pages__airlines.js`: from `wide/pages/airlines.js`.
- `airlines-hero-glass.js`: from `airlines-hero-glass.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
