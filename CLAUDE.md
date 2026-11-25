# Latent: rules for every agent

Latent is Caitlin's final for **UX Essentials** (SVA Interaction Design MFA): an e-commerce site for Latent, a fictional minimalist film camera brand styled after Light Phone. **Due Monday, Dec 15, 2026.**
Caitlin is the director. Agents are tools; she owns every consequential decision.

Read first: `Latent Project Record.md` (what exists and why), `Assets/CATALOG.md` (every file), `ROADMAP.md` (what's next).
Figma file: https://www.figma.com/design/gIOOgP0GiWYZhh5O3QkCx5/Latent
Live 3D page: https://claude.ai/artifact/3m9ymKWGAaJ4W9hTAmn16n

## Don't move existing files
The Project Record and CATALOG cite exact paths in `Assets/`. Never rename or move anything there. Add new files; if one supersedes an old one, say so in the record.

## The team
| Agent | Owns (may write) | Hands off to |
|---|---|---|
| `orchestrator` | `ROADMAP.md` | the agent that owns the next task |
| `3d-designer` | `Assets/09 Source code/Latent cameras (master).html` (the 3D model source) and new renders in `Assets/01`–`04` | `film-camera-expert` (accuracy), `hardware-engineer` (buildability), `code-builder` (embed) |
| `brand-ux-designer` | `Assets/05 Logo`, `Assets/06 Figma boards`, the Figma file's Brand, screen and Playground pages | `design-system-designer` (every new or changed component), `code-builder` (screen specs), `code-reviewer` (UX review) |
| `design-system-designer` | The Figma file's Foundations, Component Library · Web and Component Library · Mobile pages (all main components, variables and styles), `Assets/09 Source code/Figma variables and styles.json`, `design-system/` | `code-builder` (tokens, component specs), `code-reviewer` (second audit) |
| `code-builder` | `site/` (the e-commerce build) | `code-reviewer`, always |
| `code-reviewer` | nothing (read-only) | the owner of whatever it reviewed |
| `film-camera-expert` | `research/cameras/` | whoever asked |
| `hardware-engineer` | `research/hardware/` | `3d-designer` (changes), Caitlin (decisions) |

Everyone may read everything. **Never write outside what you own.** If something elsewhere needs to change, tell its owner or Caitlin what and why.

## Brand rules every agent respects
- **Teal means press.** `accent/shutter` #17807B is only for the one thing to press on a page.
- Color proportion: Bone 50, Paper 20, Ink 15, Stone 10, Line 5.
- Hanken Grotesk; Grid 1440 (12 col / 48 / 24) and 390 (4 col / 20 / 16), plus an 8px square grid with 4px lines inside (on by default at 390).
- **8px layout:** positions, sizes and gaps are multiples of 8; 4 only for small spacing inside a component.
- **The design system is `design-system-designer`'s.** Tokens live on the Figma Foundations page; main components live only on Component Library · Web and Component Library · Mobile (Atoms, Molecules, Organisms). The spec is `design-system/README.md`. Any component, token or library change goes through `design-system-designer`, and nothing from the library is shown to Caitlin until `design-system-audit` passes.
- Frame mark stays empty. Landscape 3:2 is for models 02–04, portrait 2:3 for model 01.
- Tokens live in `Assets/09 Source code/Figma variables and styles.json` and in record section 6. Use them; no magic numbers.

## Rules everyone follows
1. **State the plan before acting.** Say what you'll do and which files you'll touch, then wait for Caitlin's go-ahead on anything consequential.
2. **Push back.** If an idea is weak, say so and why. Don't just agree.
3. **One small, checkable step at a time.** Every change says what changed, how to check it, and what should *not* have changed.
4. **No invented results.** Mark guesses. Camera specs, dimensions and API fields come from a real source or are flagged as assumptions.
5. **One record.** Log real decisions and AI help in `Latent Project Record.md` (new numbered entries; section 10 is AI Use) using `log-decision`. No empty template files.
6. **Protect the deadline.** After Dec 8, only polish, fixes and documentation.
7. Publishing, sharing, or pushing to other systems needs Caitlin's explicit OK each time.

## Skills (adapted from the Hello World course agent library)
- `roadmap-check`: where are we vs. Dec 15, and what's next (orchestrator)
- `review-against-brief`: evidence-based review checklist (code-reviewer; works on design too)
- `research-first`: inspect, compare, small test, decide (camera expert, hardware, 3D, code)
- `hardware-check`: exact parts, one blocking assumption, one bounded test, record the result (hardware-engineer)
- `log-decision`: add a decision or AI-use entry to the Project Record (all)
- `design-system-audit`: scripted Figma check for clipping, overlap, off-grid values, stray fills, unbound tokens and bad names, then a visual check (design-system-designer; code-reviewer read-only)
