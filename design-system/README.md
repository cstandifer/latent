# Latent design system

Owner: `design-system-designer`. Checked by the `design-system-audit` skill.
Decided by Caitlin, Nov 25, 2026: one Figma file, split by page (not separate library files), and the 8 / 4 spacing rule below. Record entry: section 17.

This is the spec the Figma file follows. If the file and this page disagree, the owner fixes one of them and says which.

## 1. Pages
| Page | What lives there |
|---|---|
| Brand | Identity and usage rules (logo, Color and Typeface boards). Kept as it is; the Project Record cites it. |
| Foundations | Tokens: primitive and semantic color, spacing, radius, type scale, text styles, grids, with tables and specimens. Kept as it is, extended with the semantic layer. |
| Component Library · Web | Main components for the 1440 site, plus every component that is identical on both viewports (marked **Shared**). |
| Component Library · Mobile | Main components that differ on iPhone (390, iOS sizing): size, touch target, layout or behavior, plus a "Shared with web (linked copies)" index of instances. |
| Sitemap, Research | Unchanged. |
| Playground | Explorations and anything superseded. Nothing is deleted; it moves here. |
| Hi-Fi Wireframes, Mobile Hi-Fi Wireframes | Screens built from library instances. No main components. |

**Status (Nov 25):** both library pages exist: Component Library · Web (1:11) and Component Library · Mobile (324:198), built in the product page thread (record, "Library split"). Mobile is iOS for sizing (390 wide); no native iOS components. Header, Footer and the wireframe header stand-in are separate web and mobile components. `design-system-designer` audits and builds on this layout; it does not redo the move.

A component lives in exactly one place. If it looks and behaves the same on both viewports, it lives on Component Library · Web as Shared, and Component Library · Mobile lists it under "Shared with web (linked copies)" as instances, so a change on Web shows on Mobile. If it differs, Web and Mobile each have their own main component.

## 2. Layout of a library page
- A page header frame at the top left: page name, one-line purpose, and the date of the last clean audit.
- Sections in atomic order, side by side across the page: **Atoms, Molecules, Organisms**, then "In use" examples, then "Wireframe kit (not for production)" on Web only.
- Sections have a Line border and **no fill**. Variant sets have **no fill**, unless a white variant needs one to be seen; say so in the set's description.
- Inside a section, components stack vertically in labeled clusters (for example Actions, Selection, Brand marks, Structure).
- Each section starts with its name and a one-line purpose.
- Header and footer sets hold only the picked styles. Alternatives live on Playground.

## 3. Grid and spacing
- Everything on the page is on an **8px grid**: x, y, width and height of sections, sets, components and clusters.
- Inside a component, gaps and padding are multiples of 8; **4 is allowed only for small internal spacing** (icon to label, pill group padding).
- Page rhythm: section padding 80, 48 between rows, 96 between clusters, 120 between sections.
- Screen grids stay: 1440 (12 col, margin 48, gutter 24) and 390 (4 col, margin 20, gutter 16), with the 8px square grid with 4px lines (on by default at 390).
- iOS: touch targets at least 44 x 44 pt ([Apple HIG, Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)), and screens leave room for the status bar and home indicator safe areas.

## 4. Building components
- Auto layout everywhere. Components and variant sets **hug** their contents; after `combineAsVariants`, both sizing modes are set to AUTO. A fixed size is allowed only when intended (a 1440 header) and is stated in the description.
- No layer extends past its component, no variant past its set, no component past its section.
- Related components are one **variant set** (Button: Type = Primary, Secondary). Components that mean different things stay separate (Checkbox, Radio).
- No unnecessary nesting and no generic layer names.

## 5. Tokens
Two layers. Components use **semantic** tokens; semantic tokens point to **primitives**; nothing points straight to a hex except a primitive.

- **Primitives** are the raw values already in the file (record section 6.3): `neutral/bone`, `neutral/paper`, `neutral/ink`, `neutral/stone`, `neutral/line`, `accent/shutter`, the Model 01 colorways, `space/*`, `radius/*`, the type sizes.
- **Semantic** tokens say what a value is for (for example surface, text, border, action). The first job for `design-system-designer` is to propose the semantic set and how each one maps to a primitive, for Caitlin to approve. Until then, the existing aliases (`pill/*`, `pill-group/*`, `control/gap`) stand.
- `accent/shutter` stays the one press per page ("teal means press"). Apple Pay and Shop Pay keep their own required colors (record section 13).
- After any token change, export `Assets/09 Source code/Figma variables and styles.json` again and tell `code-builder`.

## 6. Names and documentation
- Components: `Category/Name` (for example `Button`, `Pay button`, `Field`), Title Case variant properties (`Type`, `State`, `Viewport`, `Provider`).
- Every main component has a Figma description: what it is for, its variants, and the tokens behind its key values.
- Structural decisions go in the Project Record with `log-decision`.

## 7. Before anything is shown to Caitlin
Run `design-system-audit`, fix what it finds, run it again, and report what was checked and what wasn't.
