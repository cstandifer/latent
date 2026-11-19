# Hardware check: Model 02 (zone-focus compact)

Hardware Engineer, `hardware-check` skill. Nov 19, 2026. Branch `research/model-01-02-checks`.
Scope (approved by Caitlin): the battery-free light cell and the cartridge chamber. I also noted the tripod bush and the film window, because they came up during the check. Model source: `Assets/09 Source code/Latent cameras (master).html`, model 02 block (lines ~1583–1918), version 1794891663-724a.

**Read this first.** The model has outer parts (plates, shell, controls) and a "Chassis" block, `slab(W − 3, D − 3, …)` at l.1602, which is solid. There are **no internal parts**: no cartridge chamber, gate, take-up, meter or shutter. Anything about the inside is my **planning estimate**, built on exterior coordinates (a **geometric preview**) plus published part sizes. **There are no physical measurements.** None were available to me, and only Caitlin or faculty can supply them.

Labels: **[preview]** is a geometric preview read from the code. **[estimate]** is a planning estimate from a cited spec or stated arithmetic. **[measurement]** is a caliper measurement (none yet).

## Coordinate frame (from the code)
- Units are mm (`cam.scale.setScalar(0.1); // model in mm`, l.1583).
- **x** runs across the body, with the origin at the centre. −x is the shutter and advance-lever end; +x is the rewind-knob and latch end.
- **y** runs up from the base, y = 0.
- **z** is depth. The plate front face is z = +16.5 and the back face is z = −16.5.

## 1. Parts list

### As modeled [preview]
| Feature | Code | Position (x, y, z) | Size |
|---|---|---|---|
| Body | `W = 117, D = 33, R = 9.5`. Bottom plate y 0–5; shell `MID_H = 46` from y 5.4; top plate y 51.8–67.8 (l.1596–1598) | centred x/z | **117 × 67.8 × 33 mm** (body only) |
| Chassis | l.1602 | y 1.5 up | 114 × 30 × 64.8, a solid placeholder "Die-cast inner frame" |
| Lens | `LENS_Y = 28.4`, mount at z = ZF − 0.4 = 16.1 (l.1600, 1617) | (0, 28.4) | mount Ø44; aperture ring Ø41.2; focus ring Ø42.2; front barrel Ø38.6, "43 mm filter thread"; iris at z ≈ 30.3; rear group at z ≈ 30.9; front of barrel at z ≈ 39.7 |
| Overall depth with lens | 16.5 + 39.7 | — | **≈ 56.2 mm** |
| **Light cell** | `frameZ(27, 13, …, 24.2, 10.2, …)` at (6.5, 59.8, front) (l.1708–1711) | top plate front | outer frame 27 × 13 (x −7 to 20, y 53.3–66.3); **opening 24.2 × 10.2 = 246.8 mm²**; ribbed lens 24.6 × 10.6. Spec: "Selenium cell, runs the meter with no battery" |
| Viewfinder window | (34, 59.8, front) (l.1705) | top plate front | 20 × 13 outer (x 24–44); opening 17.2 × 10.2 |
| Eyepiece | (34, 59.8, back) (l.1863) | top plate back | 15 × 12.4 (x 26.5–41.5); opening 9 × 6.8 |
| Logo | centre x −44 + 7.65 (l.1739) | top plate front | 15.3 × 10.2 (x −44 to −28.7) |
| Rewind knob | (43, 67.8, 0) (l.1816) | top | knurl Ø18.6 |
| Advance lever | (−25, 67.8, −5) (l.1770) | top | arm 21.5; "Single stroke, 130 degrees" |
| Shutter release | (−43, 67.8, 5) | top | Ø13.2 collar |
| Frame counter | (−25, 67.8, 9.4) | top | Ø7.2 |
| Film speed dial | (22, 67.8, −4.5) (l.1831) | top | Ø12.4; **"ISO 100 to 800"** |
| Accessory shoe | (0, 67.8, −2) | top | 16.6 × 17.4 base; "Hot shoe with flash contact" |
| Film door seams | `sx * 47.5`, length `MID_H − 1.2` = 44.8, centred y 28.4 (l.1866–1869) | back | **two vertical seams at x = ±47.5, y 6.0–50.8**. There are no horizontal seams; the plates bound the door top and bottom. |
| Door latch | ((W − 0.8)/2, 31.4, 0), rotated to face +x (l.1875) | **on the +x end face** | 6.2 × 17 |
| Film window | (−30, 28.4, back) (l.1881) | back | 6.4 × 18; "Shows which film is loaded" |
| Tripod socket | (0, 0, 0) (l.1888–1896) | base | plate opening Ø7.8 with countersink; threaded bore Ø6.0–6.6 (rings), **1.42 mm deep**; bottom plate 5 mm thick |
| Rewind release | (−34, 0, 0) | base | opening Ø4.4 |

### Real parts, with sources [estimate]
| Real part | Published dimension | Source |
|---|---|---|
| 135 film | 35.0 mm wide; pitch 4.75 mm; full frame = 8 perforations = 38.0 mm; frame 24 × 36 | ISO 1007:1979 sample (OCR) [1]; Wikipedia, 135 film [2] |
| 135 film base, and length for 36 exposures | about 0.14 mm thick [2]; 1605.5 mm minimum, tongue to lip [1] (OCR garbled; column assignment inferred) | [1], [2] |
| 135 cartridge | **Ø25 × 45 mm** (museum record, Kodak 135 cassette) | Museums Victoria 2090882 [3] |
| 135 cartridge, standard | Table 3 values include 48.0/46.9 and 44.4/42.4 mm, but the labels are scrambled in the OCR, so they can't be mapped | ISO 1007:1979 [1] |
| Closest real camera | **Olympus Trip 35**: 124 × 72 × 57 mm (Wikipedia); 124.77 × 72.67 × 57.62 mm, 390.5 g, measured by Ken Rockwell; 40 mm f/2.8, 4 elements in 3 groups; f/2.8–22; **two speeds, 1/40 and 1/200**; **ASA 25–400** (early cameras 200); **selenium cell around the lens**, no battery; EV 8⅓ to 17⅙ | Wikipedia [4]; Ken Rockwell [5] |
| Trip 35 filter thread | 43.5 mm | Photrio forum thread [6] (forum, weak source) |
| Trip 35 selenium cell size | **No published dimension found.** The repair-parts listing describes it only as "the selenium cell ring" | olympustrip.co.uk [7]; Ken Rockwell [5] |
| Selenium cell output | Type B (general light-meter cell): **0.07 µA / lux / cm²** into a low load. The active area starts about 3 mm in from the edge. Catalogue sizes go down to 25 and 16 (units not stated; I assume mm). **The maker closed in February 2010.** | Megatron selenium cells page [8] |
| Tripod thread | 1/4-20 UNC: major Ø6.350, minor Ø4.975, pitch 1.270; recess around the bolt ≤ Ø12. The sample I read gives no minimum thread depth. | ISO 1222:2010 sample [9] |

## 2. Fit and mechanism check

### Envelope
- **Model 02 is smaller than the Trip 35 in every direction:** 117 × 67.8 × 56.2 against 124.8 × 72.7 × 57.6 [preview vs estimate, 5]. Its features are similar (40 mm f/2.8, selenium auto exposure), and it adds a hot shoe, a rewind crank and an ISO dial.

### Light cell — the area is unproven, and ISO 800 goes beyond the precedent [preview + estimate]
- **Modeled cell area is 246.8 mm² (2.47 cm²)** [preview]. I'm assuming the cell fills the window opening. If it's a catalogue-style cell with a 3 mm inactive border [8], the active area would be much smaller, about 18.2 × 4.2 ≈ 76 mm². That case would be a failure, so the cell must be a custom shape that fills the opening.
- **Comparison with the Trip:** I couldn't find a published size for the Trip's cell [5, 7]. The only bound I can get is that a ring inside a 43.5 mm filter thread [6], around a 40/2.8 = 14.3 mm entrance pupil, has at most π/4 × (43.5² − 14.3²) ≈ **1,326 mm²**. That's a loose upper limit, not the real area. **So I can't yet say whether 247 mm² is enough.** That makes it the blocking assumption below.
- **Comparison with a catalogue cell:** a 25 mm Megatron meter cell has about a Ø19 active area, roughly 284 mm² [8, assuming mm]. That's the same order as model 02's cell. This shows the size is in the range used for light meters, not that it can drive an auto-exposure mechanism.
- **Rough current, with every assumption stated:**
  - The cell output is 0.07 µA/lux/cm² [8], so a 2.47 cm² cell gives about **0.17 µA per lux**.
  - At a low-light floor like the Trip's (f/2.8 at 1/40 s, about EV 8.3 [5]), I assume a reflected-light constant K = 12.5. That's the usual meter calibration value, but **I didn't fetch a source for it this session**. I also assume the honeycomb lens accepts light within about 30° of the axis (not sourced).
  - On those assumptions, the cell gets about 31 lux at ISO 100, 7.7 lux at ISO 400 and 3.9 lux at ISO 800. That's **about 5.3 µA, 1.3 µA and 0.7 µA** of cell current.
  - Whether a needle-trap meter movement can work at under 1 µA **isn't something I can source**. It's a faculty question.
- **ISO 800:** the dial reads "ISO 100 to 800" [preview], but the Trip, the main precedent, stops at ASA 400 [4, 5]. At the same low-light floor, ISO 800 gives the cell half the current that ISO 400 does. **This is a shopper-facing spec with no precedent.** Either drop the dial to 400, or accept that the auto range starts one stop brighter at ISO 800.
- **Room to grow:** on the top plate's front, between the logo (ending at x −28.7) and the cell (starting at x −7), there are about 21.7 mm free [preview]. The cell could widen to about 46 × 10.2, roughly **470 mm², about 1.9× the area, or roughly one stop**, without moving the finder. It would sit closer to the logo, though, which changes the front Caitlin approved (record 4.3, 4.8 step 12).
- **Placement:** the cell is on the top plate, not around the lens like the Trip's [5]. So it **doesn't see through a filter** on the 43 mm thread, and filters won't be compensated automatically [estimate]. It isn't a fit problem, but the site shouldn't claim filter-aware metering.
- **Mechanism path:** the cell feeds a meter movement, which has to sit behind the cell in the top plate (x −7 to 20). It couples to the ISO dial right next to it at x 22 [preview]. The shutter release at x −43 has to work a needle-trap link to the lens shutter below [estimate]. The layout is plausible. **The size of the meter movement isn't sourced.**
- **Supply:** the one selenium-cell catalogue I found is from a maker that closed in 2010 [8]. Whether new selenium cells can still be bought **is unverified**. If they can't, a real Latent 02 would need a silicon or CdS cell plus a battery, which would break the "battery-free" claim. This matters for the copy, not the fit.

### Cartridge chamber and film path
- **Cartridge axis:** the rewind knob is at (43, top, 0) and has to be coaxial with the spool, so the **cartridge axis is at x 43, z 0**. A Ø25 cartridge [3] occupies **x 30.5–55.5, z −12.5 to 12.5** [estimate].
- **Width against the end wall:** the outside is at x 58.5 and the chassis outer face at 57 [preview]. The cartridge edge at 55.5 leaves **1.5 mm** for the chassis wall and clearance inside the 117 mm body [estimate]. That's tight but feasible with a die-cast wall about 1 mm thick. I have no published wall figure.
- **Height:** between the bottom plate (top face y 5.0) and the top plate (y 51.8) there are 46.8 mm. A 45 mm cartridge [3] fits with 1.8 mm to spare. If the true overall length with hubs is nearer 48 mm [1, labels uncertain], the chamber has to reach into the plates, which is normal, because the rewind fork sits in the top [estimate].
- **Depth stack:** I assume, as for model 01 (unsourced; check on a real camera), that the film plane sits near the back of the cartridge, at z ≈ −12.5. That leaves **4 mm** to the back face for the pressure plate, door and shell [estimate]. Tight.
  - A 40 mm lens at ∞ then needs its rear principal plane at about z ≈ +27.5. The modeled iris is at z ≈ 30.3 and the rear group at 30.9 [preview], so the principal plane would sit about 3 mm behind the iris.
  - That's **consistent within the accuracy of this estimate**; the protruding lens gives model 02 the room model 01 lacks. Focusing to 1 m adds about 1.7 mm of extension (thin-lens arithmetic), which the helicoid inside the focus ring has to provide.
- **Gate:** 24 × 36 on the axis, so x −18 to 18 and y 16.4–40.4. From the cartridge edge (30.5) to the gate (18) there are 12.5 mm for the rails. That's fine [estimate].
- **Take-up:**
  - A full roll on a 12 mm core is about Ø20.7 (1605.5 mm × 0.14 mm [1, 2]; the core size is my assumption).
  - If it sat under the lever (x −25), it would span x −35.4 to −14.6 and **overlap the gate by about 3.4 mm**. So the take-up has to sit further out, around x −38 to −42, with the sprocket between it and the gate. The rewind release at x −34 [preview] fits that arrangement.
  - Space to the inner wall (about −56) is enough [estimate]. A gear train from the lever at −25 is needed, which is normal.
- **Rewind shaft against the finder:**
  - The rewind shaft comes down at x 43, z 0. Through the top plate, the viewfinder tunnel spans x 24–44 at the front frame and 26.5–41.5 at the eyepiece, roughly x 25–43 at z = 0 [preview].
  - The optics inside (openings 17.2 wide at the front, 9 at the back) end at about x 40.6 at z = 0. A Ø3–4 shaft, which is my unsourced guess, clears them by only about **0–0.5 mm**. This is marginal and needs a cross-section check.

### Film door — FAILS as drawn [preview + estimate]
- The back seams at x ±47.5 bound a door **95 mm wide**. The cartridge (x 30.5–55.5) is only **17 of its 25 mm** inside that opening [estimate]. A 25 mm cylinder can't drop through a 17 mm gap.
- The **latch is on the +x end face** [preview], which only works if the door's free edge reaches the end. The model contradicts itself here. I read the intent as **a door that wraps around the +x end**, with the +x seam drawn in the wrong place. Moving that seam to the end face, or to the corner radius, fixes the width.
- **Height:** the door is 44.8 mm tall against a cartridge of about 45 mm [3]. The usual fix is a pull-up rewind knob with the cartridge tilted in under the fork, and a chamber that extends into the plates. That's common practice in lever-wind compacts, but **I haven't sourced it here**. It's marginal, not blocking.

### Film window — wrong end [preview]
- The film window is at **x −30**, the take-up end. The cartridge is at **x +43**. A film window exists to show the cartridge's label, so at x −30 it would show the take-up spool. **Move it to about x +38 to +42**, inside the door's span once the door wraps the end. That's a `3d-designer` change.

### Tripod bush [preview + estimate]
- Position (0, 0, 0), under the lens axis. That's good for balance on a tripod.
- The opening (Ø7.8 plus countersink) is within ISO 1222's ≤ Ø12 recess [9].
- **The thread is modeled 1.42 mm deep**, about one pitch of 1.27 mm [9]. A real socket needs several full threads of engagement. The ISO sample I read doesn't state a minimum depth, so I won't invent one. The insert has to run through the 5 mm aluminium plate and into the die-cast chassis.
- **Inside clearance:** the film's lower edge is at y 28.4 − 17.5 = 10.9. That's above a bush about 6–8 mm tall, with room to spare [estimate].
- The modeled bore (Ø6.0–6.6) is larger than a real internal thread's minor diameter (4.975 [9]). That's visual only.

### Manufacturability [estimate, no figures invented]
- **Aluminium plates, die-cast chassis and grip wrap** follow the classic compact build.
- **No visible screws on the base** (record 4.8, step 9): the bottom plate still has to be held. Options are screws hidden under the grip wrap's edges into the chassis, or using the tripod bush as the retaining fastener. Both are unvalidated; this is a faculty question.
- The draft and wall thickness of the die-cast chassis aren't modeled.

## 3. The blocking assumption
**A 246.8 mm² selenium cell, with no battery, generates enough current to drive the automatic exposure across the ISO 100–800 range on the dial.**

Why this one: "battery-free light cell" and "ISO 100 to 800" are claims the site will make to shoppers. The cell's area against the main precedent (Trip 35) is unknown, and the top of the dial already goes past the precedent's ASA 400. The door and film-window problems are real, but they're drawing errors with known fixes (section 2), not open questions.

## 4. Bounded test proposed (not run; needs Caitlin or faculty)
**Test: measure a real selenium-ring camera's cell with calipers.**
- **Input:** one Olympus Trip 35, or failing that an Olympus Pen EE or EES, which is also a selenium ring around the lens. Borrow one from faculty, the SVA equipment cage, or a local camera shop. You also need calipers.
- **Steps:**
  1. Measure the honeycomb ring's outer and inner diameters, and note any obviously inactive band.
  2. Compute the ring's area.
  3. If the camera works, note whether its auto-exposure needle still responds indoors at ASA 400. That's a rough sanity check, not a calibration.
- **Expected result (my guess, not data):** a Trip ring somewhere between about 500 and 1,300 mm², which would make model 02's cell about 0.2–0.5× the precedent.
- **What it establishes:** one **physical measurement** that turns the comparison into a ratio:
  - **Cell ≥ Trip area:** "battery-free auto, ISO 25–400" has direct precedent. ISO 800 still needs about 2× the Trip's area, or the camera accepts a brighter low-light floor.
  - **Cell between ½× and 1× the Trip's area:** the auto range is about one stop narrower than the Trip's. Widen the cell into the free 21.7 mm on the plate (about 1.9×), or cap the dial at 400.
  - **Cell under ½× the Trip's area:** the battery-free claim isn't supported without a substantially larger cell.
- **What stays unchanged:** the 3D model, the cell's position, the exterior and the site copy. Nothing changes until the ratio is known.
- **Where faculty guidance helps:** the current a needle-trap meter movement needs (the 0.7–5 µA range above); whether new selenium cells are still available; and the reflected-meter constant and acceptance-angle assumptions I used.

## 5. Still physically unvalidated
- The cell area against the Trip, the meter movement's sensitivity and size, and whether selenium cells can still be bought.
- The automatic exposure range at ISO 800. The model doesn't specify shutter speeds at all.
- The cartridge envelope (the same caliper check as in model 01 covers this), the film-plane position, and the 4 mm behind the film for the pressure plate and door.
- The chassis wall at the cartridge end (1.5 mm budget).
- Rewind shaft clearance to the finder optics.
- Take-up and sprocket positions and the lever gear train.
- Tripod bush thread depth and anchoring.
- Hidden fastening of the bottom plate.

## 6. Decisions for Caitlin
1. **ISO dial:** keep "100 to 800" (and accept a one-stop-brighter auto floor at 800, worded honestly), or cap it at 400 like the Trip.
2. **Cell size:** after the measurement, if it's needed, approve `3d-designer` widening the cell toward the logo, which changes the approved front layout.
3. **Film door:** approve moving the +x seam to the end face or corner so the door wraps the cartridge end. That matches the latch already on the end face.
4. **Film window:** approve moving it from x −30 to the cartridge end, about x +40.
5. **Tripod bush:** approve deepening the modeled thread. It's visual only, but the current one-thread depth would be wrong if anyone looks closely.
6. **Site copy:** don't claim filter-compensated metering, and don't state any exposure range beyond what the cell test supports.
7. **Run the cell measurement** in section 4. Borrowing a Trip is the main cost. It can share a session with the model 01 cartridge mockup, since the same cartridge calipering serves both.

Design changes go to `3d-designer` only after Caitlin decides. Nothing in the model was edited.

## Sources
1. ISO 1007:1979, *Photography — 135-size film and magazine* (iTeh sample PDF, OCR): https://cdn.standards.iteh.ai/samples/5471/7a0511be7f66486ea22ffd527fa3c945/ISO-1007-1979.pdf
2. Wikipedia, 135 film: https://en.wikipedia.org/wiki/135_film
3. Museums Victoria, Kodak Super-XX 135 film cassette, 45 mm × 25 mm: https://collections.museumsvictoria.com.au/items/2090882
4. Wikipedia, Olympus Trip 35: https://en.wikipedia.org/wiki/Olympus_Trip_35
5. Ken Rockwell, Olympus Trip 35 review (measured dimensions, meter, EV range): https://kenrockwell.com/olympus/trip-35.htm
6. Photrio forum, "Good Things in Small Packages #2: Olympus Trip 35" (43.5 mm filter thread): https://www.photrio.com/forum/threads/good-things-in-small-packages-2-olympus-trip-35.153295/
7. olympustrip.co.uk, Trip 35 selenium cell secure screws (the cell is a ring): https://olympustrip.co.uk/?p=6575
8. Megatron selenium photo-electric cells (sensitivity, sizes; maker closed in 2010): https://otc.co.uk/megatron/selenium/index.html
9. ISO 1222:2010, *Photography — Tripod connections* (iTeh sample PDF): https://cdn.standards.iteh.ai/samples/55918/c73a7958dcef45ada49bf2fdcc959786/ISO-1222-2010.pdf
