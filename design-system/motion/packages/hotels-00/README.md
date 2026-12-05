# Hotels · Your guests didn’t travel for the room.

Package `hotels-00` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/hotels.html?version=2#section-1). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/hotels-00/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- scroll-driven (pinned) on phone; CSS loop; the hero map is a street map with the routes on the roads; on phones the hero is one held screen and the map cycles on its own (Idan, 5 Dec 2026).
- CSS animation: brand-coral-flow · 5s · loops · linear
- CSS animation: hm-travel · 3.8s · loops · linear

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (420 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `brand-flow-motion.js`: from `brand-flow-motion.js`.
- `hotels-polish.js`: from `hotels-polish.js`.
- `hotels-mail-hero.js`: from `hotels-mail-hero.js`.
- `hotels-responsibility.js`: from `hotels-responsibility.js`.
- `mobile/`: from `mobile/load.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
