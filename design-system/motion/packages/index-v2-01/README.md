# Home · Global supply through one integration.

Package `index-v2-01` of the Bridgify design system. Plain HTML, CSS and JavaScript, extracted from the live page
(https://bridgify-website.vercel.app/?version=2#sources). No framework and no build step.

## Run it
From the repo root: `python3 -m http.server`, then open `http://localhost:8000/design-system/motion/packages/index-v2-01/`.
Paths for images and fonts are relative to the repo root (see `<base>` in index.html).

## What it does
- Desktop: moves. Phone: moves.
- entrance when it comes into view.
- CSS animation: opacity · 0.9s · once · cubic-bezier(0.22, 1, 0.36, 1)
- CSS animation: translate · 0.9s · once · cubic-bezier(0.22, 1, 0.36, 1)
- CSS animation: web-animation · 1.55s · once · cubic-bezier(0.16, 0.7, 0.2, 1)

## Files
- `index.html`: the section's markup from the page source, with its wrappers and the SVG symbols it uses.
- `animation.css`: every CSS rule from the site that can apply to this section (200 rules), with media queries,
  keyframes and fonts. Values follow the site today; the design system tokens are the target values.
- `scroll-entrances.js`: from `scroll-entrances.js`.
- `homepage-v2.js`: from `homepage-v2.js`.
- `supply-count-v2.js`: from `supply-count-v2.js`.
- `wide__pages__index-v2.js`: from `wide/pages/index-v2.js`.
- `brand-section-labels.js`: from `brand-section-labels.js`.
- `brand-consistency.js`: from `brand-consistency.js`.
- `mobile/`: from `mobile/load.js`.

## Using it in the new site
Copy the markup into a component, load `animation.css` with it, and run the scripts after the markup is in the page.
Phones: the scripts in `mobile/` run only below 600px (the site's phone layer). Respect `prefers-reduced-motion`.
