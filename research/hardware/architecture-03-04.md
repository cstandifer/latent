# Architecture check: Models 03 and 04, "built to be opened"

Hardware Engineer, `hardware-check` approach, on paper. Nov 30, 2026 (second pass, same day). Nothing was edited outside `research/hardware/`. Not committed.

**What changed in this pass.** Caitlin decided two things after the first pass:
1. **Model 04's shutter is a mechanically timed vertical-travel metal blade unit** (B, 1 to 1/2000, X 1/125, battery-free; `research/cameras/modern-architecture.md` section 2). The cloth-shutter crate, its cocking gears and my "keep cloth" recommendation in the first pass are **superseded and removed**. The shutter rows of the depth stack in `research/hardware/model-04.md` are superseded by section 5.2 here.
2. **The meter needle is replaced by three lights in the finder on both cameras.** Section 6 is the LED meter; the needle brief is gone.

Also folded in: 03's counter window is now at (-26, 4.6), its button at (-47, 7), its lever cap 4.7 high.

**Short answer.** The premise holds for both cameras as **6 units on 03 and 8 on 04**. The blade unit fits Model 04's 138 x 88 x 50 envelope **without changing it**, but **not the mirror box as drawn**: the mirror hinge and the finder stack have to move 2.0 mm forward (section 5.2). The definitive build brief is **section 9**.

**Read this first.** There is still **no physical measurement** in this project. Labels:
- **[preview]** read from the 3D model's constants (`build03`, `build04`, read Nov 30 while the file was being edited). Shows what is drawn, not that it works.
- **[estimate]** my design target or arithmetic from published or assumed sizes. Every gear, shaft, stack height and unit envelope below is an estimate unless marked otherwise.
- **Verified** a source I read says so. **Assumed** typical value or my choice, not sourced this pass. **Typical** common practice, not text-verified.

Coordinates are the model's: x across (+x rewind end, which is the photographer's left), y up from the base, z depth (+z toward the lens). "Plan" means seen from above (x, z).

---

## 1. Does the premise hold? Three corrections

1. **"Sealed" is wrong; say "self-contained".** A transport or shutter unit has to be open where it meshes. What makes a camera readable is the opposite of sealing: each unit ends in a visible coupling (a splined stub, a gear at its edge, a push pad, a flex tail). Only three units are dust-closed: lens, finder, meter board. The exploded view should show the couplings, or the parts will look unconnected again.
2. **One driver, not one screw.** One thread and drive at unit level is honest: **M2 x 0.4, Torx T6**, in lengths 4, 6 and 8 (Assumed pairing of T6 with M2; ISO 10664 not read). Inside the units there are smaller screws, and the tripod bush and bayonet are their own parts. Claim "one driver opens it to unit level".
3. **The chassis is the datum, not a unit, and the film path never crosses a joint.** Rails, gate, both film chambers, the mount face and the unit seats are cut in the chassis in one setup. The transport is a **wind bridge** that lifts out of an open-topped pocket, with the sprocket and take-up hanging from it (section 3).

The blade shutter makes the premise more honest on 04: Nikon describes blade shutters as having "an independent mechanism, like lens shutters" and Leica-type cloth shutters as "inseparable from the camera body" (Verified, via the camera expert's source [15]). The second explode step should open units that have something to show (wind bridge, shutter, mirror box, lens, finder), not every unit.

---

## 2. Parts and standards the architecture stands on

| Item | Value | Status | Source |
|---|---|---|---|
| 135 film | 8 perforations per frame, pitch 4.75, frame advance 38.0 mm; base about 0.14 mm | Verified | [1], via `model-03.md` |
| Sprocket | 8 teeth, pitch dia 38 / pi = 12.10, tips about 13.3; one turn per frame | calc; Verified principle | `model-02.md` section 8 |
| Take-up core | dia 12; full 36-exp roll about dia 20.7 | Assumed core; calc | `model-02.md` section 2 |
| 135 cartridge | dia 25 x 45 | Verified | [2] |
| SR44 | dia 11.6 x 5.4, 1.55 V, 160 mAh. **Two in series: dia 11.6 x 10.8, 3.1 V, still 160 mAh** | Verified; calc | [3] |
| Meter amplifier | MAX40108, 0.9 to 3.6 V, 25.5 uA | Verified | [4] |
| OM flange | 46.0 mm | Verified | [5] |
| Vertical blade shutter: performance | Copal Square: slit crosses the 24 mm gate in 7 ms (3.4 m/s); X sync 1/125; a 1.7 mm slit gives 1/2000, "most Squares were derated to 1/1000"; supplied as "complete drop-in modules"; "originally bulky and noisy". FM2: 3.6 ms, 1.7 mm slit for 1/4000 | Verified (secondary) | [8] |
| Vertical blade shutter: compact types | Compact Copal Shutter (CCS) first in the Konica Autoreflex TC, 1976; Seiko MFC first in the Pentax ME, 1977 | Verified (secondary) | [8] |
| Nikon FM's unit and its dial coupling | "a square-type focal plane shutter called 'Copal CCS-M'"; its speed selector cam shaft "is arranged horizontally", so the top dial drives it through "a durable string" and a pulley | Verified | [9] |
| Blade geometry | A 1976 patent's embodiment has **three blades per group**, "four or more" possible; the arms pivot on the base plate **on one side of the aperture**; the invention is about shrinking that sideways distance | Verified (patent page; assignee not shown) | [10] |
| Bodies that hold a mechanical vertical blade unit | Konica Autoreflex TC: Copal CCS-M, **136 x 90 x 45**, flange 40.5, B and 1/8 to 1/1000, X 1/125. Yashica FX-3 Super 2000: **5.3 x 3.3 x 2.0 in (about 135 x 84 x 51)**, 1 to 1/2000 and B, X 1/125, "Basic operation of the camera does not require batteries". Nikon FM10: **139 x 86 x 53**, 1 to 1/2000 and B, X 1/125, "mechanically controlled". Nikon FM: 142 x 89.5 x 60.5 | Verified (secondary) | [11][12][13][14] |
| Not a precedent | Pentax ME, 135.8 x 82.5 x 49.3: vertical metal blades, but "an electronic focal plane shutter" | Verified (secondary) | [15] |
| **Blade unit width, height, thickness; blades per curtain on the Square S, CCS, CCS-M or MFC; charge lever position and stroke; travel direction** | **Not found.** Two Copal Square S service documents exist (36 and 64 pages) but are sold, not readable [16]. Nikon's history pages give no dimensions [6][9][17] | **Unknown** | section 5.1 |
| Pentax 17 (2024) internals | "metal gears and nonproprietary screws"; "zero insertion force (ZIF) electrical connectors" | Verified (secondary) | [7] |
| Gear module, bearings, MIM alloys, Torx size | m 0.4 and m 0.25 spur gears; miniature bearings 3x6x2.5, 6x10x2.5; MIM 17-4PH or 4605 | **Assumed**: catalogue values from memory | to verify |
| Model positions | 03: lever (-44, -8), sprocket (-26, -7.4), take-up (-46, -2.65), counter (-26, 4.6), button (-47, 7), film plane z -13, top plate y 54 to 76, battery (24, 6). 04: lever (-56, -13), sprocket (-36, -15), take-up (-55, -10.65), film plane z -21, gate wall z -20.6 to -19.6, mirror hinge (y 44, z -17), screen face y 50.0 centred z -5, prism base y 51.5 and z -18 to +8, eyepiece axis y 60.5, deck y 66, bay half-width 28.2, battery (16, 11) | [preview] | `build03`, `build04` |
| Control positions, 04 | button (-52, +1), dial dia 18 at (-35.5, -5), counter in the hub cap | estimate (camera expert) | `research/cameras/ergonomics-audit.md` |

---

## 3. The shared idea: a wind bridge

Both cameras use the same transport layout, like a watch movement: gears run between a lower and an upper plate, both ends of every shaft supported.

- The **lower plate is the ceiling of the take-up pocket**. The sprocket shaft and the take-up spool hang from it and drop into bushings in the pocket floor. The unit lifts straight up once the top cover is off.
- The joint is a flat face on top of the chassis with a 1 x 1 mm tongue and groove (a labyrinth, no foam), well away from the film plane. [estimate]
- The wind train is common to 03 and 04: same three gears, same ratchet, same sprocket. The plates differ.

### Common wind train [estimate]

| Part | Teeth | Module | Pitch dia | Material | Note |
|---|---|---|---|---|---|
| Ratchet wheel, on the lever tube | 24 | n/a | dia 9 x 2.0 | MIM steel | two pawls half a tooth apart: pick-up every 7.5 degrees |
| G1 wind gear, free on the lever tube, driven by the pawls | 36 | 0.4 | 14.4 (tips 15.2) | brass, face 2.5 | **120 degrees per frame**; a **no-back pawl** on its rim stops the charged springs running it backwards between short strokes |
| G2 idler | 28 | 0.4 | 11.2 (tips 12.0) | brass | spans the lever-to-sprocket distance on both bodies |
| G3 sprocket pinion, cut on the sprocket shaft | 12 | 0.4 | 4.8 | steel, profile-shifted | **G1 : G3 = 3.00**, so 120 degrees = one sprocket turn = 8 perforations = 38.0 mm |
| Transport lock | 3 notches at 120 degrees in G1's hub | | r 4 | MIM | a pawl drops in after one frame and stops the stroke; the release lifts it |

**Stroke budget.** Stand-off 30 degrees is free travel (detent, no drive). Then up to 7.5 degrees of ratchet pick-up, 120 degrees of drive, and the stroke ends when the lock drops: 127.5 degrees at most, inside 130 (03) and 135 (04).

**Why 3.00 and not the model's 36 : 13.** 36 : 13 needs all 130 degrees with zero pick-up, so a real ratchet would leave the frame short. [preview of the current 03 train; estimate of the fix]

**Loads (all Assumed, not measured).** Sprocket-shaft torque about 0.04 N m on 03 and 0.06 on 04 (film pull, take-up clutch, charging). At G1 that is 0.12 and 0.18 N m: about 5.5 N at 03's 22 mm arm and 7.5 N at 04's 24 mm arm. Tooth force on G3 about 25 N; Lewis bending stress about 100 MPa at m 0.4, face 2.5. Fine for steel and brass; not for polymer (section 8).

**Centre distances [estimate from preview positions].**
- 03: lever to sprocket 18.0. G1-G2 12.8, G2-G3 8.0. G2 sits at about **(-32.4, -2.6)**.
- 04: lever to sprocket 20.1. Same gears. G2 sits at about **(-43.3, -11.7)**.
- G1 tips reach z -15.6 on 03 (inner back wall of the top plate about -16.2: **0.6 mm clear**, tight) and z -20.6 on 04 (inner wall -23.5).

---

## 4. Model 03: units, chain, fit

### 4.1 Units (6, plus the chassis) [estimate]

Chassis: CNC aluminium 6061, black anodised; x +-59.5, y 4 to 53, z -12.6 to +14. Holds rails, gate, cartridge chamber, open-topped take-up pocket, lens seat, tripod boss, battery well, hinge and lugs.

| # | Unit | Inside | Envelope and position | Fastening | Interfaces to neighbours |
|---|---|---|---|---|---|
| 1 | **Top cover with control caps** | brass cover, lever with its 4.7 cap, teal button and stem, counter window at (-26, 4.6), shoe, crank | 124 x 22 x 34, y 54 to 76 | 3 x M2x4 entered from the film chamber side, hidden with the door shut (Assumed route) | lever socket on the wind tube's **splined stub**; button stem on the **release bar**; crank shaft through a sleeve to the fork; shoe X contact on a spring pad |
| 2 | **Finder and meter unit** | 0.6x finder, beamsplitter, rangefinder mirror on its arm, follower crank, **meter board with three LEDs** | x -13 to +44, y 55 to 75, z -16 to +15 | 3 x M2x4, 2 dowels dia 1.5 | **push rod** from the lens unit; **6-way flex**, 0.5 pitch ZIF, from the lens unit; 2 leads to the battery; wake contact at the release bar |
| 3 | **Lens and shutter unit** | front cell with meter cell in the bezel, leaf shutter, iris, rear cell, helicoid, focus, aperture and speed rings (**all three settings now on resistive tracks**), mount flange with shim | dia 54, z +3 to +43 | 4 x M2x6 from the front, 2 dowels | **cocking fork** (5 mm long in z, engaged over the 2.1 mm focus travel); **trip pad**; rear rim of the focusing unit as the **rangefinder cam**; flex tail |
| 4 | **Wind bridge** | lever tube, ratchet, G1 G2 G3, no-back pawl, transport lock, take-up pair and slip clutch, sprocket with rewind clutch, counter wheel and reset, cocking cam and bar, release bar with wake contact | plates x -59 to -19, z -15.5 to +12, y 53 to 63.5; sprocket and take-up hang to y 8 | 4 x M2x6, 2 dowels | spline (up); cocking bar (to unit 3); release bar to trip rod (to unit 3); sprocket teeth (film); reset pin (door); rewind pin (base) |
| 5 | **Base** | brass tray, **two-cell SR44 well** and cap, rewind button | 124 x 4 x 34, y 0 to 4 | 3 x M2x4 (the screws already drawn) | battery contacts; button on the rewind pin. **The tripod bush threads into the chassis boss, not the plate** |
| 6 | **Back door** | shell, pressure plate on two leaf springs, hinge pin, light-trap tongue, film window, reset striker | as drawn | hinge pin | striker on the reset pin; tongue in the chassis groove |

### 4.2 Kinematic chain [estimate unless marked]

**Wind.** Thumb, 22 mm arm, 30 degrees free then up to 130 -> lever tube (dia 6, bushing in each plate, 18 mm bearing span) -> ratchet 24T, two pawls -> G1 36T, 120 degrees -> G2 28T -> G3 12T -> **sprocket, one turn, 38.0 mm**.

**Take-up.** The model winds the film emulsion-out round the front of the spool, so the spool turns against the sprocket and one gear pair can drive it [preview]. That is sound. The ratio is not:
- As drawn, radii 3.9 : 1.8 give 0.78 turn per frame. A bare dia 12 core needs 38 / (pi x 12) = **1.008 turns**. The film would hang slack until about frame 12 to 14 (calc).
- Fix: a **36T gear fixed under G1 driving a 10T pinion, m 0.25** (pitch dia 9.0 and 2.5, centre 5.75 against 5.71 drawn). Ratio 3.6: **1.2 turns per frame**.
- The pinion drives the spool through a **slip clutch** in the core (steel flange, polymer friction washer, wave spring; about 0.012 N m, Assumed). The pinion always turns 1.2; the spool turns only 38 / (pi x roll dia): 1.0 on the bare core, 0.58 on a full roll.

**Frame counter, at its new position.** The wheel (40 teeth, dia 11) is under the window at **(-26, 4.6)**, 12.0 from the sprocket axis [preview: `COUNTER` is defined that way]. A one-tooth finger of radius 6.6 on top of the sprocket shaft kicks it 9 degrees a frame; a jumper spring holds it. Wheel and finger sit **above the upper plate** (y 64 to 65.2), because the wheel overlaps G2 in plan (9.6 between centres, 11.5 needed) [estimate]. Counts film actually moved.

**Shutter cocking.** Snail cam on the sprocket shaft (lift about 4 mm over the turn) -> cocking bar -> fork on the shutter's cocking ring (as drawn). A latch in the shutter holds it.

**Release.** Button at (-47, +7), travel 1.3 to 1.5 -> stem dia 2 in a dia 4 bushing -> **release bar** in the top plate (pivot near x -30, y 57 to 58, z about +10, below the counter wheel and below the rangefinder beam at y 65) -> its inner end near x -12 pushes a **trip rod** down behind the front wall -> trip pad on the shutter -> blades open and close on the shutter's own spring and escapement. The first 0.5 mm of bar travel closes the **meter wake contact**. The bar's tail lifts the transport lock.

**Rewind.** Base button -> dia 1.5 pin up the hollow sprocket shaft -> lifts the dog clutch off the sprocket, held by a detent until the next wind stroke. Crank -> dia 3 shaft in a dia 6 sleeve -> fork in the cartridge spool. About 30 turns for 36 exposures (calc, Assumed spool core).

**Focus and rangefinder.** Focus ring 90 degrees -> helicoid, lead 8.4 mm per turn (2.1 mm in a quarter turn, calc) -> the whole lens and shutter unit moves 2.1 mm. A roller rides the unit's rear rim at about (x -6.5, y 50) -> push rod, 2.1 mm -> **bell crank, 5 : 1 reduction** -> 0.42 mm at the tip of a **16.8 mm mirror arm** -> mirror turns 1.43 degrees (matches the model). Two adjusters are needed and should be drawn: an eccentric for infinity, a sliding pivot for close-range gain.

**Aperture, speed, ISO.** Mechanically all inside the lens unit: aperture ring -> iris cam ring; speed ring -> shutter speed cam; ISO window on the barrel. **For the LED meter all three must be read electrically** (section 6): one resistive track under each ring, in series.

**Counter reset.** Door closed: the striker holds a reset pin 1.5 mm in. Door open: the pin springs out, lifts the kick pawl and the jumper, and a hairspring returns the wheel to S.

### 4.3 Fit check [estimate from preview positions]

| Check | Result |
|---|---|
| Button stem (-47, +7) against the take-up at (-46, -2.65) | Centre distance 9.7, inside the full roll's radius of 10.35. The stem cannot go down beside the spool. It ends above the pocket ceiling (y 53) on the release bar. **Pass.** |
| Counter wheel at (-26, 4.6) | Reaches x -31.5 to -20.5, z -0.9 to +10.1: inside the bridge (x to -19, z to +12) and 2.4 behind the top plate's inner front wall. Over G2 by height, 21 from the button. **Pass.** |
| Stack under the lever, y 53 to 75.4 | take-up pair 55 to 56.5, G layer 57 to 59.5, ratchet 60 to 62, upper plate 62.5 to 63.5, counter wheel 64 to 65.2. About 12 of 22 mm used. The spline stub stops 1 mm under the 4.7 lever cap. **Pass.** |
| G1 against the back wall | 0.6 mm. **Marginal pass.** If it fails, the wall, not the gear, should give. |
| Rangefinder beam (y 65, x -6.5 to +25) against the bridge (x below -19) | No overlap. **Pass.** |
| Two SR44 at (24, 6) | Section 6. **Pass on paper.** |

### 4.4 The blocking assumption (03)

**The lens and shutter unit can come off and go back on its four screws and two dowels, and the camera is still in focus and the rangefinder still agrees, without a bench.**

**Bounded check, on paper (Nov 30, unchanged).** Focus tolerance at the film about +-0.05 mm (calc, c = 0.03 Assumed). Refit budget 0.04 mm (Assumed): marginal pass on focus. A 0.02 mm refit error is about 1 arc minute at the eye: **marginal fail** for the rangefinder. Result: unit 3 is removable only if the **infinity eccentric is reachable after refit** (through a plugged hole under the hot shoe, Assumed position). Draw it. Do not claim owner-level lens removal in copy.

---

## 5. Model 04 with the blade shutter

### 5.1 What could be sourced about real units

Section 2 has the sourced facts. In short: performance, the drop-in nature of the unit, the three-or-more blades per curtain, the side-pivoted arms and the dial coupling of the FM are sourced. **No dimension of any unit was found, nor the blade count of a named unit, nor the charge lever's position and stroke, nor the travel direction.** So the unit below is a **Latent-designed unit sized from geometry**, checked against the bodies that are known to hold one. It is not a copy of a Copal part and must not be described as one.

### 5.2 The bounded paper fit check (Nov 30)

**Question.** Does a 4-blade-per-curtain vertical unit fit Model 04 as modelled: height against the 88 mm body and the base, thickness between the gate wall and the mirror, width in the bay?

**The unit, sized from geometry [estimate].**
- Aperture in the unit 25.0 x 37.0 (0.5 over the gate all round, because it stands 1.4 to 4.9 in front of the film; Assumed).
- **4 blades per curtain** (Assumed; the patent shows 3 and allows more [10]). Blade height = (25.0 + 2 x 1.5 edge cover + 3 x 1.5 overlap) / 4 = **8.1**. Blade length 46.
- Folded pack = 8.1 + 3 x 0.7 stagger = **10.2**. Frame edge 0.8.
- Blade section thickness = rear cover 0.3 + chamber 1.2 + separator 0.2 + chamber 1.2 + base plate 0.6 = **3.5** (every figure Assumed).
- Arms 20 between pivots, pivots at x -24.5, swing +-38.7 degrees for 25 mm of travel (calc); the blades shift 4.4 sideways mid-travel (calc), which the 46 length covers.
- Travel **downward** (Assumed): the first curtain covers the gate when charged and folds into the bottom pack; the second waits folded in the top pack and comes down to close.

**Height [estimate against preview].**

| | y | Against |
|---|---|---|
| Top edge of the unit | 44.5 + 10.2 + 0.8 = **55.5** | Free space behind the prism up to about y 60 (deck 66). 0.3 into the lower edge of the eyepiece's sight line (eyepiece y 55.2 to 65.8). **Pass, about 4 spare.** |
| Aperture | 19.5 to 44.5 | gate 20 to 44 |
| Bottom edge of the unit | 19.5 - 10.2 - 0.8 = **8.5** | Chassis floor top is y 8.5 [preview]. **0.0 spare: marginal.** With a 1.0 mm pocket in the floor under the unit (floor 4.3 thick there; the M2 screw at (0, -17) keeps 3.3 of thread) **1.0 spare: pass.** |
| Unit height | **47.0** | body 88; nothing reaches the base module (y 1.5 to 8.0), which is under the lever end, not under the bay |

The chassis block under the mirror box (y 8.5 to 14.5) must be cut back at the rear from z -20.6 to z -15.6 to let the bottom pack down [preview of the block]. The four mirror-box screws and the tripod pocket are forward of that.

Sensitivity: with **3 blades** the pack is 11.7, the bottom edge y 7.0, and the bottom **fails** by 0.5 even with the 1 mm pocket. With 5 blades the pack is 9.6 but each chamber grows about 0.15. Four is the choice.

**Thickness [estimate against preview].**

| | z |
|---|---|
| Film plane | -21.0 |
| Gate wall (chassis) | -20.6 to -19.6 |
| Blade section needs | -19.6 to **-16.1** (3.5) |
| As drawn: mirror hinge arms and bar start at | **-17.6**, hinge at -17 |
| Room as drawn | **2.0** |

**Fail as drawn, by 1.5 mm.** The cloth curtains needed 1.4; the blade section needs 3.5.

**Smallest change that passes (inside the body, envelope untouched):**
- Mirror hinge from z -17 to **z -15.0**, same height y 44. Its arms then start at -15.6: 0.5 clear of the unit.
- Mirror length from 34 to **32**. Swung up it reaches z +17.0 (was +16.9), so the **7 mm rear-lens limit is unchanged**. Down, its lower edge is at y 21.4: the finder loses the lowest 1.4 mm of the 24 (about 94 % vertical coverage, Typical for the class, Assumed).
- The axis now meets the mirror at z -3.0, 18.0 in front of the film, so the focusing plane belongs at **y 50.0, centred z -3.0**. The drawn screen face is already at y 50.0 (with the old mirror it should have been 48: the current model is 2 mm out, [preview]). So: **screen, condenser, prism and strap move 2.0 forward as one block; no height change.**
- Screen frame's rear rail trimmed from 1.5 to 0.9. Prism rear face lands at z -16.0, 0.1 from the unit: chamfer the prism's lower rear edge 0.5 x 4 (below the eyepiece's view). The eyepiece stays where it is.
- Not checked: whether the prism's nose still clears the housing's front roof by 1 mm after moving 2.0. That is the 3d-designer's check in the model.

Body 138 x 88 x 50, flange 46.0, lens axis y 32, eyepiece and all outside surfaces: **unchanged.**

**Width [estimate against preview].**
- Blade section x +-28 in the bay of +-28.2: the same slot the cloth frame used. Blades reach x +25.9 mid-travel; pivots at -24.5, 6.2 outside the aperture edge. **Pass, 0.2 a side.**
- The timing mechanism does **not** fit beside the aperture in the blade plane (about 12 needed, 9.5 there). It goes where the drum was and on forward: a **pivot column** x -28 to -18.5, z -16.1 to -11.0 (5.1 deep: drive lever 1.0, spring 2.5, tension ratchet 1.0, 0.6 spare) and a **control block** x -28 to -20.8, z -11 to 0, beside the mirror box's -x cheek. Both y 9 to 55. **Pass, marginal in the 5.1.**

**What the drums' removal frees [preview].** Each side: x 20.6 to 28, z -19.5 to -11.3, y 16 to 46.4, about 7.4 x 8.2 x 30. The -x one becomes the pivot column. The +x one carries the battery leads and the sync lead up the mirror box's cheek. It does **not** relieve the -x width budget, as the camera expert hoped: the bay edge at -28.2, not the drum, is what sits 0.95 from the sprocket pocket.

**Verdict.**

| | Result |
|---|---|
| Height | **Pass** (47.0 of the space y 7.5 to 60; needs a 1 mm floor pocket to be more than marginal) |
| Thickness | **Fail as drawn** (2.0 of 3.5). **Pass after moving the mirror hinge and finder stack 2.0 forward and shortening the mirror to 32** |
| Width | **Pass, marginal** (0.2 a side; mechanism folded forward along the cheek) |
| Envelope | **No change.** A thicker unit never costs body depth, because the flange is fixed at 46.0 from the film. It costs mirror length or rear-lens room |
| Precedent | Mechanical vertical-blade bodies exist at 136 x 90 x 45 [11], about 135 x 84 x 51 with 1/2000 [12] and 139 x 86 x 53 with 1/2000 [13]. 138 x 88 x 50 is inside that family. Their flanges are 40.5 [11] and, for [12] and [13], not read this pass |

### 5.3 The blocking assumption (04)

**A mechanically timed, 4-blade-per-curtain unit can be made with a blade section no thicker than 3.5 mm.** Every layer in that 3.5 is my assumption; no real unit's thickness was found.

If it is 4.5: the hinge goes to z -14.0 and the mirror to 31 (about 90 % vertical coverage), or the rear-lens limit drops from 7 to 6. If it is 5.5 or more, the kit lens's rear group has to be redesigned. In no case does the body grow.

**The one measurement that closes it:** calipers across the blade section of any scrap vertical-blade shutter (Nikon FM, FM10, Nikkormat, FX-3; a dead unit costs little). Thickness at the blades, height above and below the aperture, blade count. Only Caitlin or faculty can supply it.

### 5.4 Units (8, plus the chassis) [estimate]

Chassis: CNC aluminium, black; x +-66.5, y 8 to 55, z -20.6 to +9. Holds rails, gate, cartridge chamber, open-topped take-up pocket, the bay (x +-28.2) with the seats for the shutter unit and the mirror box, tripod boss, battery boss, hinge, lugs.

| # | Unit | Inside | Envelope and position | Fastening | Interfaces |
|---|---|---|---|---|---|
| 1 | **Top cover with control caps** | cover and prism housing, lever, teal button and stem, hub cap with counter glass, speed dial knob with ISO ring, crank, shoe | 138 wide, y 55 to 88 | 3 x M2x4, hidden (Assumed route) | lever spline; button stem on the release bar; dial **D-socket** on the dial stub; crank shaft; shoe contact pad |
| 2 | **Finder unit** | screen, condenser, pentaprism, eyepiece, two photodiodes, **meter board, three LEDs** | x +-24 (board out to +33), y 48 to 83, z -25 to +12 | prism strap, 4 x M2x4 | sits on the mirror box's screen seat; flex to the battery leads, the dial track, the mount track and the wake contact |
| 3 | **Mirror box and mount** | front standard, bayonet, mirror (32) and hinge, lift and return springs, mirror latch, damper, diaphragm actuator, aperture follower ring, lens release | 56 wide, y 16 to 55, z -15.6 to +25 | 4 x M2x8, 2 dowels | **charge pad** from the shutter unit (push up); **release bar** on the mirror latch; **mirror-up finger** on the shutter's release lever; **return pad** from the shutter; actuator on the lens lever |
| 4 | **Shutter unit** | blade section, 2 x 4 blades on 2 x 2 arms, two drive levers with springs and tension ratchets, two latches, charge crank and link, speed cam on a vertical shaft with a 16T gear on top, timing lever, slow-speed escapement, B lever, X contact | **56 x 47 x 3.5** at x +-28, y 8.5 to 55.5, z -19.6 to -16.1; pivot column and control block on the -x end out to z 0; cam gear standing to y 61.8 | 4 x M2x4 into corner pads at y 11 and 53, 2 dowels, from the front after the mirror box | **charge tail** hanging to y 7.8 (from the base slide); **16T cam gear** (from the bridge's idler); release lever, charge pad, return pad (mirror box); sync spring pad |
| 5 | **Wind bridge** | lever tube, ratchet, G1 G2 G3, no-back pawl, transport lock, counter stack, **dial stub with 16T gear, click disc and track; 12T idler**, release bar with wake contact, hanging sprocket and take-up | plates x -66 to -27.5, z -23 to +7, y 53 to 64.5; shafts hang to y 8 | 4 x M2x6, 2 dowels | spline, D-stub and stem (up); **D-ends of both shafts** (down); **idler on the shutter's cam gear**; release bar (to unit 3); reset pin (door) |
| 6 | **Base module** | bottom plate, base plate with take-up gears A B C, **charge cam and slide**, two-cell SR44 well and cap, rewind button | 138 wide, y 0 to 8 | 3 x M2x8 through to the chassis (as drawn); 4 x M2x4 plate to bridge | D-sockets on the two shaft ends; **slide notch on the shutter's charge tail**; battery contacts. Tripod bush in the chassis |
| 7 | **Back door** | shell, pressure plate, hinge pin, 2.5 mm tongue (as drawn), reset striker | as drawn | hinge pin | striker; tongue and groove |
| 8 | **Lens** | cells, iris, helicoid, rings, bayonet, diaphragm lever, aperture lug | as drawn | bayonet | three lugs; diaphragm lever; lug on the follower ring |

Against the cloth version the base module loses five parts (toothless cocking gear, idler, drum pinion, pulley pair) and gains two (cam, slide).

### 5.5 Kinematic chain [estimate unless marked]

**Wind (top).** Thumb, 24 mm arm, 30 degrees free then up to 135 -> lever tube dia 6 -> ratchet 24T -> G1 36T, 120 degrees -> G2 28T -> G3 12T -> **sprocket, one turn, 38.0 mm**. Short strokes add up; the no-back pawl holds what has been charged; the lock drops at exactly one frame.

**Take-up (base).** 04's film wraps the back of the spool [preview], so the spool turns the same way as the sprocket. Sprocket shaft D-end -> **A 25T -> B 30T idler -> C 20T**, m 0.4 (pitch dia 10, 12, 8; B at about (-45.2, -8.9)) -> slip clutch -> spool. **1.25 turns per frame** at the gear, against 1.008 needed.

**Charging the shutter (base to unit).**
- A **snail cam** on the sprocket shaft's D-end, in the base module: radius 3 rising to 7 over 300 degrees, then a drop. (A 7 mm lift would sweep through the back wall; 4 fits with 1.2 to spare.)
- The cam pushes a **charge slide** (steel, 3 x 1 x 9) 4.0 mm toward +x through a slot in the floor at z about -13.
- The slide's notch carries the unit's **charge tail**, the lower arm of a bell crank pivoted at about (x -25, y 11), ratio 1.75: the **charge link** rises 7.0 mm up the pivot column.
- Two pins on the link turn both **drive levers** back about 77 degrees against their springs until each latch drops. Both curtains travel **up together, overlapped**: the first fans out over the gate as the second folds into the top pack, so no light passes.
- A lug on the link lifts the **mirror charge lever** on the mirror box's cheek (the unit-to-mirror-box charge pad).
- At 340 degrees the follower drops off the cam: slide, crank and link fall back. The shutter stays charged on its two latches with nothing leaning on it.
- Energy, all Assumed: about 15 mJ per curtain in motion, 60 mJ stored at 50 % efficiency, plus 20 mJ for the mirror. That is about 20 N mean on the slide and 0.02 N m at the sprocket shaft, inside the 0.06 budget of section 3.

**Release.** Button at (-52, +1), travel 1.5 -> stem dia 2 in a dia 4 bushing, ending at y 58 -> **release bar** (1 x 3 steel strip, lane z +1.5 to +4.5, y 57, running to x -24). Its first 0.5 mm closes the meter wake contact. Then:
1. The bar trips the **mirror latch** at the front of the -x cheek. The mirror swings up on its lift spring; the actuator comes down and the lens stops down.
2. At the top of its swing, a **finger on the end of the mirror's hinge shaft** strikes the shutter's **release lever** at the top of the pivot column. The first latch lets go. The first curtain folds **down** into the bottom pack in about 7 ms (Verified figure for the Copal Square [8]; Latent's own is unmeasured).
3. The first drive lever, arriving, closes the **X contact** (gate fully open) and strikes the **timing lever**, which lets the second latch go.
4. The second curtain fans down over the gate. Arriving, its drive lever pushes the **return pad**: the mirror latch lets go, the mirror drops on its return spring into the damper, the lens reopens.
5. A finger on the release bar lifts the transport lock.

Nothing happens if the button is pressed unwound: the mirror spring is not charged.

**How the dial sets the time.**
- The **cam is inside the shutter unit**, on a vertical shaft at about (-24.8, -1.8), so a unit is timed on a bench and stays timed when it is swapped. This is how the real ones are arranged: the FM's cam shaft is in its Copal unit and the dial only turns it, through a string [9].
- Latent's coupling is gears, not string: **dial stub 16T -> 12T idler (both on the wind bridge) -> 16T on top of the cam shaft**, m 0.4, pitch dia 6.4, 4.8, 6.4, in line over 11.2 mm. Ratio 1 : 1, same direction. A dot on the idler and on the cam gear are the timing marks. The cam gear sits forward of the idler, so the unit pulls out toward the lens without the bridge coming off.
- The cam has 13 stations (B, 1 to 1/2000) and does three jobs. **1/2000 to 1/125:** it sets where the timing lever meets the first drive lever, which is the slit width: 1.7 mm at 1/2000 (Verified relation [8]), the full 24 at 1/125. **1/60 to 1 s:** it swings the **escapement** (three wheels and a pallet in the foot of the control block) into the timing lever's path to delay it. **B:** a lever holds the second latch until the release bar comes back up.
- The click is on the dial stub (13 detents), with a resistive track for the meter under it. Gear backlash is about 1 degree against 24 between stations (calc).
- **X sync 1/125** needs the gate fully open for a moment: 7 ms of travel inside the 8 ms exposure. It holds only if Latent's curtain is as fast as the 1965 Square.

**Counter in the hub.** Three coaxial members on the lever axis: a **fixed post**, dia 2, pressed into the lower plate, carrying the hub cap; a **counter tube**, dia 3.2, with the 40-tooth wheel (dia 11) below and the dial under the glass above; the **lever tube**, dia 6, in a 6 x 10 bearing. Three pins on G1's underside rock a **kick lever** whose pawl moves the wheel one tooth; a jumper holds it. Because the pins are on G1, after the ratchet, **the counter counts frames, not thumb strokes**.

**Counter reset, rewind, focus and aperture.** As before: door striker -> reset pin -> hairspring returns the wheel; base button pin up the hollow sprocket shaft; crank lifts 6 mm for the door latch; focus ring 150 degrees for 7.3 mm; the aperture ring moves the pre-set stop and, new, a lug that turns the body's follower ring for the meter.

### 5.6 Fit check of the rest [estimate from preview positions]

| Check | Result |
|---|---|
| Release stem (-52, +1) against the take-up (-55, -10.65) | 12.03 between centres; 0.68 of air to a full roll. The stem ends at y 58 on the release bar, above the pocket ceiling. **Pass, on that condition.** |
| Release bar lane (z +1.5 to +4.5, y 57) | Clears G1, G2, the dial gear (now dia 7.2, was a dia 12 cam: 2.9 clear, was 0.5) and the cam shaft (reaches z -0.8). **Pass.** |
| Lever-axis stack, y 55.5 to 64.5 | counter wheel 55.8 to 57.0, kick lever 57.0 to 57.5, G1 57.5 to 60.0, ratchet 60.2 to 62.2, upper plate and bearing 62.4 to 64.4. **8.9 of 9.0: marginal pass, 0.1 spare**, unchanged. If it fails, raise the deck 1 mm; height stays 88. |
| Dial stub stack, y 60.3 to 64.3 | gear 1.5, click disc 1.0, track and wiper 1.0. Now **1.8** over G2 (was 0.3). **Pass.** |
| Cam gear at (-24.8, -1.8), tips dia 7.2, y 60.3 to 61.8 | 1.6 from the prism strap (x -19.6). It stands where the needle movement was, which the LED decision frees. **Pass.** |
| Base layers, y 1.5 to 8.0 | base plate 1.2, A B C layer 2.0, cam and slide layer 2.0, gaps: 6.0 of 6.5. Cam sweeps radius 7 about (-36, -15): to z -22 (wall -23.2). **Pass.** |
| Two SR44 at (16, 11) | Section 6. **Fail as drawn; pass after moving two inside screws.** |

---

## 6. The meter: three lights, both cameras

Decided by Caitlin: three LEDs replace the needle on 03 and 04. One electrical design, two board outlines.

**Circuit [estimate].** Silicon photodiode -> low-voltage op-amp -> two comparators against a reference set by the resistive tracks (speed, aperture, ISO in series) -> three LEDs. **No microcontroller, no firmware.** Five states as the camera expert specified: + alone, + and dot, dot alone (correct), dot and -, - alone.

**Power.**
- **Two SR44 in one stack**, 3.1 V. LEDs need about 1.8 to 2.1 V (Assumed), which one cell cannot give.
- About 2.5 mA while lit (Assumed: 2 mA LED, the rest electronics). 15 s per wake is about 0.010 mAh, so 160 mAh is on the order of **15,000 wakes** (calc). The site should not quote a battery life from this.
- **Wake:** the first 0.5 mm of the release bar closes a contact; an RC timer on the board holds the meter on for about 15 s (M6 14 s, FM2 30 s, per the camera expert). **Off at B:** the speed track has a dead segment at B. The lever stand-off stays the master switch.
- **Low battery:** the dot blinks (camera expert's recommendation, Assumed). 03's battery-check button on the back then has no job; removing it is the camera expert's and Caitlin's call.

**Colour: all three amber, about 590 to 605 nm, told apart by shape, not colour.**
- Each LED sits behind a mask cut as **+**, a **dot**, and **-**.
- Not teal, not green, not blue: green and cyan LEDs sit next to `accent/shutter` and would read as a second teal. Not a red/green pair either: that makes colour carry the meaning.
- Amber is the warm opposite of the teal, reads on the dark finder border, and one colour means one part number. Deep red is the fallback. For `brand-ux-designer` and Caitlin to confirm; a token for it does not exist yet.

**Where the two cells go [estimate against preview].**

| | Model 03 | Model 04 |
|---|---|---|
| Position | (24, 6), as now | (16, 11), as now. **Cap does not move** |
| Drawn | one cell, y 1.1 to 6.5; bore dia 12.2 through the floor to y 7 | one cell, y 1.1 to 6.5; bore dia 12.2 through the floor to y 8.5 |
| Two cells need | y 1.1 to 11.9, contact spring to 13.1, bore to **13.3** | the same |
| What is above | the solid +x tower below the gate (gate from y 18). 2.9 of wall to the cartridge chamber. **Pass**, if the tower is solid there, which I read from the outline but did not test point by point | the block under the mirror box, then open space inside the standard; mirror box floor at 14.5 (1.2 clear). **But the mirror-box screw at (13, 11) runs down to y 10, 3 mm from the cell's axis: fail as drawn** |
| Change | deepen the bore 6.3 into the tower | deepen the bore and add a boss, dia 14 to y 13.3; **move the front pair of mirror-box screws from (+-13, 11) to (+-4, 11)** (4.9 from the cell, 4.1 from the tripod flange). Invisible from outside |
| Engraving | "SR44 1.55V" becomes "2 x SR44" | the same |

**Where the parts sit.**

| | Model 03 | Model 04 |
|---|---|---|
| Photodiode | One, in the lens bezel, as drawn | Two small ones on the prism's exit face beside the eyepiece, **moved up and in**: about 2.4 x 3, at x +-8.5, y 57 to 60, so they clear the blade unit's top (y 55.5) and still fit under the roof |
| Board | 12 x 15, standing in the place of the needle movement (x 11 to 23, y 56 to 71, z -13.5 to -5.5) | 12 x 20, flat on the chassis ceiling beside the prism on the **+x** side (x 21 to 33, z -13 to +7, y 55.5 to 58.5) |
| LEDs | On a 5 mm flex finger through the wall slot the needle used (y 60 to 69): **x 27.9, z -10.2, y 67.5 (+), 65.0 (dot), 62.5 (-)**, just inside the -x edge of the frame mask. That is the photographer's right | On a flex strip standing at the screen's **+x** edge, in the 1 mm between the picture and the prism's side: **x +18.5, y 50.7, z 0 (+), -3.0 (dot), -6.0 (-)** after the 2.0 shift |
| Why that side | Direct finder, nothing is flipped: -x is the photographer's right | A pentaprism's roof swaps left and right, so the **screen's +x edge is what the eye sees on the right**, and the screen's front edge is the top (calc from the light path; check it in the model). **The current needle enters from -x and would appear on the left** |
| Settings read by | three tracks under the speed, aperture and ISO rings in the lens unit. **The aperture ring must become meter-coupled**: with a needle on an f-number scale it was not | a track under the dial stub (speed and ISO) and a **follower ring round the mount** turned by a lug on the lens's aperture ring (aperture, read at full aperture) |
| Connections | 6-way ZIF flex from the lens unit (cell 2, tracks 2, 2 spare); 2 battery leads; wake contact | flex round the front of the screen frame to the dial track and wake contact; 2 battery leads and the mount track up the +x cheek, in the space the drum left |

---

## 7. Errors found in the current models (for the 3d-designer)

1. **03 take-up ratio**: 0.78 turn per frame cannot take up 38 mm on a dia 12 core. Use 36T : 10T and a slip clutch (4.2). [preview and calc]
2. **03 train**: 36 : 13 leaves no ratchet pick-up. Use 36 : 12 with the drive ending at 120 degrees (section 3).
3. **04 has no train**: nothing drives the sprocket, take-up, counter or shutter from the lever [preview: `applyMechanisms` sets each directly]. Build 5.5.
4. **04 release** is still in the lever hub; the audit's separate button needs the bar in 5.5.
5. **Take-up animation, both**: the spool should turn 38 / (pi x roll dia) per frame, and its drive pinion 1.2 (03) or 1.25 (04). Two rates on one axis is what shows the clutch.
6. **04 screen height**: with the mirror as drawn the focusing plane should be at y 48, but the screen face is at y 50.0. The 2.0 mm mirror move in 5.2 happens to make the drawn height right. [preview and calc]
7. **04 finder readout side**: anything meant to be seen on the right of the finder belongs at the screen's +x edge (section 6). [calc]
8. **04 battery**: two cells collide with the mirror-box screw at (13, 11) (section 6). [preview]

---

## 8. Where newer technology helps, and where it does not

| Item | Verdict | Why |
|---|---|---|
| **Chassis: CNC from billet** | **Helps.** | One 5-axis setup cuts rails, mount seat and unit seats to each other, which is what makes removable units repeat. Say "machined aluminium chassis". |
| **MIM steel** for pawls, ratchet, latches, levers, sprocket | **Helps.** | Small 3D steel parts without stamping and filing. Stop faces need a finishing cut (Assumed). |
| **Ball bearings** | **Helps in two places only.** | Lever tube and sprocket shaft. Slow rocking pivots (pawls, mirror, latches, blade arms) stay on plain steel pins. |
| **Polymer gears** | **No for the wind train. Yes for the counter.** | About 100 MPa at the sprocket pinion is 3 to 5 times what POM carries in fatigue (Assumed). **Brass wheels on steel pinions.** |
| **04 shutter: vertical metal-blade unit** | **Decided. Fits, with the mirror change in 5.2. Thickness unproven.** | It is a real unit by nature, cannot pinhole, syncs at 1/125. It is still a Latent-made part with no supplier: no merchant source of a mechanically timed unit was found. Aluminium blades, as the camera expert specified; do not claim titanium. |
| **03 shutter** | **No improvement available.** | Stays a Latent-made mechanical leaf shutter with no supplier. |
| **Silicon cell, op-amp, comparators, three LEDs, ZIF connectors** | **Helps. Decided.** | All catalogue parts; removes the one electrical part with no catalogue source (the needle movement). Costs a second cell and, on 03, a coupled aperture ring. |
| **Torx T6** | **Helps repair, changes the look.** | Three Torx heads on the base read as electronics; slotted heads read as camera. Brand decision. |
| **Light seals** | **Helps.** | Machined tongue-and-groove labyrinths need no foam. One moulded strip at the hinge, a urethane mirror bumper (Assumed materials). |
| **Magnets** | **Marginal.** | Fine for the folded crank. With the needle gone, the 20 mm keep-out no longer applies. Ball detents for clicks. |
| **Laser engraving** | **Helps consistency, still unproven here.** | Crispness at 1 to 2 mm text is still the open sample-plate question. |

---

## 9. Definitive build brief for the 3d-designer: the working insides of both cameras

**Rules for the whole brief.**
- One mesh per part. No thread or tooth-accurate geometry beyond a toothed rim. Sizes in mm, all [estimate].
- **Finishes:** **brass** = hobbed, bright (all wheels of the wind and take-up trains; Caitlin likes it visible). **Steel** = satin grey (shafts, pinions, levers, slides, arms). **MIM** = darker matt grey (pawls, latches, ratchet). **Black** = anodised plates and blades. **Amber** = flex and boards. One brass, one steel, one black: no other metals.
- **Fasteners:** M2 Torx T6 only, pan head dia 3.8 (Assumed), lengths 4, 6, 8. Dowels dia 1.5 steel. Screw counts are in 4.1 and 5.4.
- **Every unit ends in a coupling that is left standing when its neighbour lifts off.** Model the coupling on both sides.
- Fewer, better parts: if a part is not in a table below, do not add it.

### 9.1 Wind bridge (both cameras; starred rows are one camera only)

| Part | Size | Finish | Animates |
|---|---|---|---|
| Lower plate, upper plate, 3 pillars | 2.0 and 1.0 thick, pillars dia 3 | black | |
| Lever tube with splined top | dia 6 | steel | `wind`: with the lever |
| Ratchet wheel 24T, two pawls | dia 9 x 2 | MIM | `wind`: wheel with the lever; pawls flick on the return |
| G1 36T with 3 lock notches; no-back pawl on its rim | dia 15.2 x 2.5 | brass; pawl MIM | `wind`: still for the first 5 degrees after the stand-off, then 120 degrees, stays put on the return |
| G2 idler 28T on its post | dia 12 x 2.5 | brass | `wind`: -G1 x 36 / 28 |
| G3 pinion on the sprocket shaft | dia 5.8 x 2.5 | steel | `wind`: G1 x 3 = one turn |
| Transport lock pawl | 8 long | MIM | drops at the end of `wind`; lifts at `fire` |
| Sprocket: two toothed crowns on a hub, hollow shaft, dog clutch, rewind pin | tips 13.3, hub 11, shaft dia 4 | steel | `wind`: one turn |
| Take-up: core, two flanges, clutch washer, wave spring, drive pinion | core dia 12 | bright steel, washer white | `wind`: spool 38 / (pi D); pinion 1.2 (03) or 1.25 (04) turns |
| Lever return spring | spiral, dia 12 | steel | |
| Release bar with lock finger and wake contact leaf | 1 x 3 x 30 | steel; leaf brass | `fire`: rocks 2 degrees |
| Counter wheel 40T, dial, jumper, hairspring, reset pin | dia 11 | brass, dial Paper | `wind`: 9 degrees, as a kick mid-stroke |
| *03: take-up gear 36T m 0.25 under G1 and its 10T pinion | dia 9.5, dia 3 | brass, steel | `wind`: with G1; pinion 1.2 turns |
| *03: one-tooth finger (radius 6.6) on the sprocket shaft; counter wheel at **(-26, 4.6)** above the upper plate | | steel | `wind`: finger turns once |
| *03: snail cam (lift 4) and cocking bar | | steel | `wind`: bar moves, latches at the end; `fire`: returns |
| *04: fixed post, counter tube, kick lever, bearing 6 x 10; counter wheel under G1 | dia 2, 3.2 | steel | cap and tick never turn |
| *04: dial stub with D-top, 16T gear, click disc and ball, track ring | gear dia 7.2 x 1.5 | brass gear, steel stub, amber track | (dial is not animated) |
| *04: 12T idler at about (-30.2, -3.4), with a timing dot | dia 5.6 x 1.5 | brass | |

### 9.2 Model 03: lens and shutter unit
Front cell and name ring with the cell window; focus ring and tab; helicoid pair (greased aluminium look, as 04's); aperture ring; speed ring; **one amber track ring under each of the three setting rings**; shutter housing (black brass); 5 shutter blades; blade ring; mainspring; cocking ring with fork; trip arm with a long pad; iris, 5 blades; rear cell; mount flange with a thin brass shim and 4 screws; flex tail.
`focus`: the whole unit moves 2.1; fork and pad slide in their couplings without losing contact. `aperture`: ring and iris. `fire`: trip arm, blades. `wind`: cocking ring turns to its latch.

### 9.3 Model 03: finder and meter unit
Base casting; front and rear finder glass; beamsplitter; rangefinder mirror on a 16.8 mm arm; bell crank (5 : 1, arms 10 and 2); push rod dia 1.5 x 15 with a dia 3 roller; infinity eccentric and gain slide (two small brass screws); **meter board 12 x 15 (amber) in place of the movement, ZIF connector, 5 mm flex finger through the wall slot with three amber LEDs behind a +, dot, - mask at x 27.9, z -10.2, y 67.5, 65.0, 62.5**; cover. Remove the needle and the movement.
`focus`: rod 2.1, crank, mirror 1.43 degrees. `wind`, `fire`: nothing (the LEDs are not animated unless Caitlin asks).

### 9.4 Model 03: base and door
Base: deepen the battery well to y 13.3 and show **two SR44 stacked** with a contact spring above; cap as drawn. Door: add the reset striker and the two pressure-plate springs.

### 9.5 Model 04: shutter unit (replaces the cloth shutter entirely)

Delete: both drums, cloth rolls, ribbon rollers and pulleys, both curtains with laths and ribbons, the frame posts.

| Part | Size and place | Finish | Animates |
|---|---|---|---|
| Base plate (front) with aperture 25 x 37, two arc slots and four corner lugs | 56 x 47 x 0.6 at z -16.7 to -16.1, y 8.5 to 55.5 | black | |
| Rear cover with the same aperture | 0.3 at z -19.6 to -19.3 | black | |
| Separator between the two curtains | 0.2 at z about -18 | black | |
| First curtain: 4 blades | each 46 x 8.1 x 0.1, in z -17.9 to -16.7 | black, slightly satin, each a touch different so the overlaps read | charged: fanned over y 19.5 to 44.5. `fire`: folds down to a pack at y 9.3 to 19.5. `wind`: fans back up |
| Second curtain: 4 blades | the same, in z -19.3 to -18.1 | black | charged: folded at y 44.5 to 54.7. `fire`: fans down over the gate, after the first. `wind`: folds back up, overlapped with the first |
| 2 arms per curtain (main and auxiliary, parallel) | 20 between pivots, 0.3 thick; pivots at x -24.5 | steel | swing +-38.7 degrees with their curtain; blades stay level |
| 2 drive levers with pins through the arc slots | 8 long, on the pivot column, first at y about 26, second at y about 38 | MIM | turn 77 degrees with their curtain |
| 2 drive springs with tension ratchets | dia 5 x 2.5 | steel, ratchets brass | |
| First latch with release lever; second latch | top of the pivot column, y 44 to 47 | MIM | `fire`: flick in order |
| Charge crank with tail, and charge link with two pins and a lug | tail to y 7.8; link 1 x 2 x 34 | steel | `wind`: link rises 7.0, falls back at the end |
| Cam shaft with speed cam and 16T gear on top, timing dot | shaft dia 2 at (-24.8, -1.8), y 12 to 61.8; cam dia 8 x 2 at y 50 | steel, gear brass | (not animated) |
| Timing lever and B lever | 12 long | MIM | `fire`: timing lever flicks between the curtains |
| Escapement: 3 small wheels and a pallet on a plate | 8 x 12 in the foot of the control block, y 10 to 22 | brass wheels, steel pallet | (not animated) |
| X contact blade and spring pad | 6 long | brass | closes when the first curtain lands |
| Control block side plate | x -28 face, z -16 to 0, y 9 to 55, 0.8 thick | black | |
| 4 screws M2x4, 2 dowels | corners, y 11 and 53 | steel | |

Explode: forward (+z) through the bay, after the mirror box. Step 2: front plate off, the two curtains separate in z with their arms.

### 9.6 Model 04: mirror box and finder (what moves for the blade unit)
- Mirror hinge to **z -15.0** (y 44 unchanged); hinge arms and bar start at z -15.6. Mirror length **32**.
- Screen, screen frame, condenser, prism and strap **+2.0 in z** as one block (screen centre z -3.0, face stays y 50.0). Screen frame's rear rail 0.9. Prism's lower rear edge chamfered 0.5 x 4. Eyepiece unchanged. Check the prism's nose against the housing.
- Chassis block under the mirror box: rear cut back to z -15.6; 1.0 mm pocket in the floor under the unit; front screw pair to (+-4, 11); battery boss dia 14 to y 13.3.
- Mirror box parts: standard and bayonet (as drawn); mirror and frame; hinge shaft with the **mirror-up finger** on its -x end; lift spring; return spring; **mirror latch at the front of the -x cheek**; mirror charge lever with its tail under the shutter's lug; return lever reaching back to the shutter's return pad; diaphragm actuator (as drawn); damper strip; **aperture follower ring** round the mount with an amber track; lens release; 4 screws, 2 dowels.
- Finder: remove the needle and the movement. Photodiodes 2.4 x 3 at x +-8.5, y 57 to 60 on the exit face. **Meter board 12 x 20 at x 21 to 33, z -13 to +7, y 55.5 to 58.5. LED strip at x +18.5, y 50.7, z 0, -3.0, -6.0** with the +, dot, - mask. Flex round the front of the screen frame.
- `wind`: mirror charge lever moves with the link. `fire`: mirror up, finger strikes the release lever, mirror down after the second curtain (timing as now: first curtain 0.30 to 0.52, second 0.40 to 0.62).

### 9.7 Model 04: base module
Bottom plate; base plate 1.2 (black); A 25T, B 30T, C 20T (brass, 2.0 thick; dia 10.8, 12.8, 8.8); **snail cam, radius 3 to 7 (steel); charge slide 3 x 1 x 9 with a notch (steel)**; two D-sockets (steel); two-cell SR44 well, contacts and cap; rewind button and pin; 4 small screws.
`wind`: A and the cam turn once with the sprocket; B = -A x 25 / 30; C 1.25 turns; the slide moves 4.0 over the stroke and snaps back at the end. `fire`: nothing in the base.

### 9.8 Top covers and doors (both)
Top covers: as drawn, with a **visible socket under each control** (spline in the lever, D in the 04 dial, the stem under the button) and the matching stub left standing on the bridge. 04's dial gains 2000 and the X mark moves to 125 (camera expert's spec). Doors: reset striker and two pressure-plate springs.

### 9.9 What each control animates

| Control | Model 03 | Model 04 |
|---|---|---|
| `wind` | lever, tube, ratchet and pawls, G1 G2 G3, sprocket, film, take-up spool and its faster pinion, counter kick, snail cam and cocking bar, shutter cocking ring, transport lock drops | lever, tube, ratchet and pawls, G1 G2 G3, sprocket, film, A B C, spool and pinion, counter kick lever, cam and slide, charge crank and link, both curtains up, both drive levers, mirror charge lever, lock drops |
| `fire` | button, stem, release bar, trip rod, trip arm, 5 blades open and close, lock lifts | button, stem, release bar, mirror latch, mirror up, actuator and iris, release lever, first curtain down, timing lever, second curtain down, return lever, mirror down, lock lifts |
| `focus` | whole lens and shutter unit 2.1; roller, push rod, bell crank, rangefinder mirror 1.43 degrees | focus ring 150 degrees, inner barrel 7.3 on its key |
| `aperture` | ring and iris | ring and pre-set stop only; the iris moves at `fire` |

### 9.10 Explode order
Step 1 (units separate): top cover up; base down; door back; lens (03: lens and shutter unit) forward; finder up; wind bridge up with its sprocket and spool; 04 mirror box forward, then the shutter unit forward through the bay.
Step 2 (units open): upper plate off the bridge; 04 base plate off the bottom plate; shutter's front plate off and the two curtains apart; mirror side levers off; lens into cells and rings; prism off the screen.

---

## 10. Still physically unvalidated

- **The blade unit: every dimension.** Blade section thickness (3.5), pack height (10.2), blade count, arm geometry, charge stroke and energy, curtain travel time, and so the 1/2000 and X 1/125 claims.
- Whether a timing mechanism folded forward along the mirror box cheek can work; real units keep it in the blade plane.
- The mirror at 32 mm and z -15.0: finder coverage, clearance to the kit lens's rear group (the 7 mm limit has never been measured against a real 50/1.8).
- Whether the prism still fits its housing 2.0 forward.
- Every gear size, module, load and stress. No torque was measured on any camera.
- The 04 lever-axis stack (0.1 mm spare) and the 03 G1-to-wall gap (0.6 mm).
- Whether a hanging sprocket and spool located by floor bushings hold the film path well enough.
- Refit repeatability of the 03 lens unit and the 04 mirror box.
- LED current, forward voltage, battery life, and the comparator design. That 03's tower is solid where the second cell goes.
- The left-right and up-down sense of the 04 finder (reasoned, not seen).
- The hidden top-cover screw route on both bodies. Tripod bush depth (open since Model 02).
- Catalogue sizes quoted from memory: bearings, Torx T6 on M2, gear modules.

**Cheapest real test:** one caliper session on any scrap mechanical vertical-blade SLR with the covers off (5.3 lists what to measure; add wind gear diameter and hub stack height). It would replace most of the Assumed numbers in sections 3 and 5.

## 11. Decisions for Caitlin

1. **Accept the mirror change that the blade shutter needs**: hinge and finder stack 2.0 forward, mirror 34 to 32, about 94 % vertical finder coverage. Body size, flange and outside are untouched.
2. Accept that the blade unit's thickness is an assumption, and say "concept" wherever 1/2000 and X 1/125 appear next to a price.
3. LED colour: amber for all three, shapes carry the meaning (my recommendation), or deep red.
4. 04 finder: lights at the screen's +x edge so they are seen on the right.
5. 03: the aperture ring becomes meter-coupled; the battery-check button goes (with the camera expert).
6. Base engraving "2 x SR44" on both.
7. Still open from the first pass: the wording ("self-contained units on a machined chassis; one driver opens it"); 04 hub cap fixed or turning; Torx or slotted heads on the visible base screws; a plugged access hole for the 03 infinity adjuster.

Changes go to `3d-designer` after you decide; spec text in `research/cameras/` is the camera expert's to update.

## Sources
1. Wikipedia, 135 film: https://en.wikipedia.org/wiki/135_film
2. Museums Victoria, Kodak 135 cassette: https://collections.museumsvictoria.com.au/items/2090882
3. Seiko SR44SW datasheet: https://media.digikey.com/pdf/data%20sheets/seiko%20instruments%20pdfs/sr44sw_ds.pdf
4. Analog Devices MAX40108: https://www.analog.com/en/products/max40108.html
5. Olympus OM-1 instructions: https://manualmachine.com/olympus/om1/2062917-operating-instructions
6. Nikon, History of the Nikon cameras and shutter mechanisms, Part II: https://imaging.nikon.com/history/chronicle/rhnc11shut2-e/index.htm
7. PetaPixel, "This is What's Inside the New Pentax 17 Film Camera" (2024): https://petapixel.com/2024/08/15/this-is-whats-inside-the-new-pentax-17-film-camera/
8. Wikipedia, Focal-plane shutter: https://en.wikipedia.org/wiki/Focal-plane_shutter
9. Nikon, Camera Chronicle part 9, "Nikon FM": https://imaging.nikon.com/history/chronicle/cousins09-e/index.htm
10. US patent 4,141,638, "Focal plane shutter" (priority 1976): https://patents.google.com/patent/US4141638
11. Buhl, Konica Autoreflex TC technical data: https://buhla.de/Foto/Konica/eTCDaten.html
12. JyAM's Photography, Yashica FX-3 Super 2000 specifications: https://www.okayama-u.ac.jp/user/jyamrd/Personal/Photography/SecondCamera/FX-3.html
13. Wikipedia, Nikon FM10: https://en.wikipedia.org/wiki/Nikon_FM10
14. Wikipedia, Nikon FM: https://en.wikipedia.org/wiki/Nikon_FM
15. Wikipedia, Pentax ME: https://en.wikipedia.org/wiki/Pentax_ME
16. USCamera, Copal Square-S Shutter Service Manual (listing only; manual not read): https://uscamera.com/?p=34335
17. Nikon, Camera Chronicle part 13, "Nikon FM2" (no unit dimensions): https://imaging.nikon.com/history/chronicle/cousins13-e/index.htm
18. Earlier checks in this folder: `model-02.md` (section 8, transport), `model-03.md`, `model-04.md`. Camera specs and control positions: `research/cameras/model-03.md`, `model-04.md`, `ergonomics-audit.md`, `modern-architecture.md`. Geometry: `Assets/09 Source code/Latent cameras (master).html`, `build03` and `build04`, read Nov 30, 2026 while under edit.

---

## 12. Build feedback, Nov 30

Answers to the 3d-designer's build report on `build03` and `build04` (commits c6f7988 and 3f8aaf5). Read: the master file's constants and the two renders `04_10_fire_3_0.46_mirror_and_blades.png` and `04_12_shutter_unit_open_front_mirrorbox_hidden.png`. Nothing outside `research/hardware/` was edited. Not committed.

Labels as before. Everything here is **[estimate]** (paper geometry) checked against **[preview]** values from the model. No physical measurement. No new source was read: the pivot layout of a named real unit is still **not found**, so 12.1 is a Latent layout derived from geometry, not a copy of a Copal part.

**Three errors of mine in the brief, found by the build:**
1. **Shutter arms (5.2, 9.5).** Pivots at mid-height with 20 mm arms cannot work: a stowed curtain's arm has to run from y 28 down to a pack below y 19.5 and cuts the gate's corner (a 4.6 x 3.7 triangle at each -x corner, calc). Superseded by 12.1.
2. **04 take-up direction (5.5).** I wrote that the film wraps the back of the spool. In the model it wraps the front, emulsion out, as on 03 [preview: the strip meets the roll at about 13 degrees and winds on toward +z]. The designer's reading is right. See 12.2.
3. **03 counter (4.2, 9.1).** I put the wheel's axis under the window. A window sits over the numerals at the dial's rim, so the axis must be offset by the numeral radius. See 12.7.

### 12.1 Model 04 blade shutter: corrected arm geometry

**Why the built one fails, and the rule that fixes it.** An arm may lie across the gate only while its own blades cover it. That needs two things: (a) stowed, the whole arm lies in its own pack's strip; (b) in travel, the arm stays on the covered side of its curtain's slit edge. Both follow if each curtain's pivots sit **in the corner beside its own pack**, not beside the gate, and the arms are long and swing a small angle. A second reason forces the same layout: the rear curtain has to be driven through the front curtain's chamber, and the only place a shaft can cross that chamber is above everything the front curtain's blades ever reach (y 46.0).

**Bay width: no change.** The unit stays 56 x 47 x 3.5 at x +-28, y 8.5 to 55.5. Packs stay at y 9.3 to 19.5 and 44.5 to 54.7.

| | First curtain (opening, front chamber) | Second curtain (closing, rear chamber) |
|---|---|---|
| Stows | bottom pack | top pack |
| Driven pivot: a shaft dia 1.4 through the front plate, the arm fixed on it | **(-24.5, 16.5)** | **(-24.5, 47.5)**; crosses the front chamber 0.8 above the first curtain's highest edge |
| Second pivot: a post dia 1.0 in its own chamber only | **(-24.5, 14.1)** on the front plate | **(-24.5, 49.9)** on the rear cover |
| Arm length, both arms | **48.0** between pivot and tip pin, 1.4 wide, 0.3 thick | the same |
| Arm angle, gate open (stowed) | **-4.18 degrees** | **+4.18 degrees** |
| Arm angle, covering the gate | **+28.63 degrees** | **-28.63 degrees** |
| Swing | **32.8 degrees** (was 77) | the same |
| Tip pins, stowed | (23.37, 13.0) and (23.37, 10.6) | (23.37, 51.0) and (23.37, 53.4) |
| Tip pins, covering | (17.63, 39.5) and (17.63, 37.1) | (17.63, 24.5) and (17.63, 26.9) |
| Slit blade (blade 0) | the top blade; driven arm's pin 6.5 below its top edge | the bottom blade; driven arm's pin 6.5 above its bottom edge |
| Blade bottom edges, stowed (blade 0 to 3) | 11.4, 10.7, 10.0, 9.3 (as built) | 44.5, 45.2, 45.9, 46.6 (as built) |
| Blade bottom edges, covering | **37.9, 31.27, 24.63, 18.0** | **18.0, 24.63, 31.27, 37.9** |
| Blade travel (blade 0 to 3) | 26.5, 20.57, 14.63, 8.7 | the same |
| Where each blade is pinned along both arms | 48.0, 37.25, 26.5, 15.76 from the pivot (travel / 26.5 x 48) | the same |

**Blades.** Four per curtain, each **45.0 x 8.1 x 0.1**, spanning **x -19.6 to +25.4 when the arms are horizontal** (was -23 to +22.4).
- Covering, the curtain spans **y 18.0 to 46.0**: 1.5 over the 25 x 37 opening top and bottom (2.0 over the gate). As built it spans 19.5 to 44.5, flush with the opening, which is not light-tight [preview: `bladeY1`, `bladeY2`].
- Fanned pitch 6.633, so neighbouring blades overlap **1.47**. Pack stagger 0.7, pack height 10.2 (unchanged).
- Side cover **1.0** over the opening at the worst point (1.5 over the gate). I cut it from 1.5 to keep the four screw lanes clear.
- The slit blade needs a small lug at its tip end for the second arm's pin: 1.6 beyond its edge, reaching y 9.8 (first) and 54.2 (second) when stowed, inside the frame (9.1 to 54.9). The other blades' pins fall inside their own outlines (calc).

**Motion, for `setShutter`.** With u from 0 (stowed) to 1 (covering):
- sin(angle) = -0.0729 + 0.5521 u for the first curtain; the second is the mirror image about y 32.
- Blade i bottom edge = its stowed value plus (first) or minus (second) travel_i x u.
- Blade i shifts in x by **-(travel_i / 26.5) x 48 x (1 - cos(angle))**: the slit blade moves 5.87 toward -x by the time it covers (x -25.47 to +19.53), the last blade 1.93.
- Each drive lever turns with its arm, as now.

**Clearances (calc).**
- Stowed, an arm crosses x -19 at y 16.1 (first) and 47.9 (second): its edge is **2.7 outside the opening and 3.2 outside the gate**. Nothing of a stowed curtain is in the gate.
- In travel, an arm crosses x -19 always below y 19.5 (first) or above 44.5 (second), and inside the gate's width it is at least **5.8 behind its own slit edge**. No arm is ever in the open slit.
- No pivot is within the gate's height at all: bosses (r 1.1) reach y 17.6 and 46.4.
- Blades against their own pivots: never closer than 1.9 (last blade, covering). First curtain against the second's shaft: 0.8.
- Arm tips reach x 24.3 with their caps: inside the blade and 1.3 short of the +x screws.

**What else has to change in the unit.**

| Part | As built | Now | Why |
|---|---|---|---|
| Front plate | two arc slots | **no slots; two holes dia 1.6** at the driven pivots | the arms are fixed on their shafts. A pin through a slot would pass through the other curtain's blades |
| Drive levers, spring barrels, ratchets | on the pivots at y 27.95 and 36.05 | on the shafts at **y 16.5 and 47.5**, x -24.5 (barrels dia 5 unchanged) | follow the pivots |
| Drive-pin radius | 5.2 | **4.0** | the lever's tip must stop at x -19.9, clear of the link |
| Pin positions | | first: (-20.51, 16.21) open, (-20.99, 18.42) covering. Second: (-20.51, 47.79) stowed, (-20.99, 45.58) covering | |
| Charge link stroke | 7.1, with 0.6 over-travel and the second ledge 0.59 lower | **2.2, no over-travel, both ledges level** (tops at y 15.76 and 45.13 at rest) | each pin rises 2.21. Arm to lever is now 12 : 1, so 0.6 of over-travel would be 7 mm of blade. With equal ratios the two curtains rise together and keep their 1.5 overlap |
| Charge link column | x -18.7 to -17.9 | **x -19.6 to -19.0**, ledges out to x -21.8 | as built it stands 0.6 inside the unit's opening and 0.1 inside the gate [preview] |
| Charge crank | (-25, 13), arms 3.5 and 6.2 | **(-25, 13), tail 3.5 unchanged, link arm 1.9** | 4.0 at the slide gives 2.2 at the link. Slide, fork and floor slot do not change |
| Mirror charge lever | lifted 7.1 by the link's lug | lifted 2.2: lengthen its output arm about 3 times | same lug |
| First latch | hooks at y 28 | bar lengthened to hook the first lever at about y 18 | forms are indicative |
| Second latch | at (-26.5, 33.4) | at about (-26.5, 44) | |
| Screw (-26.9, 17.6) | | **(-26.9, 22.0)** | at 17.6 its head lands on the first lever's spring barrel |
| Screw (-26.6, 53) | | **(-26.9, 53.0)** | 0.43 to the blades instead of 0.13 |
| Screws (26.6, 11) and (26.6, 53) | | stay | 0.2 to the blades' ends: marginal pass |
| Dowel (22, 10.2) | | **(26.6, 32.0)** | it stands 0.8 into the front chamber where the first pack and its arm tip now are. The dowel at (12, 53.6) stays |

**What it costs.** No envelope, no bay width. A 12 : 1 arm-to-lever ratio (was 3.85), so the latches and the charge stroke need watch-level precision; arms 48 long and 0.3 thick whose stiffness is unproven; side cover down to 1.0. The control block's levers all move, so the shutter unit is a rebuild, not an edit.

### 12.2 Model 04 take-up direction: keep the film, keep four gears

**Keep the film as drawn and the designer's train: A 25T on the sprocket shaft -> 20T idler at (-43.5, -10.0) -> 20T idler at (-48.94, -15.88) -> C 20T on the take-up shaft, m 0.4.** C turns 1.25 a frame against the sprocket, into the slip clutch. Centre distances check: 9.01, 8.01, 8.00 against 9.0, 8.0, 8.0 needed; nearest non-meshing pairs are 3.2 and 2.7 apart at the tips (calc from [preview] positions). Re-wrapping the film to suit my three gears would be the wrong fix: front wrap matches 03 and the error was mine. The B 30T gear in 5.5, 5.4 and 9.7 is superseded.

One note, no change required: pulled taut, the film bears on the rear corner of the rib between the sprocket pocket and the take-up chamber, about (-44.1, -20.6) [preview]. That corner is acting as a film guide. If there is time, round it to r 1.5 and relieve it 0.3 between y 20 and 44 so only the perforated margins touch (Typical practice for rails, Assumed).

### 12.3 Model 04 release bar: accept, with one correction

y 61, 2.2 wide, pivot (-64, 3.4), tip dropping 5.1: **accept.** It clears the cam gear by 0.5 and the lower plate by 0.4 at full drop (calc).

**Correct:** the stem does not land on it. The stem is dia 2 at z 1.0 (z 0 to 2.0); the bar is z 2.3 to 4.5 [preview]. Add a **pad on the bar's -z edge under the stem, 2.4 x 2.5, covering z -0.2 to 2.3** at 12 from the pivot. Do not move the bar to z 1.0: its tip would meet the cam gear. (My lane in 5.5 had the same fault.)

Unvalidated: the 41 : 12 lever multiplies the mirror latch's load 3.4 times at the button. The latch must trip at about 1 N for a 3.5 N release (Assumed).

### 12.4 Model 04 base module pocket: accept on one condition

Pocket y 1.3 to 7.8 under a 0.7 skin: **accept, provided the skin carries nothing.** The two shaft ends pass through clearance holes (as built, r 2.0 and 1.9) and take their bearing in the D-socket hubs of gears A and C, which run in the base plate. This supersedes "drop into bushings in the pocket floor" in section 3 for 04. The tower still stands on solid floor in front of z -4.5 and beyond x -60.5 [preview]. A 0.7 floor over about 32 x 18 is machinable but thin (Assumed); 1.0 would mean thinning the cam to 1.7 and is not worth the change now.

### 12.5 Model 04 eyepiece: do not move it

Leave the eyepiece where it is: it sits in the outside of the top cover, and moved 2 forward its frame (bottom y 55.2) would stand over the shutter unit's top (y 55.5). A 5.2 gap is mechanically fine. Optional: lengthen the holder 1.8 forward, to z -19.7, as a stray-light baffle.

The consequence is optical, not mechanical: 2 mm more path wants an eyepiece of about 2 mm longer focal length, which lowers the finder magnification from 0.88x to roughly **0.85x** (calc from an Assumed 57 mm eyepiece). The "0.88x" in the prism's spec text is the camera expert's to confirm or change.

### 12.6 Model 04 aperture follower: a slider on the +x wall, not a ring

A full ring fails at the bottom of the throat against the floor and at the mount-screw bosses, as the designer found. Use a **follower slider that mirrors the diaphragm actuator**:
- Steel finger at **x +16.9 to +18.95, z 18.6 to 20.45, 3 high**, sliding **y 27.6 to 36.4** (8.8 travel) in a slot through the mirror box's +x cheek, sprung upward.
- It rides on a **signal lug on the lens's rear, +x side, at radius 18**, which moves +-14 degrees with the aperture ring (1.26 mm a stop over 7 stops; needs a 2 : 1 link inside the lens if the ring turns 56 degrees, Assumed).
- Its outer end carries a wiper on an **amber track 3 x 12 on the outside of the +x cheek** (x 20.5 to 21.0), where the battery and mount leads already run.
- Room: the same as the actuator's, 1.6 clear of the raised mirror (calc). Not checked against the light cone, which the actuator shares.

This replaces "aperture follower ring" in 5.4, 5.5, section 6 and 9.6, and adds a second rear lug to the lens.

### 12.7 Model 03

| Item | Verdict |
|---|---|
| Take-up chamber's neck removed | **Accept.** Wall behind the lug falls from about 6 to about **2.8** [preview: chamber r 11 about (-46, -2.65), end wall x 59.5]. Enough for a blind M2.5 thread about 2.2 deep: on the order of 1 kN against tens of newtons of strap load (Assumed shear strength). Condition: nothing may stand into the chamber, where the spool's flange runs 0.5 from the wall. The lug's spec text ("where the chambers neck in") is now wrong for this side |
| Counter axis (-26, -1.4), window (-26, 4.6) | **Accept; the brief was wrong.** Unvalidated: with the axis 6.0 from the sprocket and a finger of radius about 1.6, moving exactly one tooth means an engagement only about 0.05 deep (calc). Fine to show; a real one would use a pin at radius 0.5 with the axes 4.9 apart, or a kick pawl as on 04 |
| Release bar as a lever, tip dropping 4.8 | **Accept; the brief was wrong.** "Rocks 2 degrees" was an error (1.3 at 10 mm is 7.3 degrees), and my pivot near x -30 would have lifted the tip. Unvalidated: the trip load reaches the button multiplied 3.7 times |
| Lever stroke 155 degrees | **Accept** as 35 lost motion plus 120. Add a hard stop at about **158**, past the lock, so a full stroke always seats. My "inside 130" counted the working stroke only |

### 12.8 The remaining deviations

| Item | Verdict |
|---|---|
| 04 deck hole r 4.0 for the dia 6 tube | Accept. The lever's hub must overlap it by 1 or more all round |
| 04 speed cam dia 6 at y 44 to 46 | Accept. Indicative; it sits level with the timing lever |
| 04 charge crank arms 3.5 and 6.2 | **Correct: link arm 1.9** (12.1) |
| 04 drive-pin radius 5.2, 0.6 over-travel | **Correct: 4.0, none** (12.1) |
| 04 base plate 2 screws | Accept. There is no room for a third near gear C; the plate is trapped between the bottom plate and the pocket |
| 04 front-plate screw at (-26.9, 17.6) | **Correct: (-26.9, 22.0)** (12.1) |
| 03 take-up gear module 0.2483 | Accept as drawn. Describe it as m 0.25 with the 36T wheel shifted -0.15, so the hob is a catalogue one (calc: 5.712 centres against 5.75) |
| 03 follower crank at x 10.3 | Accept. It keeps the 16.8 arm and the pad is inside the well |
| 03 and 04 lock notches on a disc under G1 | Accept. Better than notches in the hub: a larger radius means less load on the pawl |

### 12.9 Still physically unvalidated (added by this pass)

- The whole of 12.1: a 48 mm arm at 12 : 1, a 2.2 mm charge stroke, 1.0 side cover, 0.2 between blades and the +x screws, a 1.5 overlap between the curtains while charging.
- Whether a real unit puts its pivots where 12.1 does. Not sourced.
- Release loads at both buttons (3.4 and 3.7 times the latch or trip load).
- The 0.7 skin over the base pocket; the 2.8 wall behind 03's lug.
- The follower slider's light-path clearance and the lens's second lug.
- The 03 counter's finger engagement.
- Whether the +x screw heads (dia 3.8 at x 26.6) overhang the unit's edge at x 28: not read in the model this pass.

### 12.10 Decisions for Caitlin

1. Rebuild the 04 shutter unit to 12.1 (bay and body unchanged), or leave the arms as built and not show the shutter open.
2. Aperture coupling by a slider and a second lens lug (12.6), or drop open-aperture metering on 04. The camera expert should weigh in.
3. Finder magnification: restate as about 0.85x, or accept an unexplained 0.88x.
4. Whether to spend time on the film-guide corner (12.2) and the eyepiece baffle (12.5). Both are optional.

Changes go to `3d-designer` after you decide.
