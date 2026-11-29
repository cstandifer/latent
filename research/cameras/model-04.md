# Model 04: spec definition (manual mechanical 35 mm SLR)

Owner: film-camera-expert. Written Nov 26, 2026, on branch `claude/project-thread-6izxz7`. Updated Nov 29, 2026 with Caitlin's accepted hardware fixes from `research/hardware/model-04.md`.
Scope: a spec definition for a camera that has not been modelled yet. It is not an as-built check. It starts from the line-up Caitlin approved on Nov 25, 2026. Nothing was changed outside `research/cameras/`.

**Labels used**
- **Verified**: a cited source says so.
- **Typical**: true of most cameras of this type, but not checked against a primary source in this pass.
- **Assumed**: Latent's own choice, or a guess, with no real-camera backing.
- **Calc**: my own arithmetic from verified inputs. The formula is shown so it can be checked.

## Purpose and buyer

Model 04 is the flagship: a fully manual, all-mechanical SLR in the Pentax K1000 and Olympus OM-1N lineage. It is for film photographers who want a camera they can repair, that fires with a dead battery, and that looks as good on a shelf as in the hand. It is the camera you learn exposure on and keep for decades.

The control it adds over Model 03 is the **lens release**: an interchangeable bayonet mount. Focusing moves from a rangefinder patch to the ground-glass screen, and the meter moves behind the lens (TTL).

**This is a deliberate fiction, and the site should own it.** As far as I could find, no major maker produces a new 35 mm SLR today. Canon ended sales of its last film SLR, the EOS-1V, in 2018 (Engadget). Nikon discontinued the F6 by December 2020 (Digital Camera World). The Cosina-made Nikon FM10 was marked discontinued across Nikon sites by mid-2022 (Wikipedia). **Verified.** This search was not exhaustive. A B&H listing titled "Pentax K1000 with 50mm f/2" (product 1810367-REG) appeared in search results but would not load, so whether it is new stock is **unknown**. Check it before any copy says "the only new SLR".

Approved by Caitlin, Nov 25, 2026: $499; 50 mm f/1.8 kit lens on a bayonet mount; split-image and microprism screen; TTL match-needle meter; cloth focal-plane shutter B and 1–1/1000 that works without a battery; Ink with Stone trim.

Decided Nov 29, 2026 (hardware fixes accepted by Caitlin): Latent bayonet flange 46.0 mm; body 50 mm deep to the mount face; kit lens rear group within 7 mm behind the flange; meter wake switch on the lever stand-off is required; SR44 battery, LR44 accepted; shutter and $499 price labelled concept; CdS ruled out, silicon cells kept; Stone trim painted, or bead-blasted clear-anodised aluminium if a colour check passes. Values stay **assumed** where no source backs them.

## Spec table

| Item | Model 04 value | Label | Basis |
|---|---|---|---|
| Format | 35 mm film, 24 × 36 mm | verified | K1000 manual |
| Mount | Latent bayonet (fictional), three-lug, lens release button on the body front; **flange focal distance 46.0 mm** | assumed; flange decided Nov 29 | K1000: "Pentax bayonet mount" (verified). 46.0 mm is the OM value (OM-1 manual "flange back 46 mm", verified, via `research/hardware/model-04.md`); K-mount is 45.46 mm (Wikipedia, verified there). The hardware bounded test passes the mirror swing at 46.0 (estimate). |
| Kit lens | Latent 50 mm f/1.8, 6 elements in 5 groups, multicoated; rear group within **7 mm** behind the flange (inside about 12 mm radius of the axis) | 6/5 verified (OM 50 mm f/1.8 F. Zuiko); "multicoated" assumed; 7 mm limit decided Nov 29 (hardware calc) | M-1 brochure; `research/hardware/model-04.md` bounded test. The real rear protrusion of a 50/1.8 is unmeasured; one caliper check on an OM or K 50 mm would settle it. |
| Filter thread | 49 mm | verified (K1000 50 mm f/2 and OM 50 mm f/1.8 both 49 mm) | K1000 manual; M-1 brochure |
| Aperture | f/1.8–f/22, half-stop clicks, auto diaphragm (stops down at release) | f/22 and clicks assumed; auto diaphragm verified (K1000: "fully-automatic diaphragm") | K1000 manual |
| Focus | 0.45 m to ∞, helicoid ring with rubber or knurled metal grip, m/ft scale and depth-of-field marks | 0.45 m verified (K1000 and OM: "45cm") | K1000 manual; M-1 brochure |
| Finder | Fixed pentaprism, eye-level; **0.88x** with 50 mm at ∞; about 93% coverage; dioptre −1.0 | 0.88x verified (K1000); 93% assumed within the verified range (FM2 93%, OM-1 97%) | K1000 manual; York U FM2 page; OM-1 manual |
| Screen | Fixed: split-image centre, microprism collar, Fresnel field | type verified (FM2 standard K2 "split-image microprism"; K1000 SE split-image, Ken Rockwell) | York U; Ken Rockwell |
| Mirror | Instant return, damped | verified (K1000) | K1000 manual |
| Shutter | Latent-designed horizontal cloth (rubberized silk) focal-plane, mechanical. B, 1, 1/2, 1/4, 1/8, 1/15, 1/30, 1/60, 1/125, 1/250, 1/500, 1/1000. Labelled **concept** on the site | type and range verified as precedent (K1000: "Rubberized silk focal plane shutter. Speeds: B, 1 to 1/1000"); concept label decided Nov 29 | K1000 manual. No supplier sells a mechanical cloth focal-plane shutter; the one current mechanical focal-plane shutter found is Leica's in-house unit (`research/hardware/model-04.md`). |
| Shutter without battery | Yes, at every speed and B. The battery runs only the meter | verified (K1000: "completely mechanical and needs no battery to run, except for … its light meter") | Ken Rockwell |
| Flash sync | X at 1/60 (marked on the dial), hot shoe | verified (K1000 1/60; OM-1 1/60) | K1000 manual; OM-1 manual |
| Meter type | TTL, centre-weighted average, full aperture, zero method (centre the needle) | verified (K1000: "average brightness of the ground glass at full aperture", "Zero-method") | K1000 manual |
| Meter cell | Two silicon photodiodes beside the eyepiece, with an op-amp driving the needle | **assumed**; silicon kept, decided Nov 29 | K1000 and OM-1 use CdS (verified); the FM2 uses two SPDs (verified). OM-1 cells sit "on either side of the eyepiece" (verified). CdS is ruled out under EU RoHS: Annex II caps cadmium at 0.01 % in homogeneous materials, and the only CdS photoresistor exemption (Annex III point 40) expired 31 Dec 2013 (verified, `research/hardware/model-04.md` [10][11]; cameras being in RoHS scope is assumed there). Hardware target: cells at (±10, y 72, z −20) inside the prism housing (estimate). |
| Meter range | EV 3–18 at ISO 100 with f/1.8 | assumed, matching K1000's EV 3–18 at f/2 (verified) | The camera can make EV log₂(1.8²/1) = 1.7 to log₂(22² × 1000) = 18.9 (calc). |
| Meter display | One needle on the right edge of the finder, between + and − marks | verified (K1000: needle on the right; centre by turning the aperture ring) | K1000 manual text |
| Meter switch | **Required.** Meter wakes when the advance lever is pulled to its stand-off | assumed; required, decided Nov 29 | The K1000 has no switch and stays on until the lens cap is fitted (verified). The OM-1 has a top switch (verified). A silicon meter's op-amp draws current whatever the light, so capping the lens saves nothing: always on, it drains an SR44 in about 260 days; with the wake switch, about 2,100 h of metering (hardware calc, `research/hardware/model-04.md`). The lever wake-up is typical of the FM2 pattern but not text-verified here. This is a deliberate deviation from the K1000. |
| Film speed | ISO 25–3200, set by lifting the outer ring of the speed dial | mechanism verified (K1000: lift the outer ring); range assumed (K1000 20–3200, OM 25–1600, FM2 12–6400, all verified) | K1000 manual; M-1 brochure; York U |
| Battery | One **SR44** silver-oxide (1.55 V); LR44 accepted; coin-slot cap on the bottom | precedent verified (K1000: one 1.5 V LR44 or silver oxide); SR44 first decided Nov 29 | K1000 manual; SR44 Ø11.6 × 5.40 mm, 1.55 V, 160 mAh (Seiko datasheet, via `research/hardware/model-04.md`). Flatter discharge of silver oxide is typical, not verified. |
| Advance | Top lever, single stroke **135°**, 30° stand-off, ratchet for short strokes | assumed, inside the verified range (K1000 160°/10°; OM-1 150°/30°; FM2 135°/30°) | K1000 manual; OM-1 manual; York U |
| Counter | Counts up, resets when the back opens | verified (K1000: "Automatic reset") | K1000 manual |
| Rewind | Fold-out crank, top plate at +x; release button on the bottom | verified (K1000: crank; black rewind button on the bottom) | K1000 manual |
| Self-timer | None | verified as precedent (K1000 has none) | K1000 manual text |
| Shoe | Hot shoe on the prism, X contact; no PC socket | hot shoe verified (K1000); placement typical | K1000 manual |
| Tripod socket | 1/4-20, steel insert, on the lens axis | typical | |
| Body size | **138 W × 88 H × 50 D mm** body, **50 mm deep to the mount face**; about 85 mm deep with the 50 mm lens; lens axis x 0, y 32 | assumed; "to the mount face" decided Nov 29 (same convention as the OM-1, verified) | K1000 143 × 91.4 W×H, 83 mm deep with lens (manual), body 1.9 in deep (Ken Rockwell); OM-1N 136 × 83 × 50 (manual); FM2 142.5 × 90 × 60 (York U). All verified. |
| Weight | About 560 g body; about 720 g with lens | assumed | K1000 610 g body, 755 g with lens; OM-1N 510 g body; FM2 540 g. All verified. |
| Materials | Metal chassis; brass or aluminium top and bottom plates; engraved, Ink-filled scales; leatherette covering; metal lens barrel. Ink body painted or powder coated (or black anodised on aluminium parts). **Stone trim painted, or bead-blasted clear-anodised aluminium if a colour check against the Stone token passes**, engraved and Ink-filled | assumed (brand brief); Stone finish decided Nov 29 | Ken Rockwell: the all-metal Japanese K1000s "are the nicest" and later versions use more plastic (verified). Grey is within the integral-anodise range (verified, `research/hardware/model-03.md` [14]); dial skirts and knurls wear through paint, and clear anodise reading as light grey is assumed (`research/hardware/model-04.md`). |
| Colors | Ink body and covering, Stone trim (lens bezels, dial skirts, rewind crank); shutter button `accent/shutter` #17807B | approved (Caitlin) | |
| Price | $499, labelled **concept pricing** on the site | approved (Caitlin); concept label decided Nov 29 | No reference price checked. A new-built mechanical cloth-shutter SLR at $499 is fiction (hardware, assumed, not costed). |

## Reference cameras

**Pentax K1000 (1976–1997): primary reference.** From the K1000 manual (Pacific Rim Camera PDF 00027): Pentax bayonet; SMC Pentax-A 50 mm f/2, 49 mm filter, 45 cm close focus; rubberized silk focal-plane shutter B, 1–1/1000; X hot shoe, sync 1/60; pentaprism, cross-microprism or split-image screen, 0.88x, dioptre −1.0; instant-return mirror; CdS averaging at full aperture, zero method, ASA 20–3200, EV 3–18 at ASA 100; one 1.5 V LR44; 160° throw and 10° play; automatic counter reset; rapid-rewind crank; 143 × 91.4 mm, 83 mm deep with lens; 610 g body, 755 g with lens. **Verified.** Ken Rockwell: two CdS cells; fully mechanical, battery only for the meter; 1976–1997; plastic content rose in later Hong Kong and China builds. **Verified.** Manual text: no meter switch (cap the lens), speed dial carries the ISO ring, needle on the right of the finder, black rewind button on the bottom, no self-timer. **Verified.**

**Olympus OM-1 / OM-1N.** OM-1 manual: focal-plane shutter with ring-mounted control around the lens mount, 1–1/1000 and B; X sync 1/60; 0.92x finder, 97% coverage, interchangeable screens; two CdS cells either side of the eyepiece, EV 2–17, ASA 25–1600; 1.35 V PX625; 150° winding angle with 30° pre-advance; meter switch on top; ASA dial around the release; 136 × 83 × 50 mm; 510 g body. **Verified.** M-1 brochure: 50 mm f/1.8 F. Zuiko, 6 elements in 5 groups, 49 mm filter, 45 cm. **Verified.** Wikipedia: OM-1N released 1979 with a redesigned advance lever and a flash-ready LED in the finder; 510 g. **Verified.** Curtain material is not stated in the sources read (cloth is typical, not verified here). The OM's speed ring around the mount is the one feature Model 04 should **not** copy: a top dial is easier to read in a 3D render and matches the K1000.

**Nikon FM2 (1982).** York University FM2 specification page: vertical metal focal-plane shutter with aluminium alloy curtains, 1/4000–1 s and B; sync "up to 1/250"; 0.86x, 93% coverage; K2 split-image microprism screen; centre-weighted 60/40 TTL with two SPDs, EV 1–18; ISO 12–6400; three-LED +, o, − display; two SR44 or one CR-1/3N; 135° stroke with 30° stand-off; 142.5 × 90 × 60 mm; 540 g. **Verified (secondary).** The 1/250 sync is probably the later FM2N figure. The original FM2's sync was not checked in this pass. The FM2 is a reference for the lever, screen and build, **not** for the shutter. Its metal vertical shutter is the reason it reaches 1/4000 and 1/250 sync. Caitlin's cloth horizontal shutter means 1/1000 and 1/60, which is consistent with the K1000.

## Controls the 3D model must show

Axes match Models 02 and 03: +x toward the rewind end (photographer's left), −x toward the release end, +y up, +z toward the lens.

**Top plate, from −x to +x**
1. **Advance lever** at the −x end, 30° stand-off, tip pointing inward behind the prism. Typical.
2. **Shutter button, teal** (`accent/shutter`, the only teal part), in the centre of the lever hub, threaded for a cable release. Typical of the K1000 and FM2 from photographs (model-01.md section 2). Not text-verified.
3. **Frame counter** window on the lever hub. Typical.
4. **Shutter speed dial** between the lever and the prism: engraved B, 1, 2, 4, 8, 15, 30, 60 (marked as X), 125, 250, 500, 1000, with the lift-up ISO ring and its window. Verified (K1000 dial carries ISO).
5. **Prism housing** in the centre with the engraved wordmark on its front face and the **hot shoe** on top. Typical.
6. **Rewind crank** at the +x end, fold-out, over the cassette; pulling it up opens the back. Typical (OM-1 manual describes the pull-up knob opening the back).

**Front**
- Bayonet mount with a Stone bezel ring and a red or engraved alignment dot. Assumed.
- **Lens release button** beside the mount at the −x side, low. Typical position for SLRs, not verified here.
- **Lens**, front to back: name ring with 49 mm filter thread; **focus ring** with m/ft scale; depth-of-field scale; **aperture ring** f/1.8–f/22. Verified as a layout on the K1000 (aperture ring on the lens).
- Optional stop-down or depth-of-field preview lever: not specified for the K1000 in sources read (unknown). Leave it out.

**Back**
- Eyepiece behind the prism, rectangular, with a rubber surround. Typical.
- Hinged back door with Ink leatherette and a film-reminder slot (+x side). Assumed.

**Bottom**
- 1/4-20 tripod socket on the lens axis; rewind release button toward −x (verified K1000 bottom button; side typical); battery cap (coin slot) toward +x. Assumed.

**In the finder** (only if the site shows a finder view): split-image circle, microprism collar, Fresnel field, needle on the right edge between + and −. Verified as display type (K1000).

## Exploded view (12 parts, along z, front to back)

Simplified for a roughly 6-day three.js build. One mesh group per item. The finder stack (screen, prism, top plate) travels as one group, so the explosion stays on one axis.

1. **Front lens group and name ring** (cylinder plus a glass disc).
2. **Focus ring** (knurled tube, scale as a texture).
3. **Aperture ring and rear lens group** (tube plus glass disc).
4. **Lens bayonet** (flat ring with three lugs).
5. **Body mount ring and front covering** (Stone ring plus flat leatherette panels, lens release button attached).
6. **Mirror** (one flat plane at 45°, hinged at its top edge for a flip-up animation).
7. **Finder stack**: focusing screen as a flat plane with the split circle as a texture, the pentaprism simplified to a five-sided wedge (or a triangular prism with a mirror-material roof), and the **top plate** with the teal shutter button, lever, speed dial, shoe and crank.
8. **Shutter curtains**: two flat planes, first and second curtain, sliding along x across the gate. Show both at the gate in the static explosion; animate the slit for the "fire" moment.
9. **Chassis with film gate** (24 × 36 opening), cassette chamber at +x, take-up spool at −x, and the bottom plate with socket and battery cap.
10. **Film** (cassette cylinder plus a flat strip across the gate).
11. **Pressure plate** (flat plate).
12. **Back door** (leatherette shell).

What to leave out: the mirror box linkages, the shutter drums and springs, the meter circuit and galvanometer, the diaphragm coupling lever, and the helicoid threads.

## How it feels to use (from the references)

You pull the lever out to its stand-off, look through the prism, and focus until the split image lines up. You pick a speed on the top dial, then turn the aperture ring until the needle sits centred. The K1000 offers exactly that and nothing else (manual: no switch, no timer). Pressing the release gives the mirror slap and the cloth shutter's two-part clack, louder and longer than Model 03's leaf click (typical). The 135° lever is shorter than the K1000's 160° (verified), so the wind feels quicker, closer to an FM2.

## Open questions and assumptions

**Closed Nov 29** (hardware fixes accepted by Caitlin)
- Meter wake-up: required on the lever stand-off; the K1000 always-on option is dropped. Closed.
- Shutter sourcing: no supplier; Latent-designed shutter and $499 labelled concept. Closed.
- Meter cell: silicon with an op-amp on one SR44; CdS ruled out under EU RoHS. Closed.
- Flange and mirror clearance: 46.0 mm flange passes, with the kit lens rear group within 7 mm of the flange (hardware estimate). Closed.
- Body size: keep 138 × 88 × 50, 50 mm to the mount face (hardware estimate; −x width is a marginal pass on assumed sizes, passed on OM-1 precedent). Closed.
- Battery: SR44, LR44 accepted. Closed.
- Stone trim finish: painted, or clear-anodised aluminium if a colour check passes. Closed as a rule; the colour check itself is still open (below).

**Still open**
1. Copy about the fiction: suggested line, "No one makes a camera like this anymore. We made one anyway." The claim behind it is verified for Canon, Nikon and the FM10. The unloaded B&H K1000 listing should be checked before launch (Caitlin).
2. ISO 25–3200 versus the K1000's 20–3200. A cosmetic choice; 25 is easier to engrave next to 50 (Caitlin).
3. Whether the finder view appears on the site at all. If it does, it should show the needle, not LEDs (Caitlin).
4. Stone clear-anodise colour check against the Stone token (needs a sample).
5. The real rear protrusion of a 50/1.8 behind its flange, and the mirror length (most sensitive input: a 37 mm mirror leaves only 4 mm). One bench measurement with an OM or K 50 mm lens; Caitlin decides whether to fund it before the Model 04 build.
6. Needle movement size and current (custom part, shared with Model 03).

## Sources
- Pentax K1000 manual (Pacific Rim Camera 00027): https://www.pacificrimcamera.com/rl/00027/00027.pdf
- Pentax K1000 manual text: https://manualmachine.com/pentax/k1000/9265130-user-manual
- Ken Rockwell, Pentax K1000: https://kenrockwell.com/pentax/k1000.htm
- Olympus OM-1 operating instructions: https://manualmachine.com/olympus/om1/2062917-operating-instructions
- Olympus M-1 brochure: https://www.alanwood.net/olympus/m-1-brochure-10.pdf
- Wikipedia, Olympus OM-1: https://en.wikipedia.org/wiki/Olympus_OM-1
- York University, Nikon FM2 specifications: https://www.eecs.yorku.ca/~oz/nikon/bodylens/FM2.htm
- Engadget, Canon ends EOS-1V sales (2018): https://engadget.com/2018/05/31/canon-kills-eos-1v-its-last-film-camera
- Digital Camera World, Nikon F6 discontinued: https://www.digitalcameraworld.com/uk/news/nikons-last-ever-film-camera-is-dead
- Wikipedia, Nikon FM10: https://en.wikipedia.org/wiki/Nikon_FM10
- B&H listing (not loadable, status unknown): https://www.bhphotovideo.com/c/product/1810367-REG/pentax_clk1k_k1000_with_50mm_f_2.html
- Layout precedents: `research/cameras/model-01.md` section 2, `research/cameras/model-02.md` section 7
- Hardware check, Model 04 (flange and mirror bounded test, OM-1 flange back, RoHS cadmium limit, battery calc, Stone finish options): `research/hardware/model-04.md`
- Hardware check, Model 03 (anodising colour limits): `research/hardware/model-03.md`
