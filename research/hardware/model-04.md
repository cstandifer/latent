# Hardware check: Model 04 (manual mechanical 35 mm SLR)

Hardware Engineer, `hardware-check` skill. Nov 26, 2026. Branch `claude/project-thread-6izxz7`.
Scope: a pre-modelling check of the spec in `research/cameras/model-04.md` (approved by Caitlin Nov 25), to set buildable target dimensions and a part layout before modelling. Nothing was edited outside `research/hardware/`.

**Read this first.** Model 04 is not modelled yet, so there is **no geometric preview** and **no physical measurement**. Every position below is a **planning estimate**: a design target built from published sizes plus my arithmetic.

Labels: **[estimate]** is a planning estimate; **[preview]** a geometric preview (none yet); **[measurement]** a caliper measurement (none yet). Sourced facts are also marked **Verified** (a source I read says so) or **Assumed** (my guess or a typical value I did not source). Finish and meter-chemistry findings are shared with `model-03.md` and summarised here.

## Coordinate frame (proposed, matches Models 02 and 03)
- Units mm. **x** across, origin at the body centre and lens axis; +x is the rewind end, −x the lever end.
- **y** up from the base, y = 0.
- **z** depth: back face z −25, **lens-mount flange face z +25** (the 50 mm body depth, measured to the mount face; see the depth stack).

## Parts list
| Real part | Published dimension | Status | Source |
|---|---|---|---|
| 135 cartridge | Ø25 × 45 mm | Verified (museum record) | [1] |
| 135 film | 35 wide; frame 24 × 36; 38.0 mm per frame | Verified | [2] |
| Full take-up roll | about Ø20.7 on a 12 mm core | Assumed core; calc | `model-02.md` section 2 |
| Olympus OM mount | **flange back 46 mm**, bayonet, 70° rotation | Verified | OM-1 manual [3] |
| Pentax K mount | **45.46 mm** flange, three tabs | Verified | Wikipedia [4], [5] |
| OM-1 body | **136 × 83 × 50 mm** body; **81 mm deep with the F1.8 lens**; 510 g | Verified | OM-1 manual [3] |
| K1000 body | 143 × 91.4 mm, 83 mm deep with lens; body 1.9 in (about 48 mm) deep | Verified (via camera expert) | `research/cameras/model-04.md` |
| Horizontal cloth FP shutter | "two shutter curtains, made of opaque rubberised fabric, that run horizontally"; X sync "traditionally 1/60 s"; curtains wound on drums | Verified | Wikipedia [6] |
| Meter cell | SR44: Ø11.6 × 5.40 mm, 1.55 V, 160 mAh | Verified | Seiko [7] |
| LR44 | same Ø11.6 × 5.4 envelope, 1.5 V alkaline | Assumed (IEC size, not read) | |
| Meter amplifier, proof part | MAX40108: 0.9–3.6 V, 25.5 µA | Verified | Analog Devices [8] |
| Pentaprism | no published dimensions found; assume about 26 mm tall over a 36 × 24 screen | Assumed | |
| Instant-return mirror | about 34 mm long (covers ±12 mm of frame height at 45°); real mirrors are often shorter | Assumed | |
| Shutter drums | Ø8 each, vertical axes | Assumed | |

## Depth stack (z, side section on the lens axis) [estimate]
| Item | z | Basis |
|---|---|---|
| Back face | −25 | |
| Door shell, pressure plate, spring | −25 to −21 (4.0) | **OM-1: 50 body − 46 flange = 4.0** (calc from Verified [3]) |
| **Film plane** | **−21** | |
| Shutter curtain plane | −19 | 2 mm in front of the film (Assumed) |
| Shutter drums (x ±24) | centred −15, Ø8: −19 to −11 | Assumed |
| Mirror hinge (upper rear edge) | z −17, y 44 | 2 mm ahead of the curtains |
| Mirror, down at 45° | z −17 to +7, y 44 down to 20 | L 34 |
| Mirror, swung up | z −17 to **+16.9**, horizontal at y 44 | furthest reach |
| Front covering face | +22 | |
| **Mount flange face** | **+25** | film + 46.0 |
| Lens front | about +60 | spec 85 deep with lens; the OM F1.8 adds 31 (81 − 50, calc [3]) |
| Eyepiece | −25 to about −30 | protrudes behind; not counted in the 50 (Assumed, as camera specs usually exclude it) |
| Cartridge | axis −8.5, spans −21 to +4 | film + 12.5 |

## Vertical stack (y) [estimate]
| Item | y | Note |
|---|---|---|
| Bottom plate | 0–4 | |
| Battery, tripod bush, rewind release | 1–14 | under the mirror box |
| **Lens axis** | **32** | a Ø60 barrel (Assumed) clears the base by 2 mm |
| Gate | 20–44 | |
| Cartridge | 9.5–54.5 | |
| Focusing screen | 48–50 | mirror centre is 16 from the film, so the screen is 16 above the axis |
| Shoulders (top deck) | 55–66 | lever, dial and crank sit on y 66 |
| Pentaprism glass | 50–76 | Assumed height |
| Eyepiece axis | 66 | Assumed |
| Prism housing top | 83 | wordmark on the front face |
| Hot shoe top | **88** | overall height |

## Width budget at film height (x) [estimate]
| Part | Centre (x, z) | Envelope |
|---|---|---|
| Outer shell | ±69 | 1.5 shell + 1.0 chassis, so the inner wall is at **±66.5** |
| Gate | 0 | x ±18 |
| Shutter drums | (±24, −15) | Ø8, x 20–28 |
| Cartridge | (+52, −8.5) | x 39.5–64.5; **2.0** to the wall |
| Sprocket, 8 teeth | (−36, −14.35) | tips Ø13.3, x −42.65 to −29.35; **1.37** to the drum |
| Take-up, full | (−55, −10.65) | Ø20.7, x −65.35 to −44.65; **2.36** to the sprocket, **1.15** to the wall |

The −x side uses 48.5 of its 48.5 mm. **That is a marginal pass on my own sizes.** The precedent is stronger: the OM-1 fits a horizontal-travel cloth-type shutter into **136** mm (Verified size [3]; its curtain material and travel are not stated in the manual I read). **Keep 138.**

## Top plate, plan view, from −x to +x [estimate]
| Part | Centre (x, z) | Envelope | Note |
|---|---|---|---|
| Advance lever pivot, teal release in the hub | (−52, −10) | hub Ø14 | over the take-up; shaft stops in the deck |
| Frame counter window | (−42, −16) | Ø6 | 1.7 clear of the hub |
| Shutter speed dial with lift-up ISO ring | (−36, +4) | Ø20, x −46 to −26 | 4.3 to the hub, 2 to the prism |
| Prism housing | (0, 0) | x ±24 at the shoulder, tapering up | hot shoe on top, x ±9 |
| Rewind crank | (+52, −8.5) | knob Ø18, x 43–61 | coaxial with the cartridge, 8 to the end |
| Lens release button, front | (−36, y 22, front) | Ø8 | outside an assumed Ø56 mount bezel (x −28) |
| SPD cells | (±10, y 72, z −20) | inside the prism housing | beside the eyepiece, OM-1 precedent (Verified via camera expert) |
| SR44 cap, bottom | (+30, base, +8) | Ø11.6 cell, about Ø16 cap | 2 mm under the cartridge |
| Tripod bush | (0, base, 0) | 1/4-20 | below the mirror box floor (y 14) |
| Rewind release | (−36, base, −14) | | under the sprocket axis |

## Fit and mechanism check

**Flange and mirror (the camera expert's item 3): PASS with 46.0 mm.** See the bounded test.

**Body size (item 4): keep 138 × 88 × 50.** Height: 88 sits between the OM-1 (83) and the K1000 (91.4), and the stack above reaches 88 including the shoe [estimate]. Width: marginal on my sizes, passed on precedent [estimate]. Depth: 50 to the flange face, the same as the OM-1 (Verified).

**Shutter sourcing (item 1): no merchant supplier found.**
- Wikipedia: "Most modern 35 mm and digital SLR cameras now use vertical travel metal blade shutters" (Verified [6]).
- The one current mechanical focal-plane shutter I found is Leica's own. The 2022 M6 lists a "Focal plane shutter with rubber liner, mechanically controlled" (Verified [9]). That it is cloth is my reading (Assumed). It is made in-house, not sold as a part.
- The search was not exhaustive. **On paper, Model 04's shutter is a Latent-designed part with no supplier**, and $499 for a new-built mechanical cloth-shutter SLR is **fiction** (Assumed; not costed). The site should say "concept" wherever the price appears next to the specs.

**1/60 sync:** consistent with "traditionally 1/60 s for horizontal Leica-type FP shutters" (Verified [6]). No change.

**Meter (item 2): silicon photodiodes, op-amp and needle on one SR44.**
- **CdS is restricted.** RoHS caps cadmium at 0.01 % in homogeneous materials (Verified [10]). The only CdS photoresistor exemption (Annex III point 40, pro-audio optocouplers) expired 31 Dec 2013 (Verified [11]). So the K1000 and OM-1 cell chemistry is not an option for EU sale (camera-in-scope Assumed).
- **The amplifier runs on one cell.** A 0.9 V op-amp exists (Verified [8]), so a needle can be driven from the cell's whole voltage range. LEDs would need a boost converter above 1.55 V (Assumed). The needle movement is custom-sized (`model-03.md`).
- **A meter switch is required, not optional.** The op-amp draws 25.5 µA whatever the light, so a K1000-style "cap the lens" habit saves nothing. Always on, it drains 160 mAh in about **260 days** (calc). With a lever-stand-off wake and about 75 µA total draw, it gives about 2,100 h of metering (calc, needle current Assumed). This answers the camera expert's question 2 for Caitlin on physical grounds.
- **Battery:** specify **SR44** (flat 1.55 V discharge, Assumed typical). LR44 fits the same cap (Assumed size match). The K1000 accepts either (Verified via camera expert).

**Finish (item 5):** the Ink body is paint or powder coat (or black anodise on aluminium parts). **Stone trim:** grey is within the integral-anodise range (Verified, `model-03.md` [14]), but dial skirts and knurls wear through paint (Assumed). Option: Stone parts in bead-blasted clear-anodised aluminium, which looks light grey (Assumed, needs a colour check against the token), engraved and Ink-filled. Paper is not used on Model 04.

**Mechanism notes [estimate].**
- 135° lever: sprocket ratio about 360 ÷ 125 = **2.9 : 1** after 10° of pick-up. Use an idler, as in Model 02 section 8.
- Shutter cocking and mirror reset run from the same wind.
- Not checked: the mirror damper, the auto-diaphragm lever (it has to sit outside the mirror swing, at the throat edge), and a pentaprism that clears the shutter-speed dial train.

## The blocking assumption
**A 46 mm flange inside a 50 mm deep body leaves room for the film back stack, the cloth curtains, and an instant-return mirror that swings up without hitting the rear of a 50 mm f/1.8.**

If it fails, the depth, the mount and the kit-lens length all change, and the spec has to grow toward the FM2's 60 mm.

## Bounded test: side cross-section on the lens axis (done on paper, Nov 26)
**Inputs.**
- Flange 46.0 (OM, Verified [3]; K would be 45.46 [4]).
- Back stack 4.0 (calc from OM-1).
- Curtain plane 2 mm in front of the film (Assumed).
- Mirror 34 long at 45°, hinged at its upper rear edge 2 mm ahead of the curtains (Assumed).
- 1 mm running clearance (Assumed).

**Steps and result.**
1. Film plane = −25 + 4.0 = **z −21**. Flange = −21 + 46 = **z +25**, the front of the 50 mm body. **Pass**: the depth works only if it is measured to the mount face, as the OM-1's 50 is (calc: 81 − 50 = 31 mm for the lens).
2. Mirror down: hinge (y 44, z −17); front edge at z −17 + 34 cos 45° = **z +7**, y 20. Mirror centre 16 in front of the film, so the screen sits at **y 48**. **Pass.**
3. Mirror up: the front edge reaches z −17 + 34 = **+16.9**, at y 44 (axis + 12).
4. Room for the rear of the lens: 25 − 16.9 − 1 = **≤ 7.1 mm** behind the flange, inside a radius of about 12 mm from the axis. With the K flange: 6.6. **Pass**, provided the kit lens's rear group stays within that.
5. Cartridge in depth: z −21 to +4, inside the front covering at +22. **Pass.**

**Verdict: PASS** [estimate]. The binding number is a **rear-element limit of about 7 mm behind the flange**. Most sensitive input: the mirror length. A full-coverage 37 mm mirror reaches z +20 and leaves only 4 mm.

**What stays unchanged:** body size, mount look and lens length. Nothing in the camera spec has to grow.

## Still physically unvalidated
- The real rear protrusion of a 50/1.8 behind its flange (an OM or K 50 mm and calipers would settle it: one bench measurement).
- Mirror length, hinge position and box clearance. Prism size and eyepiece height.
- Shutter drum diameter and curtain spacing. The −x width budget (1.15–1.37 mm gaps).
- Auto-diaphragm lever path, mirror damper, and the gear train from the 135° lever.
- Needle movement size. SPD placement and calibration.
- Stone clear-anodise colour match. Engraving crispness through the coat.
- Tripod insert depth and hidden fasteners (open since Model 02).

## Spec changes recommended (do not edit `research/cameras/model-04.md`; for film-camera-expert and Caitlin)
1. **Mount:** set the Latent bayonet **flange focal distance at 46.0 mm** (the OM value). State "body depth 50 mm to the mount face".
2. **Kit lens:** rear group within **7 mm** behind the flange. Keep "about 85 mm deep with lens".
3. **Meter switch:** change from "assumed, optional" to **required**: wake on the lever stand-off. Drop the K1000 always-on option.
4. **Battery:** **SR44**; LR44 accepted.
5. **Shutter and price:** "Latent-designed cloth shutter"; **mark $499 as concept pricing**.
6. **Body: keep 138 W × 88 H × 50 D mm.** Lens axis x 0, y 32.

## Decisions for Caitlin
1. Approve the 46.0 mm flange and the required meter wake switch.
2. Approve the "concept" label for the $499 price and the shutter claim on the site.
3. Choose the Stone trim: painted, or clear-anodised aluminium (needs a colour check).
4. Whether to fund the one bench measurement (a borrowed OM or K 50 mm lens and calipers) before the Model 04 build, not before Model 03.

Changes go to `3d-designer` after you decide. Log the decision with `log-decision`.

## Sources
1. Museums Victoria, Kodak 135 cassette: https://collections.museumsvictoria.com.au/items/2090882
2. Wikipedia, 135 film: https://en.wikipedia.org/wiki/135_film
3. Olympus OM-1 operating instructions (flange back 46 mm; sizes): https://manualmachine.com/olympus/om1/2062917-operating-instructions
4. Wikipedia, Flange focal distance: https://en.wikipedia.org/wiki/Flange_focal_distance
5. Wikipedia, Pentax K mount: https://en.wikipedia.org/wiki/Pentax_K_mount
6. Wikipedia, Focal-plane shutter: https://en.wikipedia.org/wiki/Focal-plane_shutter
7. Seiko SR44SW datasheet: https://media.digikey.com/pdf/data%20sheets/seiko%20instruments%20pdfs/sr44sw_ds.pdf
8. Analog Devices MAX40108: https://www.analog.com/en/products/max40108.html
9. Leica M6 (2022) technical data: https://leica-camera.com/sites/default/files/pm-14029-EN_Tech-Data_M6.pdf
10. RoHS 2011/65/EU Annex II: https://legislation.gov.uk/eudr/2011/65/annex/II/2018-11-21?view=plain
11. Commission Delegated Directive 2012/51/EU, Annex III point 40: https://www.legislation.gov.uk/eudr/2012/51/2012-10-10/data.pdf
