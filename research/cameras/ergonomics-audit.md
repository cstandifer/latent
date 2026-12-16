# Ergonomics audit: Models 01 to 04

Owner: film-camera-expert. Written Nov 30, 2026. Read-only review of the 3D master (`Assets/09 Source code/Latent cameras (master).html`) and the stills; nothing outside `research/cameras/` was changed.

Status: complete for all four models. **The Model 04 right-hand layout the build is waiting on is section 4.3.** Nothing here is decided; every fix needs Caitlin's go-ahead and goes to the 3d-designer (geometry) or hardware-engineer (packaging). The master file was being edited while this was written (line numbers moved by about 120), so parts are cited by name and constant, with line numbers as a guide only.

## Summary

| # | Model | Finding | Severity | Fix (detail in the section) | Priority |
|---|---|---|---|---|---|
| 4a | 04 | Shutter button in the lever hub sits in the rear third of the top, 0.5 mm proud of a tall knurled collar that turns with the lever | awkward (near blocks use) | Separate button at (-52, +1), diameter 10, top 5.5, smooth fixed collar | **do first** |
| 4b | 04 | Dial, knurled hub and counter crowd a 46.5 x 34 shoulder; 2.1 mm gaps | cosmetic + awkward | Dial 22 to 18; counter into the lever hub; one knurl only | **do first** |
| 4c | 04 | Lever tip is a 4.6 mm button, inside the back edge, 3.1 mm from the dial | awkward | Rest angle 18, paddle tip 9 x 6 x 3.5 | do first |
| 4d | 04 | Focus ring radius 31.7 on an axis 32 above the base: the lens rim is level with, or below, the base | awkward | Focus grip radius 30.0 or less | before final renders |
| 4e | 04 | Stand-off lever tip sits 10 mm behind the back at brow height for left-eye users | awkward, accepted | None (stand-off is decided); do not lengthen the arm | note |
| 4f | 04 | Rewind crank: usable. Flip-up tip is only 2 mm high as drawn | cosmetic | Tip 5 high when raised | nice to have |
| 3a | 03 | Shutter button 12 mm from the end, 1.8 mm from the corner curve | awkward | Move to (-47, +7); diameter 10; top 5.5 | with the 04 pass |
| 3b | 03 | Lever hub cap (5.7) is taller than the button (4.3) and 2 mm behind it | awkward | Cap top 4.7, button top 5.5 | with the 04 pass |
| 3c | 03 | Aperture ring grip is 1.8 mm wide between two other rings | awkward | Grip 3.0, ring 4.0 to 5.2 | with the 04 pass |
| 3d | 03 | Lever tip 4.2 mm button; crank hinge not drawn; BATT button proud beside the eyepiece | cosmetic | Paddle tip 8 x 5.5 x 3; draw hinge; BATT flush | nice to have |
| 2a | 02 | Lever cap (5.3) taller than the button (4.3), 2.3 mm behind it; button too short for a long trap-needle press | awkward | Button top 4.3 to 5.5 (one number) | **must fix** |
| 2b | 02 | Aperture ring is smooth, 5.6 wide, about 2 mm off the body | awkward | Add a scalloped grip band 2.5 wide | nice to have |
| 2c | 02 | Film speed dial 12.4 across, 2.4 high, 5 mm from its neighbours | cosmetic | Knurl height 2.4 to 3.5 | nice to have |
| 1a | 01 | Lever tip rests 11 mm in from the back edge near the middle of the top | awkward | Rest angle 20 to 35 (one number) | nice to have |
| 1b | 01 | Eyepiece opening 5.6 x 7.6 | awkward for glasses | 8 x 10.5 | nice to have |
| 1c | 01 | Flash window ends 11 mm from the left end; left fingers can cover it | awkward, typical of the class | None in geometry; a line of copy | note |
| - | 01, 02 | **Nothing blocks use.** Model 01 has no must-fix | | | |
| - | all | `model-01.md`, `model-02.md` and `model-04.md` call the button-in-hub layout "K1000 / OM-1". That is wrong (4.2) | record error | I correct my three files once this is accepted; record 4.4 is Caitlin's | after sign-off |

What is sourced and what is not: the layout facts (which control is separate, which finger does what, stroke and stand-off angles, the Nikon F to F2 move, the M3 dial being too small, the 9.5 mm / 2 mm button floor) are verified. **Every millimetre recommended here is an estimate** fitted to the model's own geometry, because no manual publishes control sizes. One caliper session on a K1000 or OM-1 (button diameter, button-to-end distance, dial diameter, lever length) would turn the key estimates into measurements.

Hand numbers used throughout (all **estimates**, no anthropometric table was read): fingertip pad about 16 mm wide; eye to the centre of the nose about 32 mm sideways; a relaxed index fingertip lands 15 to 25 mm in from the end of an ungripped body.

---

## 1. Model 01 (half-frame point-and-shoot, 110 x 62 x 34)

Product page is built. **No must-fix.** Body x -55 to +55, z -17 to +17, top at 62.

| Topic | As drawn (calc) | Finding | Severity | Evidence | Fix |
|---|---|---|---|---|---|
| Right-hand grip | Front ridge 6 x 34, 1.9 proud at x -43; five thumb ribs on the back at x -38, y 47.5 to 57 | Good. The H35 has neither (typical) | none | | none |
| Shutter button | Coaxial with the lever at (-29, -1): 26 mm from the end, mid-depth. Diameter 11.2, top 5.9, 1.5 proud of a **fixed** collar (the collar is in the release group, not the lever group) | Good. This is why the coaxial layout works here and not on 04: mid-depth, big, tall, and the finger rests on a part that does not turn | none | FAA/MIL floor 9.5 mm (verified). Coaxial precedent: Nikon F3, EM (photrio, secondary) | Keep travel at 1.0 or less in any press animation so the button never sinks flush |
| Advance lever | Arm 15, rest 20 degrees, stroke 140. Rest tip at (-14.9, -6.1): **11 mm in from the back edge**, 3.7 high. Thumb arc 15 x 140 degrees = 37 mm | The thumb has to come over the top and reach the middle of the camera to start the stroke | awkward | Stand-offs exist so "the thumb fits between the body and film advance lever" (Nikon F3 manual, verified). The H35 itself uses a wheel at the corner (verified, `model-01.md`) | **Nice to have:** rest angle 35. Tip moves to (-16.7, -9.6), 7.4 from the back edge. The wind animation reads `REST` from the rotation, so it follows |
| Rewind | Rocker crank 13 long in the base at x 33 | Small radius, many turns. Same complaint as the H35 ("flimsy", TechRadar, in `model-01.md`) | awkward, typical of the class | | none |
| Focus and aperture | None (fixed) | | none | | |
| Eyepiece | x +2, y 51.4, opening 5.6 x 7.6 in a hard frame | Right eye: nose lands on the door at about x +34, fine. Left eye: nose at about x -30, on the thumb ribs, so the thumb moves down. Glasses: the opening is small | awkward for glasses and left eye | H35 finder "small, but perfectly adequate" (TechRadar, in `model-01.md`) | **Nice to have:** opening 8 x 10.5, frame 13 x 15.5 |
| Strap | One eyelet on the grip end, y 41, standing about 4 mm out | Right place for a wrist strap; it sits under the base of the index finger | cosmetic | typical of compacts | none |
| Door latch | Slide on the left end, y 28 | Left-hand, clear of the grip | none | | |
| Tripod and battery | Socket (2, -3); AAA cap (-13, 7), 18 mm away; rewind release (-22, -8) | A tripod plate covers the battery cap and the release. Irrelevant on a 1/100 s camera | cosmetic | | none |
| Flash | Window x 22 to 44, switch below it, both on the left-hand side | A two-handed hold puts left fingers 11 mm from the window | awkward, typical | | Copy only: "keep fingers clear of the flash" |
| One-handed | Yes: wind and shoot with the right hand; the flash switch needs the left | | none | | |

---

## 2. Model 02 (zone-focus compact, 117 x 67.8 x 33)

Product page is built. Body x -58.5 to +58.5, z -16.5 to +16.5.

| Topic | As drawn (calc) | Finding | Severity | Evidence | Fix |
|---|---|---|---|---|---|
| Shutter button | (-43, +5): 15.5 from the end, 11.5 from the front. Diameter 9.4, top 4.3, 2.2 proud of a fixed collar | Position and size are fine | none | 9.5 mm floor (verified) | |
| Button against the lever cap | Lever cap radius 6.4, **top 5.3**, 2.3 mm behind the collar | The cap is 1.0 taller than the button and right where the fingertip overhangs. And a trap-needle camera needs a long press: the Trip manual says to press with "the flat part of the index finger" (verified, `model-02.md`); a 2.2 mm stand-out leaves no room for it | awkward | FM2 "fingerguard" is lower than its button (typical) | **Must fix (one number):** button profile 3.3/3.7 to 4.5/4.9, so the top is at 5.5 and it stands 3.4 above the collar. Nothing else moves |
| Advance lever | Pivot (-35, -8), arm 19.5, rest 12, ready 30, stroke 130. Rest tip (-15.9, -12.1), 1.5 inside the back edge. Thumb arc 44 mm | Works. Tip is a 5.8 mm button, bigger than 03's and 04's | none | C35 132/30, 35 SP 120/30 (verified, `model-02.md`) | |
| Rewind | Knob 18.6 across, 5.2 high, at x 43; crank 13 | Usable. 6 mm from the end | none | Trip crank on top (verified) | |
| Focus ring | Knurled, 42 across, 6.8 wide, at the front | Good | none | | |
| Aperture ring | Radius 20.6, 5.6 wide, **no grip**, about 2 mm in front of the body | Hard to turn off A with a fingertip | awkward | Model 03 already uses scallops for this | **Nice to have:** scalloped band 2.5 wide at the front of the ring (22 scallops, 0.6 deep, as on 03) |
| Film speed dial | 12.4 across, knurl 2.4 high; 5.5 from the rewind knob, 5.2 from the shoe | Fiddly, but set once a roll | cosmetic | FAA knob floor is 10 mm across (verified) | **Nice to have:** knurl 3.5 high |
| Eyepiece | x +31.5, 27 mm from the left end, opening 9 x 6.8, rubber surround | Best of the four. Right eye: nose on the middle of the back. Left eye: nose past the end of the body, thumb free | none | Leica M puts the finder at the far left (typical) | |
| Strap lugs | Both ends, top-plate height, mid-depth | Hangs level, slightly lens-down | none | typical | |
| Door latch, film window | Slide on the left end; window at x 39 | Fine | none | | |
| Tripod, battery | Socket on the lens axis; release at (-34, 0), clear of a 40 mm plate; no battery | Good | none | | |
| One-handed | Yes, once the zone is set | | none | | |

---

## 3. Model 03 (rangefinder, 124 x 76 x 34)

Body x -62 to +62, z -17 to +17, corner radius 10. Not yet on a product page, so these can go in with the 04 pass.

| Topic | As drawn (calc) | Finding | Severity | Evidence | Fix |
|---|---|---|---|---|---|
| Shutter button | (-50, +6): **12 mm from the end**; collar edge 1.8 mm from the corner curve. Diameter 8.6, top 4.3, 2.2 proud | Too near the end: the finger has to curl hard, and the collar crowds the corner. Under the 9.5 mm floor | awkward | Model 02 is at 15.5. FAA/MIL 9.5 mm (verified) | **(-47, +7)**, diameter **10.0**, top **5.5**, dish 7 x 0.5, collar 13.0 x 2.0. 15 from the end; 3.5 to the front edge; 1.8 to the lever hub |
| Lever hub cap | (-44, -8), radius 7.0, **top 5.7** | Taller than the button and directly behind it | awkward | as 02 | Cap height 2.5 to 1.5 (top 4.7). Keep it smooth: the code comment is right that a knurled one "reads as a wind knob" |
| Advance lever | Arm 22, set-back 3.2, rest 8, stand-off 30, stroke 130. Rest tip (-22.7, -14.2), 0.7 inside the back; at the stand-off 7 mm behind it. Thumb arc 50 mm. Tip is a 4.2 mm button, 1.0 high | Geometry is right. The tip is too small to push | cosmetic to awkward | Canonet 127, 35 SP 120/30 (verified) | Tip paddle **8 x 5.5 x 3.0**, same family as 04 |
| Frame counter | (-33, -6), 7 across; the arm's front edge passes 0.8 mm behind it | Reads as touching in the top view | cosmetic | | Move to (-33, -4) |
| Rewind crank | (46, -0.5), knob 18, 7 from the end; arm 13 with a pin, **no hinge drawn** | Usable in principle; as drawn there is nothing to show how the arm folds out | cosmetic | Canonet "camera-top crank" (verified) | Draw the pivot and folding tip as on Model 04 |
| Lens rings | Three rings in 18 mm: speed (grip 3.0, fine knurl), aperture (ring 4.0, **grip 1.8**, scallops), focus (tab, grip 1.9) | Different knurls per ring is right. The aperture grip is too narrow to find between the other two | awkward | | Aperture ring 4.0 to **5.2**, grip **3.0**. Lens grows 1.2 mm; hardware-engineer to confirm the ring stack (already open item 2 in `model-03.md`) |
| Eyepiece | x +33.5, 28.5 from the left end, opening 9 x 7 | As good as 02 for both eyes | none | | |
| BATT check | Button on the back at x 15, 18.5 from the eyepiece, 1.1 proud | Sits under the bridge of the nose for a right-eye user | cosmetic | | Make it flush or 0.3 recessed |
| Strap lugs | Both ends, y 50.5 of 76, mid-depth | Good | none | Leica M pattern (typical) | |
| Door latch | Slide on the left end | Fine | none | | |
| Tripod, battery | Socket on axis; SR44 cap 24.7 away; release 26.7 away | A wide plate covers the cap. An SR44 lasts about 2,100 h of metering (hardware calc) | cosmetic | | none |
| One-handed | Wind and shoot yes; focusing needs the left hand | typical | none | | |

---

**Labels**
- **Verified**: a cited source says so.
- **Typical**: true of most cameras of this type, from photographs or handling, not text-verified.
- **Estimate**: my own number. No measured source was found. Every control dimension of a real camera in this file is an estimate unless it is marked verified; camera manuals do not publish button or dial sizes.
- **Calc**: arithmetic from the model's own geometry. Formula inputs are the constants in the master file.

**Severity**: *blocks use* (the camera cannot be worked as drawn), *awkward* (works, but a real user would complain), *cosmetic* (looks wrong or busy, no effect on use).

---

## 4. Model 04 (manual SLR, 138 x 88 x 50)

Coordinates are the model's: +x rewind end, -x lever end, +z toward the lens, heights above the deck (`Y_DECK` 66). The lever-side shoulder is x -69 to -22.5, z -25 (back) to +9 (front): **46.5 x 34 mm** (calc).

### 4.1 What is there now (calc, from `build04`)

| Part | Now | Source line |
|---|---|---|
| Lever pivot and shutter button (coaxial) | (-56, -13). 12 mm from the back edge, 22 mm from the front edge, 13 mm from the end | `LEVER`, about 4192 |
| Button | teal, diameter 8.6, top 6.6 above the deck, dish 0.5 | `btn`, about 4611 |
| Collar round the button | knurled, diameter 14.4, 48 teeth, top lip at 6.1. **It is a child of the lever group, so it turns with the lever.** The button stands only **0.5 mm** above it | "hub cap", about 4602 |
| Speed dial | (-37, -5), knurl diameter 22 (22.6 over the teeth), skirt flange 23, face at 6.1, 80 teeth | `DIALP`, `RD`, about 4622 |
| Gap dial to collar | 20.6 - 11.3 - 7.2 = **2.1 mm** | calc |
| Frame counter | (-57, 2), bezel diameter 9, directly under the index finger's path | `COUNTER` |
| Lever arm | 24 long from the pivot, 4.8 wide, set back 3.4, rest angle 12 degrees; tip a 4.6 mm black button | `Ln`, `OFF`, about 4591 to 4604 |
| Lever tip at rest | centre (-33.2, -21.3); rear edge 1.4 mm **inside** the back edge; **3.1 mm** from the dial; 6.4 mm from the prism housing | calc |

### 4.2 Question 1: button in the lever hub, or separate? Recommendation: **separate (K1000 / OM-1 / FM2 pattern)**

A coaxial release is a real and respected layout. A forum survey of the design names the Nikon F3, F100 and EM and credits the Contax II/III as the origin, and owners there call it "intuitive and easy to use" (photrio thread, secondary). The Leica M uses it too (typical, from photographs; not text-verified in this pass). So the idea is not wrong. It fails **on this body** for three reasons:

1. **The button is in the rear third of the top plate.** Because the lever arm has to fold along the back edge, the pivot sits at z -13, and the button goes with it: 12 mm from the back, 22 mm from the front. The index finger comes over the *front* edge. Nikon made exactly this correction: on the F2 "the shutter release position was moved to the front on the top cover (from the rear on the top cover in Nikon F)" (Nikon, Debut of Nikon F2, **verified**). Severity: **awkward**.
2. **The button is buried.** It stands 0.5 mm above a 6.1 mm tall knurled collar that is 14.4 across. A fingertip about 16 mm wide (estimate) bridges the collar, so the pad has to squash down into a 9 mm bore to move the button at all. General control guidance asks for a push button of at least 9.5 mm with a "concave or friction surface" and at least 2 mm travel (FAA Human Factors guidance 6.4.2, citing MIL-STD-1472G, **verified**; it is written for panels, not cameras, so treat it as a floor, not a spec). The teal part is 8.6. Severity: **awkward**, close to blocks use with a gloved or large finger. This is what Caitlin saw as "hard to press".
3. **The collar turns under the finger.** In the model the knurled ring belongs to the lever group, so the surface the index finger rests on rotates 135 degrees on every wind. Whether the Leica M collar is fixed was not checked (unknown); either way a knurled ring that spins against a resting fingertip is a defect. Severity: **awkward**.

Fixing these while staying coaxial means moving the pivot forward to about z -4, which swings the arm across the middle of the deck and into the dial. On a 46.5 mm shoulder that also carries a top speed dial there is no room. Separating the two is what the K1000, OM-1 and FM2 do: the manuals for all three list "shutter button" / "shutter release button" and "film advance lever" as separate controls, and the FM2 manual says "Use your right hand's index finger to depress the shutter release button and your thumb to wind the film advance lever" (**verified**). The FM2 also names a "shutter release fingerguard", a low fixed collar (**verified** as a name; its size is not published).

**Correction to `model-04.md`:** control 2 there says the button is "in the centre of the lever hub ... typical of the K1000 and FM2 from photographs". That was wrong. On the K1000 and FM2 the button is separate; the K1000's lever hub carries the exposure counter (typical, from photographs; the manual lists "Exposure counter / Ready indicator / Film advance lever" together but does not state positions). I will correct the spec file once Caitlin accepts this layout.

Teal: a separate button is also the better brand answer. A teal disc alone on the Ink deck is more obviously "the thing to press" than a teal dot inside a bright knurled ring.

### 4.3 Question 2: the layout to build

All values are **estimates** chosen to fit the model and the rules above, unless marked. "Top" means height above the deck.

| Part | Position (x, z) | Size | Notes |
|---|---|---|---|
| **Shutter button** (teal, `accent/shutter`) | **(-52, +1)** | diameter **10.0**; top at **5.5**; dish diameter 7.0, **0.5** deep; rim edge radius 0.5; travel **1.5** | 17 mm from the end, 8 mm from the front edge. After full travel it still stands 2.0 above its collar, so the finger never bottoms on the collar |
| Cable-release socket | centre of the button | keep the present 2.3 mm hole | Thread is the ISO 6053 tapered socket (**verified** that the standard exists; its dimensions were **not obtained**, the free preview has no figures). The hole size is assumed |
| **Button collar** | (-52, +1) | diameter **13.0**, **2.0** high, 0.4 chamfer, **smooth, fixed to the deck, not knurled** | Finish: Ink satin, so the only light-coloured circles on the shoulder are the dial and the lever hub (styling suggestion, 3d-designer and Caitlin decide). Steel is the fallback, matching Model 03 |
| **Speed dial** | **(-35.5, -5)** | knurl diameter **18.0** (18.6 over the teeth), skirt flange 19.0 x 0.5; face at **5.0**; centre screw to 5.5; **64** straight teeth 0.3 deep, knurled band from 0.8 to 4.2, plain 0.8 chamfer above | Numerals 1.4 mm (1.2 for "1000") on radius 6.9, 27 degree pitch = 3.25 mm of arc per numeral (calc). Index dot moves to (-35.5, +5.9). 0.9 mm clear of the prism cove |
| **Lever pivot** | **(-56, -13)** unchanged | hub diameter **13.0**, smooth cap, top at **4.5** | The cap carries the frame counter (below). No knurl, no button |
| **Lever arm** | from the pivot | length **24** unchanged, width 4.8, set-back 3.4 unchanged | Rest angle **18 degrees** (was 12), stand-off **+30** (48), stroke **+135** (183) |
| **Lever tip** | rest centre (-34.2, -23.7) | black paddle **9 long x 6 wide x 3.5 high**, rounded, in place of the 4.6 mm button | Rear edge overhangs the back by about 1 mm at rest so the thumb finds it; at the stand-off the tip is about 10 mm behind the back |
| **Frame counter** | **in the lever hub cap**, (-56, -13) | glass diameter 8, dial under it, Paper index tick on the cap at the front | K1000 pattern (typical). Delete the separate window at (-57, 2) and its index line. Build the cap stationary (assumed; whether the K1000 cap turns with the lever is unknown) |

**Clearances that result (calc)**

| Check | Value | Rule |
|---|---|---|
| Button centre to the dial's teeth | 17.6 - 9.3 = **8.3 mm** | **Minimum 8 mm** from the button centre to any neighbour that stands as tall as the button (half a 16 mm fingertip, estimate). Never less |
| Button edge to dial edge | 3.3 mm | follows from the rule above |
| Button top above dial face | 0.5 mm | button must be the tallest thing within 12 mm |
| Button collar to lever hub | 14.6 - 6.5 - 6.5 = 1.6 mm | parts must not touch; the arm passes 1.3 above the deck |
| Lever tip (rest) to dial | 18.0 - 9.3 - 2.3 = **6.4 mm** (was 3.1) | thumb edge needs about 6 |
| Lever tip paddle to prism housing | about 4.4 mm | no contact |
| Dial to lever hub | 22.0 - 9.3 - 6.5 = 6.2 mm (was 2.1) | |
| Thumb travel per wind | 24 mm x 135 degrees = **56.5 mm** of arc | comfortable (estimate); stroke and stand-off angles are inside the verified range: K1000 160/10, OM-1 150/30, FM2 135/30 |

**Do not go below 17 mm on the dial.** Ken Rockwell on the Leica M3: "The shutter speed dial of the M3 is not intended to be turned directly; it is too small" (**verified** quote; he gives no diameter). If the 1.2 mm "1000" does not read in the top-plate render, use diameter 20 at (-36, -5) and move the button to (-54, +2); the 8 mm rule still holds (9.0).

**What has to be checked by others**
- hardware-engineer: the release stem now comes down at (-52, +1), in front of the take-up chamber instead of through the lever shaft. Confirm it clears the take-up spool at (-55, -10.65) and the counter gearing. The counter dial moves from (-57, -3.4) to the lever axis.
- 3d-designer: the product page presses `release` (the button mesh); keep it the group's last child. The stand-off pose (48 degrees) should be the pose in any "ready to shoot" still, because the wake switch is on it.

### 4.4 Question 3: why it looks busy, and the least that calms it

Causes, in order of weight:
1. **An OM-size shoulder is carrying K1000 controls.** The OM-1 is 136 wide and has *no* top speed dial (its ring is round the mount, verified). The K1000 has the top dial but is 143 wide (verified). Model 04 is 138 with the dial. The Pentax MX shows it can be done at about this width (typical, not measured here), but only with small, plain parts.
2. **Three light-coloured circles of similar weight touch each other**: dial 23, knurled collar 14.4, counter 9, with 2.1 and 3.3 mm gaps. Nothing is clearly the biggest or clearly the smallest.
3. **Two different knurls side by side** (80-tooth dial, 48-tooth collar). The Model 03 code already says of a knurled hub: "a knurled one reads as a wind knob".
4. **The teal sits inside the busiest object.** The brightest ring on the camera surrounds the one colour that is meant to stand alone.
5. Small marks add up: index dot, index line, black lever tip, "X", ISO window.

Minimum set of changes (all in 4.3):
1. Dial from 22 to 18, face from 6.1 to 5.0.
2. Button out of the hub, forward, in a smooth dark collar.
3. Hub cap plain and low; **no knurl anywhere on this shoulder except the dial**.
4. Counter into the hub; delete the separate window and its index line. Light circles drop from three to two (dial, hub).
5. Keep the index dot and the boxed 60. Both are truthful and useful.

Mechanically this stays honest: it is the K1000 arrangement (separate release, counter on the lever axis, ISO in the speed dial) at OM-1 width.

What must **not** change: the teal button stays the only teal part; lever stroke 135 and stand-off 30 (decided Nov 29); the wake switch on the stand-off; the dial's speed list and the boxed X at 60; the prism housing.

### 4.5 Question 5: the left side. Is the rewind knob and crank usable as drawn? **Yes.**

- Knob (52, -8.5), 18 across, knurl 4.4 high: 8 mm from the end, 7.5 from the back, 18.5 clear of the prism housing (calc). Enough to pinch and pull up, which is how the back opens (OM-1: "Pull up on the rewind knob", **verified**; the FM2 adds a lock lever, verified).
- Crank arm 16 long, pivoted at one end, so unfolded the handle runs on a radius of about 17 mm. It overhangs the end by about 3 mm and clears the prism housing by about 8 (calc). That is normal.
- Only weakness: the folding tip is 5 across and 2 high as drawn (stowed). Raised, it should stand about 5 high (estimate) or fingers slip off. Severity: cosmetic. Nice to have.

### 4.6 The rest of Model 04

| Topic | As drawn (calc) | Finding | Severity | Fix |
|---|---|---|---|---|
| Right-hand grip | Flat front, 41 mm between the standard (x -28) and the end | Enough for three fingers; same as an OM-1 (typical). Lens release at (-36, y 22) is under the middle finger but stands only 0.35 out of its collar | none | |
| Lens against the base | Lens axis y 32; focus grip radius 31.7 plus teeth | The lens rim is level with or below the base, so the camera rocks on its lens when put down. Visible in `02_front_v2.png` | awkward | Focus grip radius **30.0** or less (2 mm clear) |
| Focus and aperture rings | Focus: three knurled bands, 8.7 wide in all. Aperture: ring 5.9, scallops 2.7, starting 5.5 from the mount | Good widths, different grips | none | |
| Eyepiece | On the axis, y 60.5, opening 11 x 7.6, rubber frame 3 proud | Right eye: nose flat on the door, normal for an SLR. Shoe is 12 mm forward of the eyepiece plane, brow clears. Eye relief for glasses is unknown; the needle is on the right edge, the first thing a glasses wearer loses | none / unknown | If a finder view is ever specified, give eye relief a number |
| Left-eye users | Stand-off tip is about 10 mm behind the back at x -41, y 69 | It points at the right brow | awkward, accepted | None: the stand-off carries the wake switch (decided Nov 29). Do not lengthen the arm beyond 24 |
| Strap lugs | Both ends, y 48.5, z -2 (6 forward of the shoulder's middle) | Good: forward lugs offset the lens weight | none | |
| Back door | Opens by pulling the rewind knob | Truthful | none | |
| Tripod, battery | Socket on axis; SR44 cap 19 mm away in the standard | A plate covers the cap, as on a K1000 (bottom battery, verified) | cosmetic | none |
| One-handed | With 4.3, the index stays on the button while the thumb winds | This is the FM2 instruction (verified) | fixed by 4.3 | |

---

## Sources
- Nikon, Debut of Nikon F2 (release moved from the rear to the front of the top cover): https://imaging.nikon.com/history/chronicle/history-f2/index.htm
- Nikon FM2 manual text (index finger on release, thumb on lever, stand-off unlocks the release, fingerguard, cable socket in the button): https://manualmachine.com/nikon/fm2/1641455-user-manual
- Olympus OM-1 instructions (150 degrees with 30 pre-advance; "squeeze the release button smoothly using the cushion, not the tip, of your index finger"): https://manualmachine.com/olympus/om1/2062917-operating-instructions
- Pentax K1000 manual text (parts list): https://manualmachine.com/pentax/k1000/9265130-user-manual
- Ken Rockwell, Leica M3 user's guide (dial "too small"): https://kenrockwell.com/leica/m3/users-guide.htm
- FAA Human Factors guidance, chapter 6.4, push buttons and knobs, citing MIL-STD-1472G: https://hfcc.dot.gov/publications/docs/GeneralGuidance/zz_FAA_GeneralGuidanceDoc_Chapter_06_Section_04.html
- photrio forum, coaxial release and wind lever (secondary, opinion): https://www.photrio.com/forum/threads/what-is-the-story-behind-this-design.210891/
- ISO 6053:1979, shutter cable release tip and socket (dimensions not read): https://www.iso.org/standard/12247.html
- Nikon F3 manual text ("the thumb fits between the body and film advance lever"): https://manualmachine.com/nikon/f3/1641544-user-manual
- Earlier passes in this folder for the lever angles, the H35, the Trip 35 and the Canonet: `model-01.md`, `model-02.md`, `model-03.md`, `model-04.md`
- Hardware target layout (dial 20 at (-36, +4), hub at (-52, -10)): `research/hardware/model-04.md`
- Model geometry: `Assets/09 Source code/Latent cameras (master).html`: Model 01 top and back (about lines 1560 to 1710), Model 02 top plate (about 2380 to 2515), `build03` top plate (about 3347 to 3482), `build04` (about 4183 to 4683). Read Nov 30; the file was being edited during this pass.
- Stills: `/mnt/project-files/latent-03-04-build/day1/after_01_*.png`, `after_02_*.png`; `model-03-final/03_front, 04_top, 05_back, 06_bottom, 08_top_plate_close`; `model-04-final/01_hero_v2, 02_front_v2, 03_top_v2, 04_back, 05_bottom_v2, 07_top_plate_close`.

Not found, and how to get it: real control dimensions (measure a K1000 or OM-1 with calipers); ISO 6053 socket dimensions (buy the standard, or measure a cable release tip); whether the K1000's counter cap and the Leica M's release collar turn with the lever (handle one, or read a repair manual); finder eye relief for any reference.
