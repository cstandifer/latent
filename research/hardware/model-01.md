# Hardware check: Model 01 (half-frame point-and-shoot)

Hardware Engineer, `hardware-check` skill. Nov 19, 2026. Branch `research/model-01-02-checks`.
Scope (approved by Caitlin): film path, AAA cap, flash. Model source: `Assets/09 Source code/Latent cameras (master).html`, model 01 block (lines ~600–964), version 1794891663-724a.

**Read this first.** The 3D model has no internals. The body is one solid rounded block (`slabZ(W, H, R, D, EDGE)`), so the model can't show internal collisions. Everything here about inside the body is my **planning estimate**, worked out from the exterior coordinates (a **geometric preview**) plus published part sizes. **Nothing here is a physical measurement.** None were available to me, and only Caitlin or faculty can supply them.

Labels used on every claim:
- **[preview]** means a geometric preview, read from the 3D source code. It shows something fits on screen, not that it fits in reality.
- **[estimate]** means a planning estimate, from published specs or arithmetic. The source or assumption is stated each time.
- **[measurement]** means a physical measurement with calipers. There are none yet.

## Coordinate frame (from the code)
- Model units are mm (`cam.scale.setScalar(0.1); // model in mm`, line 602).
- **x** runs across the body. The origin is at the body centre. −x is the shutter, lever and finger-ridge end (the user's right hand). +x is the latch end.
- **y** runs up. y = 0 is the base and y = 62 is the top.
- **z** is depth. The front face is z = +17 and the back face is z = −17.

## 1. Parts list

### As modeled [preview]
| Feature | Code | Position (x, y, z) | Size |
|---|---|---|---|
| Body | `W = 110, H = 62, D = 34, R = 11, EDGE = 3` (l.616) | centred x/z, y 0–62 | 110 × 62 × 34 mm, corner radius 11, edge bevel 3 |
| Parting line | l.643 | z = −12 | front shell 29 mm deep, back shell 5 mm |
| Lens group | `LX = 2, LY = 25`, z = ZF − 0.3 = 16.7 (l.648–650) | (2, 25, 16.7) | surround Ø36, bezel Ø30.8; front element clear Ø13.8 (sag 1.4) at z 19.3; rear element Ø8.2 at z ≈ 17.2. Code comment: "everything optical sits above the body surface, so the stack is shallow" |
| Lens protrusion | surround 2.4 + bezel 2.3 | front of bezel z ≈ 21.4 | overall depth with lens ≈ **38.4 mm** |
| Viewfinder window | `VX = 2, VY = 51.4` (l.672) | (2, 51.4, front) | outer 11.4 × 14.4, so y 44.2–58.6, x −3.7 to 7.7 |
| Eyepiece | l.830 | (2, 51.4, back) | outer 10.6 × 12.6, so y 45.1–57.7 |
| Flash window | `FX = 33, FY = 51.4` (l.694) | (33, 51.4, front) | outer 26 × 13.6, so x 20–46, y 44.6–58.2; reflector opening 23.2 × 10.8 |
| Flash tube | l.707–711 | in the window | cylinder 16 mm long, Ø1.7 (scaled 0.4 in depth, so visual only); end caps at ±8.6, overall about 19 mm |
| Flash switch | l.724 | (33, 33.6, front) | plate 13 × 5.2, knob 5.4 × 4.0 |
| Flash-ready light | l.836 | (14, 51.4, back) | Ø4 bezel |
| Battery cap | `RingGeometry(6.3, 6.75)` at x −13, z 7 (l.879) | base, (−13, 0, 7) | seam ring Ø12.6–13.5; coin slot 7.4 × 1.0. Spec: "One AAA battery for the flash, loaded upright through a coin-slot cap" |
| Rewind crank recess | `RingGeometry(8.3, 8.9)` at x 33, z 0 (l.882) | base, (33, 0, 0) | Ø17.8; handle 13 × 3.8; recess modeled about 0.5–0.75 mm deep |
| Rewind release | ring 2.2–2.9 at x 10, z −8 (l.935) | base | Ø5.8 |
| Shutter release, with the advance lever on the same pivot | l.768, l.805 | top, (−29, 62, −1) | hub Ø14.8; lever arm 15 mm; stroke about 70° (`OUT = REST + 1.25` rad ≈ 72°) |
| Frame counter | l.782 | top, (2, 62, 0) | Ø8.8 |
| Film door seam | `outlineZ(98, 39, 5, …)` at y 4 + 19.5 (l.844) | back | **98 × 39 mm, so x −49 to +49 and y 4–43** |
| Door latch | l.869 | +x end face, (55, 23.5, −7) | 6.2 × 16 |
| Tripod socket | **not in the model** | — | The record (section 3.4) lists "a battery door and tripod socket". The current master has no tripod geometry; I searched for "tripod" and it only appears in the model 02 block. |

### Real parts, with sources [estimate]
| Real part | Published dimension | Source |
|---|---|---|
| 135 film | 35.0 mm wide (−0.10); perforation pitch 4.75 mm; full frame 8 perforations = 38.0 mm | ISO 1007:1979 sample (OCR) [1]; Wikipedia, 135 film [2] |
| 135 film base | about 0.14 mm thick | Wikipedia, 135 film [2] |
| 135 film length, 36 exposures | 1605.5 mm minimum, tongue to cartridge lip | ISO 1007:1979 Table 2 [1]. **The OCR is garbled, so which column this value belongs to is my inference.** |
| 135 cartridge | **25 mm outside diameter, 45 mm high** (museum catalogue record for a Kodak 135 cassette) | Museums Victoria item 2090882 [3] |
| 135 cartridge, standard | Table 3 values 48.0/46.9, 46.6, 44.4/42.4, 9.1/8.3, 7.5 mm, footnotes X1 = 23.8, X2 = 20.5. **The letter labels are scrambled in the OCR, so I can't say which value is the shell diameter, the length or the hub.** | ISO 1007:1979 sample [1] |
| Half-frame image | 18 × 24 mm, advance 4 perforations = 19.0 mm | Wikipedia [2] (format); arithmetic from the 4.75 mm pitch [1] |
| AAA cell (LR03) | Ø10.5 × 44.5 mm, 1.5 V, about 11 g | Panasonic LR03XW product page [4]. Brief's figure: IEC LR03. |
| Xenon flash tube (disposable-camera class) | Heimann BGA 0013: 13 mm arc, about 22 mm long, 3.15 mm OD, 300 V nominal, 8 W·s max | Don Klipstein's xenon flash guide [5] |
| Photoflash capacitor | 330 V: 80 µF is 10 × 30 mm; 114 µF is 10 × 40; 137 µF is 12.5 × 30 | Nippon Chemi-Con PH series catalogue [6] |
| Photoflash capacitor range in compacts and disposables | 80–240 µF at 180–330 V | Wikipedia, Photoflash capacitor [7]; Klipstein: "well over 50 uF and up to 220 uF" [5] |
| Tripod thread (not modeled on 01) | 1/4-20 UNC: major Ø6.350, minor Ø4.975, pitch 1.270; recess around the bolt ≤ Ø12 | ISO 1222:2010 sample [8] |
| Closest real camera | Kodak Ektar H35: **110 × 62 × 39 mm**, 100 g, 22 mm f/9.5 (2 elements, 1 group, acrylic), fixed 1/100 s, 1× AAA for the flash only (the camera works without it) | B&H spec page [9] |

## 2. Fit and mechanism check

### Envelope
- **Model 01 matches the Ektar H35's outside size almost exactly.** Both are 110 × 62, and depth is 38.4 mm with the lens against 39. [preview] against [estimate, 9]. This is the strongest evidence that the *feature set* (half-frame, 22 mm f/9.5, flash on 1× AAA) packages in this envelope. It says nothing about *this layout*: I found no published internal drawing of the H35.

### Film path: depth stack (front to back) — FAILS as modeled, about 7–8 mm short [estimate]
- The rewind crank sits at (33, 0, 0) [preview]. A rewind fork has to be coaxial with the cartridge spool, so the **cartridge axis is at x = 33, z = 0**. With a Ø25 cartridge [3], the cartridge occupies z −12.5 to +12.5 and x 20.5–45.5 [estimate].
- **Assumption (not sourced; to be checked on a real camera and in the mockup):** the film leaves the cartridge lip roughly tangent to the back of the shell. That puts the film plane near the rear face of the cartridge, at z ≈ −12 to −12.5.
- A 22 mm lens focused at 1 m to ∞ needs the film about 22.0–22.5 mm behind its rear principal plane (thin-lens arithmetic). With the film at z ≈ −12.5, the lens's principal plane has to sit at about **z ≈ +10**, roughly **7 mm behind the front face**. As modeled, the optics sit at z ≈ 17–21, *on* the surface, which puts focus at about z ≈ −4. A film plane at −4 would push the cartridge front to about z ≈ +21, outside the body.
- **Result:** the modeled shallow lens and the modeled cartridge position can't both be right. The likely fix doesn't change the outside of the camera: keep the bezel and recess the lens and shutter about 7 mm into the body behind a deeper baffle tunnel, so the inner baffle goes from 2.7 mm deep to about 9–10 mm. This is a `3d-designer` change, flagged as an estimate.
- Behind the film plane, from z −12.5 to the back face at −17, there are about **4.5 mm for the pressure plate, door and wall** [estimate]. That is tight but in the normal range for compacts. I have no published figure for this.

### Film path: film door — FAILS as modeled [preview + estimate]
- The door seam is **98 × 39 mm, from y 4 to 43** [preview].
- The film is 35 mm wide [1]. Centred on the lens axis (y = 25), it runs from y 7.5 to 42.5. **That leaves 0.5 mm between each film edge and each door edge**, with no room for the light-trap rim or the pressure-plate frame [estimate].
- The cartridge is about **45 mm tall** [3], and the standard may allow up to about 48 mm with hubs [1, labels uncertain]. It **can't drop straight in through a 39 mm opening**. Tilting it in would need a pocket that extends 3–6 mm beyond both door edges, and the top pocket would sit right where the eyepiece and flash are.
- The door is wide enough: the opening spans x ±49, and both the cartridge (x 20.5–45.5) and the take-up (below) are exposed.
- **Consequence:** the door needs to be about **47–50 mm tall** [estimate], which would put its top edge at about y 50. That runs into the eyepiece (y 45.1–57.7 at x −3.3 to 7.3) and reverses Caitlin's earlier decision that the "film door stops 2 mm below the eyepiece" (record 4.3). There are three ways out: notch the door around the eyepiece, carry the eyepiece in the door, or wrap the door over the top edge. **Decision for Caitlin.**

### Film path: gate and half-frame aperture [estimate]
- The half-frame gate is 18 × 24 on the lens axis (2, 25): x −7 to 11, y 13–37. It is portrait, because the film runs horizontally, which matches the upright finder.
- From the cartridge edge (x 20.5) to the gate edge (x 11) there are 9.5 mm for the outer rail and film guide. That's fine.
- An image circle of at least 30 mm (the 18 × 24 diagonal) is needed; the lens size isn't constrained by this.

### Film path: take-up spool [estimate]
- I assume the take-up sits under the advance lever's pivot, at x = −29 and z = −1 [preview]. That's common, but it isn't the only possible layout.
- A full roll is 1605.5 mm × 0.14 mm ≈ 225 mm² of film cross-section [1, 2]. Wound on a 12 mm core (my assumption), that makes a roll about Ø20.7. On a 15 mm core it's about Ø22.6.
- Centred at x −29, the roll runs from x −39.4 to −18.6. That clears the gate (x −7) by 11.6 mm, which leaves room for a sprocket. The take-up fits in both width and depth.
- **Half-frame advance (mechanism):** 19.0 mm per frame [1]. A sprocket metering 38 mm per turn turns 180° per frame. A 70° lever stroke [preview] therefore needs about a 2.6:1 step-up gear train. That is plausible, and it supports record 4.4 ("half-frame moves the film half as far") [estimate].
- **Frames per roll:** 36 × 38 mm ÷ 19 mm = 72. The "72 exposures" claim is consistent with the format [estimate, 1, 2].

### AAA cap and cell — MARGINAL, 0 to 2 mm short [estimate]
- **Cap:** seam ring Ø12.6–13.5 at (−13, base, 7) [preview]. Its front edge is at z 13.75, which is 0.25 mm inside the start of the 3 mm bottom bevel (z 14) [preview].
- **Cell, loaded upright:** x −18.25 to −7.75, z 1.75–12.25 [preview + 4]. Its height is 1.5 (assumed base wall) + cap seat + 44.5 [4] + contact spring, so the top lands at about **y 48–50** [estimate]. The top deck around it is clear: the lever hub runs x −36.4 to −21.6, and the finder tunnel runs x −3.7 to 7.7 [preview].
- **Against the take-up:** with the roll centred at x −29 and Ø20.7, the roll's edge is at **x −18.6**. The cell's edge is at **x −18.25**. That leaves **0.35 mm** for a chamber wall and clearance, where at least 1–1.5 mm is needed [estimate]. This **collides by about 1–1.5 mm** if the take-up is under the lever. If the take-up moves 2 mm toward −x, or the cap moves 2 mm toward the lens (x ≈ −11), it clears.
- **Against the lens and light box:** with the lens recessed as above, the light cone from the rear element to the 18 mm-wide gate reaches about x −3.8 at the cell's rear face (z 1.75). That leaves about 4 mm between the cone and the cell for the light-box wall and the shutter [estimate]. **The shutter is unknown.** A swinging-blade shutter (the H35 has a fixed 1/100 s [9]) needs room for the blade to swing. If it swings toward −x, it lands exactly where the cell is. **No source found; this is unvalidated.**
- **Against the lens surround:** seen from the front, the cell sits inside the Ø36 surround's footprint (x −16 to 20) [preview]. The lens and shutter module behind the front shell must stay within about Ø19 on that side.
- **Against the film chamber:** the cell (x ≤ −7.75) is on the opposite side of the lens from the cartridge (x ≥ 20.5), so there is no conflict [estimate].
- **Cap threads:** a Ø12.6 cap over a bore of at least Ø11 (10.5 cell plus clearance) leaves about **0.8 mm of wall for a thread or bayonet** [estimate]. That's thin for a moulded plastic coin-slot cap. I expect the cap needs to grow to about Ø15–16, but this is unsourced; confirm with faculty or a mockup. It can't grow toward the front without running into the bevel, so it would have to grow toward the back or sideways.

### Flash: tube, reflector, capacitor, charge circuit — PLAUSIBLE, not proven [estimate]
- **Tube:** the modeled tube is about 19 mm overall and Ø1.7. A real disposable-class tube is about 22 mm long and Ø3.15 [5]. **The modeled tube is undersized.** It's behind a ribbed lens, so the render barely changes, but the 23.2 mm reflector opening leaves only 0.6 mm per side for a 22 mm tube. The reflector needs to run past the window inside the body to hold the tube's leads and clips. That's easy, because the window is 26 mm wide.
- **Reflector against the cartridge:** I assume the reflector is about 5–6 mm deep (no source), so z ≈ 10–15.5 at y 44.6–58.2. The cartridge's top front corner (z up to 12.5, top at about y 47.5 if the 45 mm shell is centred on the film) overlaps the **reflector's lower lip by about 3 × 2.5 mm** [estimate]. The fix is to raise the cartridge 1–2 mm or shape the lower lip of the reflector. Check this in a cross-section.
- **Capacitor:** to match the tube's 8 W·s maximum [5], E = ½CV² gives 80 µF at 330 V ≈ 4.4 J and 137 µF ≈ 7.5 J. Sizes are **10 × 30 to 12.5 × 30 mm** [6].
  - **Best slot:** lying along x **above the cartridge and behind the reflector**, at x about 18–50, y about 48.5–60.5 (12 mm of height if the top wall is 1.5 mm), z −15 to −5 [estimate]. A **Ø10 cap fits** (80 µF at 10 × 30, or 114 µF at 10 × 40). A Ø12.5 cap has no vertical clearance at all. **This points to a ≤ Ø10 capacitor, so about 80–114 µF.**
  - **Second slot:** standing upright at the take-up end, x about −53.5 to −40.5, which is 13 mm wide. It shares that space with the lever and shutter linkage at x −29.
- **Charge circuit:** a 1.5 V cell can't charge a capacitor to about 300 V directly. It needs an oscillator, a step-up transformer, a rectifier, the trigger coil and the ready LED. **I found no published board size**, so this is unvalidated. Whatever slot the capacitor doesn't use (above) is the candidate for the board. The flash-ready LED at (14, 51.4, back) is next to the top slot, which works [preview].
- **Flash switch:** it sits at (33, 33.6), **directly in front of the cartridge**. Between the cartridge front (z 12.5) and the inner front wall (about z 15.5) there are about 3 mm for the slider and its contact [estimate]. That's tight. Moving the switch off the cartridge, toward x ≈ 15, would help, but that conflicts with the logo and switch alignment Caitlin chose (record 4.3). **Decision for Caitlin if the cross-section confirms it.**
- **Power claims:** I can't support any flash count per AAA, recycle time, guide number or battery life. None is sourced, and none was measured. **The site must not state them.** "One AAA, for the flash only; the camera works without it" matches the H35 precedent [9].

### Other mechanism notes
- **Frame counter against the finder:** the counter (Ø8.8 at x 2, top) sits right over the finder tunnel (top at y 58.6) [preview]. With a 1.5 mm top wall (assumed), there's only about **1.9 mm** under the top for the counter's disc and ratchet [estimate]. That's probably not enough. Caitlin chose the counter-on-lens-axis layout (record 4.4), so this is **her decision**. One option is to drop the finder about 2 mm, if the door question allows it.
- **Rewind:** a crank folded flat under the cartridge is fine coaxially. A real fold-flat handle needs a recess about 2–3 mm deep, not the 0.5–0.75 mm modeled [estimate, no source]. That lifts the chamber floor about 2 mm, adding to the vertical squeeze in the door finding.
- **Rewind release** at (10, base, −8): it's under the right edge of the gate, not on the take-up side where the sprocket clutch usually is. It needs a linkage to the sprocket at about x −10 to −15. This is plausible but unvalidated [estimate].
- **Door hinge and latch:** hinged at the −x end, latched on the +x end face (z −7) [preview]. The latch has to reach around the 11 mm corner to the door edge at x 49. This is plausible.

### Manufacturability [estimate, no published figures used]
- **Moulding draft isn't modeled.** The walls are straight extrusions. Draft, wall thickness and rib layout all need faculty or moulding-guide numbers; I haven't invented any.
- **Parting line** at z −12: a 29 mm front shell and a 5 mm back shell carrying the door. That is consistent with a two-shell ABS body [preview].
- **No visible screws** (record 4.8, step 10): the fasteners have to be hidden, for example inside the film chamber behind the door, as snap fits, or as welds. Unvalidated.
- **Tripod socket:** the record says there is one; the model has none. If it comes back, ISO 1222 needs a 1/4-20 insert with a recess of at most Ø12 [8], anchored in the front shell's floor. The free base area is around x 0–10, but the "01 / 35mm half frame" lettering sits there now [preview].

## 3. The blocking assumption
**A real 135 cartridge can be loaded through the film door and sits in front of a correctly focused film plane, in the 34 mm body, at the positions modeled.**

Why this one: the film path is the camera. The cartridge is the largest fixed part, and at the arithmetic level it already fails twice: the 39 mm door against a 45 mm cartridge, and the shallow lens against a cartridge axis at z 0. If it's wrong, the door, eyepiece, lens depth, flash lip and counter all move. The AAA and flash questions depend on where the cartridge and take-up end up, so settle this first.

## 4. Bounded test proposed (not run; needs Caitlin's hands)
**Test: 1:1 foam-core mockup with a real cartridge.**
- **Inputs:**
  - one real 135 cartridge (an expired roll is fine) and a strip of 35 mm film, or 35 mm-wide paper
  - calipers, from the shop or faculty; a ruler gives a rougher result
  - a foam-core box with **inside** dimensions 107 × 59 × 31 (the 110 × 62 × 34 body minus an assumed 1.5 mm wall)
  - a back panel with the door opening cut at the modeled **98 × 39, r5, 4 mm up from the base**
  - marks for the lens axis (x 2, y 25) and the cartridge axis (22 mm in from the outside of the latch end, centred front to back)
- **Steps:**
  1. Caliper the cartridge: shell Ø, shell length, and overall length with hubs. These would be our first **physical measurements**.
  2. Try to load the cartridge through the 39 mm opening.
  3. Lay the cartridge on its axis mark with its lip toward the gate. Run the film strip from the lip across the gate position and measure where the film plane falls, front to back.
- **Expected result:** the cartridge won't pass straight through 39 mm. The film plane lands about 12 mm behind the cartridge axis, about 4–5 mm in front of the back face.
- **What it establishes:**
  - the real cartridge envelope
  - the minimum door height (measure the smallest opening that lets the cartridge drop straight in)
  - the true film-plane position, and from it how far the lens must be recessed
- **What stays unchanged:** the 3D model and the 110 × 62 × 34 exterior. Nothing is edited until the results come back.
- **Optional, same session, recorded separately:** stand an AAA at the cap position (x −13: 15 mm toward the shutter end from the lens axis, and 10 mm behind the outside of the front face) and see whether it crowds a roll-sized cylinder (about Ø21) centred under the lever position. That gives early data for the AAA marginal finding. It doesn't replace the cross-section below.
- **Where faculty guidance helps:**
  - typical pressure-plate and door stack depth
  - whether a tilt-in cartridge pocket is acceptable, or a full-height door is expected
  - access to a real half-frame camera (Ektar H35, Olympus Pen) to open and compare
- **Follow-up for `3d-designer`, a geometric preview only:** a temporary horizontal cross-section at y = 25 with proxy solids for the cartridge (Ø25 × 45 at x 33, z 0), the take-up (Ø21 at x −29), the AAA (Ø10.5 × 44.5 at x −13, z 7), and the film plane from the mockup. This must not touch the exterior or be published.

## 5. Still physically unvalidated
- Cartridge envelope, film-plane position and door height (all from the test above).
- The pressure-plate and door stack depth behind the film.
- AAA clearance against the take-up chamber and the shutter blade's swing. The shutter type and blade travel are unknown.
- Coin-slot cap thread and wall thickness, and the contact spring length.
- Flash board size, and the capacitor's final value and position. The reflector's lower lip against the cartridge.
- Flash performance: charge time, flashes per cell, guide number. **None can be claimed on the site.**
- Frame counter depth under the top wall.
- Rewind crank recess depth; the rewind-release linkage.
- Moulding draft, wall thickness, hidden fastening.
- Tripod socket: missing from the model, listed in the record.

## 6. Decisions for Caitlin
1. **Door height.** It has to grow to about 47–50 mm, which reverses "door stops 2 mm below the eyepiece". Pick one: notch the door around the eyepiece, put the eyepiece in the door, or wrap the door over the top edge.
2. **Lens depth.** Approve `3d-designer` recessing the optics about 7 mm behind the existing bezel, through a deeper baffle tunnel. The exterior look stays essentially the same.
3. **AAA position.** Accept a move of about 2 mm toward the lens (x ≈ −11), or keep it and accept the risk until the cross-section checks it.
4. **Frame counter.** Keep it on the lens axis over the finder (needs more depth), or move it.
5. **Tripod socket.** Add one to the model, or correct the record (section 3.4) to say there isn't one. Logging this is `log-decision` work for whoever owns it.
6. **Site copy.** Agree that no flash, battery-life or recycle numbers go on the product page until they're sourced or tested.
7. **Run the mockup** in section 4 (Caitlin's hands, about one hour of foam core). Whether to ask faculty to review it is your call.

Design changes above go to `3d-designer` only after Caitlin decides. Nothing in the model was edited.

## Sources
1. ISO 1007:1979, *Photography — 135-size film and magazine* (iTeh sample PDF, OCR): https://cdn.standards.iteh.ai/samples/5471/7a0511be7f66486ea22ffd527fa3c945/ISO-1007-1979.pdf (current edition ISO 1007:2000: https://iteh.ai/catalog/standards/iso/49c631d0-c653-408e-bec7-eb28ef205d25/iso-1007-2000)
2. Wikipedia, 135 film: https://en.wikipedia.org/wiki/135_film
3. Museums Victoria, Kodak Super-XX 135 film cassette, 45 mm × 25 mm: https://collections.museumsvictoria.com.au/items/2090882
4. Panasonic LR03XW (AAA) product page: https://energy.panasonic.com/na/business/products/dry/models/LR03XW
5. Don Klipstein, xenon flash guide (BGA 0013 tube, disposable-camera capacitors): https://donklipstein.com/xea.html
6. Nippon Chemi-Con PH series photoflash capacitors catalogue: https://www.chemi-con.co.jp/products/relatedfiles/capacitor/catalog/PH-LL-j.PDF
7. Wikipedia, Photoflash capacitor: https://en.wikipedia.org/wiki/Photoflash_capacitor
8. ISO 1222:2010, *Photography — Tripod connections* (iTeh sample PDF): https://cdn.standards.iteh.ai/samples/55918/c73a7958dcef45ada49bf2fdcc959786/ISO-1222-2010.pdf
9. B&H, Kodak Ektar H35 specs: https://www.bhphotovideo.com/c/product/1714484-REG/kodak_rk0101_ektar_h35_half_frame.html
