# Model 03: spec definition (fixed-lens 35 mm rangefinder)

Owner: film-camera-expert. Written Nov 26, 2026, on branch `claude/project-thread-6izxz7`.
Scope: a spec definition for a camera that has not been modelled yet. It is not an as-built check. It starts from the line-up Caitlin approved on Nov 25, 2026. Nothing was changed outside `research/cameras/`.

**Labels used**
- **Verified**: a cited source says so.
- **Typical**: true of most cameras of this type, but not checked against a primary source in this pass.
- **Assumed**: Latent's own choice, or a guess, with no real-camera backing.
- **Calc**: my own arithmetic from verified inputs. The formula is shown so it can be checked.

## Purpose and buyer

Model 03 is the first Latent you focus yourself and expose yourself. It is for people who already shoot film, care how a camera looks and works, and want a quiet, compact rangefinder rather than an SLR. The Canonet QL17 G-III and the Olympus 35 RC are the cameras this buyer already knows or wants. The Leica M is the look they admire.

The control it adds over Model 02 is the **shutter speed ring**. Model 02 has an aperture ring with A and zone focus. Model 03 replaces the zones with a coupled rangefinder and adds the speed ring, so the photographer sets both sides of the exposure against a meter needle in the finder. (Whether "rangefinder focus" counts as a second new control is a copy question for Caitlin. See open questions.)

Approved by Caitlin, Nov 25, 2026: $299; 40 mm f/1.7; coupled rangefinder; fully manual exposure with a battery meter in the finder; leaf shutter B and 1/8–1/500; Paper or Stone body with Ink covering.

## Spec table

| Item | Model 03 value | Label | Basis |
|---|---|---|---|
| Format | 35 mm film, 24 × 36 mm, 24 or 36 exposures | verified | Standard 135. Pentax K1000 manual: "35mm film. 24mm x 36mm." |
| Lens | 40 mm f/1.7, 6 elements in 4 groups, multicoated | 40/1.7 and 6/4 verified (Canonet G-III); "multicoated" assumed | Canon Camera Museum; Wikipedia |
| Filter thread | 49 mm | assumed | The Canonet uses 48 mm (photoethnography), an odd size. 49 mm matches the 35 SP (verified, sales manual) and Model 04, so one filter set fits both cameras. |
| Aperture | f/1.7–f/16, half-stop clicks, engraved ring on the lens | f/1.7–f/16 verified (Canonet); clicks assumed | photoethnography: "f/1.7 ~ f/16 manual" |
| Iris | 5 blades | assumed | Blade count for the Canonet is unknown. Check a Copal service manual. |
| Focus | 0.8 m to ∞, helicoid with a thumb tab, scale engraved in m and ft | 0.8 m verified (Canonet; Electro 35 also 0.8 m, Ken Rockwell); tab typical | photoethnography; Ken Rockwell |
| Focus throw | About 90°, ∞ to 0.8 m | assumed | Reference throws are unknown. Measure a Canonet. |
| Rangefinder | Coupled, superimposed bright patch, combined with the finder | verified as a type (Canonet; 35 RC "double image coupled rangefinder") | Wikipedia Canonet; 35 RC manual |
| Rangefinder base | 40 mm between finder and rangefinder windows | **assumed** | The Canonet and 35 RC base lengths were not found. Leica M: 68.5 mm (35mmc) on a 138 mm body. |
| Effective base | 0.6 × 40 = **24 mm** | calc | EBL = base × magnification (35mmc). Rough adequacy check: scaling from a Leica M (EBL 49.3 mm, which is commonly used with 50 mm f/1.0) by f²/N gives 49.3 × (40²/1.7)/(50²/1.0) ≈ 18.6 mm needed. 24 mm passes, but the scaling rule is a heuristic (assumed). |
| Finder | 0.6x bright-line frame with automatic parallax correction | 0.6x verified (Canonet, 35 RC); parallax correction verified (Canonet) | Canon Camera Museum; 35 RC manual |
| Finder coverage | About 85% at 3 m | assumed | Not found for any reference. Typical of bright-line finders that frames show a little less than the negative. |
| Shutter | Leaf (between-lens), mechanical. B, 1/8, 1/15, 1/30, 1/60, 1/125, 1/250, 1/500 | type verified (Canonet: Copal leaf); range assumed (Caitlin's call) | The Canonet goes to 1/4 (Canon Camera Museum). 35 RC: B, 1/15–1/500 (manual). |
| Shutter without battery | Yes, at every speed | verified as precedent (35 RC: "In manual, 35RC can be used without battery") | 35 RC manual |
| Flash sync | X at all speeds, hot shoe | X verified (Canonet, 35 RC); all speeds typical of leaf shutters | Canon Camera Museum; 35 RC manual |
| Exposure | Full manual. Needle in the finder shows the meter's reading against the set aperture | assumed (approved). Precedent: the 35 RC pointer shows the f-stop "in all cases, automatic, manual or flash" (verified) | 35 RC manual |
| Meter cell | Silicon photodiode behind a window above the lens, about 30° acceptance | **assumed** | The Canonet uses CdS (Canon Camera Museum); Electro 35, CdS above the lens (Ken Rockwell). A silicon cell responds faster and has no CdS memory effect (typical). Cadmium is a restricted substance in EU electronics (typical, not verified here); hand to hardware. |
| Meter range | EV 4–17 at ISO 100 | assumed; calc | The camera can only make EV log₂(1.7² × 8) = 4.5 to log₂(16² × 500) = 17.0 (calc), so the meter needs nothing outside that. Canonet: EV 3.5–17 (verified). |
| Meter display | Needle on the right edge of the finder, against an engraved f-number scale | assumed | The 35 RC shows f-stops (verified). A Canonet-like needle is typical. |
| Film speed | ISO 25–1600, set on a window in the lens barrel | range assumed; references 25–800 (Canonet, 35 RC, 35 SP verified) | Canon Camera Museum; 35 RC manual |
| Battery | One SR44 silver-oxide (1.55 V) in a coin-slot cap on the bottom, meter only, with a battery-check lamp | assumed | The Canonet used a 1.3 V PX625 mercury cell, now discontinued (Wikipedia). Designing for SR44 avoids that problem. The check lamp is verified on the Canonet. |
| Advance | Top lever, single stroke 130°, 30° stand-off | assumed, inside the verified range (Canonet 127°; 35 SP 120° with 30° lead; 35 RC 150°) | model-02.md section 7 |
| Counter | Counts up, self-resetting when the back opens, window by the lever hub | verified (Canonet, 35 SP) | Canon Camera Museum; 35 SP sales manual |
| Rewind | Fold-out crank on top; release button on the bottom | crank verified (Canonet: "camera-top crank"); bottom button typical | Canon Camera Museum |
| Loading | Hinged back, conventional loading (no Quick Load) | assumed | The Canonet's QL system is a real selling point. Leaving it out is a cost and part-count choice. |
| Shoe | Hot shoe, X contact, no PC socket | verified as precedent (Canonet hot shoe) | Canon Camera Museum |
| Tripod socket | 1/4-20, steel insert, on the lens axis | typical | Not checked on references. |
| Body size | **124 W × 76 H × 34 D mm** body; about 60 mm deep with lens | assumed | Canonet 120 × 75 × 60 with lens (verified); 35 RC 109 × 70 × 50 (verified); Leica M6 138 × 77 × 33.5 (Wikipedia). Model 02 is 117 × 67.8 × 33, so 03 is visibly a step up. |
| Weight | About 520 g with battery, no film | assumed | Between the 35 RC (410 g) and the Canonet (620 g), both verified. |
| Materials | Machined brass or aluminium top and bottom plates, painted; engraved and paint-filled scales; leatherette covering; metal lens barrel | assumed (brand brief). Brass top cover verified on the 2022 Leica M6 (Leica tech data). | |
| Colors | Paper or Stone metal plates, Ink leatherette; shutter button `accent/shutter` #17807B | approved (Caitlin) | |
| Price | $299 | approved (Caitlin) | No reference price checked. |

## Reference cameras

**Canon Canonet QL17 G-III (1972–1982): primary reference.** Canon Camera Museum: 40 mm f/1.7 (6 elements in 4 groups); Copal leaf shutter B and 1/4–1/500; 0.6x finder; CdS, EV 3.5–17 at ISO 100; ISO 25–800; one 1.3 V mercury cell with check lamp; 127° lever, no partial strokes; counter resets on opening; top crank; hot shoe; 120 × 75 × 60 mm; 620 g; marketed March 1972 at 29,000 yen. **Verified.** Wikipedia: shutter-priority auto and full manual; coupled rangefinder with parallax compensation; PX625 is discontinued. **Verified.** photoethnography: 48 mm filter, 0.8 m minimum focus, f/1.7–f/16. **Verified (secondary).** The meter needle's behaviour in manual mode is described only as "gives current aperture". Whether it still meters in M is **unknown**. Check the G-III manual.

**Olympus 35 RC.** E. Zuiko 42 mm f/2.8, 5 elements in 4 groups; 43.5 mm filter; 0.9 m to ∞; double-image coupled rangefinder, 0.6x; B, 1/15–1/500; X; CdS, EV 7–18; ASA 25–800; PX625; shutter-priority auto plus manual; the pointer shows the f-stop "in all cases"; works without battery in manual; 109 × 70 × 50 mm; 410 g. Source: 35 RC manual. **Verified.** It is the best precedent for "manual, with the meter still visible".

**Olympus 35 SP.** G. Zuiko 42 mm f/1.7, 7 elements in 5 groups; 49 mm filter; 0.85 m to ∞; 0.7x finder with bright frame; Seiko shutter, auto 1/15–1/500, manual B and 1–1/500; CdS with average (20°) and spot (6°) readings; ASA 25–800; PX625; 120° stroke with 30° lead; self-resetting counter; 129 × 76 × 61 mm; 600 g. Source: 35 SP sales manual. **Verified.**

**Yashica Electro 35.** 45 mm f/1.7, 6 elements in 4 groups, 55 mm filter; 0.8 m minimum; stepless Copal electronic shutter, about 30 s–1/500; aperture priority; CdS above the lens, not TTL; 5.6 V PX32; measured 152 × 92 × 76 mm including protrusions; 728 g as measured. Sources: Ken Rockwell; Camerapedia. **Verified.** It is a counter-example: the shutter needs the battery, and the body is large. Model 03 should not follow it.

**Leica M6: aesthetic reference only.** Original M6 (1984–1998): 138 × 77 × 33.5 mm, 585 g, magnesium top and bottom plates (Wikipedia). 2022 M6: brass top cover, 0.72x, "Focal plane shutter with rubber liner, mechanically controlled", 1 s–1/1000, sync 1/50, TTL meter on two SR44 cells, 575 g (Leica tech data). **Verified.** Base 68.5 mm, EBL 49.3 mm (35mmc). **Verified (secondary).** Borrow the flat top plate, the engraved scales and the clean front. Do not borrow the price, the interchangeable mount or the TTL meter.

## Controls the 3D model must show

Axes match Model 02: +x toward the rewind end (photographer's left), −x toward the release end, +y up, +z toward the lens. Exact coordinates are for the 3d-designer after the hardware-engineer checks packaging.

**Top plate, from −x to +x**
1. **Shutter button, teal** (`accent/shutter`, the only teal part), threaded for a cable release, near the −x end and toward the front. Typical (model-02.md section 7).
2. **Advance lever**, pivot behind the button near the back edge, 30° stand-off, tip pointing inward. Typical.
3. **Frame counter** window beside the lever hub. Typical.
4. **Hot shoe**, centred over the lens axis or slightly toward +x. Typical.
5. **Rewind crank**, fold-out, at the +x end over the cassette. Verified as precedent (Canonet).
6. Engraved model name on the top plate front edge. Assumed.

**Front**
- **Finder window** at the +x end of the top plate front, about 17 × 11 mm. Size assumed.
- **Rangefinder window**, small and square, 40 mm toward −x from the finder window (the base). Assumed.
- **Meter cell window** above the lens on the top-plate front, or in the lens bezel. Assumed. A separate cell does not see through filters (model-02.md item 5), so the copy must not claim filter compensation.
- **Lens barrel**, front to back: name ring with filter thread; **focus ring** with a thumb tab and m/ft scale; **aperture ring** f/1.7–f/16; **shutter speed ring** B, 8–500 (engraved as reciprocal numbers); ISO window. Two rings at the same depth would confuse a 3D viewer, so give the speed ring a different knurl. Assumed.

**Back**
- Finder eyepiece at the +x end, aligned with the finder window. Typical of rangefinders.
- Hinged back door with Ink leatherette, opened by a latch or by pulling the rewind knob. Latch style assumed.
- Film-reminder window over the cassette (+x side). Model-02.md item 18.

**Bottom**
- 1/4-20 tripod socket on the lens axis; rewind release button at the −x end (take-up/sprocket side); battery cap (coin slot) toward +x; battery-check button on top or back (assumed).

## Exploded view (10 parts, along z, front to back)

Simplified for a roughly 6-day three.js build. Each item is one mesh group. The top plate and bottom plate travel together with their own z slot, so the explosion stays on one axis.

1. **Front lens cell and name ring** (one cylinder plus a glass disc).
2. **Focus ring with tab** (knurled tube, engraved scale as a texture).
3. **Aperture and speed rings** (two thin tubes, one group).
4. **Leaf shutter**: five flat blade planes in a ring around the axis. Animate a rotate-open, not real cam geometry.
5. **Rear lens cell** (cylinder plus glass disc).
6. **Front leatherette panels and the lens mount plate** (flat panels with a hole).
7. **Top plate assembly**: metal shell with finder, rangefinder and cell windows, plus the **teal shutter button**, lever, counter, shoe and crank. The rangefinder block sits underneath as a plain box with a 45° half-silvered plane.
8. **Chassis**: film gate (24 × 36 opening), cassette chamber at +x, take-up spool at −x, and the bottom plate.
9. **Film**: cassette cylinder plus a flat film strip across the gate.
10. **Back door with pressure plate** (flat plate plus leatherette shell).

What to leave out: the rangefinder cam and roller, helicoid threads, shutter springs, and the meter circuit board. A single flat "meter" plate behind the cell window is enough if Caitlin wants electronics shown.

## How it feels to use (from the references)

You set ISO once on the lens. You turn the focus tab until the bright patch merges, set a speed on the ring and turn the aperture ring until the needle centres. The Canonet's 127° stroke does not allow partial strokes (Canon Camera Museum), so one long thumb swing per frame is the rhythm. A leaf shutter is quiet, a soft click rather than an SLR's slap (typical). Model 03 should feel lighter and quieter than Model 04.

## Open questions and assumptions

**For Caitlin**
1. The "one added control" story: Model 03 adds the speed ring, but rangefinder focus also replaces zones. Is that one control or two for the copy?
2. 1/8 as the slowest speed is shorter than the Canonet's 1/4 and the 35 SP's 1 s. Keep it, or extend to 1 s for night work? Extending costs a slow-speed escapement (hardware question).
3. ISO 25–1600 goes past the references' 800. With ISO 1600 in sun the camera needs EV 19 at ISO 100 terms but tops out at 17 (calc), about 2 stops over. That is acceptable for negative film. Cap it at 800 to match the references, or keep 1600?
4. A 49 mm filter (shared with Model 04) or the Canonet's 48 mm?
5. Leaving out Quick Load is a deliberate deviation from the Canonet. Log it if you agree.

**For the hardware-engineer (blocking first)**
1. **Rangefinder base and body width.** Can a 40 mm base, the finder optics and a 0.6x frame fit a 124 mm top plate with the rewind crank at +x and the release at −x? This is the one assumption that sets the body size.
2. **Meter cell.** A silicon photodiode and a needle galvanometer (or a needle-style LED display) on one SR44. Is a moving-coil needle still buildable, and what does it cost against LEDs?
3. **Finish.** Paper (cream) and Stone on brass or aluminium need paint or powder coat. Anodizing cannot reliably make cream (typical, not verified). What finish keeps engraving crisp?
4. Leaf shutter sourcing: no new Copal leaf shutters are known to be in production (unknown; check). If none exist, the shutter is the largest cost and risk.
5. Shutter coupling: speed ring and aperture ring on the barrel must not move the helicoid. Confirm a standard ring stack works at a 40 mm f/1.7 diameter.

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
