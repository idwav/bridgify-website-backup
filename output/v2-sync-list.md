# V2 sync list (nothing applied): what `main` has that our working branch `preview/idan` does not, and the reverse

Working branch preview/idan split from main on 22 Nov 2026. **main has 57 commits we lack; we have 42 commits main lacks.** No merge has been done. Backup tag: `backup-preview-idan-before-main-merge-2026-12-03`.

Size of main's side: 112 files changed, 2564 insertions(+), 302 deletions(-)

A trial merge (in a scratch copy, since removed) conflicts in 18 files: about-us, airlines, api, careers, developers, hotels, index-v2, insights, loyalty-finance, marketplace, marketplace-journey(.js), otas-tablet(.css), otas, personalization-ai-hero, personalization, press, super-apps, travel-technology.

## On main, not in our working branch (57)
Phone fixes, new header logo, Copy v4 text, Home glass, etc. Newest first.

- 2026-11-30 `d787224` Header logo: owner's new cream lockup (octopus, Bridgify, Part of HBX Group) on every V2 page
- 2026-11-22 `320e8ba` Developers iPad: Performance redesigned for the tablet; 'Find what you need' left as is
- 2026-11-22 `e2a3505` Developers iPad hero: text and code window on the 32px content line
- 2026-11-22 `e70e788` Developers iPad: leave the short 'Talk to us' section as it is (not a full screen)
- 2026-11-22 `82b84a7` developers on iPad (600-900px): short sections fill one screen, hero 64 under the header; long scrolling parts left as they are
- 2026-11-22 `8108224` Phone QA fixes: gap between title and link in the solution cards, Developers "Read the docs" at phone size, Airlines "View experience" on one line
- 2026-11-22 `b2a4c30` Desktop and phone polish (owner, 22 Nov 2026): Marketplace You bring / Bridgify runs back to compact rows on desktop (Idan's column layout kept for tablets); Personalization hero has one filled button on desktop; the day plan fits one screen on desktop and phones. iPads (600-1024) unchanged
- 2026-11-22 `1ec0b01` Phone hamburger menu was hidden by tablet-menu.css: limit its hide rule to 600px and up
- 2026-11-22 `1f8d025` Every section enters with the scroll (desktop, tablet and phone): scroll-reveal-all.js fills the sections the page scripts leave without an entrance (owner, 22 Nov 2026)
- 2026-11-22 `b326048` About hero on phones: the three partner tiles in the site's glass language, smaller and closer to Bridgify
- 2026-11-22 `02b9897` About hero on phones: the 1M+ line above the map, a tighter scene that fits one screen, and it opens last
- 2026-11-22 `4f84f4d` Why Bridgify on phones: each frame starts under its own step's text; Distribute and Personalize fill the frame's width
- 2026-11-22 `0912aff` Marketplace: keep Idan's marketplace-journey.js version (he changed the file)
- 2026-11-22 `db546f1` Home hero buttons: iPhone SE stacks the pair at full width (no room inside the frames in one row)
- 2026-11-22 `6bb4fa5` Home hero on phones: Book a demo and See how it works span the width at equal widths, labels centred
- 2026-11-22 `cd4e1b0` Home hero on phones: order of appearance, copy, then the visual, then the buttons
- 2026-11-22 `caa1dd0` Hero buttons on phones: short, as wide as their label, side by side when the pair fits; a pair that does not fit stacks, still short (owner, 22 Nov 2026). Rule B4h in MOBILE-RULES and the checker
- 2026-11-22 `915c719` Home hero on phones: See how it works is the secondary button beside Book a demo
- 2026-11-22 `9366169` Home hero on phones: the ordered scene is made from the tangle's own pieces
- 2026-11-22 `a250103` Insights and Press on phones: the hero block fits a screen with Safari's toolbar (750px at 390): shorter photo and video still, Insights author and Read article on one row (owner, 22 Nov 2026)
- 2026-11-22 `944bfa1` API on iPad: the docs buttons in the site's button size (16px, natural width)
- 2026-11-22 `beeb9cf` Home hero on phones: the Hub visual, from the desktop's tangle to order, in the first screen
- 2026-11-22 `10ed5bd` API on iPad: the You build / Bridgify manages switch is a slider inside the container, on top of it
- 2026-11-22 `dc56aae` API on iPad (600-900px): every section one screen; the hero popup inside the code window; Who does what as two tabs with a smooth, same-size switch
- 2026-11-22 `1a1ed06` Insights on phones: the hero fits the first screen (shorter photo, two-line summary); About the Bridgify Blog is a plain section with one Read more (owner, 22 Nov 2026)
- 2026-11-22 `7c57cb9` Tablet menu: a closed menu no longer catches clicks (open group links stayed clickable over the page)
- 2026-11-22 `057a6ef` OTAs on iPad: colour dots inside the browser's address bar
- 2026-11-22 `5748e3e` OTAs on iPad (600-900px): boarding-pass hero, aggregation without the map, recommend and embed sections one screen each (embed with tabs)
- 2026-11-22 `ade1285` Why Bridgify on phones: the frames inside the four diagrams take the 30% frame (owner, 22 Nov 2026)
- 2026-11-22 `7810f8c` About, Our mission cards on phones: each card is held in the middle of the screen
- 2026-11-22 `9c656b3` Why Bridgify, Normalize cards on phones: room for the text inside the three source cards (owner, 22 Nov 2026)
- 2026-11-22 `b03f5b5` Why Bridgify on phones: one stage and frame size while Safari's toolbar moves (small viewport, spacing re-applied after the spacing script), 24px between the step row and the text (owner, 22 Nov 2026)
- 2026-11-22 `ee78a64` About, Our mission on phones (option A): each chapter with its own diagram as one card; the next card rises over it
- 2026-11-22 `c742da3` Hotels on phones: the hero map shows more of the city (320px stage, pins in place, preview card clear of them); the stay previews fit their stage whole, so the pre-arrival email is no longer cut (owner, 22 Nov 2026)
- 2026-11-22 `ba6f4e3` OTAs, Enterprise multi-source on phones: no world map, a tighter diagram that builds as you scroll
- 2026-11-22 `8cb7ad4` Careers on phones: hero buttons as one group (Why now secondary), proof on one row and closer, Your work reaches millions and What makes Bridgify Bridgify fit one screen, values as step buttons (owner, 22 Nov 2026)
- 2026-11-22 `81363a2` AIyelet on phones: Match experiences filters without their box, Where it runs browser without its top bar, so both demos fit the screen
- 2026-11-22 `1fc4037` Softer frames: the rest of the big display boxes take the 30% frame (Home, API, Marketplace, Personalization, Developers, Travel technology, Loyalty, Airlines, Press, Contact); Airlines, Press and Contact load softer-frames.css (owner, 22 Nov 2026)
- 2026-11-22 `0c99d68` Loyalty, Experiences for cardholders on phones: site buttons in one row, the chosen case's text visible, shorter preview
- 2026-11-22 `b76de6b` Marketplace on phones: store window fits its tallest screen with the 30% frame; Your brand preview background runs the card's width, closer to it; You bring and Bridgify runs fit one screen (owner, 22 Nov 2026)
- 2026-11-22 `b658918` Press on phones: hero like every other hero (interview 48 under the text, in the first screen), interview card padded, About and the announcement as one section, filters in one sideways row, news cards with a two-line summary and six at a time (Show more articles)
- 2026-11-22 `36106c6` Home on phones: one frame for all four Why Bridgify diagrams; CTA 30% frame and chips from inside the card; footer tagline in full coral and 64px from the CTA (owner, 22 Nov 2026)
- 2026-11-22 `8956fcd` Home: bump the phone page CSS and opportunity icons versions so Idan's four changes load fresh
- 2026-11-22 `06cf2ca` Marketplace tour on upright iPads: it plays by itself like the phone, a tap on a step does not scroll the page, and the huge scroll space is gone
- 2026-11-22 `53c73de` Marketplace tour on upright iPads: steps in one row above the store mock-up, which spans the full content width (like the phone)
- 2026-11-22 `7adec52` API Who does what on the iPad Pro upright: the same switch as the phone, full-width panel, no extra height
- 2026-11-22 `90ffdb1` API Who does what on iPads (600-1023px): one panel at a time with a You build / Bridgify manages switch, like the phone
- 2026-11-22 `db1bb18` Home Results: upright tablets show the scene static and assembled (no pin, no empty screen), 48px above and below
- 2026-11-22 `345dea2` Home Results (What White-Label partners see): the pinned scene is centred in the visible area on iPads, planes not cut on phones
- 2026-11-22 `e9bf74b` Home Who it's for on phones: back to the 24px side margin for every card and photo; icon 28px, stroke unclipped, 12px inside the card edge
- 2026-11-22 `40b248b` Home Who it's for on phones: icon stroke no longer clipped, photo state reaches 16px past the text column so the icon never touches the picture's edge
- 2026-11-22 `be0c4ae` Home Opportunity: list icons at the top left of each paragraph, on one line across the row, same size everywhere
- 2026-11-22 `dc5113b` Home Opportunity: icons without chips, same size, coral with the light dot, equal row heights on phones
- 2026-11-22 `7258940` Home Opportunity: list icons coral in a peach-edged round chip with the light dot, visible on every screen
- 2026-11-22 `1b4c128` Home Opportunity: our icon language (light dot on the 1.5 stroke) on the six list icons
- 2026-11-22 `325e204` Home Global supply on phones, round 2: lighter figures, tighter rhythm, standard coral button (40px)
- 2026-11-22 `75ecf8f` Home Global supply on phones: spacing, sizes and fonts by MOBILE-RULES (3 equal columns, 32 between rows, 24 to the closing lines, 15/24 text)

## In our working branch, not on main (42)
The iPad/tablet work (600-900px) for every page, plus today's uncommitted changes.

- 2026-11-23 `840f59f` About us iPad hero: no badge row, wires from the pins into Bridgify and out to Banks / Airlines / Super apps, larger closing line, one screen
- 2026-11-23 `b12e386` insights iPad: fixes from the owner's review (about-us hero on the 32px line and one screen; press newsroom natural height; airlines phone frame fixed; insights list one screen)
- 2026-11-23 `29b15d5` airlines iPad: fixes from the owner's review (about-us hero on the 32px line and one screen; press newsroom natural height; airlines phone frame fixed; insights list one screen)
- 2026-11-23 `2ff7f34` press iPad: fixes from the owner's review (about-us hero on the 32px line and one screen; press newsroom natural height; airlines phone frame fixed; insights list one screen)
- 2026-11-23 `2e5c741` about-us iPad: fixes from the owner's review (about-us hero on the 32px line and one screen; press newsroom natural height; airlines phone frame fixed; insights list one screen)
- 2026-11-23 `2907c05` preview: Careers section 4 left as is
- 2026-11-23 `382aaf6` Careers on iPad: hero on the 32px line; 'What makes Bridgify Bridgify' with numbered buttons; the other sections left as they are
- 2026-11-23 `8084e27` About us on iPad: From fragmented supply as 01-03 buttons with the active step's text and demo (switching by themselves)
- 2026-11-23 `97a3d2c` preview: About us story natural height
- 2026-11-22 `a95d78c` preview: About us HBX natural height
- 2026-11-22 `9b69de9` preview: Developers performance redesign
- 2026-11-22 `859b07e` preview: Developers hero margins
- 2026-11-22 `ce265d7` preview: Developers access section left as is
- 2026-11-22 `1c11e03` press on iPad (600-900px): short sections fill one screen, hero 64 under the header; long scrolling parts left as they are
- 2026-11-22 `bad3c4b` careers on iPad (600-900px): short sections fill one screen, hero 64 under the header; long scrolling parts left as they are
- 2026-11-22 `5cf9679` about-us on iPad (600-900px): short sections fill one screen, hero 64 under the header; long scrolling parts left as they are
- 2026-11-22 `c026fb6` developers on iPad (600-900px): short sections fill one screen, hero 64 under the header; long scrolling parts left as they are
- 2026-11-22 `fec3552` preview: Super apps iPad overflow clip
- 2026-11-22 `6b1608b` Super apps on iPad (600-900px): every section one screen; two items side by side; numbered steps with text left and phone right; products side by side
- 2026-11-22 `3726296` preview: Home products side by side on iPad
- 2026-11-22 `d27c987` preview: Choose-how side by side on iPad (OTAs, Loyalty, Hotels, Airlines)
- 2026-11-22 `0597c16` preview: Travel technology no tabs for one product
- 2026-11-22 `6780c98` Travel technology on iPad (600-900px): every section one screen; hero with code, Bridgify row and result stacked with wires running down; aligned three-column section with icons above titles; one-at-a-time products
- 2026-11-22 `3fed22f` Airlines on iPad (600-900px): every section one screen; numbered journey tabs with text left and phone right; one-at-a-time products
- 2026-11-22 `bd85f24` Hotels on iPad (600-900px): every section one screen; Supply/Content/Payments stacked full width; numbered stay tabs with a full-width preview; one-at-a-time products
- 2026-11-22 `6db02e1` Personalization on iPad (600-900px): every section one screen; calmer chat demo; the match animation top to bottom with wires running down; a wire from the suggestion into the day
- 2026-11-22 `8dbec9e` Loyalty on iPad (600-900px): every section one screen; points above the redemption with a top-to-bottom wire; three-tab use cases; one-at-a-time products and devices with tabs; We started here as a list
- 2026-11-22 `85c9621` preview: Marketplace Tour frame fits its scenes
- 2026-11-22 `6224120` preview: Marketplace Tour on iPad
- 2026-11-22 `a5fd074` White-Label Marketplace on iPad (600-900px): every section one screen; settings row + fixed-size preview; two lists instead of tabs; results stacked; hero weather tile no longer an oval
- 2026-11-22 `d1b8f90` preview: API tablet buttons
- 2026-11-22 `3b45efe` preview: API tablet slider
- 2026-11-22 `7e43a4a` API on iPad (600-900px): every section one screen; the hero popup inside the code window; Who does what as two tabs with a smooth, same-size switch
- 2026-11-22 `2f9331e` Tablet menu: a closed menu no longer catches clicks (open group links stayed clickable over the page)
- 2026-11-22 `8c2cbf4` OTAs on iPad: colour dots inside the browser's address bar
- 2026-11-22 `07ec9a7` OTAs on iPad (600-900px): boarding-pass hero, aggregation without the map, recommend and embed sections one screen each (embed with tabs)
- 2026-11-22 `1b4ba1a` OTAs: boarding-pass touches back (tear lines, notches) on the glass ticket
- 2026-11-22 `04f0785` OTAs: hero ticket in our glass on the content line, no dashed dividers or notches; even rhythm in the aggregation
- 2026-11-22 `240700c` OTAs: aggregation, recommended experiences and the hero ticket fit one screen; calmer recommend animation
- 2026-11-22 `578d746` Careers The work: the four problems light up with one ease-in-out glow and fade out one after another
- 2026-11-22 `4bf22a5` Careers The work: orange bar really gone, tighter tree (even rhythm, content-line margins)
- 2026-11-22 `cfacc7f` Careers The work: the four problems as glass cards, no hairline strip or orange bar, glass edge on partner photos, icon dots