# Model 03: spec definition (fixed-lens 35 mm rangefinder)

Owner: film-camera-expert. Written Nov 26, 2026, on branch `claude/project-thread-6izxz7`. Updated Nov 29, 2026 with Caitlin's decisions and the accepted hardware fixes from `research/hardware/model-03.md`.
Scope: a spec definition for a camera that has not been modelled yet. It is not an as-built check. It starts from the line-up Caitlin approved on Nov 25, 2026. Nothing was changed outside `research/cameras/`.

**Labels used**
- **Verified**: a cited source says so.
- **Typical**: true of most cameras of this type, but not checked against a primary source in this pass.
- **Assumed**: Latent's own choice, or a guess, with no real-camera backing.
- **Calc**: my own arithmetic from verified inputs. The formula is shown so it can be checked.

## Purpose and buyer

Model 03 is the first Latent you focus yourself and expose yourself. It is for people who already shoot film, care how a camera looks and works, and want a quiet, compact rangefinder rather than an SLR. The Canonet QL17 G-III and the Olympus 35 RC are the cameras this buyer already knows or wants. The Leica M is the look they admire.

The control it adds over Model 02 is the **shutter speed ring**. Model 02 has an aperture ring with A and zone focus. Model 03 replaces the zones with a coupled rangefinder and adds the speed ring, so the photographer sets both sides of the exposure against a meter needle in the finder. **Decided Nov 29:** rangefinder focus and manual exposure together are Model 03's step up; the copy treats them as one step, not a count of controls.

Approved by Caitlin, Nov 25, 2026: $299; 40 mm f/1.7; coupled rangefinder; fully manual exposure with a battery meter in the finder; leaf shutter B and 1/8–1/500; Paper or Stone body with Ink covering.

Decided Nov 29, 2026 (Caitlin delegated the open questions to the recommendation and accepted the hardware fixes): slowest speed stays 1/8 plus B; film speed ISO 25–800 (changed from 1600 the same day, see the film speed row); 49 mm filter shared with Model 04; no Quick Load; meter cell in the lens bezel; meter wake switch on the advance lever stand-off; finder at x +33.5 and rangefinder window at x −6.5, both y 65, base 40 mm; shutter described as Latent-made; $299 labelled concept pricing; Paper and Stone painted or powder coated, engraved after coating and Ink-filled. Values stay **assumed** where no source backs them.

## Spec table

| Item | Model 03 value | Label | Basis |
|---|---|---|---|
| Format | 35 mm film, 24 × 36 mm, 24 or 36 exposures | verified | Standard 135. Pentax K1000 manual: "35mm film. 24mm x 36mm." |
| Lens | 40 mm f/1.7, 6 elements in 4 groups, multicoated | 40/1.7 and 6/4 verified (Canonet G-III); "multicoated" assumed | Canon Camera Museum; Wikipedia |
| Filter thread | 49 mm, shared with Model 04 | assumed; decided Nov 29 | The Canonet uses 48 mm (photoethnography), an odd size. 49 mm matches the 35 SP (verified, sales manual) and Model 04, so one filter set fits both cameras. |
| Aperture | f/1.7–f/16, half-stop clicks, engraved ring on the lens | f/1.7–f/16 verified (Canonet); clicks assumed | photoethnography: "f/1.7 ~ f/16 manual" |
| Iris | 5 blades | assumed | Blade count for the Canonet is unknown. Check a Copal service manual. |
| Focus | 0.8 m to ∞, helicoid with a thumb tab, scale engraved in m and ft | 0.8 m verified (Canonet; Electro 35 also 0.8 m, Ken Rockwell); tab typical | photoethnography; Ken Rockwell |
| Focus throw | About 90°, ∞ to 0.8 m | assumed | Reference throws are unknown. Measure a Canonet. |
| Rangefinder | Coupled, superimposed bright patch, combined with the finder | verified as a type (Canonet; 35 RC "double image coupled rangefinder") | Wikipedia Canonet; 35 RC manual |
| Rangefinder base | 40 mm between finder and rangefinder windows: finder at x +33.5, rangefinder window at x −6.5, both y 65 | assumed; decided Nov 29 | The Canonet and 35 RC base lengths were not found. Leica M: 68.5 mm (35mmc) on a 138 mm body. Positions from the hardware bounded test (pass at 124 mm with 1.0 mm finder-to-rewind-sleeve clearance, estimate; `research/hardware/model-03.md`). |
| Effective base | 0.6 × 40 = **24 mm** | calc | EBL = base × magnification (35mmc). Rough adequacy check: scaling from a Leica M (EBL 49.3 mm, which is commonly used with 50 mm f/1.0) by f²/N gives 49.3 × (40²/1.7)/(50²/1.0) ≈ 18.6 mm needed. 24 mm passes, but the scaling rule is a heuristic (assumed). |
| Finder | 0.6x bright-line frame with automatic parallax correction | 0.6x verified (Canonet, 35 RC); parallax correction verified (Canonet) | Canon Camera Museum; 35 RC manual |
| Finder coverage | About 85% at 3 m | assumed | Not found for any reference. Typical of bright-line finders that frames show a little less than the negative. |
| Shutter | Latent-made leaf (between-lens) shutter, mechanical. B, 1/8, 1/15, 1/30, 1/60, 1/125, 1/250, 1/500 | type verified (Canonet: Copal leaf); range assumed, decided Nov 29; "Latent-made" decided Nov 29 | The Canonet goes to 1/4 (Canon Camera Museum). 35 RC: B, 1/15–1/500 (manual). 1/8 floor kept: no slow-speed escapement (fewer parts), B covers long exposures, and the f/1.7 lens with ISO 800 film carries low light. No current leaf-shutter supplier: Copal production has ended (S.K. Grimes; Digital Transitions, via `research/hardware/model-03.md`). Do not imply a Copal part. |
| Shutter without battery | Yes, at every speed | verified as precedent (35 RC: "In manual, 35RC can be used without battery") | 35 RC manual |
| Flash sync | X at all speeds, hot shoe | X verified (Canonet, 35 RC); all speeds typical of leaf shutters | Canon Camera Museum; 35 RC manual |
| Exposure | Full manual. Needle in the finder shows the meter's reading against the set aperture | assumed (approved). Precedent: the 35 RC pointer shows the f-stop "in all cases, automatic, manual or flash" (verified) | 35 RC manual |
| Meter cell | Silicon photodiode in the lens bezel, inside the 49 mm filter ring, about 30° acceptance | **assumed**; bezel position decided Nov 29 | The Canonet uses CdS (Canon Camera Museum); Electro 35, CdS above the lens (Ken Rockwell). A silicon cell responds faster and has no CdS memory effect (typical). CdS is ruled out for EU sale: RoHS Annex II caps cadmium at 0.01 % and the only CdS photoresistor exemption expired 31 Dec 2013 (verified, `research/hardware/model-03.md` [12][13]). In the bezel the cell reads through filters and stays out of the rangefinder light path, which runs behind the top-plate front from x −6.5 to about x +25 (hardware estimate). |
| Meter switch | Meter wakes when the advance lever is pulled to its 30° stand-off; auto-off after about 30 s | assumed; decided Nov 29 | Hardware calc: the op-amp alone drains an SR44 in about 260 days if always on; with the switch, about 2,100 h of meter-on time (`research/hardware/model-03.md`). 30 s timing assumed. |
| Meter range | EV 4–17 at ISO 100 | assumed; calc | The camera can only make EV log₂(1.7² × 8) = 4.5 to log₂(16² × 500) = 17.0 (calc), so the meter needs nothing outside that. Canonet: EV 3.5–17 (verified). |
| Meter display | Needle on the right edge of the finder, against an engraved f-number scale | assumed | The 35 RC shows f-stops (verified). A Canonet-like needle is typical. |
| Film speed | ISO 25–800, set on a window in the lens barrel | range matches the references, 25–800 (Canonet, 35 RC, 35 SP verified); decided Nov 29 | Canon Camera Museum; 35 RC manual. Capped at 800 (Caitlin accepted the exploded-view plan's recommendation, Nov 29, replacing 1600). Calc: ISO 1600 in sun needs EV 19 in ISO 100 terms but the camera tops out at EV 17 (f/16 at 1/500), about 2 stops short; at 800 the gap is about 1 stop. |
| Battery | One SR44 silver-oxide (1.55 V) in a coin-slot cap on the bottom, meter only, with a battery-check lamp | assumed | The Canonet used a 1.3 V PX625 mercury cell, now discontinued (Wikipedia). Designing for SR44 avoids that problem. The check lamp is verified on the Canonet. |
| Advance | Top lever, single stroke 130°, 30° stand-off | assumed, inside the verified range (Canonet 127°; 35 SP 120° with 30° lead; 35 RC 150°) | model-02.md section 7 |
| Counter | Counts up, self-resetting when the back opens, window by the lever hub | verified (Canonet, 35 SP) | Canon Camera Museum; 35 SP sales manual |
| Rewind | Fold-out crank on top; release button on the bottom | crank verified (Canonet: "camera-top crank"); bottom button typical | Canon Camera Museum |
| Loading | Hinged back, conventional loading (no Quick Load) | assumed; decided Nov 29 as a deliberate deviation from the Canonet | The Canonet's QL system is a real selling point. Leaving it out is a part-count choice (fewer parts). Log it in the Project Record. |
| Shoe | Hot shoe, X contact, no PC socket | verified as precedent (Canonet hot shoe) | Canon Camera Museum |
| Tripod socket | 1/4-20, steel insert, on the lens axis | typical | Not checked on references. |
| Body size | **124 W × 76 H × 34 D mm** body; about 60 mm deep with lens | assumed | Canonet 120 × 75 × 60 with lens (verified); 35 RC 109 × 70 × 50 (verified); Leica M6 138 × 77 × 33.5 (Wikipedia). Model 02 is 117 × 67.8 × 33, so 03 is visibly a step up. |
| Weight | About 520 g with battery, no film | assumed | Between the 35 RC (410 g) and the Canonet (620 g), both verified. |
| Materials | Machined brass or aluminium top and bottom plates, painted or powder coated in Paper or Stone; scales engraved through the coat after coating and filled with Ink; leatherette covering; metal lens barrel | assumed (brand brief); finish process decided Nov 29. Brass top cover verified on the 2022 Leica M6 (Leica tech data). | Anodising cannot make cream: white is not achievable by anodic dyeing (verified, Wikipedia Anodizing and a finishing supplier, via `research/hardware/model-03.md` [14][15]). Whether engraving through a 50 µm+ coat stays crisp at 1–2 mm text is unknown; needs a sample plate. |
| Colors | Paper or Stone metal plates, Ink leatherette; shutter button `accent/shutter` #17807B | approved (Caitlin) | |
| Price | $299, labelled **concept pricing** on the site | approved (Caitlin); concept label decided Nov 29 | No reference price checked. A low-volume custom mechanical leaf shutter does not support $299 (hardware, assumed, not costed). |

## Reference cameras

**Canon Canonet QL17 G-III (1972–1982): primary reference.** Canon Camera Museum: 40 mm f/1.7 (6 elements in 4 groups); Copal leaf shutter B and 1/4–1/500; 0.6x finder; CdS, EV 3.5–17 at ISO 100; ISO 25–800; one 1.3 V mercury cell with check lamp; 127° lever, no partial strokes; counter resets on opening; top crank; hot shoe; 120 × 75 × 60 mm; 620 g; marketed March 1972 at 29,000 yen. **Verified.** Wikipedia: shutter-priority auto and full manual; coupled rangefinder with parallax compensation; PX625 is discontinued. **Verified.** photoethnography: 48 mm filter, 0.8 m minimum focus, f/1.7–f/16. **Verified (secondary).** The meter needle's behaviour in manual mode is described only as "gives current aperture". Whether it still meters in M is **unknown**. Check the G-III manual.

**Olympus 35 RC.** E. Zuiko 42 mm f/2.8, 5 elements in 4 groups; 43.5 mm filter; 0.9 m to ∞; double-image coupled rangefinder, 0.6x; B, 1/15–1/500; X; CdS, EV 7–18; ASA 25–800; PX625; shutter-priority auto plus manual; the pointer shows the f-stop "in all cases"; works without battery in manual; 109 × 70 × 50 mm; 410 g. Source: 35 RC manual. **Verified.** It is the best precedent for "manual, with the meter still visible".

**Olympus 35 SP.** G. Zuiko 42 mm f/1.7, 7 elements in 5 groups; 49 mm filter; 0.85 m to ∞; 0.7x finder with bright frame; Seiko shutter, auto 1/15–1/500, manual B and 1–1/500; CdS with average (20°) and spot (6°) readings; ASA 25–800; PX625; 120° stroke with 30° lead; self-resetting counter; 129 × 76 × 61 mm; 600 g. Source: 35 SP sales manual. **Verified.**

**Yashica Electro 35.** 45 mm f/1.7, 6 elements in 4 groups, 55 mm filter; 0.8 m minimum; stepless Copal electronic shutter, about 30 s–1/500; aperture priority; CdS above the lens, not TTL; 5.6 V PX32; measured 152 × 92 × 76 mm including protrusions; 728 g as measured. Sources: Ken Rockwell; Camerapedia. **Verified.** It is a counter-example: the shutter needs the battery, and the body is large. Model 03 should not follow it.

**Leica M6: aesthetic reference only.** Original M6 (1984–1998): 138 × 77 × 33.5 mm, 585 g, magnesium top and bottom plates (Wikipedia). 2022 M6: brass top cover, 0.72x, "Focal plane shutter with rubber liner, mechanically controlled", 1 s–1/1000, sync 1/50, TTL meter on two SR44 cells, 575 g (Leica tech data). **Verified.** Base 68.5 mm, EBL 49.3 mm (35mmc). **Verified (secondary).** Borrow the flat top plate, the engraved scales and the clean front. Do not borrow the price, the interchangeable mount or the TTL meter.

## Controls the 3D model must show

Axes match Model 02: +x toward the rewind end (photographer's left), −x toward the release end, +y up, +z toward the lens. Origin at the body centre on the lens axis, y 0 at the base; lens axis at x 0, y 30. Positions below are the hardware-engineer's planning estimates (`research/hardware/model-03.md`, target layout), in mm. They are design targets, not measurements.

**Top plate, from −x to +x** (centres given as x, z on the top deck)
1. **Shutter button, teal** (`accent/shutter`, the only teal part), threaded for a cable release, at (−50, +6), collar Ø12. Typical (model-02.md section 7).
2. **Advance lever**, pivot at (−44, −8), hub Ø14, arm about 22, 30° stand-off, tip pointing inward. Pulling it to the stand-off wakes the meter (decided Nov 29). Typical lever; switch assumed.
3. **Frame counter** window at (−33, −6), Ø7. Typical.
4. **Hot shoe** at (0, −2), about 18 × 18, over the lens axis and above the rangefinder beam. Typical.
5. **Rewind crank**, fold-out, at (+46, −0.5), knob Ø18, coaxial with the cassette. Verified as precedent (Canonet).
6. Engraved model name on the top plate front face, x −42 to −18, y 65. Assumed.

**Front**
- **Finder window** at x +33.5, y 65: opening 17 × 11 (x 25–42), frame 20 × 14. Decided Nov 29; size assumed.
- **Rangefinder window** at x −6.5, y 65: 10 × 10 frame (x −11.5 to −1.5), 40 mm toward −x from the finder (the base). Decided Nov 29; size assumed.
- The top-plate front shows only the rangefinder window, the wordmark and the finder window. There is no meter window on the top plate.
- **Meter cell** in the lens bezel, inside the 49 mm filter ring. Decided Nov 29. It reads through filters, so filter compensation is automatic; the copy may say so.
- **Lens barrel**, front to back: name ring with filter thread and meter cell; **focus ring** with a thumb tab and m/ft scale; **aperture ring** f/1.7–f/16; **shutter speed ring** B, 8–500 (engraved as reciprocal numbers); ISO window. Two rings at the same depth would confuse a 3D viewer, so give the speed ring a different knurl. Assumed.

**Back**
- Finder eyepiece at x +33.5, y 65, opening 9 × 7, coaxial with the finder window. Typical of rangefinders; position decided Nov 29.
- Hinged back door with Ink leatherette, conventional loading, no Quick Load (decided Nov 29), opened by a latch or by pulling the rewind knob. Latch style assumed.
- Film-reminder window over the cassette (+x side). Model-02.md item 18.

**Bottom**
- 1/4-20 tripod socket on the lens axis at (0, 0); rewind release button at (−26, −6), under the sprocket axis; SR44 battery cap (coin slot) at (+24, +6); battery-check button on top or back (assumed).

## Exploded view (10 parts, along z, front to back)

Simplified for a roughly 6-day three.js build. Each item is one mesh group. The top plate and bottom plate travel together with their own z slot, so the explosion stays on one axis.

1. **Front lens cell and name ring** (one cylinder plus a glass disc, with the small meter cell window in the bezel).
2. **Focus ring with tab** (knurled tube, engraved scale as a texture).
3. **Aperture and speed rings** (two thin tubes, one group).
4. **Leaf shutter** (Latent-made): five flat blade planes in a ring around the axis. Animate a rotate-open, not real cam geometry.
5. **Rear lens cell** (cylinder plus glass disc).
6. **Front leatherette panels and the lens mount plate** (flat panels with a hole).
7. **Top plate assembly**: metal shell with finder and rangefinder windows, plus the **teal shutter button**, lever, counter, shoe and crank. The rangefinder block sits underneath as a plain box with a 45° half-silvered plane.
8. **Chassis**: film gate (24 × 36 opening), cassette chamber at +x, take-up spool at −x, and the bottom plate.
9. **Film**: cassette cylinder plus a flat film strip across the gate.
10. **Back door with pressure plate** (flat plate plus leatherette shell).

What to leave out: the rangefinder cam and roller, helicoid threads, shutter springs, and the meter circuit board. A single flat "meter" plate behind the cell window is enough if Caitlin wants electronics shown.

## How it feels to use (from the references)

You set ISO once on the lens. Pulling the lever to its stand-off wakes the needle. You turn the focus tab until the bright patch merges, set a speed on the ring and turn the aperture ring until the needle centres. The Canonet's 127° stroke does not allow partial strokes (Canon Camera Museum), so one long thumb swing per frame is the rhythm. A leaf shutter is quiet, a soft click rather than an SLR's slap (typical). Model 03 should feel lighter and quieter than Model 04.

## Open questions and assumptions

**Closed Nov 29** (Caitlin delegated these to the recommendation; hardware fixes accepted)
- Step-up story: rangefinder focus plus manual exposure together are 03's step up. Closed.
- Slowest speed: 1/8 plus B. Closed.
- Film speed: ISO 25–800. Closed Nov 29 (first set at 1600, then capped at 800; calc note in the spec table).
- Filter: 49 mm, shared with Model 04. Closed.
- Quick Load: left out, a deliberate deviation from the Canonet. Closed; needs a Project Record entry.
- Body width and base: pass at 124 mm with the finder at x +33.5 and the rangefinder window at x −6.5 (hardware estimate). Closed.
- Meter cell position and switch: lens bezel; wake on the lever stand-off. Closed.
- Finish: paint or powder coat, engraved after coating, Ink-filled. Closed.
- Shutter sourcing: no supplier; described as Latent-made, price labelled concept. Closed.

**Still open**
1. **Needle movement.** Catalogue moving-coil movements are about 32 × 74 mm; a camera-sized one (about 10 × 15 mm) would be custom (hardware, assumed). Needle size and current are unknown.
2. **Ring stack.** Speed ring and aperture ring on the barrel must not move the helicoid. Not yet confirmed at a 40 mm f/1.7 diameter (hardware).
3. **Engraving through the coat.** Whether 1–2 mm text stays crisp through a 50 µm+ coat needs a sample plate from a finisher.
4. Iris blade count, focus throw and finder coverage remain assumed (see the spec table for how to check each).
5. Whether the Canonet meter still reads in manual mode is unknown. Check the G-III manual.

## Sources
- Canon Camera Museum, Canonet G-III 17: https://global.canon/en/c-museum/product/film84.html
- Wikipedia, Canonet G-III QL17: https://en.wikipedia.org/wiki/Canonet_G-III_QL17
- photoethnography, Canonet G-III QL17: https://photoethnography.com/ClassicCameras/CanonCanonetGIIIQL17.html
- Olympus 35 RC manual: https://www.cameramanuals.org/olympus_pdf/olympus_35rc.pdf
- Olympus 35 SP sales manual: https://mikeeckman.com/wp-content/uploads/2023/03/Olympus35SPSalesManual.pdf
- Ken Rockwell, Yashica Electro 35: https://kenrockwell.com/yashica/electro-35.htm
- Camerapedia, Yashica Electro 35: https://camerapedia.fandom.com/wiki/Yashica_Electro_35
- Leica M6 technical data (2022): https://leica-camera.com/sites/default/files/pm-14029-EN_Tech-Data_M6.pdf
- Wikipedia, Leica M6: https://en.wikipedia.org/wiki/Leica_M6
- 35mmc, effective base length: https://www.35mmc.com/24/01/2015/quick-guide-rangefinders-effective-base-length-ebl/
- Pentax K1000 manual (format line): https://www.pacificrimcamera.com/rl/00027/00027.pdf
- Lever and layout precedents: `research/cameras/model-02.md` section 7
- Hardware check, Model 03 (target positions, bounded test, Copal end of production, RoHS cadmium limit, anodising colours, battery calc): `research/hardware/model-03.md`
