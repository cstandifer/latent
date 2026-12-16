# Model 03: spec definition (fixed-lens 35 mm rangefinder)

Owner: film-camera-expert. Written Nov 26, 2026, on branch `claude/project-thread-6izxz7`. Updated Nov 29, 2026 with Caitlin's decisions and the accepted hardware fixes from `research/hardware/model-03.md`.
Scope: a spec definition, not an as-built check. It starts from the line-up Caitlin approved on Nov 25, 2026. Nothing was changed outside `research/cameras/`.

> **Change note, Nov 30, 2026.** Updated to Caitlin's Nov 30 decisions. (1) Meter: the needle is removed; three amber LEDs (+, dot, −) in the finder, one meter board with no firmware, two SR44 (was one), half-press wake with a timeout, off at B; the aperture ring becomes meter-coupled. (2) Controls from `ergonomics-audit.md` section 3: button moved inboard and enlarged, lever cap lowered, aperture grip 3.0 mm, counter window moved between the lever and the shoe. (3) Construction and exploded view rewritten to the "built to be opened" architecture in `research/hardware/architecture-03-04.md` sections 3, 4 and 9. (4) Finder reworded from "bright-line frame with automatic parallax correction" to a reflected frame with fixed parallax marks. Every changed line carries "Nov 30" in its label or basis. Numbers taken from the hardware file are that file's estimates, not measurements. Not re-checked by me against the 3D master.

**Labels used**
- **Verified**: a cited source says so.
- **Typical**: true of most cameras of this type, but not checked against a primary source in this pass.
- **Assumed**: Latent's own choice, or a guess, with no real-camera backing.
- **Calc**: my own arithmetic from verified inputs. The formula is shown so it can be checked.
- **Estimate (hardware)** (added Nov 30): a design target from `research/hardware/architecture-03-04.md`. On paper only; nothing there is measured.

## Purpose and buyer

Model 03 is the first Latent you focus yourself and expose yourself. It is for people who already shoot film, care how a camera looks and works, and want a quiet, compact rangefinder rather than an SLR. The Canonet QL17 G-III and the Olympus 35 RC are the cameras this buyer already knows or wants. The Leica M is the look they admire.

The control it adds over Model 02 is the **shutter speed ring**. Model 02 has an aperture ring with A and zone focus. Model 03 replaces the zones with a coupled rangefinder and adds the speed ring, so the photographer sets both sides of the exposure against three meter lights in the finder (changed Nov 30; was a meter needle). **Decided Nov 29:** rangefinder focus and manual exposure together are Model 03's step up; the copy treats them as one step, not a count of controls.

Approved by Caitlin, Nov 25, 2026: $299; 40 mm f/1.7; coupled rangefinder; fully manual exposure with a battery meter in the finder; leaf shutter B and 1/8–1/500; Paper or Stone body with Ink covering.

Decided Nov 29, 2026 (Caitlin delegated the open questions to the recommendation and accepted the hardware fixes): slowest speed stays 1/8 plus B; film speed ISO 25–800 (changed from 1600 the same day, see the film speed row); 49 mm filter shared with Model 04; no Quick Load; meter cell in the lens bezel; meter wake switch on the advance lever stand-off; finder at x +33.5 and rangefinder window at x −6.5, both y 65, base 40 mm; shutter described as Latent-made; $299 labelled concept pricing; Paper and Stone painted or powder coated, engraved after coating and Ink-filled. Values stay **assumed** where no source backs them.

Decided Nov 30, 2026 (Caitlin, by decision cards and in her words, as relayed in the update brief): needle removed, three amber LEDs (+, dot, −) in the finder; silicon photodiode; one meter board with no firmware, the same design as Model 04's; **two SR44** (was one); half-press wake with a timeout, off at B; aperture ring meter-coupled; the ergonomics fixes in section 3 of `ergonomics-audit.md` (button, lever cap, aperture grip, counter window); the "built to be opened" architecture (self-contained units with visible couplings, one Torx T6 driver, lift-out wind bridge, brass wind train on steel shafts, separate iris and leaf shutter, take-up spool, frame mark on the body). The shutter itself does not change. Supersedes from Nov 29: the needle display, "one SR44", and the 30 s lever-only wake.

## Spec table

| Item | Model 03 value | Label | Basis |
|---|---|---|---|
| Format | 35 mm film, 24 × 36 mm, 24 or 36 exposures | verified | Standard 135. Pentax K1000 manual: "35mm film. 24mm x 36mm." |
| Lens | 40 mm f/1.7, 6 elements in 4 groups, multicoated | 40/1.7 and 6/4 verified (Canonet G-III); "multicoated" assumed | Canon Camera Museum; Wikipedia |
| Filter thread | 49 mm, shared with Model 04 | assumed; decided Nov 29 | The Canonet uses 48 mm (photoethnography), an odd size. 49 mm matches the 35 SP (verified, sales manual) and Model 04, so one filter set fits both cameras. |
| Aperture | f/1.7–f/16, half-stop clicks, engraved ring on the lens. **Ring 5.2 mm wide with a 3.0 mm scalloped grip** (was 4.0 and 1.8). **Meter-coupled** through a resistive track under the ring | f/1.7–f/16 verified (Canonet); clicks assumed; grip size estimate, decided Nov 30; coupling decided Nov 30 | photoethnography: "f/1.7 ~ f/16 manual". Grip: `ergonomics-audit.md` 3c (my estimate, no measured source). Coupling: a + / − display has to know the set aperture; the old needle-on-an-f-scale display did not (`architecture-03-04.md` section 6; Pentax 17 uses "potentiometers for dials", verified secondary, `modern-architecture.md` [2]). |
| Iris | 5 blades, a separate part from the shutter blades | assumed; "separate" decided Nov 30 | Blade count for the Canonet is unknown. Check a Copal service manual. Separate iris and shutter blades: `architecture-03-04.md` 9.2. |
| Focus | 0.8 m to ∞, helicoid with a thumb tab, scale engraved in m and ft | 0.8 m verified (Canonet; Electro 35 also 0.8 m, Ken Rockwell); tab typical | photoethnography; Ken Rockwell |
| Focus throw | About 90°, ∞ to 0.8 m | assumed | Reference throws are unknown. Measure a Canonet. Hardware works from 90° (helicoid lead 8.4 mm per turn, 2.1 mm of travel; estimate, `architecture-03-04.md` 4.2). |
| Rangefinder | Coupled, superimposed bright patch, combined with the finder | verified as a type (Canonet; 35 RC "double image coupled rangefinder") | Wikipedia Canonet; 35 RC manual |
| Rangefinder base | 40 mm between finder and rangefinder windows: finder at x +33.5, rangefinder window at x −6.5, both y 65 | assumed; decided Nov 29 | The Canonet and 35 RC base lengths were not found. Leica M: 68.5 mm (35mmc) on a 138 mm body. Positions from the hardware bounded test (pass at 124 mm with 1.0 mm finder-to-rewind-sleeve clearance, estimate; `research/hardware/model-03.md`). |
| Effective base | 0.6 × 40 = **24 mm** | calc | EBL = base × magnification (35mmc). Rough adequacy check: scaling from a Leica M (EBL 49.3 mm, which is commonly used with 50 mm f/1.0) by f²/N gives 49.3 × (40²/1.7)/(50²/1.0) ≈ 18.6 mm needed. 24 mm passes, but the scaling rule is a heuristic (assumed). |
| Finder | 0.6x, **reflected (Albada-type) frame with fixed parallax marks** for close range. The frame does not move | 0.6x verified (Canonet, 35 RC); reflected frame with parallax marks verified as a type on the Trip 35, not verified on a coupled rangefinder in this pass; Latent's choice assumed; reworded Nov 30 | Trip 35 manual: "Luminous bright frame finder" with parallax marks, Albada type (Camerapedia), via `model-02.md`. Hardware sizes this finder as a 3-element Albada (estimate, `research/hardware/model-03.md`), the finder unit has no frame-shift linkage (`architecture-03-04.md` 4.1 and 9.3), and the front has no frame-illumination window, which a projected bright-line frame needs (typical). The Canonet's frame does move for parallax (verified, Wikipedia); this is a deliberate deviation. Do not write "bright-line" or "automatic parallax correction" in copy. |
| Finder coverage | About 85% at 3 m | assumed | Not found for any reference. Typical of framed finders that the frame shows a little less than the negative. |
| Shutter | Latent-made leaf (between-lens) shutter, mechanical. B, 1/8, 1/15, 1/30, 1/60, 1/125, 1/250, 1/500 | type verified (Canonet: Copal leaf); range assumed, decided Nov 29; "Latent-made" decided Nov 29; unchanged Nov 30 | The Canonet goes to 1/4 (Canon Camera Museum). 35 RC: B, 1/15–1/500 (manual). 1/8 floor kept: no slow-speed escapement (fewer parts), B covers long exposures, and the f/1.7 lens with ISO 800 film carries low light. No current leaf-shutter supplier: Copal production has ended (S.K. Grimes; Digital Transitions, via `research/hardware/model-03.md`). Do not imply a Copal part. No newer battery-free leaf design was found; every recent in-lens shutter is electronic (`modern-architecture.md` section 4). |
| Shutter without battery | Yes, at every speed | verified as precedent (35 RC: "In manual, 35RC can be used without battery") | 35 RC manual. The meter lights do need the battery; say so wherever this claim appears. |
| Flash sync | X at all speeds, hot shoe | X verified (Canonet, 35 RC); all speeds typical of leaf shutters | Canon Camera Museum; 35 RC manual |
| Exposure | Full manual. Three lights in the finder say over, correct or under; the photographer turns the aperture or speed ring until the dot is alone | assumed (approved); display decided Nov 30. Precedent verified: 2022 Leica M6 (three LEDs, five states), Nikon FM2 (+, o, −) | Leica M6 instructions; York U FM2 page (both via `modern-architecture.md` [7][21]). What is lost: the needle pointed at an f-number to set; the lights only say more or less. |
| Meter cell and board | Silicon photodiode in the lens bezel, inside the 49 mm filter ring, about 30° acceptance. It feeds **one meter board**: op-amp, two comparators, three LEDs. **No microcontroller, no firmware.** Same electrical design as Model 04 | cell **assumed**, bezel position decided Nov 29; board and "no firmware" decided Nov 30, circuit is a hardware estimate | The Canonet uses CdS (Canon Camera Museum); Electro 35, CdS above the lens (Ken Rockwell). A silicon cell responds faster and has no CdS memory effect (typical). CdS is ruled out for EU sale: RoHS Annex II caps cadmium at 0.01 % and the only CdS photoresistor exemption expired 31 Dec 2013 (verified, `research/hardware/model-03.md` [12][13]). In the bezel the cell reads through filters and stays out of the rangefinder light path. Board 12 × 15 mm in the place of the old needle movement, on a 6-way ZIF flex from the lens unit (estimate, `architecture-03-04.md` section 6). |
| Meter coupling | Speed ring, aperture ring and ISO setting are each read by a resistive track in the lens unit, in series | decided Nov 30; estimate (hardware) | `architecture-03-04.md` 4.2 and section 6. Whether three tracks fit the ring stack at this barrel diameter is not confirmed (open question 2). |
| Meter switch | **A half-press of the shutter button wakes the meter; it switches off after about 15 s; it is off at B.** The lever stand-off stays the master switch (Nov 29) | decided Nov 30; 15 s is a hardware estimate. Precedent verified: M6 wakes on a tap, about 14 s, off at B; FM2 light press, about 30 s, off at B | `modern-architecture.md` [7][21]. Mechanism: the first 0.5 mm of release-bar travel closes a contact, an RC timer holds the meter on, and the speed track has a dead segment at B (estimate, `architecture-03-04.md` section 6). Replaces the Nov 29 "wake on the stand-off, auto-off after about 30 s". |
| Meter range | EV 4–17 at ISO 100 | assumed; calc | The camera can only make EV log₂(1.7² × 8) = 4.5 to log₂(16² × 500) = 17.0 (calc), so the meter needs nothing outside that. Canonet: EV 3.5–17 (verified). |
| Meter display | **Three amber LEDs behind a +, dot, − mask, stacked at the right edge of the finder frame as the photographer sees it.** Five states: + alone (a stop or more over), + with dot (half a stop over), dot alone (correct), dot with −, − alone. Told apart by shape, not colour. **No needle, no f-number scale** | decided Nov 30. Three-LED, five-state pattern verified (M6 2022; FM2). Amber and the half-stop thresholds assumed | `modern-architecture.md` section 3; `architecture-03-04.md` section 6. Hardware target: LEDs at x 27.9, z −10.2, y 67.5 (+), 65.0 (dot), 62.5 (−) (estimate). Amber about 590–605 nm (hardware, assumed); not teal, because teal means press. No colour token exists for it yet (brand-ux-designer, design-system-designer). |
| Film speed | ISO 25–800, set on a window in the lens barrel | range matches the references, 25–800 (Canonet, 35 RC, 35 SP verified); decided Nov 29 | Canon Camera Museum; 35 RC manual. Capped at 800 (Caitlin accepted the exploded-view plan's recommendation, Nov 29, replacing 1600). Calc: ISO 1600 in sun needs EV 19 in ISO 100 terms but the camera tops out at EV 17 (f/16 at 1/500), about 2 stops short; at 800 the gap is about 1 stop. |
| Battery | **Two SR44** silver-oxide cells stacked (3.1 V) under one coin-slot cap on the bottom, meter only | decided Nov 30 (was one SR44). Precedent verified: M6 2022, Nikon FM, FM2 and FM10 run LED meters on two SR44/LR44 or one 3 V cell; no LED-readout camera on a single 1.55 V cell was found | `modern-architecture.md` [6][14][17][18][21]. LEDs need about 1.8–2.1 V (hardware, assumed). Two cells: Ø11.6 × 10.8 mm, still 160 mAh (calc from the Seiko datasheet, `architecture-03-04.md` section 2). On the order of 15,000 wakes (hardware calc on assumed currents): **do not quote a battery life in copy.** The Nov 29 figures (260 days always-on, 2,100 h) no longer apply. Low-battery warning: the dot blinks (assumed, my recommendation, **not decided**). The battery-check lamp and button from the earlier spec then have no job; removing them is still Caitlin's call (open question 6). |
| Advance | Top lever, single stroke 130°, 30° stand-off | assumed, inside the verified range (Canonet 127°; 35 SP 120° with 30° lead; 35 RC 150°) | model-02.md section 7. Hardware stroke budget: 30° free, up to 7.5° ratchet pick-up, 120° of drive (estimate, `architecture-03-04.md` section 3). |
| Counter | Counts up, self-resetting when the back opens. **Window at (−26, 4.6), between the lever and the shoe** (was by the lever hub) | behaviour verified (Canonet, 35 SP); position decided Nov 30, read from the model by hardware (preview) | Canon Camera Museum; 35 SP sales manual. The wheel is kicked by a finger on the sprocket shaft, so it counts film actually moved (estimate, `architecture-03-04.md` 4.2). The audit suggested (−33, −4); the built position is hardware's. |
| Rewind | Fold-out crank on top; release button on the bottom | crank verified (Canonet: "camera-top crank"); bottom button typical | Canon Camera Museum |
| Loading | Hinged back, conventional loading (no Quick Load) | assumed; decided Nov 29 as a deliberate deviation from the Canonet | The Canonet's QL system is a real selling point. Leaving it out is a part-count choice (fewer parts). Log it in the Project Record. |
| Shoe | Hot shoe, X contact, no PC socket | verified as precedent (Canonet hot shoe) | Canon Camera Museum |
| Tripod socket | 1/4-20, steel insert, on the lens axis, threaded into the chassis boss, not the base plate | typical; chassis mounting is a hardware estimate, Nov 30 | Not checked on references. `architecture-03-04.md` 4.1. |
| Body size | **124 W × 76 H × 34 D mm** body; about 61 mm deep with lens (was about 60; the wider aperture ring adds 1.2) | assumed; +1.2 calc from the audit's ring estimate, Nov 30 | Canonet 120 × 75 × 60 with lens (verified); 35 RC 109 × 70 × 50 (verified); Leica M6 138 × 77 × 33.5 (Wikipedia). Model 02 is 117 × 67.8 × 33, so 03 is visibly a step up. |
| Weight | About 520 g with batteries, no film | assumed | Between the 35 RC (410 g) and the Canonet (620 g), both verified. Not re-estimated for the second cell. |
| Materials | Machined brass or aluminium top and bottom plates, painted or powder coated in Paper or Stone; scales engraved through the coat after coating and filled with Ink; leatherette covering; metal lens barrel | assumed (brand brief); finish process decided Nov 29. Brass top cover verified on the 2022 Leica M6 (Leica tech data). | Anodising cannot make cream: white is not achievable by anodic dyeing (verified, Wikipedia Anodizing and a finishing supplier, via `research/hardware/model-03.md` [14][15]). Whether engraving through a 50 µm+ coat stays crisp at 1–2 mm text is unknown; needs a sample plate. |
| Construction | "Built to be opened": a machined aluminium chassis (the datum; the film path never crosses a joint) carrying **6 self-contained units**, each ending in a visible coupling. **One Torx T6 driver** (M2 screws) opens the camera to unit level. Lift-out **wind bridge**; **brass wheels on steel shafts and pinions**; take-up spool on a slip clutch; frame mark on the body | decided Nov 30; every size, gear and count is a hardware estimate. Precedent verified (secondary): the Pentax 17 teardown praised metal gears, non-proprietary screws and ZIF connectors | `architecture-03-04.md` sections 1, 3, 4 and 9; `modern-architecture.md` [2]. Say "self-contained", not "sealed". Say "one driver opens it to unit level", not "one screw": smaller screws exist inside the units. T6 on M2 is assumed (ISO 10664 not read). Do not claim owner-level lens removal: after refit the rangefinder needs its infinity adjuster (hardware 4.4). |
| Colors | Paper or Stone metal plates, Ink leatherette; shutter button `accent/shutter` #17807B | approved (Caitlin) | The amber meter lights are inside the finder and are not a second accent on the body. |
| Price | $299, labelled **concept pricing** on the site | approved (Caitlin); concept label decided Nov 29 | No reference price checked. A low-volume custom mechanical leaf shutter does not support $299 (hardware, assumed, not costed). |

## Reference cameras

**Canon Canonet QL17 G-III (1972–1982): primary reference.** Canon Camera Museum: 40 mm f/1.7 (6 elements in 4 groups); Copal leaf shutter B and 1/4–1/500; 0.6x finder; CdS, EV 3.5–17 at ISO 100; ISO 25–800; one 1.3 V mercury cell with check lamp; 127° lever, no partial strokes; counter resets on opening; top crank; hot shoe; 120 × 75 × 60 mm; 620 g; marketed March 1972 at 29,000 yen. **Verified.** Wikipedia: shutter-priority auto and full manual; coupled rangefinder with parallax compensation; PX625 is discontinued. **Verified.** photoethnography: 48 mm filter, 0.8 m minimum focus, f/1.7–f/16. **Verified (secondary).** The meter needle's behaviour in manual mode is described only as "gives current aperture". Whether it still meters in M is **unknown**. Check the G-III manual. Since Nov 30 Model 03 departs from the Canonet in two more ways: fixed parallax marks instead of a moving frame, and lights instead of a needle.

**Olympus 35 RC.** E. Zuiko 42 mm f/2.8, 5 elements in 4 groups; 43.5 mm filter; 0.9 m to ∞; double-image coupled rangefinder, 0.6x; B, 1/15–1/500; X; CdS, EV 7–18; ASA 25–800; PX625; shutter-priority auto plus manual; the pointer shows the f-stop "in all cases"; works without battery in manual; 109 × 70 × 50 mm; 410 g. Source: 35 RC manual. **Verified.** It was the precedent for the needle display, which is superseded (Nov 30). It remains the precedent for "manual works without a battery".

**Olympus 35 SP.** G. Zuiko 42 mm f/1.7, 7 elements in 5 groups; 49 mm filter; 0.85 m to ∞; 0.7x finder with bright frame; Seiko shutter, auto 1/15–1/500, manual B and 1–1/500; CdS with average (20°) and spot (6°) readings; ASA 25–800; PX625; 120° stroke with 30° lead; self-resetting counter; 129 × 76 × 61 mm; 600 g. Source: 35 SP sales manual. **Verified.**

**Yashica Electro 35.** 45 mm f/1.7, 6 elements in 4 groups, 55 mm filter; 0.8 m minimum; stepless Copal electronic shutter, about 30 s–1/500; aperture priority; CdS above the lens, not TTL; 5.6 V PX32; measured 152 × 92 × 76 mm including protrusions; 728 g as measured. Sources: Ken Rockwell; Camerapedia. **Verified.** It is a counter-example: the shutter needs the battery, and the body is large. Model 03 should not follow it.

**Leica M6: aesthetic reference, and since Nov 30 the meter-display reference.** Original M6 (1984–1998): 138 × 77 × 33.5 mm, 585 g, magnesium top and bottom plates (Wikipedia). 2022 M6: brass top cover, 0.72x, "Focal plane shutter with rubber liner, mechanically controlled", 1 s–1/1000, sync 1/50, TTL meter on two SR44 cells, 575 g (Leica tech data). **Verified.** 2022 M6 instructions: three LEDs, five states, "Only the round LED in the middle will light if the exposure setting is correct"; wakes on a tap of the release, stays on "approx. 14 s", off at B. **Verified** (via `modern-architecture.md` [7]). Base 68.5 mm, EBL 49.3 mm (35mmc). **Verified (secondary).** Borrow the flat top plate, the engraved scales, the clean front and the three-light meter language. Do not borrow the price, the interchangeable mount or the TTL metering.

## Controls the 3D model must show

Axes match Model 02: +x toward the rewind end (photographer's left), −x toward the release end, +y up, +z toward the lens. Origin at the body centre on the lens axis, y 0 at the base; lens axis at x 0, y 30. Positions below are planning estimates (`research/hardware/model-03.md` target layout; `ergonomics-audit.md` section 3 and `architecture-03-04.md` for the Nov 30 changes), in mm. They are design targets, not measurements.

**Top plate, from −x to +x** (centres given as x, z on the top deck)
1. **Shutter button, teal** (`accent/shutter`, the only teal part), threaded for a cable release, at **(−47, +7)**, diameter **10.0**, top **5.5** above the deck, dish 7 × 0.5, fixed collar Ø13.0 × 2.0. Moved inboard and enlarged, decided Nov 30 (was (−50, +6), 8.6 across, top 4.3). Sizes are my estimates (`ergonomics-audit.md` 3a); the 9.5 mm push-button floor is verified (FAA guidance citing MIL-STD-1472G). A half-press wakes the meter (decided Nov 30).
2. **Advance lever**, pivot at (−44, −8), hub Ø14 with a smooth cap, **cap top 4.7** (was 5.7, so the button is now the tallest thing on the shoulder; decided Nov 30, estimate, audit 3b), arm about 22, 30° stand-off, tip pointing inward. The stand-off is the meter's master switch (Nov 29, kept). Typical lever; switch assumed.
3. **Frame counter** window at **(−26, 4.6)**, Ø7, between the lever and the shoe. Decided Nov 30; position is hardware's reading of the model (preview). Was (−33, −6).
4. **Hot shoe** at (0, −2), about 18 × 18, over the lens axis and above the rangefinder beam. Typical.
5. **Rewind crank**, fold-out, at (+46, −0.5), knob Ø18, coaxial with the cassette. Verified as precedent (Canonet).
6. Engraved model name on the top plate front face, x −42 to −18, y 65. Assumed.

**Front**
- **Finder window** at x +33.5, y 65: opening 17 × 11 (x 25–42), frame 20 × 14. Decided Nov 29; size assumed.
- **Rangefinder window** at x −6.5, y 65: 10 × 10 frame (x −11.5 to −1.5), 40 mm toward −x from the finder (the base). Decided Nov 29; size assumed.
- The top-plate front shows only the rangefinder window, the wordmark and the finder window. There is no meter window and no frame-illumination window on the top plate (the frame is reflected inside the finder; Nov 30 wording).
- **Meter cell** in the lens bezel, inside the 49 mm filter ring. Decided Nov 29. It reads through filters, so filter compensation is automatic; the copy may say so.
- **Lens barrel**, front to back: name ring with filter thread and meter cell; **focus ring** with a thumb tab and m/ft scale; **aperture ring** f/1.7–f/16, 5.2 wide with a 3.0 scalloped grip (decided Nov 30, estimate); **shutter speed ring** B, 8–500 (engraved as reciprocal numbers); ISO window. Two rings at the same depth would confuse a 3D viewer, so the speed ring keeps a different knurl. Assumed.
- **Frame mark on the body.** Decided Nov 30 (from the update brief). Its position, size and method (engraved or applied) are **not in any file I own or in the hardware file: unknown.** Brand rules apply: landscape 3:2, left empty.

**Back**
- Finder eyepiece at x +33.5, y 65, opening 9 × 7, coaxial with the finder window. Typical of rangefinders; position decided Nov 29.
- **In the finder:** the reflected frame with fixed parallax marks, the rangefinder patch, and the three amber lights (+, dot, −) at the right edge. No needle, no scale. Decided Nov 30.
- Hinged back door with Ink leatherette, conventional loading, no Quick Load (decided Nov 29), opened by a latch or by pulling the rewind knob. Latch style assumed.
- Film-reminder window over the cassette (+x side). Model-02.md item 18.
- Battery-check button: **pending removal** (open question 6). With no needle it has nothing to show.

**Bottom**
- 1/4-20 tripod socket on the lens axis at (0, 0); rewind release button at (−26, −6), under the sprocket axis; battery cap (coin slot) at (+24, +6), now over **two SR44** in a well deepened to y 13.3 (estimate, hardware section 6; pass on paper, the chassis there was not checked point by point). Engraving "2 x SR44" is hardware's proposal, not yet decided.

## Exploded view (6 units on a chassis, two steps)

Rewritten Nov 30 to `architecture-03-04.md` sections 4.1, 9.1 to 9.4 and 9.10. It replaces the 10-part list that exploded along z. All parts, sizes and counts are hardware estimates. One mesh per part; no thread or tooth-accurate geometry beyond a toothed rim. Finishes: brass (all wind and take-up wheels, left visible), satin steel (shafts, pinions, levers), darker matt steel (pawls, ratchet, latches), black (plates, shutter housing), amber (flex and boards).

**Stays put: the chassis.** Machined aluminium, black. Rails, film gate (24 × 36), cartridge chamber at +x, open-topped take-up pocket at −x, lens seat, tripod boss, battery well. With it: the **film** (cassette cylinder plus a flat strip across the gate) and the **frame mark on the body** (position unknown, see Controls).

**Step 1: the units separate.** Each leaves its coupling standing on its neighbour.
1. **Top cover with control caps**, up. Brass cover, lever with its 4.7 cap, **teal shutter button** and stem, counter window, shoe, crank. 3 × M2. Couplings: lever socket on the wind tube's splined stub; button stem on the release bar.
2. **Finder and meter unit**, up. 0.6x finder glasses, beamsplitter, rangefinder mirror on its arm, bell crank and push rod with roller, infinity and gain adjusters, **meter board with three amber LEDs behind the +, dot, − mask**. 3 × M2, 2 dowels. Couplings: push rod from the lens unit; flex tail on a ZIF connector. **No needle, no moving-coil movement.**
3. **Lens and shutter unit**, forward. Front cell and name ring with the meter cell window; focus ring with tab; helicoid; aperture ring; speed ring; one amber track ring under each of the three settings; shutter housing; **leaf shutter, 5 blades**, with blade ring, mainspring, cocking ring and trip arm; **iris, 5 blades, separate**; rear cell; mount flange with shim. 4 × M2, 2 dowels. Couplings: cocking fork, trip pad, rear rim as the rangefinder cam, flex tail.
4. **Wind bridge**, up, with the sprocket and take-up spool hanging from it. Two black plates on three pillars; lever tube with splined top; ratchet wheel and two pawls; **brass G1 (36T), G2 idler (28T), steel G3 pinion (12T)**; no-back pawl; transport lock; sprocket with rewind clutch; **take-up spool** (core Ø12, two flanges, slip clutch, 36T : 10T drive pair); counter wheel with reset; snail cam and cocking bar; release bar with the wake contact. 4 × M2, 2 dowels.
5. **Base**, down. Brass tray, two-cell SR44 well and cap, rewind button. 3 × M2.
6. **Back door**, back. Shell, pressure plate on two leaf springs, hinge pin, film window, reset striker.

**Step 2: the units open.** Upper plate off the wind bridge to show the train; lens unit into cells, rings, shutter and iris.

Animation: `wind` runs the lever, train, sprocket, film, spool (slower than its drive pinion, which is what shows the clutch), counter kick and shutter cocking; `fire` runs button, release bar, trip arm and the five shutter blades (a rotate-open is enough, not real cam geometry); `focus` moves the whole lens unit 2.1 and turns the rangefinder mirror 1.43° (hardware 9.9). The LEDs are not animated unless Caitlin asks.

What to leave out: helicoid threads, gear teeth beyond a toothed rim, screws inside the units, and any part not in hardware's section 9 tables. No longer left out (Nov 30): the rangefinder roller and crank, and the meter board, because they are the couplings the story depends on.

## How it feels to use (from the references)

You set ISO once on the lens. With the lever at its stand-off, a half-press of the button lights the meter for about 15 seconds. You turn the focus tab until the bright patch merges, set a speed on the ring and turn the aperture ring until the dot is alone: + means too much light, − too little (decided Nov 30; pattern verified on the M6 and FM2, timing a hardware estimate). The lights do not tell you which f-number to pick, only which way to turn. The Canonet's 127° stroke does not allow partial strokes (Canon Camera Museum), so one long thumb swing per frame is the rhythm. A leaf shutter is quiet, a soft click rather than an SLR's slap (typical). Model 03 should feel lighter and quieter than Model 04.

## Open questions and assumptions

**Closed Nov 29** (Caitlin delegated these to the recommendation; hardware fixes accepted)
- Step-up story: rangefinder focus plus manual exposure together are 03's step up. Closed.
- Slowest speed: 1/8 plus B. Closed.
- Film speed: ISO 25–800. Closed Nov 29 (first set at 1600, then capped at 800; calc note in the spec table).
- Filter: 49 mm, shared with Model 04. Closed.
- Quick Load: left out, a deliberate deviation from the Canonet. Closed; needs a Project Record entry.
- Body width and base: pass at 124 mm with the finder at x +33.5 and the rangefinder window at x −6.5 (hardware estimate). Closed.
- Meter cell position: lens bezel. Closed. (The switch half of this item, wake on the stand-off with a 30 s auto-off, is superseded Nov 30.)
- Finish: paint or powder coat, engraved after coating, Ink-filled. Closed.
- Shutter sourcing: no supplier; described as Latent-made, price labelled concept. Closed.

**Closed Nov 30** (Caitlin's decisions)
- Needle movement (was open question 1): removed. No custom moving-coil part. Closed.
- Meter display: three amber LEDs, +, dot, −, five states. Closed.
- Meter board: silicon photodiode, comparators, no firmware, shared with Model 04. Closed.
- Battery: two SR44. Closed.
- Meter wake: half-press, timeout, off at B; stand-off stays the master switch. Closed.
- Aperture ring: meter-coupled, grip 3.0. Closed.
- Controls: button at (−47, +7) and enlarged; lever cap 4.7; counter window between the lever and the shoe. Closed.
- Architecture: 6 self-contained units on a machined chassis, one Torx T6 driver, lift-out wind bridge, brass on steel. Closed as a direction; nothing in it is physically validated.
- Finder wording: reflected frame with fixed parallax marks. Closed.
- Whether the Canonet's needle still reads in manual mode (was open question 5): no longer affects the design. Closed as moot.

**Still open**
1. **LED electrics.** Forward voltage, current, the comparator design and real battery life are assumed (hardware section 10). No battery-life number may go in copy.
2. **Ring stack.** Speed ring and aperture ring on the barrel must not move the helicoid, and now carry three resistive tracks and a 1.2 mm wider aperture ring. Not confirmed at a 40 mm f/1.7 diameter (hardware).
3. **Engraving through the coat.** Whether 1–2 mm text stays crisp through a 50 µm+ coat needs a sample plate from a finisher.
4. Iris blade count, focus throw and finder coverage remain assumed (see the spec table for how to check each).
5. **Reflected frame on a coupled rangefinder.** Verified as a finder type only on the Trip 35 (a viewfinder camera). Whether an Albada frame sits well with a beamsplitter patch at 0.6x is not sourced. Check the 35 RC or Konica C35 finder description.
6. **Battery-check button and lamp.** Recommended: remove both, and blink the dot when the cells are low (assumed; the M6 uses a separate battery LED, verified). Caitlin has not decided.
7. **Amber.** Hardware recommends amber about 590–605 nm with deep red as the fallback. No token exists; brand-ux-designer and design-system-designer to confirm.
8. **Frame mark on the body.** Decided, but where and how is not specified anywhere I can read.
9. **Lens unit refit.** On paper the rangefinder is a marginal fail after the lens unit is refitted unless the infinity adjuster is reachable (hardware 4.4). A plugged access hole under the shoe is proposed, not decided. Copy must not promise owner-level lens removal.
10. Torx or slotted heads on the three visible base screws, and the base engraving "2 x SR44": listed by hardware as Caitlin's calls; the brief confirms the T6 driver but not the visible head style.

## Sources
- Canon Camera Museum, Canonet G-III 17: https://global.canon/en/c-museum/product/film84.html
- Wikipedia, Canonet G-III QL17: https://en.wikipedia.org/wiki/Canonet_G-III_QL17
- photoethnography, Canonet G-III QL17: https://photoethnography.com/ClassicCameras/CanonCanonetGIIIQL17.html
- Olympus 35 RC manual: https://www.cameramanuals.org/olympus_pdf/olympus_35rc.pdf
- Olympus 35 SP sales manual: https://mikeeckman.com/wp-content/uploads/2023/03/Olympus35SPSalesManual.pdf
- Ken Rockwell, Yashica Electro 35: https://kenrockwell.com/yashica/electro-35.htm
- Camerapedia, Yashica Electro 35: https://camerapedia.fandom.com/wiki/Yashica_Electro_35
- Leica M6 technical data (2022): https://leica-camera.com/sites/default/files/pm-14029-EN_Tech-Data_M6.pdf
- Leica M6 instructions (2022), LED states, wake and timeout (added Nov 30): https://leica-camera.com/sites/default/files/pm-85045-leica-m6_instructions_en.pdf
- York University, Nikon FM2 specifications, +, o, − display (added Nov 30): https://www.eecs.yorku.ca/~oz/nikon/bodylens/FM2.htm
- PetaPixel, Pentax 17 teardown (added Nov 30): https://petapixel.com/2024/08/15/this-is-whats-inside-the-new-pentax-17-film-camera/
- Wikipedia, Leica M6: https://en.wikipedia.org/wiki/Leica_M6
- 35mmc, effective base length: https://www.35mmc.com/24/01/2015/quick-guide-rangefinders-effective-base-length-ebl/
- Pentax K1000 manual (format line): https://www.pacificrimcamera.com/rl/00027/00027.pdf
- Lever and layout precedents, Trip 35 finder: `research/cameras/model-02.md` sections 2 and 7
- Meter, battery and wording precedents (added Nov 30): `research/cameras/modern-architecture.md` sections 3 to 6
- Control sizes and positions (added Nov 30): `research/cameras/ergonomics-audit.md` section 3
- Hardware check, Model 03 (target positions, bounded test, Copal end of production, RoHS cadmium limit, anodising colours, Albada finder size): `research/hardware/model-03.md`
- Hardware architecture (added Nov 30; units, wind bridge, LED meter, two-cell well, build brief): `research/hardware/architecture-03-04.md` sections 1, 3, 4, 6 and 9
