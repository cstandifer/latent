---
name: design-system-audit
description: Audit Latent's Figma design system (Foundations, Component Library · Web and · Mobile) for clipping, overlap, off-grid values, stray fills, fixed sizes that should hug, unbound tokens and bad names, and fix them before anything is shown to Caitlin. Used by design-system-designer; code-reviewer can run it read-only as a second look.
---

# Design system audit

Run this after any change to a component, variant set, section, token or library page, and always before showing Caitlin. The rules being checked are in `design-system/README.md`.

## 1. Scripted check (Figma `use_figma`)
Run a read-only script over the pages you changed (or all three library pages for a full audit). For every node, report a finding with its node id, name and the measured value:

**Containment and clipping**
- A layer whose bounds extend past its parent component, variant or frame (clipped or not).
- A variant outside its variant set's bounds, or a component outside its section.
- A frame with `clipsContent` on whose children overflow it.
- Text that is truncated, or whose box is smaller than its rendered text.

**Spacing and grid**
- Overlap: two sibling components, sets or clusters whose bounds intersect.
- x, y, width or height of a section, set, component or cluster that is not a multiple of 8.
- Padding or gap not a multiple of 8, except 4 inside a component (icon to label, pill group padding).
- Section padding not 80; gaps between rows not 48, between clusters not 96, between sections not 120.
- Uneven spacing: siblings in a cluster whose gaps differ.

**Sizing**
- A variant set or component with a fixed size where auto layout hug was expected (fixed sizes must be named in the description).
- A variant set whose sizing modes are not AUTO after `combineAsVariants`.

**Fills and borders**
- Any fill on a section (Line border only), or on a variant set frame unless its description says a white variant needs it.

**Tokens**
- A fill, stroke or text color not bound to a variable.
- Text not using a text style.
- A padding, gap or radius not bound to a spacing or radius variable.
- A semantic variable that points straight to a hex instead of a primitive.

**Placement and names**
- A main component outside Component Library · Web or Component Library · Mobile.
- A component on the wrong page (a phone-only component on Web, or a shared component duplicated as a second master on Mobile instead of an instance).
- Generic names: `Frame`, `Group`, `Rectangle`, `Component`, numbered copies (`Button 2`), or names that don't follow `Category/Name` with Title Case variant properties.
- A main component with an empty description.

## 2. Visual check
Take a screenshot (`get_screenshot`) of each section you changed at 1x. Look for what the script can't judge: crowding, a cluster that reads as belonging to its neighbor, labels that don't line up with their components, mobile items not level with their web counterparts in the index. Say what you looked at.

## 3. Fix, then run again
Fix every finding you own. For a finding that needs a visual decision, ask `brand-ux-designer` or Caitlin. Re-run step 1 until it is clean.

## Output
- **Checked:** pages, node count, which checks ran.
- **Fixed:** each finding with node id, before and after.
- **Left open:** anything not fixed, with the reason and who decides.
- **Not checked:** anything the script or screenshot couldn't cover (for example prototype links, or how text wraps at other widths).

Never report a clean audit you didn't run.
