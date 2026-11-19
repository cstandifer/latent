---
name: log-decision
description: Add a real decision or AI-use entry to Latent Project Record.md, the project's single process record. Use after Caitlin makes a consequential choice, after an agent contributes meaningful work, or after a test result changes direction.
---

# Log a decision

`Latent Project Record.md` is the one record. Keep its style: numbered sections, plain sentences, an exact **Request / Choice / Outcome**, and a note wherever something wasn't captured exactly.

## Decision entry
Add it under the section it belongs to (a new subsection, or a new numbered section for new work such as the site build):
```
N. **Request:** <what Caitlin asked, quoted where possible>
   **Choice:** <option chosen>. Rejected: <alternatives>, because <reason>.
   **Outcome:** <what changed, with file paths and versions>
```

## Section 10: AI Use (create it if it's missing)
`| Date | Agent | What it supplied | What Caitlin decided or changed |`

## Rules
- Only real events. Never invent a reason; if Caitlin's reason is unknown, write "reason: ask Caitlin".
- Update the "How exact each part is" table if you add a new kind of source.
- When you add new files to `Assets/`, add them to `Assets/CATALOG.md` too.
- Regenerate `Latent Project Record.html` only if Caitlin asks.
