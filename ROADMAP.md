# Latent roadmap

Owner: `orchestrator` keeps this current. Caitlin approves any change to scope or dates.
Last updated: 2026-11-22
Source of truth for what exists: `Latent Project Record.md` (sections 1–9) and `Assets/CATALOG.md`.

## Deadline
**Monday, Dec 15, 2026: UX Essentials final (SVA Interaction Design MFA).** Latent e-commerce site.
About 4 weeks from today. Keep the last week for polish only.

## Core experience
> An e-commerce site for Latent, a minimalist film camera line, in the spirit of Light Phone. Shoppers explore each camera in 3D and in flat views, pick a color, and buy. Brand rule: **teal means press.**
_(Drafted from the Project Record. Caitlin to confirm or rewrite.)_

## Phase 1: Decide and verify (Nov 19 – Nov 24)
- [ ] **Decide: header style.** Six are open (Transparent, Bar, Centered, Minimal, Pill, Ink bar). Owner: `brand-ux-designer` recommends, Caitlin picks.
- [ ] **Decide: footer style.** Four are open (Columns, Line, Dark, Newsletter). Same owners.
- [ ] Rebuild the missing Menu overlay main component, or detach it (`brand-ux-designer`)
- [x] **Decided Nov 18: build both Models 03 and 04** (Caitlin chose this over 04-only and teasers)
- [ ] Define 03 and 04: kind, lens, price, colors, and the exploded-view parts list (Caitlin + `film-camera-expert`, then a `hardware-check`)
- [ ] Accuracy pass on the Model 01 and 02 specs against the K1000, OM-1N, Trip and Ektar (`film-camera-expert`)
- [ ] `hardware-check` on Model 01 (film path, AAA cap, flash) and Model 02 (light cell, cartridge chamber) (`hardware-engineer`)
- [ ] Map the sitemap to a page list and a build order (`brand-ux-designer` → `code-builder`)

## Phase 2: Build (Nov 25 – Dec 7)
- [ ] Full `design-system-audit` of Component Library · Web and · Mobile (already split), fix findings, and propose semantic tokens on Foundations (`design-system-designer`; Caitlin OKs the token plan first). Spec: `design-system/README.md`
- [ ] Site scaffold in `site/` using the Figma tokens (`Assets/09 Source code/Figma variables and styles.json`) (`code-builder` → `code-reviewer`)
- [ ] Home, Cameras, and the camera product page with the embedded 3D viewer from `Latent cameras (master).html`
- [ ] Film and Gear listing pages plus product pages, then the cart drawer and checkout (express drawer flow, decided Nov 22; Figma Hi-Fi Wireframes node 165:236, record section 13)
- [ ] Depth of Field journal page and newsletter signup
- [ ] Real copy to replace the placeholder footer copy and Instagram link (`brand-ux-designer`)
- [ ] Hardware fixes from Phase 1 applied to the models (`3d-designer`)
- [ ] Model 03 in the master page, with exploded view: **timebox Nov 25 – Nov 30** (`3d-designer` → `hardware-engineer`)
- [ ] Model 04 ($499, flagship), with exploded view: **timebox Dec 1 – Dec 6** (`3d-designer` → `hardware-engineer`)
- [ ] Renders of 03 and 04 for the site (same angles and sizes as 01/02)

## Phase 3: Polish and hand in (Dec 8 – Dec 15)
- [ ] Mobile pass at 390 and desktop at 1440 against the grids
- [ ] Accessibility: contrast (teal on bone), focus states, reduced motion for 3D, alt text for renders
- [ ] Full review with `review-against-brief` (`code-reviewer`)
- [ ] Update the Project Record, including section 10 (AI Use)
- [ ] **No new features after Dec 8.**
- [ ] **Dec 15: submit**

## After Dec 15: wrap-up
- [ ] Back up the full-size renders and progress sheets (`Assets/01`–`04`, `10`, ~400 MB; local-only and not on GitHub) to Creative Cloud or Google Drive. Destination to be chosen then. (Caitlin asked Nov 18 to do this once the project is done.)

## Scope risk (orchestrator)
Caitlin chose to build both 03 and 04, with exploded views, alongside the full site. To protect Dec 15:
- Each model gets a hard timebox (above). If one runs over, the orchestrator flags it that day; it doesn't wait.
- Site pages don't wait on 03/04: build with 01/02 first, then drop in 03/04 renders.
- If both timeboxes slip, fall back to 03 as a teaser card. Caitlin makes that call.

## Parking lot
- Logo canvas: the small camera drawing may still show the old lever position
