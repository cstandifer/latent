# Modern architecture for Models 03 and 04: pressure test of "built to be opened"

Owner: film-camera-expert. Written Nov 30, 2026. Research only.
Nothing was edited outside this file. `model-03.md` and `model-04.md` are unchanged; the spec changes below are **recommendations for Caitlin**, and several of them reverse items she approved on Nov 25 and Nov 29 (cloth shutter, match needle, one SR44).

**Labels**
- **Verified**: a cited source I read in this pass says so (source number in brackets).
- **Verified (secondary)**: Wikipedia or a press article, not the maker.
- **Typical**: commonly true, not sourced in this pass.
- **Estimate / Opinion**: mine. No source.
- **Unknown**: not found. How to find out is stated.

## Short answer

The premise survives, with three corrections.

1. **"Sealed" is the wrong word.** A mechanical camera is adjusted, not just assembled. Call them serviceable sub-assemblies with documented adjustment points. "Sealed modules" reads as swap-not-repair, which is the opposite of the claim.
2. **New technology does not make a mechanical shutter better. It makes everything around it better.** Every new-production camera I checked except Leica's uses an electronically controlled shutter. Staying mechanical is a value choice (fires with no battery, repairable without a part that goes out of production), and the copy should say so plainly instead of implying mechanical is the modern option.
3. **The LED meter needs 3 V.** Every LED-readout reference found runs on two SR44 cells or one 3 V lithium cell. The current spec's single SR44 does not carry over.

## 1. How recent new-production film cameras are built

### Pentax 17 (2024, $499.95)
- Top and bottom covers "made of solid magnesium alloy"; 290 g. **Verified (secondary)** [1]. A reviewer describes the rest of the body as "made almost entirely of plastic" **Verified (secondary)** [3].
- Shutter: "electronic in-lens shutter with speeds from 4 seconds to 1/350", flash sync 1/125, one CR2 battery **Verified (secondary)** [1][3]. It does not fire without a battery (**typical** of electronic shutters; not stated in the sources).
- Manual wind lever, kept to recreate the feel of a traditional film camera **Verified** (Ricoh feature page) [4].
- Reuse rather than invention: the advance lever "is the same one used on the Auto 110"; the rewind assembly is mechanically identical to the LX; the lens is based on the Espio Mini. Pentax "called back retired camera designers" and had to "spin up manufacturing for parts that have long since been out of production" **Verified (secondary)** [1].
- Teardown (Jeff Dorsky, reported by PetaPixel): metal gears and non-proprietary "standard cross-drive screws"; one special tool (a lens spanner) for "a single retaining ring" on the top plate; modern parts are "zero insertion force (ZIF) electrical connectors, a 32-bit microcontroller, and a motorized lens assembly"; old-school parts are "potentiometers for dials" and "free-soldered wires". Verdict quoted: "built to last, but easy to repair" **Verified (secondary)** [2].

What this means for Latent: the nearest real precedent for "built to be opened" exists, and what the teardown praised was plain screws, metal gears, connectors instead of solder, and no parts that spring out when a plate comes off. It did not praise a module count.

### MiNT Rollei 35AF (2024)
- Gary Ho: "it would be counterproductive not to leverage these technological improvements", but "we are careful not to make the Rollei 35AF feel too much like an electronic device" **Verified** [5].
- Shutter and meter were reused from MiNT's instant cameras, which "significantly reduced the R&D time" **Verified** [5]. So the shutter is electronic.
- "'traditional' autofocus modules were no longer being produced"; the team "was close to calling off the project because of this" and used an expensive lidar part instead. "We dedicated nearly 5 years to this project." **Verified** [5].

What this means for Latent: this is the strongest evidence in the whole pass for keeping electronics minimal and generic. A specialised electronic module went out of production and nearly killed a camera. A photodiode, an op-amp and three LEDs will still be buyable in 30 years (**opinion**).

### Leica M6 (2022), MP, M-A
- 2022 M6: "Focal plane shutter with rubber liner, mechanically controlled", 1 s–1/1000, sync "up to 1/50 s"; "Top cover and bottom cover: brass"; meter cell "Silicon photo diode with convex lens to the top left behind the camera bayonet" reading a 12 mm spot on the first curtain; "adjustment using LED light balance"; two SR44 or one DL1/3N; 575 g **Verified** [6].
- The reissue is "based on the technology of the Leica MP"; the original M6 used magnesium-alloy plates and the reissue uses brass **Verified (secondary)** [8]. Other sources say the original plates were zinc; I did not resolve this. Either way the 2022 camera moved to brass.
- M-A (2014): "doesn't offer any electronics whatsoever"; about $4,700 body only in 2018 **Verified (secondary)** [9].

What this means for Latent: the one maker still building mechanical focal-plane shutters modernised the finish and the meter electronics, kept the shutter mechanical, and went back to brass because buyers want it. It also charges roughly ten times Model 04's price. The "concept pricing" label already covers this.

### Lomography Lomo MC-A (2025, $549)
- "features a metal body"; "Film advance is manual via a lever"; speeds bulb to 1/500; auto, aperture-priority and manual modes; "powered by a USB-C rechargeable CR2 battery" **Verified (secondary)** [10]. Shutter type is not stated in the source (**unknown**; almost certainly electronic, **opinion**).

### WideluxX (prototype 2025)
- "Turns out, making a brand-new mechanical camera is no quick job!"; changes are "a series of tweaks" from technicians' feedback to make it easier to use and maintain **Verified** [11]. No detail on parts, materials or methods was published there (**unknown**).

### Pattern across all of them
| | Kept manual/mechanical | Modernised |
|---|---|---|
| Pentax 17 | wind lever, rewind, metal gears, plain screws | electronic shutter, MCU, ZIF connectors, magnesium covers |
| Rollei 35AF | manual controls, metal body | electronic shutter, lidar AF, OLED |
| Leica M6 2022 | the whole shutter and transport | meter electronics, finish, brass covers |
| Lomo MC-A | wind lever, metal body | AF, rechargeable cell |

Nobody published a module count or a single-screw claim. Nobody outside Leica ships a new mechanically timed shutter. No factory tour or engineering teardown of a new mechanical shutter was found in this pass (**unknown**).

## 2. Shutter for Model 04: vertical metal blade vs horizontal cloth

### Evidence
| | Horizontal cloth | Vertical metal blade (mechanical) | Source |
|---|---|---|---|
| Travel | 36 mm, about 18 ms | 24 mm; Copal Square 7 ms; FM2 3.6 ms | Verified (secondary) [12] |
| X sync | 1/60 nominal, about 1/50 real | Copal Square 1/125; FM2 1/200; FM2N 1/250 | [12][13][14] |
| Top speed | normally 1/1000 | Square "can reach 1/2000 s, though most were derated to 1/1000 s for reliability"; FM2 1/4000 | [12] |
| Module-ness | Leica-type shutters are "inseparable from the camera body" | blade shutters "had an independent mechanism, like lens shutters" | **Verified**, Nikon [15] |
| Sun damage | titanium (not cloth) means "no danger of the sun burning a hole in the curtain" | metal, same benefit | **Verified**, Nikon [16] |
| Drawbacks | slow sync | Nikon lists lower durability and more stray light with the mirror up as historical drawbacks; Squares "were originally bulky in size and noisy" | [15][12] |
| Battery | none needed | none needed when mechanically timed | see below |

"Works without a battery" still holds. Nikon FM (1977): "Being mechanical, the FM needs no batteries to operate", 1–1/1000, sync 1/125 [17]. FM2: "purely mechanical focal plane shutter", "operable without batteries" [14]. FM10: mechanical, 1–1/2000 plus B, sync 1/125, batteries "power only the light meter" [18]. FM3A: "Bulb, 1 to 1/4000 s. mechanical control" without a battery [19]. All **verified (secondary)** except the FM3A (Nikon).

What 1/4000 actually cost: Nikon and Copal started the high-speed study in 1977 for a 1982 camera. Aluminium alloy "was not accepted due to insufficient strength", so they etched a honeycomb into titanium foil. The planned 1/250 sync shipped as 1/200 "with some allowance" and only reached 1/250 in 1984 **Verified**, Nikon [13]. Aluminium blades at 1/4000 came later with a Copal joining process [13][14]. The F4's blades were carbon-fibre epoxy [15].

Reliability: "the best mechanical shutters were rated for 150,000 cycles" [12]. The FM2N "has a long-standing reputation for reliability" [14]. No head-to-head cycle data for cloth vs blade was found (**unknown**). Forum opinion is split: blades are ruined by a fingertip where a curtain shrugs it off [20] (**forum opinion, not evidence**).

Sound and feel: **opinion/typical**. A blade shutter is a shorter, sharper, more metallic snap; cloth is a softer two-part clack. In an SLR the mirror dominates either way. The "how it feels" paragraph in `model-04.md` would need rewriting.

### Recommendation
**Change to a mechanically timed vertical metal blade shutter. B, 1–1/2000. X sync 1/125.**

- Why not 1/4000 and 1/250: that is FM2N performance, which took the largest shutter maker and Nikon about seven years and exotic blades. A small brand claiming it invites exactly the distrust point 6 is about. 1/2000 with 1/125 is verified as achievable in a mechanical, battery-free unit by the Cosina-built FM10 [18].
- Fallback if Caitlin wants the most conservative number: 1/1000 with 1/125 (Nikon FM class [17]).
- Blades: aluminium alloy (**estimate**: adequate at this speed, since aluminium later ran at 1/4000 [13]). Do not claim titanium.
- Gain for the buyer: one stop faster top speed (f/1.8 in daylight on ISO 400 is still out of reach, but ISO 100 is not; **calc**: sunny-16 at ISO 100 and f/1.8 needs about 1/6400, so say "wider apertures in bright light", not "wide open in sun"), daylight fill flash at 1/125 instead of 1/60, no cloth to pinhole.
- Meter range follows: the camera can make up to log2(22² × 2000) = EV 19.9 (**calc**). EV 3–18 metering can stay.

### What it changes elsewhere (for hardware-engineer and 3d-designer)
- The two Ø8 drums at x ±24 go away. That relieves the −x width budget hardware called "a marginal pass" (**estimate**).
- Blades need stowage above and below the gate, and the unit is thicker than the 2 mm curtain allowance in the depth stack. Real unit thickness and height are **unknown**: measure a Nikon FM/FM10 or Nikkormat shutter unit, or find a Copal Square drawing. The FM2 is 142.5 × 90 × 60 and Model 04 is 138 × 88 × 50, so the 50 mm depth and the 7 mm rear-lens limit need a re-check before anything is modelled.
- Exploded view item 8 becomes one shutter cassette with blades travelling in y, not two curtains sliding in x.
- Speed dial gains 2000; the X mark moves from 60 to 125.

## 3. Meter readout

### Evidence
- Leica M6 2022: three LEDs, five states. "Only the round LED in the middle will light if the exposure setting is correct"; the triangles "give the direction of rotation of the aperture ring and shutter-speed dial". States: under by at least one stop, under by ½, correct, over by ½, over by at least one. A battery-shaped LED warns of low cells. Meter wakes on a tap of the release, stays on "approx. 14 s", works only with the shutter cocked, and is off at B **Verified** [7].
- Nikon FM2: pair of silicon photodiodes, "five LED exposure displays" using +, o, −; a light press wakes it and it switches off about 30 s later; off at B **Verified (secondary)** [21].
- FM, FM2, FM10 and M6 all run their LED meters on two SR44/LR44 or one 3 V 1/3N cell [6][14][17][18][21]. I found no LED-readout camera on a single 1.55 V cell. This matches hardware's assumption that LEDs need more than one SR44 gives (`research/hardware/model-04.md`).
- Counter-evidence: Nikon kept a needle in the 2001 FM3A because experienced users valued it; a needle's position "helps to intuitively understand" how far off you are **Verified** [19].
- Cell: silicon photodiode in the M6, FM2 and FM10 [6][18][21]. CdS is already ruled out under RoHS in the hardware notes. Nothing found changes that.

### Recommendation (both cameras)
**LED triad with five states, shared between 03 and 04.** It removes a custom moving-coil part that is an open problem in both specs (model-03 open question 1, model-04 open question 6), has no moving part to knock out of calibration (**typical**), and one meter board serves both cameras, which is the premise working for real.

- **Model 04 finder:** right edge, vertical: + / dot / −. Dot alone is correct; dot with + or − is half a stop off; + or − alone is a stop or more. TTL, full aperture, as now.
- **Model 03 finder:** the same three marks at the right edge of the bright-line frame. This is a real change in what the user learns: the current needle points at an f-number to set; a triad only says more or less. It also means the aperture ring must be coupled to the meter (a resistor track, as Pentax does with "potentiometers for dials" [2]), where a needle-and-scale display only needs speed and ISO coupled (**estimate**).
- **Battery: two SR44, or one CR1/3N, in one bottom cap.** Replaces "one SR44". Alternative is a boost converter on one cell, which adds a part and a failure point (**opinion**).
- **Low-battery warning:** the centre dot blinks (**assumed**; the M6 uses a separate battery LED [7]). Replaces the battery-check lamp and button on 03.
- **Wake and timeout:** keep the Nov 29 lever stand-off decision as the master switch, and add half-press wake with a 15–30 s timeout (M6 14 s, FM2 30 s). Meter off at B.
- **Colour:** red or amber. Not teal: teal means press. Flag to `brand-ux-designer`.
- **No microcontroller.** A comparator circuit, no firmware (**opinion**, supported by the MiNT obsolescence story [5]). "No firmware" is a better line than "flex circuit".

Honest cost: the needle is more charming, shows magnitude continuously, and is what the K1000 buyer expects. If Caitlin prefers it for 04, the camera still works; the custom galvanometer stays an open sourcing problem.

## 4. Model 03 leaf shutter: is there a modern battery-free approach?

**No newer mechanical approach was found.** Every recent leaf or in-lens shutter is electronic: Pentax 17 [3], Rollei 35AF (reused instant-camera shutter) [5], Intrepid I-0 ("The electronic shutter is compatible with all Copal 0 size lenses", top speed 1/125, made because old mechanical shutters are "not getting any younger") [22]. Copal's mechanical leaf production has ended (already in `research/hardware/model-03.md`).

So a mechanical leaf shutter in 2026 is a clockwork design from the 1960s made with better tools. What can honestly be modernised while staying mechanical and battery-free (all **estimate/opinion**, none sourced):
- Run the blades dry with low-friction coatings. Oil migrating onto blades is the classic failure of old leaf shutters (**typical**, unsourced).
- Make the shutter one removable cassette between the lens cells, cocked by the transport, with timing adjustment reachable from the front.
- Keep the Nov 29 choice of no slow-speed escapement (B, 1/8–1/500). Fewer parts is the modern move here.
- **Keep 1/500.** All three reference cameras top out at 1/500. Do not claim 1/1000.

Its real advantages need no modernising: flash sync at every speed and a quiet release (already in the spec).

## 5. What a thoughtful designer would simplify

Line-up rule and full manual operation are untouched by all of these.

| Idea | Basis | Label |
|---|---|---|
| One meter language in both finders (same three marks) | section 3 | recommendation |
| One battery type and one cap design on 03 and 04 | M6 and FM2 use the same cells [6][21] | recommendation |
| Meter off at B, auto timeout, no separate on/off switch | M6, FM2 [7][21] | verified precedent |
| Low-battery shown in the finder; drop 03's check button | M6 [7] | verified precedent |
| Loading aid without Quick Load parts: a multi-slot take-up spool, a printed index mark for the leader tip, and the rewind crank visibly turning as a film-moving check | not sourced | typical / opinion |
| X speed marked on 04's dial (125) | K1000 marks its sync speed (existing spec) | verified precedent |
| Metric-first focus scale with one depth-of-field pair, fewer engraved numbers | none | opinion |
| No DX reader, no modes, no screen, no USB-C | Pentax 17 keeps manual ISO [4]; Rollei 35AF has an OLED [5]; MC-A has USB-C [10] | opinion: these would break the premise |
| Exterior covers come off with one common driver; repair guide published | Pentax 17 teardown [2] | recommendation |

## 6. Push-back on the proposal

| Proposal point | Verdict | Why |
|---|---|---|
| "Built to be opened" | **Keep** | Matches what the Pentax 17 teardown praised [2]. |
| "About seven sealed modules" | **Change** | "Sealed" contradicts "opened". Rangefinder, shutter timing and meter all need adjusting after assembly (**typical**). No maker publishes a module count; do not quote "seven" as a spec. Say "serviceable sub-assemblies". |
| Lens + shutter module (03) | **Keep** | Leaf shutters were self-contained units [15]. |
| Shutter module (04) | **Keep, only with the blade shutter** | Nikon: blade shutters are independent mechanisms; Leica-type cloth shutters are "inseparable from the camera body" [15]. A modular cloth shutter would be a false claim. |
| "Top controls" module | **Change** | The top cover is a cover. Lever, release and dial are mounted to the chassis and transport (**typical**). Fold it into "covers" and "transport". |
| One transport gear cassette | **Keep, reworded** | Lever to sprocket, take-up, counter and cocking is how wind trains work. But it has interfaces the story must not hide: on 03 the cocking drive crosses into the lens barrel; on 04 it also resets the mirror; the counter reset comes from the back door. Gears must be metal: FM2 "hardened metal gears", Pentax 17 metal gears [14][2]. |
| One screw type | **Change** | Unrealistic as stated (covers, lens rings and mechanism screws differ; even the Pentax 17 needs a lens spanner [2]). Honest version: standard, non-proprietary screws, one driver for the exterior, no glue. |
| 04 vertical blade shutter | **Keep, with numbers** | Section 2. B, 1–1/2000, X 1/125. |
| Three LEDs, silicon photodiode | **Keep, with a battery change** | Section 3. Needs 3 V. |
| "On a flex circuit" | **Change** | Not a selling point. The Pentax 17 mixes boards, a ribbon cable, ZIF connectors and soldered wires [2]. Say "one small meter board on a connector, no firmware". |
| "Modern materials" | **Change** | Too vague, and risky: Leica moved to brass covers in 2022 [6][8]; Pentax uses magnesium covers [1]. Name them: machined aluminium chassis, brass or aluminium covers, metal gears, aluminium blades. |

**What an enthusiast buyer would distrust** (**opinion**, informed by the sources above):
- Plastic gears or a plastic chassis under metal covers. The Pentax 17 gets called "almost entirely plastic" in reviews despite magnesium covers [3].
- The words "sealed" and "module", which sound like non-repairable swap units.
- A 1/4000 or titanium claim from a new brand.
- Any firmware, screen, rechargeable cell or proprietary part. The MiNT AF-module story is the cautionary tale [5].
- $299 and $499 for mechanically timed shutters. Only Leica makes one today, at several thousand dollars [9]. The concept-pricing label must stay next to the specs.
- "Works without a battery" stated without the caveat that the meter does not.

## Recommended spec changes (for Caitlin to decide; not applied)

| Camera | Item | Now | Recommended | Basis |
|---|---|---|---|---|
| 04 | Shutter | horizontal cloth, B, 1–1/1000 | vertical metal blade, mechanically timed, B, 1–1/2000 | verified precedent (FM10) |
| 04 | X sync | 1/60 | 1/125 | verified precedent |
| 04 | Meter display | needle between + and − | three LEDs, five states | verified precedent (FM2, M6) |
| 04 | Battery | one SR44 | two SR44 or one CR1/3N | verified precedent |
| 03 | Meter display | needle on an f-number scale | same LED triad | recommendation |
| 03 | Battery | one SR44 plus check lamp | two SR44 or one CR1/3N; finder low-battery blink | verified precedent / assumed |
| 03 | Aperture ring | uncoupled | coupled to the meter | estimate |
| 03 | Shutter | mechanical leaf, B, 1/8–1/500 | no change | section 4 |
| both | Meter wake | lever stand-off | stand-off as master switch plus half-press, 15–30 s timeout, off at B | verified precedent |
| both | Language | "sealed modules", "one screw type", "flex circuit" | "serviceable sub-assemblies", "one driver for the covers", "no firmware" | section 6 |

Schedule note: today is Nov 30 and only polish is allowed after Dec 8. The 04 shutter change touches hardware's depth stack and the exploded view. If there is no time for hardware to re-check, the lower-risk path is to adopt the LED meter and the wording changes now and log the blade shutter as a decided-but-unchecked concept.

## Unknowns and how to close them
1. Thickness and height of a mechanical vertical blade shutter unit. Measure a Nikon FM, FM10 or Nikkormat unit, or find a Copal Square drawing.
2. LED forward voltage and current budget on 3 V, and battery life with the timeout. `hardware-engineer` calc.
3. Whether the FM2's lever stand-off also locks the release (I did not text-verify it). Check the FM2 manual on butkus.org.
4. Whether the original M6 plates were zinc or magnesium. Check Leica's original M6 data sheet.
5. Head-to-head durability data, cloth vs blade. Not found; may not exist publicly.
6. Lomo MC-A shutter type. Check Lomography's spec sheet.
7. The Leica press release and a Pentax Forums engineering article would not load in this pass; nothing is cited from them.

## Sources
1. PetaPixel, Pentax 17 announcement (Jun 17, 2024): https://petapixel.com/2024/06/17/the-pentax-17-is-a-new-half-frame-film-camera-two-years-in-the-making
2. PetaPixel, Pentax 17 teardown (Aug 15, 2024): https://petapixel.com/2024/08/15/this-is-whats-inside-the-new-pentax-17-film-camera/
3. Kamerastore, Pentax 17 specifications and details: https://kamerastore.com/en-au/blogs/posts/pentax-17-specifications-details
4. Ricoh Imaging, Pentax 17 features: https://www.ricoh-imaging.co.jp/english/products/pentax17/feature/
5. Analog Forever Magazine, interview with Gary Ho of MiNT: https://www.analogforevermagazine.com/features-interviews/mint-camera-the-rollei-35-af
6. Leica M6 (2022) technical data: https://leica-camera.com/sites/default/files/pm-14029-EN_Tech-Data_M6.pdf
7. Leica M6 (2022) instructions: https://leica-camera.com/sites/default/files/pm-85045-leica-m6_instructions_en.pdf
8. Wikipedia, Leica M6: https://en.wikipedia.org/wiki/Leica_M6
9. Casual Photophile, Leica M-A review (2018): https://casualphotophile.com/2018/06/13/leica-ma-35mm-film-rangefinder-camera-review/
10. PetaPixel, Lomo MC-A (Oct 22, 2025): https://petapixel.com/2025/10/22/lomographys-stylish-new-metal-35mm-film-camera-has-a-32mm-f-2-8-lens-and-costs-549
11. WideluxX, "So, how DO you make a camera?": https://wideluxx.com/so-how-do-you-make-a-camera/
12. Wikipedia, Focal-plane shutter: https://en.wikipedia.org/wiki/Focal-plane_shutter
13. Nikon, Camera Chronicle part 13, "Nikon FM2": https://imaging.nikon.com/history/chronicle/cousins13-e/index.htm
14. Wikipedia, Nikon FM2: https://en.wikipedia.org/wiki/Nikon_FM2
15. Nikon, History of the Nikon cameras and shutter mechanisms, part II: https://imaging.nikon.com/history/chronicle/rhnc11shut2-e/index.htm
16. Nikon, History of the Nikon cameras and shutter mechanisms, part I: https://imaging.nikon.com/imaging/information/chronicle/rhnc10shut-e/index.html
17. Wikipedia, Nikon FM: https://en.wikipedia.org/wiki/Nikon_FM
18. Wikipedia, Nikon FM10: https://en.wikipedia.org/wiki/Nikon_FM10
19. Nikon, "Nikon FM3A" development history: https://imaging.nikon.com/history/chronicle/history-fm3a/index.htm
20. Photrio forum thread, "Why did Nikon F2 have horizontal shutter?" (opinion only): https://www.photrio.com/forum/threads/why-did-nikon-f2-have-horizontal-shutter.179685
21. York University, Nikon FM2 specifications: https://www.eecs.yorku.ca/~oz/nikon/bodylens/FM2.htm
22. PetaPixel, Intrepid I-0 shutter (Sep 25, 2024): https://petapixel.com/2024/09/25/intrepid-makes-large-format-photography-more-accessible-with-new-shutter-and-lens
23. Wikipedia, Nidec Copal Corporation (Copal Square users): https://en.wikipedia.org/wiki/Nidec_Copal_Corporation
- Internal: `research/cameras/model-03.md`, `research/cameras/model-04.md`, `research/hardware/model-03.md`, `research/hardware/model-04.md`
