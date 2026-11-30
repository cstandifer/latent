# Architecture check: Models 03 and 04, "built to be opened"

Hardware Engineer, `hardware-check` approach, on paper. Nov 30, 2026. Nothing was edited outside `research/hardware/`. Not committed.

**Question asked.** Can "about seven sealed modules on one machined chassis, one screw type, exploded in two steps" be turned into a buildable architecture for 03 and 04, with every control connected to something?

**Short answer.** Yes, with three corrections (section 1). The premise holds for both cameras as **6 units on 03 and 8 on 04**, joined by a small set of named interfaces. It does not hold as "sealed" or as "one screw type".

**Read this first.** There is still **no physical measurement** in this project. Labels:
- **[preview]** read from the 3D model's constants (`build03`, `build04`, read Nov 30 while the file was being edited). Shows what is drawn, not that it works.
- **[estimate]** my design target or arithmetic from published or assumed sizes. Every gear, shaft, stack height and module envelope below is an estimate unless marked otherwise.
- **Verified** a source I read says so. **Assumed** typical value or my choice, not sourced this pass. **Typical** common practice, not text-verified.

Coordinates are the model's: x across (+x rewind end), y up from the base, z depth (+z toward the lens). "Plan" means seen from above (x, z).

---

## 1. Does the premise hold? Three corrections

1. **"Sealed" is wrong; say "self-contained".** A transport or shutter unit has to be open where it meshes. What makes a camera readable is the opposite of sealing: each unit ends in a visible coupling (a splined stub, a gear at its edge, a push pad, a flex tail). Only three units are dust-closed: lens, finder, meter flex. The exploded view should show the couplings, or the parts will look unconnected again.
2. **One driver, not one screw.** One thread and drive at unit level is honest: **M2 x 0.4, Torx T6**, in lengths 4, 6 and 8 (Assumed pairing of T6 with M2; ISO 10664 not read). Inside the units there are smaller screws, and the tripod bush and bayonet are their own parts. Claim "one driver opens it to unit level".
3. **The chassis is the datum, not a unit, and the film path never crosses a joint.** Rails, gate, both film chambers, the mount face and the unit seats are cut in the chassis in one setup. The transport is therefore not an end-cap that splits the film path; it is a **wind bridge** that lifts out of an open-topped pocket, with the sprocket and take-up hanging from it (section 3).

Two smaller points. The 04 cloth shutter is only a module if it is built as a **crate** (frame, drums, rollers, curtains, latches as one assembly); the model's "Shutter frame" is already close. And the second explode step should open units that have something to show (wind bridge, shutter, mirror box, lens, finder), not every unit.

---

## 2. Parts and standards the architecture stands on

| Item | Value | Status | Source |
|---|---|---|---|
| 135 film | 8 perforations per frame, pitch 4.75, frame advance 38.0 mm; base about 0.14 mm | Verified | [1], via `model-03.md` |
| Sprocket | 8 teeth, pitch dia 38 / pi = 12.10, tips about 13.3; one turn per frame | calc; Verified principle | `model-02.md` section 8 |
| Take-up core | dia 12; full 36-exp roll about dia 20.7 | Assumed core; calc | `model-02.md` section 2 |
| 135 cartridge | dia 25 x 45 | Verified | [2] |
| SR44 | dia 11.6 x 5.4, 1.55 V, 160 mAh | Verified | [3] |
| Meter amplifier | MAX40108, 0.9 to 3.6 V, 25.5 uA | Verified | [4] |
| OM flange | 46.0 mm | Verified | [5] |
| Vertical blade shutter as a bought-in unit | Nikon's history shows a "Copal Square Type I" "shutter unit" in the Nikkorex F; sync rose "from 1/125 ... to 1/200 ... and later to 1/250"; the same page says the early vertical shutter "had lower bearing capacity in film advancing, lower durability" than horizontal ones; titanium blades came with the FM2 (1982), carbon-fibre epoxy with the F4 and F5 | Verified (as relayed from the page) | [6] |
| Pentax 17 (2024) internals | kept "metal gears and nonproprietary screws"; uses "zero insertion force (ZIF) electrical connectors"; "a manual film advance" | Verified (teardown article, secondary) | [7] |
| Leaf and cloth shutter supply | no current merchant supplier of either | Verified statements, search not exhaustive | `model-03.md` [4][10], `model-04.md` |
| Gear module, bearings, MIM alloys, Torx size | m 0.4 and m 0.25 spur gears; miniature bearings 3x6x2.5, 6x10x2.5; MIM 17-4PH or 4605 | **Assumed**: standard catalogue values from memory, not read this pass | to verify against a gear and a bearing catalogue |
| Model positions | 03: lever (-44, -8), sprocket (-26, -7.4), take-up (-46, -2.65), film plane z -13, top plate y 54 to 76. 04: lever (-56, -13), sprocket (-36, -15), take-up (-55, -10.65), film plane z -21, deck y 66, pocket ceiling y 55, bay half-width 28.2 | [preview] | `build03`, `build04` constants |
| New control positions | 04: button (-52, +1), dial dia 18 at (-35.5, -5), counter in the hub cap. 03: button (-47, +7) | estimate (camera expert) | `research/cameras/ergonomics-audit.md` |

---

## 3. The shared idea: a wind bridge

Both cameras use the same transport layout, like a watch movement: gears run between a lower and an upper plate, both ends of every shaft supported.

- The **lower plate is the ceiling of the take-up pocket**. The sprocket shaft and the take-up spool hang from it and drop into bushings in the pocket floor. The unit lifts straight up once the top cover is off.
- The joint is a flat face on top of the chassis with a 1 x 1 mm tongue and groove (a labyrinth, no foam), well away from the film plane. [estimate]
- The wind train (below) is common to 03 and 04: same three gears, same ratchet, same sprocket. The plates differ.

### Common wind train [estimate]

| Part | Teeth | Module | Pitch dia | Material | Note |
|---|---|---|---|---|---|
| Ratchet wheel, on the lever tube | 24 | n/a | dia 9 x 2.0 | MIM steel | two pawls half a tooth apart: pick-up every 7.5 degrees |
| G1 wind gear, free on the lever tube, driven by the pawls | 36 | 0.4 | 14.4 (tips 15.2) | brass, face 2.5 | turns one way only; **120 degrees per frame** |
| G2 idler | 28 | 0.4 | 11.2 (tips 12.0) | brass | spans the lever-to-sprocket distance on both bodies; keeps the sprocket turning the same way as G1 |
| G3 sprocket pinion, cut on the sprocket shaft | 12 | 0.4 | 4.8 | steel, profile-shifted | **G1 : G3 = 3.00**, so 120 degrees = one sprocket turn = 8 perforations = 38.0 mm |
| Transport lock | 3 notches at 120 degrees in G1's hub | | r 4 | MIM | a pawl drops in after one frame and stops the stroke; the release lifts it |

**Stroke budget.** Stand-off 30 degrees is free travel (detent and meter switch, no drive). Then up to 7.5 degrees of ratchet pick-up, 120 degrees of drive, and the stroke ends when the lock drops: 127.5 degrees at most, inside 130 (03) and 135 (04). The lever's own stop is never what ends the stroke.

**Why 3.00 and not the model's 36 : 13.** 36 : 13 needs all 130 degrees with zero pick-up, so a real ratchet would leave the frame short. [preview of the current 03 train; estimate of the fix]

**Loads (all Assumed, not measured).** Sprocket-shaft torque about 0.04 N m on 03 and 0.06 on 04 (film pull, take-up clutch, cocking). At G1 that is 0.12 and 0.18 N m: about 5.5 N at 03's 22 mm arm and 7.5 N at 04's 24 mm arm. Tooth force on G3 about 25 N; Lewis bending stress about 100 MPa at m 0.4, face 2.5. Fine for steel and brass. This number is why the wind train is not polymer (section 7).

**Centre distances check [estimate from preview positions].**
- 03: lever to sprocket 18.0. G1-G2 12.8, G2-G3 8.0. G2 sits at about **(-32.4, -2.6)**.
- 04: lever to sprocket 20.1. Same gears. G2 sits at about **(-43.3, -11.7)**.
- G1 tips reach z -15.6 on 03 (inner back wall of the top plate about -16.2: **0.6 mm clear**, tight) and z -20.6 on 04 (inner wall -23.5).

---

## 4. Model 03: units, chain, fit

### 4.1 Units (6, plus the chassis) [estimate]

Chassis: CNC aluminium 6061, black anodised; x +-59.5, y 4 to 53, z -12.6 to +14. Holds rails, gate, cartridge chamber, open-topped take-up pocket, lens seat, tripod boss, hinge and lugs.

| # | Unit | Inside | Envelope and position | Fastening | Interfaces to neighbours |
|---|---|---|---|---|---|
| 1 | **Top cover with control caps** | brass cover, lever, teal button and stem, counter window, shoe, crank | 124 x 22 x 34, y 54 to 76 | 3 x M2x4 entered from the film chamber side, hidden with the door shut (Assumed route) | lever socket on the wind tube's **splined stub**; button stem on the **release bar**; crank shaft through a sleeve to the fork; shoe X contact on a spring pad |
| 2 | **Finder and meter unit** | 0.6x finder, beamsplitter, rangefinder mirror on its arm, follower crank, meter flex (op-amp, trim, movement or LEDs), needle | x -13 to +44, y 55 to 75, z -16 to +15 | 3 x M2x4, 2 dowels dia 1.5 | **push rod** from the lens unit; **6-way flex**, 0.5 pitch ZIF, from the lens cell; 2 conductors to the battery; switch contact at the lever |
| 3 | **Lens and shutter unit** | front cell with meter cell in the bezel, leaf shutter, iris, rear cell, helicoid, focus, aperture and speed rings, mount flange with shim | dia 54, z +3 to +43 | 4 x M2x6 from the front, 2 dowels | **cocking fork** (5 mm long in z, so it stays engaged over the 2.1 mm focus travel); **trip pad**; rear rim of the focusing unit as the **rangefinder cam**; flex tail |
| 4 | **Wind bridge** | lever tube, ratchet, G1 G2 G3, transport lock, take-up pair and slip clutch, sprocket with rewind clutch, counter wheel and reset, cocking cam and bar, release bar | plates x -59 to -19, z -15.5 to +12, y 53 to 63.5; sprocket and take-up hang to y 8 | 4 x M2x6, 2 dowels | spline (up); cocking bar (to unit 3); release bar to trip rod (to unit 3); sprocket teeth (film); reset pin (door); rewind pin (base) |
| 5 | **Base** | brass tray, SR44 holder and cap, rewind button | 124 x 4 x 34, y 0 to 4 | 3 x M2x4 (the screws already drawn) | battery contacts; button on the rewind pin. **The tripod bush threads into the chassis boss, not the plate** |
| 6 | **Back door** | shell, pressure plate on two leaf springs, hinge pin, light-trap tongue, film window, reset striker | as drawn | hinge pin | striker on the reset pin; tongue in the chassis groove |

### 4.2 Kinematic chain [estimate unless marked]

**Wind.** Thumb, 22 mm arm, 30 degrees free then up to 130 -> lever tube (dia 6, in a bushing in each plate, 18 mm bearing span) -> ratchet 24T, two pawls -> G1 36T, 120 degrees -> G2 28T -> G3 12T -> **sprocket, one turn, 38.0 mm**.

**Take-up.** The model winds the film emulsion-out round the front of the spool, so the spool turns against the sprocket and one gear pair can drive it [preview: the comment and the rotation signs agree]. That is sound. The ratio is not:
- As drawn, radii 3.9 : 1.8 give 0.78 turn per frame. A bare dia 12 core needs 38 / (pi x 12) = **1.008 turns**. The film would hang slack until the roll reaches dia 15.5, about frame 12 to 14 (calc: D^2 = 12^2 + 4 x 0.14 x L / pi).
- Fix: a **36T gear fixed under G1 driving a 10T pinion, m 0.25** (pitch dia 9.0 and 2.5, centre 5.75 against 5.71 drawn). Ratio 3.6: **1.2 turns per frame**.
- The pinion drives the spool through a **slip clutch** in the core (steel flange, polymer friction washer, wave spring; about 0.012 N m, Assumed). The pinion always turns 1.2; the spool turns only 38 / (pi x roll dia): 1.0 on the bare core, 0.58 on a full roll. The difference is the clutch slipping.

**Frame counter.** Keep the mechanism drawn: a one-tooth cam on top of the sprocket shaft kicks a 40-tooth ratchet 9 degrees a frame; a jumper spring holds it. Wheel on the upper plate at the audit's (-33, -4), above G2 (centre distance to the sprocket 7.8). Counts film actually moved.

**Shutter cocking.** Snail cam on the sprocket shaft (lift about 4 mm over the turn) -> cocking bar -> fork on the shutter's cocking ring (as drawn; travel as modelled). A latch in the shutter holds it.

**Release.** Button at (-47, +7), travel 1.3 to 1.5 -> stem dia 2 in a dia 4 bushing -> **release bar** in the top plate (pivot near x -30, y 57 to 58, z about +10, below the rangefinder beam at y 65) -> its inner end near x -12 pushes a **trip rod** down behind the front wall -> trip pad on the shutter (5 mm long in z) -> blades open and close on the shutter's own spring and escapement. The same bar's tail lifts the transport lock, so the next stroke is free only after a release.

**Rewind.** Base button -> dia 1.5 pin up the hollow sprocket shaft -> lifts the dog clutch off the sprocket, held by a detent until the next wind stroke. Crank -> dia 3 shaft in a dia 6 sleeve -> fork in the cartridge spool. About 30 turns for 36 exposures (calc, Assumed spool core). The take-up clutch slips backwards throughout.

**Focus and rangefinder.** Focus ring 90 degrees -> helicoid, lead 8.4 mm per turn (2.1 mm in a quarter turn, calc) -> the whole lens and shutter unit moves 2.1 mm. A roller rides the unit's rear rim at about (x -6.5, y 50) -> push rod, 2.1 mm -> **bell crank, 5 : 1 reduction** -> 0.42 mm at the tip of a **16.8 mm mirror arm** -> mirror turns 1.43 degrees (matches the model). The relation is close to linear because both the extension and the beam angle go as 1 / distance (calc: mirror angle = base x extension / (2 x f^2) = 40 x 2.1 / 3200 = 0.026 rad). Two adjusters are needed and should be drawn: an eccentric for infinity, a sliding pivot for close-range gain. 1 arc minute at the mirror is 4.9 um at the arm tip.

**Aperture, speed, ISO.** All inside the lens unit: aperture ring -> iris cam ring; speed ring -> shutter speed cam; ISO window on the barrel. The meter needs the speed and ISO settings: simplest is a resistive track on the flex under the speed ring (Assumed; a Canonet-style mask over the cell is the all-mechanical alternative, Typical).

**Counter reset.** Door closed: the striker holds a reset pin 1.5 mm in. Door open: the pin springs out, lifts the kick pawl and the jumper, and a hairspring returns the wheel to S against a stop.

### 4.3 Fit check [estimate from preview positions]

| Check | Result |
|---|---|
| Button stem (-47, +7) against the take-up at (-46, -2.65) | Centre distance 9.7, inside the full roll's radius of 10.35. **The stem cannot go down beside the spool.** It must end above the pocket ceiling (y 53) and hand to the release bar. 03 has about 20 mm of height there. **Pass.** |
| Stack under the lever, y 53 to 75.4 | take-up pair 55 to 56.5, G layer 57 to 59.5, ratchet 60 to 62, upper plate 62.5 to 63.5, counter wheel above. About 10 of 20 mm used. **Pass.** |
| G1 against the back wall | 0.6 mm. **Marginal pass.** If it fails, G1 goes to 32T with a 32 : 28 : 12 train and a 135 degree drive, which does not fit a 130 stroke, so the wall, not the gear, should give. |
| Rangefinder beam (y 65, x -6.5 to +25) against the bridge (x below -19) | No overlap. **Pass.** |
| Aperture ring 4.0 to 5.2 (audit 3c) | Lens grows 1.2 mm. No effect on the couplings. Ring stack still unconfirmed (open since `model-03.md`). |

### 4.4 The blocking assumption (03)

**The lens and shutter unit can come off and go back on its four screws and two dowels, and the camera is still in focus and the rangefinder still agrees, without a bench.** If not, unit 3 is a factory joint, and "built to be opened" on 03 means opened by a technician.

**Bounded check, on paper (Nov 30).**
- Input: focus tolerance at the film is about N x c = 1.7 x 0.03 = **+-0.05 mm** (calc; c = 0.03 mm, the usual 35 mm figure, Assumed).
- Refit budget: machined seat flatness 0.02, dowel repeat 0.01, shim step 0.01 (all Assumed): **0.04 mm**. Marginal pass on focus.
- Rangefinder: a 0.02 mm axial refit error is 0.02 / 5 / 16.8 = 0.24 mrad at the mirror, 0.48 mrad in the beam, about **1 arc minute at the eye** through the 0.6x finder. That is at the edge of what the eye can align (Assumed about 1 arc minute). **Marginal fail.**
- Result: unit 3 is removable only if the **infinity eccentric is reachable after refit** (through a plugged hole under the hot shoe, Assumed position). Draw it. Do not claim owner-level lens removal in copy.
- Unchanged: body size, lens, finder positions.

---

## 5. Model 04: units, chain, fit

### 5.1 Units (8, plus the chassis) [estimate]

Chassis: CNC aluminium, black; x +-66.5, y 8 to 55, z -20.6 to +9. Holds rails, gate, cartridge chamber, open-topped take-up pocket, the bay (x +-28.2) with the seats for the shutter crate and the mirror box, tripod boss, hinge, lugs.

| # | Unit | Inside | Envelope and position | Fastening | Interfaces |
|---|---|---|---|---|---|
| 1 | **Top cover with control caps** | cover and prism housing, lever, teal button and stem, hub cap with counter glass, speed dial knob with ISO ring, crank, shoe | 138 wide, y 55 to 88 | 3 x M2x4, hidden (Assumed route) | lever spline; button stem on the release bar; dial **D-socket** on the speed cam stub; crank shaft; shoe contact pad |
| 2 | **Finder unit** | screen, condenser, pentaprism, eyepiece, meter flex (two photodiodes, op-amp, movement or LEDs) | x +-24, y 48 to 83, z -25 to +10 | prism strap, 4 x M2x4 | sits on the mirror box's screen seat; 4-way flex to battery and wake switch |
| 3 | **Mirror box and mount** | front standard, bayonet, mirror and hinge, lift and return springs, mirror latch, damper, diaphragm actuator, lens release | 56 wide, y 16 to 55, z -17 to +25 | 4 x M2x8, 2 dowels (as drawn, plus dowels) | charge slide from the base (push); trip from the release bar (push); mirror-up lever to the first-curtain latch; return rod from the second curtain; actuator on the lens lever |
| 4 | **Shutter crate** | frame, winding drum and ribbon pulleys (-x), two spring rollers (+x), two curtains, ribbons, both latches, slow-speed escapement, speed follower, X contact | x +-28, y 9 to 55, z -20.4 to -11 | 4 x M2x4, 2 dowels, from the front after the mirror box | **gear mesh at its -x lower corner** (its 18T idler on the base module's cocking gear); speed follower on the dial's cam; trip and return levers; sync lead |
| 5 | **Wind bridge** | lever tube, ratchet, G1 G2 G3, transport lock, counter stack, speed cam stub, release bar, hanging sprocket and take-up | plates x -66 to -29, z -23 to +7, y 53 to 64.5; shafts hang to y 8 | 4 x M2x6, 2 dowels | spline, D-stub and stem (up); **D-ends of both shafts** (down, into the base module); speed cam (to unit 4); release bar (to unit 3); reset pin (door) |
| 6 | **Base module** | bottom plate, base plate with take-up gears A B C, cocking gear, charge slide, SR44 holder, rewind button | 138 wide, y 0 to 8 | 3 x M2x8 through to the chassis (as drawn); 4 x M2x4 plate to bridge | D-sockets on the two shaft ends; cocking gear on unit 4's idler; charge slide on unit 3; battery contacts. Tripod bush in the chassis |
| 7 | **Back door** | shell, pressure plate, hinge pin, 2.5 mm tongue (as drawn), reset striker | as drawn | hinge pin | striker; tongue and groove |
| 8 | **Lens** | cells, iris, helicoid, rings, bayonet, diaphragm lever | as drawn | bayonet | three lugs; diaphragm lever |

### 5.2 Kinematic chain [estimate unless marked]

**Wind (top).** Thumb, 24 mm arm, 30 degrees free then up to 135 -> lever tube dia 6 -> ratchet 24T -> G1 36T, 120 degrees -> G2 28T -> G3 12T -> **sprocket, one turn, 38.0 mm**. 04's spec asks for short strokes; the ratchet gives them, and the lock still drops at exactly one frame.

**Take-up (base).** 04 has only 9 mm under the deck, and its film wraps the back of the spool [preview: both rotations have the same sign], so the spool must turn the same way as the sprocket. Sprocket shaft D-end -> **A 25T -> B 30T idler -> C 20T**, m 0.4 (pitch dia 10, 12, 8; B at about (-45.2, -8.9)) -> slip clutch -> spool. **1.25 turns per frame** at the gear, against 1.008 needed. The model's 0.8 turn is right for the spool itself at a roll of about dia 15, but nothing drives it.

**Shutter cocking (base).** A second gear on the sprocket shaft's D-end: **the twin of G1, 36T, with six teeth left out**. Its 30 teeth turn an 18T idler (on the crate, at about (-26.6, -9.6)) and a **12T pinion on the winding drum: 2.5 turns**, about 41 mm of curtain on the drawn 2.3 mm core plus cloth (calc; 36 mm gate plus overlap). At the end of the stroke the gap faces the idler, so the drum is free to run when released and the first-curtain latch holds it. A 1 : 1 pair carries the ribbon pulleys. Centre distances 10.8 and 6.0 span the 12.0 between the sprocket axis and a drum at x -24 (drum position from `model-04.md`; check it against the model).

**Mirror charge.** A pin on the cocking gear pushes a slide about 4 mm along the base to the mirror box's -x cheek, tensioning the lift spring.

**Release.** Button at (-52, +1), travel 1.5 -> stem dia 2 in a dia 4 bushing, ending at y 58 -> **release bar** (1 x 3 steel strip, lane z +1.5 to +4.5, y 57, running to x -24) -> mirror latch on the -x cheek. Then, in order:
1. Mirror swings up on its lift spring; the actuator comes down and the lens stops down (as animated).
2. At the top of its swing the mirror arm trips the **first-curtain latch**. The curtain runs to +x.
3. The speed cam under the dial sets how far the first curtain travels before it releases the **second-curtain latch** (the slit). From 1/30 down, the escapement delays it. X contact closes when the first curtain arrives.
4. The second curtain's drum, arriving, pushes the **return rod**: the mirror latch lets go, the mirror drops on its return spring into the damper, the lens reopens.
5. A finger on the release bar lifts the transport lock, so the next stroke is free.

Nothing happens if the button is pressed unwound: the mirror spring is not charged.

**Counter in the hub.** Three coaxial members on the lever axis:
- a **fixed post**, dia 2, pressed into the lower plate; the hub cap screws to its top, so the cap and its index tick do not turn;
- a **counter tube**, dia 3.2, carrying the 40-tooth counter wheel (dia 11) below and the dial under the glass above;
- the **lever tube**, dia 6, in a 6 x 10 bearing.

Three pins on G1's underside (one per 120 degrees, so one per frame) rock a **kick lever** whose pawl moves the counter wheel one tooth, 9 degrees; a jumper holds it. Because the pins are on G1, after the ratchet, **the counter counts frames, not thumb strokes**. That is the answer to "does the counter-in-hub work with the lever ratchet": yes, on that condition. If the fixed cap is dropped, a clear cap that turns with the lever and an index on the collar ring also works and saves the post; the reading is then 4 mm from its index.

**Counter reset.** Door striker -> reset pin (10 mm from the hub) -> lifts the kick pawl and jumper -> hairspring returns the wheel to S.

**Rewind.** As 03. The button pin passes up through the base module's D-socket and the hollow sprocket shaft. Pulling the crank up 6 mm lifts the door latch (as drawn).

**Focus and aperture.** As drawn: the ring turns 150 degrees, the unit moves 7.3 mm, held from turning by a key. The aperture ring only moves the pre-set stop; the iris closes at release.

### 5.3 Fit check [estimate from preview positions]

| Check | Result |
|---|---|
| **Release stem (-52, +1) against the take-up (-55, -10.65)** | Centre distance 12.03. Full roll radius 10.35, stem radius 1: **0.68 mm** of air and no room for a pocket wall. The stem **cannot** pass down beside the spool. It does not need to: it ends at y 58, above the pocket ceiling, on the release bar. **Pass, on that condition.** |
| Stem against G1 | 14.56 between centres, less 7.6 (G1 tips) and 2.0 (bushing): 5.0 clear. **Pass.** |
| Release bar lane (z +1.5 to +4.5) | Clears G1 (reaches z -5.4), G2 (z -5.7) and the speed cam (z +1 at most, dia 12). Front wall at z +7.5. **Pass, 0.5 mm to the cam.** |
| Collar (dia 13) to hub (dia 13) | 1.6 (audit). The 6 x 10 bearing and the dia 4 bushing sit under them, 14.56 apart. **Pass.** |
| Take-up top journal against the fixed post | 2.55 apart in plan. The journal is a blind hole from below, the post a press fit from above; the plate must be 2.5 thick there (y 53 to 55.5). The spool flange tops out near y 49.5. **Pass.** |
| Base layers, y 1.5 to 8.0 | base plate 1.2, A B C layer 2.0, cocking layer 2.0, gaps: 6.0 of 6.5. **Pass.** |
| Cocking gear, 15.2 across, on the sprocket axis | Reaches x -28.4 and z -22.6. Inside the pocket and the plate rim. **Pass.** |
| Speed dial dia 18 at (-35.5, -5) | Its cam stub is on the wind bridge, 10 mm from the sprocket shaft, above the gear layer. See 5.4. |

### 5.4 The blocking assumption (04)

**Everything the lever-side shoulder now has to hold fits in the 9.0 mm between the pocket ceiling (y 55.5) and the underside of the deck (y 64.5): counter wheel, G1, ratchet, bearing plate, and beside them the speed cam.** If not, the deck rises or the counter leaves the hub.

**Bounded check: section on the lever axis, on paper (Nov 30).**

| Layer | y | Thickness |
|---|---|---|
| clearance | 55.5 to 55.8 | 0.3 |
| counter wheel 40T | 55.8 to 57.0 | 1.2 |
| kick lever and G1's pins | 57.0 to 57.5 | 0.5 |
| G1 (with G2, G3) | 57.5 to 60.0 | 2.5 |
| ratchet, pawls, return spring | 60.2 to 62.2 | 2.0 |
| upper plate with the 6 x 10 x 2.5 bearing | 62.4 to 64.4 | 2.0 |

- Used 8.9 of 9.0. **Marginal pass, 0.1 mm spare.**
- Speed cam at the dial: 60.3 to 64.3 (cam 3.0, click disc 1.0). It overlaps G2 in plan (10.3 between centres, 12 needed) and clears it by **0.3 mm** in height.
- Most sensitive input: gear face width. At 2.0 the stress on G3 rises to about 125 MPa, still fine for steel, and 0.5 mm comes back.
- If it fails: raise the deck 1 mm (y 66 to 67). Overall height stays 88 because the shoe sets it.
- Unchanged: lever, button and dial positions from the audit; body size.

---

## 6. Errors found in the current models (for the 3d-designer)

1. **03 take-up ratio**: 0.78 turn per frame cannot take up 38 mm on a dia 12 core. Use 36T : 10T and a slip clutch (4.2). [preview and calc]
2. **03 train**: 36 : 13 leaves no ratchet pick-up. Use 36 : 12 with the drive ending at 120 degrees (section 3).
3. **04 has no train**: nothing drives the sprocket, take-up, counter or curtains from the lever [preview: `applyMechanisms` sets each directly]. Build 5.2.
4. **04 release** is still in the lever hub; the audit's separate button needs the bar in 5.2.
5. **Take-up animation, both**: the spool should turn 38 / (pi x roll dia) per frame, and its drive pinion 1.2 (03) or 1.25 (04). Two rates on one axis is what shows the clutch.

---

## 7. Where newer technology helps, and where it does not

| Item | Verdict | Why |
|---|---|---|
| **Chassis: CNC from billet, or die-cast and machined** | **Helps.** | One 5-axis setup cuts rails, mount seat and unit seats to each other, which is what makes removable units repeat. Die-casting only pays in the thousands (Assumed). Say "machined aluminium chassis". |
| **MIM steel** for pawls, ratchet, latches, levers, sprocket | **Helps.** | Small 3D steel parts without stamping and filing. Shrinkage tolerance about 0.3 to 0.5 %, so stop faces need a finishing cut (Assumed). |
| **Ball bearings** | **Helps in three places only.** | Lever tube, sprocket shaft, 04 curtain drums: less friction, and shielded bearings keep oil off the shutter and light out of the pocket. Slow rocking pivots (pawls, mirror, latches) stay on plain steel-in-brass; a bearing adds nothing there. |
| **Polymer gears (POM, PEEK)** | **No for the wind train. Yes for the counter and meter coupling.** | About 100 MPa at the sprocket pinion is 3 to 5 times what POM carries in fatigue (Assumed 20 to 30 MPa), and PEEK is still short. Plainly: a buyer and a repairer would distrust them, with reason. Cracked nylon gears are a known failure of 1980s cameras (Typical), and the one new film camera torn down in public kept "metal gears" [7]. **Durable choice: brass wheels on steel pinions.** Polymer is right where there is no load. |
| **04 shutter: vertical metal-blade unit instead of horizontal cloth** | **Better fit for the premise, not proven to fit the body, and not for this deadline.** | It was sold as a drop-in unit [6], it cannot pinhole, and it allows faster sync [6]. Against: Nikon's own history calls the early ones less durable than horizontal [6]; the blade-arm base has to fit the 9 to 10 mm between the gate and the bay edge, which I could not source; no merchant supplier of a mechanically timed one was found; and it changes an approved spec (1/1000, X 1/60, the sound) and a built shutter. **Recommendation: keep the cloth shutter, built as a crate. Record the blade unit as the production question.** |
| **03 shutter** | **No improvement available.** | What newer makers do is an electronic leaf shutter (Pentax 17, `model-03.md` [11]), which breaks "works with a dead battery". It stays a Latent-made mechanical part with no supplier. |
| **Silicon cell, op-amp, flex with ZIF connectors** | **Helps.** | Already decided for RoHS. A flex also solves the meter cell riding 2.1 mm on the 03 focusing unit. ZIF connectors are what makes a unit unpluggable [7]. |
| **LED readout instead of a needle** | **Easier to build, not what was decided.** | The camera-sized needle movement is the one electrical part with no catalogue source (`model-03.md`). Three LEDs and a boost converter are catalogue parts. The needle is quieter in the finder and draws less. Caitlin's call; I would not change it now. |
| **Torx T6** | **Helps repair, changes the look.** | No cam-out; every repairer has the driver. Three Torx heads on the base read as electronics. Slotted heads read as camera. Brand decision. |
| **Light seals** | **Helps.** | Machined tongue-and-groove labyrinths (04's door already has a 2.5 mm tongue) need no foam, and foam turning to tar is the classic failure of 1970s bodies (Typical). Keep one moulded elastomer strip at the hinge and a microcellular urethane mirror bumper (Assumed materials). |
| **Magnets** | **Marginal.** | Fine for holding the folded crank. Keep them 20 mm from a moving-coil needle (Assumed). Use ball detents, not magnets, for ring and dial clicks: detents are already the right answer. |
| **Laser engraving** | **Helps consistency, still unproven here.** | Ablating through the coat to bare metal, then paint-fill, matches the decided finish. Crispness at 1 to 2 mm text is still the open sample-plate question. |

---

## 8. Brief for the 3d-designer

One mesh per part is enough; nothing needs thread or tooth-accurate geometry beyond a toothed rim. Sizes in mm, all [estimate]. Finishes: **brass** = hobbed, bright; **steel** = satin grey; **MIM** = darker matt grey; **black** = anodised.

### Shared: wind bridge (both cameras; 04 adds the starred parts)
| Part | Size | Finish | Animates |
|---|---|---|---|
| Lower plate, upper plate, 3 pillars | 2.0 and 1.0 thick, pillars dia 3 | black | |
| Lever tube with splined top | dia 6 | steel | `wind`: with the lever |
| Ratchet wheel 24T, two pawls, pawl springs | dia 9 x 2 | MIM | `wind`: wheel with the lever; pawls flick on the return |
| G1 36T with 3 lock notches | dia 15.2 x 2.5 | brass | `wind`: 0 for the first 5 degrees after the stand-off, then 120 degrees per frame, stays put on the return |
| G2 idler 28T on its post | dia 12 x 2.5 | brass | `wind`: -G1 x 36 / 28 |
| G3 pinion on the sprocket shaft | dia 5.8 x 2.5 | steel | `wind`: G1 x 3 = one turn |
| Transport lock pawl and spring | 8 long | MIM | drops at the end of `wind`; lifts at `fire` |
| Sprocket: two toothed crowns on a hub; hollow shaft; dog clutch; rewind pin | tips 13.3, hub 11, shaft dia 4 | steel | `wind`: one turn |
| Take-up: core, two flanges, clutch washer, wave spring, drive pinion | core dia 12 | bright steel, washer white | `wind`: spool 38 / (pi D); pinion 1.2 or 1.25 turns |
| Lever return spring | spiral, dia 12 | steel | |
| Release bar with lock finger | 1 x 3 x 30 | steel | `fire`: rocks 2 degrees |
| Counter wheel 40T, dial, jumper, hairspring, reset pin | dia 11 | brass, dial Paper | `wind`: 9 degrees, as a kick mid-stroke |
| 03 only: take-up gear 36T m 0.25 under G1; one-tooth cam; snail cam; cocking bar | dia 9.5; lift 4 | brass, steel | `wind`: bar moves, latches at the end; `fire`: returns |
| *04: fixed post, counter tube, kick lever, bearing 6 x 10 | dia 2, 3.2 | steel | cap and tick never turn |
| *04: speed cam stub with D-top, cam, click disc and ball | cam dia 12 x 3 | steel, MIM | (dial is not animated) |

### 03 lens and shutter unit
Front cell and name ring with cell window; focus ring and tab; helicoid pair (greased aluminium look, as 04's); aperture ring; speed ring; shutter housing (black brass); 5 shutter blades; blade ring; mainspring; cocking ring with fork; trip arm with a long pad; iris, 5 blades; rear cell; mount flange with a thin brass shim and 4 screws; flex tail. `focus`: the whole unit moves 2.1, the fork and pad slide in their couplings without losing contact. `aperture`: ring and iris. `fire`: trip arm, blades. `wind`: cocking ring turns to its latch.

### 03 finder and meter unit
Base casting; front and rear finder glass; beamsplitter; rangefinder mirror on a 16.8 mm arm; bell crank (5 : 1, arms 10 and 2); push rod dia 1.5 x 15 with a dia 3 roller; infinity eccentric and gain slide (two small brass screws); meter flex (12 x 20, amber) with a ZIF connector; needle; cover. `focus`: rod 2.1, crank, mirror 1.43 degrees. `wind` at the stand-off: nothing visible (the switch is a contact).

### 04 base module
Bottom plate; base plate 1.2 (black); A 25T, B 30T, C 20T (brass, 2.0 thick; dia 10.8, 12.8, 8.8); cocking gear 36T less six teeth (brass); charge slide (steel strip 3 x 1 x 20); two D-sockets (steel); SR44 holder and contacts; rewind button and pin; 4 small screws. `wind`: A and the cocking gear turn once with the sprocket; B -A x 25 / 30; C 1.25 turns; slide moves 4 and stays; `fire`: slide returns.

### 04 shutter crate
Frame (black); winding drum with 12T pinion; ribbon pulleys with 1 : 1 pair; 18T idler; two spring rollers with tension ratchets at the foot; first and second curtain with laths; four ribbons; first-curtain latch; second-curtain latch; speed follower lever reaching up to the cam; escapement (three small wheels and a pallet in the lower -x corner); return rod; X contact blade. `wind`: idler and pinion turn 2.5 turns, curtains travel to -x overlapped (as now). `fire`: latches flick in order, curtains run (as now), return rod pushes at the end.

### 04 mirror box
Standard and bayonet (as drawn); mirror and frame; hinge pin; lift spring; return spring; mirror latch on the -x cheek; mirror-up lever; diaphragm actuator (as drawn); damper strip; side plate carrying the levers; charge lever at the foot; lens release; 4 screws, 2 dowels. `wind`: charge lever moves with the slide. `fire`: as now, plus latch and levers.

### 04 finder unit; both top covers; doors
Finder: as drawn, plus the prism strap, meter flex wrapped over the prism with its tail and ZIF connector. Top covers: as drawn, with a **visible socket under each control** (spline in the lever, D in the dial, the stem under the button) and the matching stub left standing on the bridge when the cover lifts. Doors: add the reset striker and the two pressure-plate springs.

### Explode order
Step 1 (units separate): top cover up; base down; door back; lens (03: lens and shutter unit) forward; finder up; 04 mirror box forward, then the shutter crate forward through the bay; wind bridge up with its sprocket and spool. Step 2 (units open): upper plate off the bridge; 04 base plate off the bottom plate; curtains off the crate; mirror side plate off; lens into cells and rings; prism off the screen.

---

## 9. Still physically unvalidated

- Every gear size, module, load and stress here. No torque was measured on any camera.
- The 04 shoulder stack (0.1 mm spare) and the 03 G1-to-wall gap (0.6 mm).
- Whether a hanging sprocket and spool located by floor bushings hold the film path well enough. No precedent was found for a lift-out wind bridge; real cameras build these parts into the body casting (Typical).
- Refit repeatability of the 03 lens unit and the 04 mirror box (flange 46.0 against rails in another part).
- 04 curtain travel per drum turn, drum position, latch and escapement layout; the interlock sequence if the button is held during a stroke.
- Rangefinder crank ratio and adjuster reach. Release bar and trip rod routes on 03.
- The hidden top-cover screw route on both bodies. Tripod bush depth (open since Model 02).
- Catalogue sizes quoted from memory: bearings, Torx T6 on M2, gear modules.
- Vertical blade unit dimensions (not found).

**Cheapest real test:** one caliper session on any lever-wind SLR with the top and bottom covers off (wind gear diameter and tooth count, hub stack height, drum pinion). It would replace most of the Assumed numbers in sections 3 and 5. Only Caitlin or faculty can supply it.

## 10. Decisions for Caitlin

1. Accept the wording: "self-contained units on a machined chassis; one driver opens it" in place of "sealed modules, one screw type".
2. 04 shutter: keep the horizontal cloth shutter as a crate (my recommendation for Dec 15), or reopen the spec for a vertical blade unit.
3. 04 hub cap: fixed cap on a centre post (three coaxial parts), or a clear cap that turns with the lever.
4. Torx or slotted heads on the three visible base screws.
5. Whether the 03 infinity adjuster gets a plugged access hole under the shoe (it makes the removable lens unit honest).
6. Needle or LEDs stays as decided unless you want it reopened.

Changes go to `3d-designer` after you decide; positions in `research/cameras/` are the camera expert's to update.

## Sources
1. Wikipedia, 135 film: https://en.wikipedia.org/wiki/135_film
2. Museums Victoria, Kodak 135 cassette: https://collections.museumsvictoria.com.au/items/2090882
3. Seiko SR44SW datasheet: https://media.digikey.com/pdf/data%20sheets/seiko%20instruments%20pdfs/sr44sw_ds.pdf
4. Analog Devices MAX40108: https://www.analog.com/en/products/max40108.html
5. Olympus OM-1 instructions: https://manualmachine.com/olympus/om1/2062917-operating-instructions
6. Nikon, History of the Nikon cameras and shutter mechanisms, Part II: https://imaging.nikon.com/history/chronicle/rhnc11shut2-e/index.htm
7. PetaPixel, "This is What's Inside the New Pentax 17 Film Camera" (2024): https://petapixel.com/2024/08/15/this-is-whats-inside-the-new-pentax-17-film-camera/
8. Earlier checks in this folder: `model-02.md` (section 8, transport), `model-03.md`, `model-04.md`. Camera specs and control positions: `research/cameras/model-03.md`, `model-04.md`, `ergonomics-audit.md`. Geometry: `Assets/09 Source code/Latent cameras (master).html`, `build03` and `build04`, read Nov 30, 2026 while under edit.
