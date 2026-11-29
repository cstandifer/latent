# Hardware check: Model 03 (fixed-lens 35 mm rangefinder)

Hardware Engineer, `hardware-check` skill. Nov 26, 2026. Branch `claude/project-thread-6izxz7`.
Scope: a pre-modelling check of the spec in `research/cameras/model-03.md` (approved by Caitlin Nov 25), to set buildable target dimensions and a part layout before the three.js build starts. Nothing was edited outside `research/hardware/`.

**Read this first.** Model 03 is not in `Assets/09 Source code/Latent cameras (master).html` yet, so there is **no geometric preview** to read and **no physical measurement**. Every position below is a **planning estimate**: a design target built from published part sizes plus my arithmetic. A modelled position, once the 3d-designer builds it, will be a geometric preview only. It shows the layout fits on screen, not that it works.

Labels: **[estimate]** is a planning estimate; **[preview]** a geometric preview (none yet); **[measurement]** a caliper measurement (none yet). Sourced facts are also marked **Verified** (a source I read says so) or **Assumed** (my guess or a typical value I did not source).

## Coordinate frame (proposed, matches Model 02)
- Units mm. **x** across the body, origin at the body centre, which is also the lens axis. +x is the rewind end (photographer's left), −x the release end.
- **y** up from the base, y = 0. **z** depth, origin at the body's mid-depth: front face z +17, back face z −17 (34 mm body).

## Parts list
| Real part | Published dimension | Status | Source |
|---|---|---|---|
| 135 cartridge | Ø25 × 45 mm (Kodak 135 cassette) | Verified (museum record) | [1] |
| 135 film | 35 mm wide, frame 24 × 36, 8 perfs = 38.0 mm per frame, base about 0.14 mm | Verified | [2], via `model-02.md` |
| Full 36-exp take-up roll | about Ø20.7 on a 12 mm core | Assumed core; calc from [2] (`model-02.md` section 2) | |
| Meter cell | SR44 silver-oxide: **Ø11.6 × 5.40 mm, 1.55 V, 160 mAh** (to 1.20 V) | Verified | Seiko SR44SW datasheet [3] |
| Leaf shutter, size proxy | Copal No. 0: iris 24 mm max, 20 mm overall thick, M29.5 × 0.5 threads front and rear | Verified | S.K. Grimes [4] |
| Lens entrance pupil | 40 ÷ 1.7 = **23.5 mm** | calc | |
| Meter amplifier, proof part | MAX40108 op-amp: supply **0.9–3.6 V**, 25.5 µA quiescent | Verified | Analog Devices [5] |
| Needle movement, catalogue | smallest 50 µA moving-coil panel meters found are about 32 × 74 mm faces | Verified (listings) | RS / Sifam [6] |
| 0.6x bright-line finder | 3-element Albada about 31 mm long; housing face at centre +7.3 (z 0) to +8.1 mm (frame-lens boss) | estimate, from Kodak patent [7] (`model-02.md` section 7) | |
| Rewind sleeve | Ø6 around a Ø3 shaft | Assumed (`model-02.md` section 7, weakly sourced) | |
| Tripod thread | 1/4-20 UNC, recess ≤ Ø12 | Verified | ISO 1222 sample [8], via `model-02.md` |
| Hot shoe foot | about 18 mm square footprint | Assumed (ISO 518 not read; Model 02 modelled 16.6 × 17.4 [preview]) | |

The Copal No. 0 is a large-format shutter, not the compact integrated unit the Canonet used. I use it only as a size proxy: its 24 mm iris just covers the 23.5 mm pupil of a 40/1.7 [estimate]. The real stop diameter depends on the lens design (Assumed close to the pupil).

## Target layout for the 3d-designer [estimate]

**Vertical stack (y)**
| Part | y range | Note |
|---|---|---|
| Bottom plate | 0–4 | |
| Lens axis | **y 30** | barrel Ø ≤ 54 clears the base by 3 mm |
| Film gate (24 high) | 18–42 | |
| Film strip (35 wide) | 12.5–47.5 | |
| Cartridge (45 tall) | 7.5–52.5 | chamber ceiling y 53 |
| Top plate | **54–76** (22 tall) | finder and RF optics centred **y 65** |
| Barrel top | 57 | sits in front of the top plate's lower edge, no clash |

**Depth stack (z)**
- Back face −17; door shell, pressure plate and spring 4.0 → **film plane z −13** (Assumed 4 mm, same as Model 02).
- Cartridge axis at film + 12.5 → **z −0.5**; the rewind shaft is coaxial.
- A 40 mm lens at ∞ puts its rear principal plane at about **z +27**; focusing to 0.8 m adds 40² ÷ 760 = **2.1 mm** of extension (thin-lens calc).
- Shutter block (Copal 0 proxy, 20 thick) around z +17 to +37; lens front at **z +43**, so 60 mm deep with lens, matching the spec and the Canonet's 60 (Verified, Canon Camera Museum [9]).

**Top plate, plan view (x, z), from −x to +x**
| Part | Centre (x, z) | Envelope | Note |
|---|---|---|---|
| Shutter release, teal | (−50, +6) | collar Ø12, x −56 to −44 | 6 mm to the end |
| Advance lever pivot | (−44, −8) | hub Ø14, arm about 22 | shaft stops in the top deck (Model 02 rule) |
| Frame counter window | (−33, −6) | Ø7 | 3 mm clear of the hub |
| Wordmark, front face | x −42 to −18, y 65 | engraved | |
| Rangefinder window, front | **(−6.5, front), y 65** | 10 × 10 frame, x −11.5 to −1.5 | base 40 to the finder |
| Hot shoe, top | (0, −2) | about 18 × 18 | foot sits above the RF beam |
| Finder window, front | **(+33.5, front), y 65** | opening 17 × 11 (x 25–42), frame 20 × 14 (x 23.5–43.5) | |
| Eyepiece, back | (+33.5, back), y 65 | opening 9 × 7 | coaxial with the window |
| Rewind crank | **(+46, −0.5)** | knob Ø18, x 37–55 | coaxial with the cartridge |

**Inside, plan view at film height [estimate]**
| Part | Centre (x, z) | Envelope |
|---|---|---|
| Cartridge | (+46, −0.5) | x 33.5–58.5 |
| Inner chassis wall | x ±59.5 | 1.0 clearance + 1.0 chassis + 1.5 shell to the outside at ±62 (Assumed) |
| Gate | (0, −13) | x −18 to +18 |
| Sprocket, 8 teeth | (−26, −6.35) | tips Ø13.3, x −32.65 to −19.35 |
| Take-up, full roll | (−46, −2.65) | Ø20.7, x −56.35 to −35.65 |
| SR44 battery and cap | (+24, base, +6) | Ø11.6 × 5.4, y 1–6.4 |
| Tripod bush | (0, base, 0) | insert through the 4 mm plate into the chassis |
| Rewind release | (−26, base, −6) | under the sprocket axis (Model 02 lesson) |

Clearances on the −x side: sprocket to gate 1.35, sprocket to take-up 3.0, take-up to wall 3.15. Cartridge side: 15.5 from the gate edge to the cartridge for rails and lip. All [estimate]. There are no shutter drums in a leaf-shutter camera, so 124 mm is roomy compared with Model 04.

## Fit and mechanism check

**Body width (the camera expert's item 1): PASS at 124 mm** [estimate]. The base is not the limit. What sets the layout is the same pinch as Model 02: the finder housing against the rewind sleeve at the +x end. The bounded test below gives the numbers.

**Meter cell placement: CONFLICT if it stays on the top-plate front** [estimate]. The RF beam enters at x −6.5, turns 90° and runs +x behind the front wall, at window height, to the beamsplitter at about x +25. A cell window "above the lens" (the free front face is x −1.5 to +23.5) sits in front of that beam path. A cell can go above or below a 6 mm beam inside a 22 mm top plate, but it is crowded. **Recommend putting the cell in the lens bezel**, inside the filter ring. Then it also reads through filters. The Canonet's CdS eye sits on the lens front (Assumed, from photographs; the Canon Camera Museum page [9] does not say where it is).

**Rangefinder coupling** [estimate]: an RF window at x −6.5 sits almost directly over the lens (barrel top y 57). That keeps the cam-follower link from the helicoid to the RF mirror short and vertical, which is a good thing. The release link from x −50 runs horizontally in the top plate to a trip at about x −15 on the barrel, passing under the lever.

**Shutter sourcing: no current supplier** (camera expert item 4).
- Copal production has ended: "2013" according to the dealer blog Digital Transitions [10]; "Copal ceased production in 2016 and there is currently no new alternative" according to S.K. Grimes [4]. Both are **Verified** as statements. The date conflicts, but both say it has ended.
- The only replacement named is electronic (Rodenstock/Sinar eShutter) [10].
- The one new lens-shutter camera I checked, the Pentax 17 (2024), uses a "Program AE electronic shutter", 4 s to 1/350 (Verified, Ricoh specs [11]). That is electronic, not for sale as a part, and not 1/500.
- **So a mechanical 1/8–1/500 leaf shutter at f/1.7 would be a custom part** [estimate]. On paper it is honest only as "our own shutter". The $299 price does not hold up for a low-volume custom mechanical shutter (Assumed; I did not cost one). Treat it as brand fiction, in the same way as Model 04.

**Meter and power: buildable, with a switch** (camera expert item 2).
- **CdS is out for EU sale.** RoHS Annex II limits cadmium to **0.01 % by weight in homogeneous materials** (Verified [12]). The only CdS photoresistor exemption, point 40 ("photoresistors for analogue optocouplers applied in professional audio equipment"), **expired 31 December 2013** (Verified [13]). That cameras fall in RoHS scope as consumer equipment is Assumed (Annex I not read).
- **Silicon plus amplifier works on one SR44.** A 0.9 V-minimum op-amp exists (Verified [5]), so the cell's whole 1.55 → 1.20 V life is usable.
- **The needle is the open part.** Catalogue moving-coil movements are panel-sized, about 32 × 74 mm (Verified [6]). A camera-sized galvanometer, roughly 10 × 15 mm, would be custom (Assumed).
- **LEDs are not free either.** A red LED needs about 1.8 V forward voltage, above the cell's 1.55 V, so it would need a boost converter (Assumed, typical). On one cell, the needle is the simpler circuit.
- **Battery life calc:** op-amp 25.5 µA [5] plus an assumed 50 µA needle comes to about 75 µA, so 160 mAh lasts about **2,100 h of meter-on time**. Left always on, the op-amp alone drains the cell in 160 ÷ 0.0255 ≈ 6,300 h ≈ **260 days**, even with the lens cap on. A silicon meter needs a switch (see the spec changes).

**Finish (camera expert item 3)**
- **Anodising cannot make Paper.** Integral anodic colours are limited to "pale yellow, gold, deep bronze, brown, grey, and black", and with dyes "white color cannot be applied due to the larger molecule size than the pore size" (Verified, Wikipedia [14]). A finishing supplier says "there is no true white anodized aluminum", and the workaround is to anodise and then powder coat or e-coat (Verified [15]).
- **Use paint or powder coat for Paper.** Powder coat needs film builds "greater than 50 μm" to look smooth (Verified [16]). Coating *over* fine engraving would round it off (Assumed). So **coat first, then engrave through the coat to bare metal and paint-fill in Ink** [estimate, typical process, not sourced]. Laser or diamond-drag engraving is usual (Assumed).
- **Use the same process for Stone.** Grey is in the integral-anodise range [14], but a Paper body and a Stone body should come off the same paint line so both match the tokens (Assumed).
- **Brass precedent:** the 2022 Leica M6 top cover is "brass, black finish" (Verified [17]). The page does not say paint or plating.

**Mechanism** [estimate]: the 130° lever, counter and take-up drive follow Model 02 section 8. The take-up here has 3 mm more on each side, so no new constraint.

## The blocking assumption
**A 0.6x combined finder at the +x end fits between the 40 mm rangefinder base and a coaxial rewind sleeve inside a 124 mm top plate, with the cartridge still clearing the end wall.**

It sets the body width and every top-plate x position. Model 02 failed this same pinch by 1.6 mm (`model-02.md` section 7).

## Bounded test: plan cross-section at y 65 (done on paper, Nov 26)
**Inputs.**
- Half-width 62, and the end wall budget as listed (inner wall ±59.5).
- Cartridge Ø25, with 1.0 mm clearance to the inner wall.
- Rewind sleeve Ø6 (Assumed) and 0.5 mm running clearance (Assumed).
- Finder housing offset +8.1 at the frame-lens boss (Model 02 estimate), plus 0.4 for the beamsplitter mount (Assumed), so **+8.5**.
- Base 40.

**Steps and result.**
1. Cartridge axis = 59.5 − 1.0 − 12.5 = **x +46**. Its edge is at 58.5. **Pass.**
2. Sleeve edge = 46 − 3 = 43.0, so the housing face must be ≤ 42.5 and the finder centre ≤ 42.5 − 8.5 = **34.0**.
3. Chose **x +33.5**: housing face 42.0, clearance to the sleeve **1.0 mm**. **Pass** (Model 02 was −1.6).
4. RF window = 33.5 − 40 = **x −6.5**, frame x −11.5 to −1.5. It clears the hot shoe on top and leaves 6.5 mm on the front to the wordmark (x −18). **Pass.**
5. Room for a longer base: the RF window could go as far as x −30 (clear of the release internals at −44) for a base up to about 63. **Keep 40.** It passes the camera expert's EBL heuristic (24 against 18.6 mm needed). A longer base would push the RF mechanism toward the release linkage for no visible gain.
6. Crank knob Ø18 at +46: x 37–55, 7 mm to the end. **Pass.**

**Verdict: PASS at 124 mm, with 1.0 mm finder clearance** [estimate]. Most sensitive input: the sleeve diameter. At Ø8 the clearance drops to 0.

**What stays unchanged:** the spec body size, the base and the finder size. The only placement condition is that the finder is centred at x +33.5, not at the very end.

## Still physically unvalidated
- The real length, element sizes and beamsplitter mount of a 0.6x RF finder (no Canonet teardown dimensions found).
- The rewind sleeve diameter and running clearance (shared with Model 02: calipers on any lever-wind compact).
- Leaf-shutter outer diameter and thickness for an integrated f/1.7 unit (Copal 0 is only a proxy).
- RF cam-follower geometry and the release link route.
- Needle movement size and current. Meter calibration.
- Film-plane position and the 4 mm back stack.
- Tripod insert depth and the hidden bottom-plate fastening (open since Model 02).
- Whether engraving through a 50 µm+ coat stays crisp at 1–2 mm text (needs a sample plate from a finisher; faculty or vendor question).

## Spec changes recommended (do not edit `research/cameras/model-03.md`; for film-camera-expert and Caitlin)
1. **Meter cell:** move it from the top-plate front to the **lens bezel**, inside the 49 mm filter ring. That frees the RF beam path, and the meter then reads through filters. Update the copy note accordingly.
2. **Add a meter switch:** wake on the lever stand-off, auto-off after about 30 s (Assumed timing). Without it, the op-amp drains an SR44 in about 260 days.
3. **Finder and RF positions:** finder window and eyepiece centred at **x +33.5, y 65**; RF window at **x −6.5, y 65**. Keep the base at **40**.
4. **Shutter:** label it as a Latent-made mechanical leaf shutter. Do not imply a Copal part. Flag $299 as fiction alongside Model 04.
5. **Finish:** Paper and Stone as **paint or powder coat over aluminium or brass, engraved after coating and Ink-filled**. Not anodised.
6. **Body: keep 124 × 76 × 34 mm, about 60 mm with lens.** Lens axis at x 0, y 30.

## Decisions for Caitlin
1. Approve the cell in the lens bezel (front look changes: the top-plate front shows only the RF window, wordmark and finder).
2. Approve a meter wake switch on the lever, the same behaviour as the Model 04 proposal.
3. Approve the "Latent-made shutter, concept price" framing for the site.
4. Approve paint or powder coat with engrave-after-coat as the finish story.

Changes go to `3d-designer` after you decide. Log the decision with `log-decision`.

## Sources
1. Museums Victoria, Kodak 135 cassette, 45 × 25 mm: https://collections.museumsvictoria.com.au/items/2090882
2. Wikipedia, 135 film: https://en.wikipedia.org/wiki/135_film
3. Seiko Instruments SR44SW datasheet: https://media.digikey.com/pdf/data%20sheets/seiko%20instruments%20pdfs/sr44sw_ds.pdf
4. S.K. Grimes, shutters (Copal sizes; production ended 2016): https://skgrimes.com/shutters/
5. Analog Devices MAX40108: https://www.analog.com/en/products/max40108.html
6. RS, Sifam Tinsley 50 µA moving-coil panel meter, 32.3 × 73.7 mm: https://uk.rs-online.com/web/p/ammeters/1968418
7. US 3,575,082, Albada viewfinder: https://patents.google.com/patent/US3575082A/en
8. ISO 1222:2010 sample: https://cdn.standards.iteh.ai/samples/55918/c73a7958dcef45ada49bf2fdcc959786/ISO-1222-2010.pdf
9. Canon Camera Museum, Canonet G-III 17: https://global.canon/en/c-museum/product/film84.html
10. Digital Transitions (dealer blog), "The end of the Copal shutter era" (2019): https://www.photo-digitaltransitions.com/the-king-is-dead-long-live-the-king-the-end-of-the-copal-shutter-era/
11. Ricoh Imaging, Pentax 17 specifications: https://www.ricoh-imaging.co.jp/english/products/pentax17/spec/
12. RoHS 2011/65/EU Annex II (cadmium 0.01 %): https://legislation.gov.uk/eudr/2011/65/annex/II/2018-11-21?view=plain
13. Commission Delegated Directive 2012/51/EU (Annex III point 40, expired 31 Dec 2013): https://www.legislation.gov.uk/eudr/2012/51/2012-10-10/data.pdf
14. Wikipedia, Anodizing (colours): https://en.wikipedia.org/wiki/Anodize
15. Machining-custom, "No white anodized aluminum": https://machining-custom.com/blog/no-white-anodized-aluminum.html
16. Wikipedia, Powder coating (film build > 50 µm): https://en.wikipedia.org/wiki/Powder_coat
17. Leica M6 (2022) technical data: https://leica-camera.com/sites/default/files/pm-14029-EN_Tech-Data_M6.pdf
