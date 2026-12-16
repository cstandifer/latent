# Model 01: accuracy pass (half-frame point-and-shoot)

Owner: film-camera-expert. Written Nov 19, 2026, on branch `research/model-01-02-checks`.
Scope: an accuracy check of Model 01's specs and features as built. Nothing was changed outside `research/cameras/`.

> **Change note, Nov 30, 2026.** One correction only: this file described the shutter button inside the lever's pivot as the "K1000 / OM-1" layout. That is wrong. On the K1000 and OM-1 the release is a separate button (verified, `ergonomics-audit.md` 4.2). Corrected in section 2, row 15 of section 3, and section 6. Model 01 keeps its coaxial button; only the attribution changes. Project Record 4.4 carries the same claim and is Caitlin's to correct.

**Labels used**
- **Verified**: a cited source says so.
- **Typical**: true of most cameras of this type, but not checked against a primary source in this pass.
- **Assumed**: Latent's own choice, or a guess, with no real-camera backing.
- **Calc**: my own arithmetic from verified inputs. The formula is shown so it can be checked.

## 1. What Model 01 is, as built

These details come from `Assets/09 Source code/Latent cameras (master).html` and `Latent Project Record.md` sections 3.4, 4.3, 4.4 and 5.

| Item | As built | Where it is in the source |
|---|---|---|
| Kind | Half-frame point-and-shoot | caption, line 144 |
| Lens | 22 mm f/9.5, two elements, focus fixed from 1 m to infinity | `L('Front element'…)` line 660; ring text "LATENT 22mm 1:9.5" line 664 |
| Exposure | Fixed. **No shutter speed is stated anywhere.** | — |
| Flash | Built in, one AAA. A slide switch ("Slide right to charge"). A flash-ready light on the back. | lines 714, 724, 836 |
| Frames | "72 photos per roll" (caption). The door says "35mm film · 72 exposures". The counter "Counts up to 72". | lines 145, 851, 782 |
| Viewfinder | Upright (portrait) front window 8.6 × 11.6 mm, eyepiece 5.6 × 7.6 mm, directly above the lens axis (x = 2) | lines 672–690, 828–830 |
| Advance | Lever pivoting around the shutter button. 15 mm arm. The Wind on animation swings it 1.25 rad (about 72°). | lines 793, 804–807 |
| Rewind | Fold-flat crank in the base at x = 33 (cassette side). Rewind release in the base at x = 10, z = −8. | lines 882–941 |
| Battery | One AAA, "loaded upright through a coin-slot cap", at x = −13, z = 7 in the base. Cap ring Ø 13.5 mm. | lines 879–880, 939 |
| Tripod socket | **None in the current source.** Record 3.4 lists one. | grep for "ripod" finds only Model 02 |
| Body | 110 × 62 × 34 mm, plus about 4.4 mm of lens stack (so about 38.4 mm deep overall) | line 616; lens stack lines 653–667 |
| Price | $79 | line 146 |

## 2. Reference cameras

### Kodak Ektar H35 (Reto, 2022): the primary reference. Confirmed.
The modern Kodak Ektar H35 is the right reference for Model 01. It is a half-frame point-and-shoot with a 22 mm f/9.5 lens, fixed focus, a built-in flash and one AAA battery, so its headline spec matches Model 01 exactly. Its body is 110 (W) × 62 (H) × 39 (D) mm, and Model 01's W and H are identical. "Kodak Ektar" in the brief means this camera, not the vintage Kodak Ektar lenses.

| H35 fact | Source | Status |
|---|---|---|
| 22 mm, f/9.5, "2-Element Optical Grade Acrylic Lens" | Reto/Kodak store page; B&H ("2 Elements in 1 Groups") | verified |
| Shutter 1/100 s, single speed | Reto/Kodak store page; B&H; TechRadar | verified |
| Fixed focus, 1 m to ∞ | TechRadar ("1M – ∞"); Decaf Journal ("minimum focus distance is one meter") | verified (reviews). One Kodak-branded FAQ says "9 feet to infinity", which conflicts. |
| One AAA alkaline battery, for the flash | Reto/Kodak store page; B&H; Decaf Journal | verified |
| Flash turned on by a ring around the lens | Reto/Kodak store page ("adjusting the silver ring around the lens"); TechRadar | verified |
| Red flash-ready light on the back | TechRadar; Decaf Journal | verified |
| Advance by a thumb dial or wheel, not a lever | TechRadar ("dial"); manuals.plus manual text ("film advance wheel (located on the top)") | verified, from secondary sources |
| Rewind handle on the bottom; rewind button on the bottom | TechRadar ("a handle on the dial at the bottom"); Decaf Journal (button on the bottom); 135compact (H35N: rewind handle on the underside) | verified, from secondary sources |
| The viewfinder shows a vertical image when the camera is held horizontally | Decaf Journal | verified (review) |
| 36-exposure roll gives about 72; 24-exposure roll gives 48 | B&H ("approximately 72"); TechRadar | verified |
| 110 × 62 × 39 mm, 100–110 g | Reto/Kodak store page (110 g); B&H (100 g) | verified. The sources differ on weight. |
| Tripod socket | B&H lists "1/4"-20 Female". Kodak's H35N page presents "a tripod hole" as something the N model brings, which suggests the H35 may not have one. | **conflicting, so unknown**. Check a physical H35 or the Reto manual. |
| $49.99 | Reto/Kodak store page | verified (Nov 2026 page) |
| Battery door position | 135compact (H35N): on the edge. The manuals.plus text says both "side" and "rear". | unknown for the H35. The H35N's is on the edge. |

### Pentax K1000 and Olympus OM-1 (lever references; not a precedent for the button-in-hub layout, corrected Nov 30)
- **K1000**: "Ratchet-type rapid-wind lever. 160° throw and 10° play". Rewind button on the bottom. Counter resets automatically. Source: K1000 manual (Pacific Rim Camera PDF 00027); Ken Rockwell. **Verified.**
- **OM-1 (M-1)**: "Winding angle 150°", "Play angle 30°", single or multiple strokes. Source: Olympus M-1 brochure (alanwood.net). **Verified.** The OM-1N reworked the advance lever (Wikipedia). The OM-1N's stroke figure was not found in this pass, so it is **unknown**.
- Shutter button sitting inside the lever's pivot (the layout chosen in record 4.4): **not the K1000 or OM-1 layout. Corrected Nov 30.** This line used to call it typical of these cameras from photographs; that was wrong. The K1000, OM-1 and FM2 manuals list the shutter button and the film advance lever as separate controls, and the FM2 manual puts the index finger on one and the thumb on the other (**verified**, `ergonomics-audit.md` 4.2). A coaxial release is a real layout on other cameras: the Nikon F3, F100 and EM, credited to the Contax II/III (photrio thread, **secondary**); the Leica M also (typical, from photographs). On Model 01 it works because the button is mid-depth, large and in a fixed collar (`ergonomics-audit.md` section 1).

### Canon Demi (1963): a real half-frame with a top lever
- Half-frame, 24 × 18 mm. Top lever advance, given as "145 single or partial strokes with extra 20 stroke". The degree signs appear to be lost in the page, so read this as about 145° plus a 20° stand-off, and confirm. Source: Canon Camera Museum. **Verified (the degree units are my reading).**
- Olympus Pen F: double-stroke advance. Pen FT: single-stroke. Source: Wikipedia, Olympus Pen F. **Verified.** The stroke angles are **unknown**.

## 3. Item by item

| # | Spec or feature | Verdict | Label | Notes and sources |
|---|---|---|---|---|
| 1 | Half-frame on 35 mm film, portrait frames | Correct | verified | H35 sources above; Canon Demi gives 24 × 18 mm |
| 2 | 22 mm lens | Correct. About a 32 mm equivalent: the half-frame diagonal is 30 mm (√(18² + 24²)), the full-frame diagonal is 43.3 mm, so the factor is 1.44. | verified (H35), calc | |
| 3 | f/9.5 fixed aperture | Correct for this class | verified (H35) | The H35N moved to f/11 (f/8 with flash) (135compact). |
| 4 | Two elements | Correct | verified (H35: 2 elements in 1 group, acrylic) | The model draws a front and a rear element, which is consistent. |
| 5 | Fixed focus 1 m to ∞ | Plausible. It matches the H35's published claim, but it depends on a lenient sharpness standard. | verified (H35 reviews), calc | Hyperfocal distance H = f²/(N·c) + f. With c = 0.02 mm (a common half-frame figure, about diagonal/1500), H ≈ 2.57 m and the near limit is ≈ 1.3 m. With c = 0.03 mm (the full-frame standard), H ≈ 1.72 m and the near limit is ≈ 0.86 m. "1 m" therefore implies c ≈ 0.026 mm. That is fine for postcard prints and phone scans, and soft close up if enlarged. **No fix needed.** Keep the "1 m to infinity" wording, which matches Kodak's reviews. |
| 6 | Shutter speed | **Missing.** The model states no speed. | assumed (gap) | The H35 uses 1/100 s (verified). If copy ever needs one, use "1/100 s" and log it as borrowed from the H35. At f/9.5 and 1/100 s the camera sits at EV ≈ 13.1 (calc: log₂(9.5²/0.01)). That favours ISO 200–400 film. 135compact recommends "ISO 400 in general and ISO 200 on very sunny days" for the H35N. |
| 7 | "72 photos per roll" | **Imprecise.** True only for a 36-exposure roll. A 24-exposure roll gives 48. | verified (TechRadar, B&H) | Fix: say "up to 72 photos from a 36-exposure roll". |
| 8 | Film door text "35mm film · 72 exposures" | **Inaccurate** in the same way, and printed on the product itself | — | Fix: "35mm film · half frame", or "36 exp → 72". **3d-designer** (line 851). |
| 9 | Frame counter "Counts up to 72" | Plausible | typical | The H35's counter maximum is **unknown** (the manual text doesn't give it). Half-frame cameras often squeeze a few more than 72 frames. The face shows "24", which is fine as a mid-roll still. |
| 10 | Built-in flash on one AAA | Correct | verified (H35) | |
| 11 | Flash-ready light on the back | Correct | verified (H35: red light on the back) | |
| 12 | Flash slide switch under the flash ("Slide right to charge") | Plausible deviation. The H35 uses a ring around the lens. | typical | A deliberate, harmless deviation. The H35's ring is criticised as easy to leave on, which drains the battery (TechRadar), so a slide with a clear off position is arguably better. |
| 13 | AAA "loaded upright through a coin-slot cap" | **Questionable.** Coin-slot screw caps are typical for coin and lithium cells (LR44, CR2). For a 44.5 mm AAA, an end cap would work, but I found no film-camera precedent. The H35N's door is on the edge (135compact). | assumed | AAA (IEC LR03): Ø 10.50 mm max, 44.50 mm max height (Energizer EN92 datasheet). The 13.5 mm cap ring clears the diameter. Upright at x = −13, z = 7, the cell spans x −18.25 to −7.75 and y 0 to about 47. That puts it right beside the light path: an 18 × 24 gate centred on the lens (x = 2) has its edge at about x = −7, leaving about 0.75 mm with no wall (calc, and the gate position is assumed). **Hand to hardware-engineer** as the blocking packaging assumption before anyone defends this in a crit. |
| 14 | Upright viewfinder | Correct. The finder frame should be portrait when the camera is held level, because half-frame images are portrait. | verified (Decaf Journal on the H35) | The finder sits directly above the lens, so there is no sideways parallax, only vertical. That is good. A simple optical finder is typical (B&H: "Optical"). |
| 15 | Advance **lever** around the shutter button | A deliberate deviation from the H35 (thumbwheel), logged in record 4.4. Fine as design. **Corrected Nov 30:** record 4.4 and this row called it the "K1000 / OM-1 layout"; those cameras have a separate release. The coaxial precedent is the Nikon F3, F100 and EM. | verified (H35 uses a wheel; K1000, OM-1 and FM2 release separate from the lever, manuals via `ergonomics-audit.md` 4.2), secondary (F3, F100, EM coaxial, photrio), typical (levers on half-frame: Canon Demi, Pen FT) | No fix to the model. The wording in record 4.4 is Caitlin's to correct. |
| 16 | Lever stroke about 70° "because half-frame moves the film half as far" (record 4.4 step 3, step 6 of 4.8) | **The stated reason is wrong; the number is acceptable.** Stroke angle is set by the gear train and by ergonomics, not by how far the film moves. Real levers: K1000 160°, OM-1 150°, and the half-frame Canon Demi about 145°. A half-frame advance is half the film length (4 perforations instead of 8, which is typical), but a designer can gear that to any stroke. | verified (K1000, OM-1, Demi), typical (perforation count) | 70° is shorter than any reference I found. It isn't impossible, but it reads "toy" to anyone who has used a lever-wind camera. Two options. (a) Keep 70° and change the record's reasoning to "a short stroke chosen for a small camera". (b) Go to about 120–140°, closer to real levers. Either way, a 10–30° stand-off (K1000 10°, OM-1 30°) would help the thumb catch the lever. Today the lever parks flat with no stand-off. Owner: **3d-designer** (`OUT = REST + 1.25`, line 807) if Caitlin picks (b). Caitlin or the record owner for the wording in (a). |
| 17 | Rewind crank on the bottom | Correct for this class | verified (H35: handle on the bottom, per TechRadar and 135compact) | The Trip 35 and K1000 put the crank on top. Bottom placement is right for the H35 class. The crank sits at x = 33, which is the cassette side (opposite the advance). That is consistent. |
| 18 | Rewind animation: two turns | Demo only | — | Rewinding a real 36-exposure roll takes many more turns. That's fine for an animation. Don't claim "two turns" in copy. |
| 19 | Rewind release in the base | Correct that it exists, and the bottom is standard | verified (H35, K1000, Trip 35 all on the bottom) | Its position, x = 10, is on the **cassette side** of the gate. The release normally frees the sprocket and take-up drive, which sit on the take-up side (x < −7 here). That is atypical but could be done with a linkage. Low priority. If 3d-designer touches the base again, moving it to around x = −20 to −25 would read more correctly. |
| 20 | Tripod socket | **Inconsistent between the record and the source.** Record 3.4 lists one; the current source has none. | — | Whether the H35 has one is unknown (the sources conflict). Fix: either correct record 3.4 (Caitlin, using log-decision) or add a socket (3d-designer). A socket is optional for a fixed 1/100 s camera with no B mode. |
| 21 | Body 110 × 62 × 34 (+ lens about 38 mm) | Plausible. It is essentially the H35 footprint (110 × 62 × 39). | verified (H35 dims) | Worth knowing: Model 01 matches a competitor's dimensions almost to the millimetre. That's fine for a fictional brand, but don't publish dimensions as if they were measured. |
| 22 | Moulded ABS body, colour all the way through | Plausible | verified (H35 is ABS, per the manuals.plus text), typical | |
| 23 | Price $79 | Plausible, above the H35's $49.99 | verified (H35 price), assumed (Latent's) | A business call, not a camera fact. |
| 24 | Weight | Not stated | — | If copy needs it, it is unknown. The H35 is 100–110 g, but Model 01's weight can't be inferred without a build. |
| 25 | Lens size vs aperture | Cosmetic | calc | Entrance pupil = 22 / 9.5 ≈ 2.3 mm. The modelled front element is Ø 13.8 mm. Real f/9.5 point-and-shoots also show a small element behind a large bezel, so this reads fine. No fix. |

## 4. Fixes, ranked

| Rank | Problem | Smallest fix | Who |
|---|---|---|---|
| 1 | The AAA "upright through a coin-slot cap" may collide with the light path. There is no precedent for a coin cap on a AAA. | Run a bounded packaging check (battery vs gate, light box and shutter). If it fails, use an edge or side slide door like the H35N's. | **hardware-engineer**, then 3d-designer |
| 2 | "72 exposures" on the door and "72 photos per roll" in the caption | Door: "35mm film · half frame". Caption: "up to 72 photos from a 36-exposure roll". | 3d-designer (door text, line 851, and caption, line 145); **brand-ux-designer** for site and Figma copy |
| 3 | The record's lever-stroke reasoning is wrong, and 70° is shorter than any real reference | Keep the number with corrected reasoning, or lengthen to about 120–140° with a small stand-off | Caitlin decides; 3d-designer if the geometry changes |
| 4 | No shutter speed stated | If one is ever needed: "1/100 s" (assumption, borrowed from the H35). Recommend ISO 200–400 film in product copy. | brand-ux-designer (copy) |
| 5 | The record lists a tripod socket the model doesn't have | Correct record 3.4, or add a socket | Caitlin (record), or 3d-designer |
| 6 | Rewind release on the cassette side | Move it toward the take-up side next time the base is touched | 3d-designer (optional) |

What should *not* change: the 22 mm f/9.5 two-element lens, 1 m to infinity, AAA flash, the flash-ready light, the upright finder, and the bottom rewind crank. All of these match the H35.

## 5. How it feels to use (from the reference cameras)
- With the H35, you frame upright when holding the camera level, wind a stiff thumb dial, and turn the lens ring for flash. The red light on the back tells you the flash is ready. Reviewers call the dial stiff at times, the bottom rewind handle flimsy, and the viewfinder "small, but perfectly adequate" (TechRadar). They found the frame counter's numbers hard to read (Decaf Journal).
- Model 01 swaps the dial for a lever, and that is the bigger tactile promise. If the lever is shown, its stroke and stand-off are what K1000 and OM-1 users will judge it by.

## 6. Open unknowns and how to resolve them
- Whether the H35 has a tripod socket, and where its battery door is: check a physical unit or the Reto PDF manual (manualshive blocked automated access).
- The H35's frame counter range: same.
- ~~The K1000 and OM-1 shutter-in-lever layout~~ **Closed Nov 30:** there is no such layout on those cameras; their manuals list the release and the lever separately (verified, `ergonomics-audit.md` 4.2). Still unknown: where exactly each sits (the manuals give no positions), and whether the Leica M's release collar turns with its lever. Handle one, or read a repair manual.
- The Canon Demi lever units: confirm "145°" against a Demi manual.

## Sources
- Reto / Kodak store, Kodak Ektar H35: https://www.kodak.retopro.co/products/kodak-ektar-h35-half-frame-film-camera
- B&H, Kodak Ektar H35: https://www.bhphotovideo.com/c/product/1714484-REG/kodak_rk0101_ektar_h35_half_frame.html
- TechRadar, Kodak Ektar H35 review: https://techradar.com/cameras/compact-cameras/kodak-ektar-h35-review-style-over-substance
- Decaf Journal, Ektar H35 review: https://www.decafjournal.com/kodak-ektar-h35-half-frame-review/
- 135compact, Kodak Ektar H35N: https://135compact.com/135_half_kodak_ektar_h35n.htm
- Kodak, H35N product page: https://kodak.com/en/consumer/product/cameras/film/h35n-film-camera
- manuals.plus, Kodak half-frame camera page (FAQ with conflicting "9 feet" and f/9 claims): https://manuals.plus/?p=5132424
- manuals.plus, Ektar H35 manual text: https://manuals.plus/asin/B0B1J7SPTP
- Pentax K1000 manual (06681ENG): https://www.pacificrimcamera.com/rl/00027/00027.pdf
- Pentax K1000 manual text (rewind button on the bottom): https://manualmachine.com/pentax/k1000/9265130-user-manual
- Ken Rockwell, Pentax K1000: https://kenrockwell.com/pentax/k1000.htm
- Olympus M-1 (OM-1) brochure: https://www.alanwood.net/olympus/m-1-brochure-10.pdf
- Wikipedia, Olympus OM-1: https://en.wikipedia.org/wiki/Olympus_OM-1
- Canon Camera Museum, Canon Demi: https://global.canon/en/c-museum/product/film44.html
- Wikipedia, Olympus Pen F: https://en.wikipedia.org/wiki/Olympus_Pen_F
- Energizer EN92 (AAA) datasheet: https://assets.rs-online.com/v1698850122/Datasheets/986ebeff6fd09018d9db3bc53ec9ec3a.pdf
- Release and lever as separate controls on the K1000, OM-1 and FM2; coaxial examples (added Nov 30): `research/cameras/ergonomics-audit.md` section 4.2 and its sources

## 7. Lever rest and swing (added Nov 19, 2026, follow-up on branch `model/01-02-realism-fixes`)

**Question.** The model has a 140° stroke (`master.html` lines ~786–830). At rest the arm points out toward the camera's near end, angled slightly back. The stroke swings it forward around the end, so the tip finishes forward and inward near the front face. Is that how real lever-wind cameras move?

**Answer: no.** The stroke direction is reversed and the rest pose is mirrored. The model's current *rest* pose is roughly where a real lever *finishes* its stroke.

### What the sources say
| Camera | Source text | What it establishes | Label |
|---|---|---|---|
| Canon A-1 | "lightly push the film advance lever **away from the camera body** to its 30 stand-off position… Push it **all the way to the right** in a single, short 120 throw" (A-1 manual p. 22; the degree signs are lost in the page text) | At rest the lever lies against the body. The stand-off moves the tip away from the body (rearward, toward the thumb). The stroke then carries the tip to the photographer's right, toward the near end. | verified |
| Nikon FM2 | "pulled out to the standoff position… wind the lever **to the right** all the way until it stops… It automatically returns to the standoff position the moment you take your thumb off it" (FM2 manual p. 16) | Same motion: stand-off, then swing to the right, then spring back to stand-off | verified |
| Pentax P5 | "stand-off position for faster film advance… After completing a series of pictures, the lever should be **pushed in to the original position**" (P5 manual p. 13) | The home position is pushed in against the body. The stand-off is a few degrees out from it. | verified |
| Pentax K1000 | "160° throw and 10° play" (K1000 manual, Pacific Rim PDF 00027) | Stroke size, plus a 10° stand-off ("play") | verified |
| Olympus OM-1 (M-1) | "Winding angle 150°", "Play angle 30°" (M-1 brochure) | Stroke size, plus a 30° stand-off | verified |
| Canon Demi (half-frame) | Top lever, "145 single or partial strokes with extra 20 stroke" (Canon Camera Museum) | A half-frame lever uses a full-size stroke, with about 20° extra that is likely a stand-off or pre-travel. Units are read as degrees. | verified (unit reading is mine) |
| Olympus Pen F / FT | Double-stroke / single-stroke (Wikipedia) | It confirms the levers exist. No text found on rest pose or direction. | verified (existence only) |

Reasoning from those sources:
- "To the right", from the photographer's position behind the camera, is the model's **−x** (toward the near end, the grip and strap end).
- If the stroke ends pointing to the right, the rest pose must point the other way: **inward, toward the camera's middle**, lying along the top near the back edge.
- "Away from the body" for the stand-off means the tip moves **rearward**. So the swing passes through the rear (over the back edge, toward the thumb), not the front.
- This is consistent with the original design note at lines 786–788 ("parks pointing in along the back edge and swings out around the end"). The later edit at lines 802–806 reversed it.
- **Not text-verified:** the exact plan-view path on the K1000 and OM-1. No manual text describes the arc, and the diagrams have no readable text layer. The direction above comes from the Canon and Nikon instructions plus the fact that every lever has a stand-off away from the body. Confirm against the nomenclature figure in the K1000 PDF if this goes in front of a reviewer.

### Who is right
- **Reviewer ("it should swing behind the body"): right on direction.** The tip travels rearward, toward and over the back edge, then out to the near end. One caveat for this model: the pivot is at z = −1, about mid-depth, and the arm is 15 mm. The tip therefore only reaches about z = −16 at mid-stroke, and with its 2.6 mm knob it overhangs the back face (z = −17) by about 1.6 mm (calc). So it swings *to* the back edge rather than far behind the body. On SLRs, with the pivot near the back and a longer arm, it projects well behind.
- **Coordinator, rest pose: right.** The rest pose should tuck along the back pointing toward the middle, not outward.
- **Coordinator, stroke direction: wrong.** The thumb does not push the lever forward and around. On every lever camera checked, the tip starts toward the middle, moves back toward the thumb, and finishes pointing out toward the near end. Nothing in the sources has the tip finishing forward or inward near the front face.

### Recommended values (code convention: arm direction = (cos θ, −sin θ) in x/z, +z = front, pivot at x = −29)
| Setting | Value | Resulting tip position (calc, 15 mm arm) |
|---|---|---|
| Fully tucked "home" (reference only) | θ = 0, pointing +x along the back edge toward the middle | (−14, −1) |
| **REST (with stand-off)** | `REST = THREE.MathUtils.degToRad(20)`, a 20° stand-off from home (within K1000 10° to OM-1 30°; matches the Demi's "extra 20") | about (−14.9, −6.1): pointing inward, angled slightly back toward the thumb. It clears the frame counter (counter edge at x ≈ −2.4). |
| **Stroke direction** | Increasing θ, the same sign as now. It passes θ = 90° (pointing straight back) at mid-stroke. | mid-stroke about (−29, −16) |
| **OUT** | `OUT = REST + THREE.MathUtils.degToRad(140)`, so θ = 160°. Keep about 140°; no source argues against it (A-1 120°, Demi about 145°, OM-1 150°, K1000 160°). | about (−43.1, −6.1): pointing out toward the near end, slightly rearward, about 12 mm in from the end (x = −55) |
| Stand-off needed? | **Yes, show it.** Every reference has one (10–30°). It is what lets a thumb get behind the tip, and it signals that the lever is ready. A flat park reads as decorative. | — |

In short: the only code change is the rest angle, from `Math.PI - 0.26` to `degToRad(20)`. The `+140°` sign stays, because increasing θ already sweeps through the back once the start point is inward. Also update the comments at lines 802–805 and 808 to say "parks pointing in with a 20° stand-off; swings back past the thumb and out to the end". Optional: animate rest → home (θ = 0) to show the lever pushed in when not in use, as the P5 manual describes. Owner: **3d-designer**. Check the top view: the tip should never cross z > −1 (into the front half) during the stroke.

What should *not* change: the 140° stroke size, the pivot around the shutter button, and the spring-back to rest.

Added sources:
- Canon A-1 manual, p. 22: https://www.manualslib.com/manual/457582/Canon-A-1.html?page=22
- Nikon FM2 manual, p. 16: https://www.manualslib.com/manual/111396/Nikon-Fm2.html?page=16
- Pentax P5 manual, p. 13: https://www.manualslib.com/manual/3374762/Pentax-P5.html?page=13
- Nikon FM3A manual, p. 25 (stand-off and home position): https://www.manualslib.com/manual/594230/Nikon-Fm3a.html?page=25
