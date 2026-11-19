---
name: hardware-check
description: Investigate a physical part or hardware dependency in a Latent camera design (fit, mechanism, power, manufacturability) before expanding the build. Research-first, then the hardware perspective, then one bounded test, then a review. Used by hardware-engineer.
---

# Hardware check

From the course recipe "Investigate a physical object or hardware dependency": Research-first → hardware perspective (agents/seats/hardware-engineer.md) → a bounded experiment → review of the result. *Why: make the uncertain part visible before expanding a build.*

## Steps
1. **Identify exact parts, sources and dimensions.** For the model in question, list each real part a feature depends on (film cartridge, AAA cell, flash tube and capacitor, light cell, tripod bush, lens), with published dimensions and a cited source. Pull the as-modeled dimensions from `Assets/09 Source code/Latent cameras (master).html` and the specs table in section 5 of `Latent Project Record.md`.
2. **Choose one assumption that could block the design**, the single unverified fit, mechanism or power claim most likely to be wrong. Only one.
3. **Plan a bounded test.** Name the input, the expected result, what it would establish, and what stays unchanged. Prefer the cheapest test that answers it: a dimension check in the model, a cross-section, or a cardboard or 3D-printed mockup with a real cartridge or battery. Flag where faculty guidance is needed.
4. **Record the actual result** in `research/hardware/<model>.md`, plus what remains physically unvalidated. Send design changes to `3d-designer` and log the decision with `log-decision`.

## Prompt (from the course; the Latent details are already filled in)
> Use these exact part references and dimensions: [parts list from step 1]. Identify the unverified fit or power assumption most likely to block the design. Propose one small, faculty-guided test and the result we would need before continuing.

## Check
- Real part and source identities, assumptions, and a feasible test are all present.
- Every claim is labeled **geometric preview**, **planning estimate** or **physical measurement**.
- Unresolved fit and assembly questions stay visible. Don't drop them because the render looks fine.
