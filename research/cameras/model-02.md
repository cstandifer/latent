# Model 02: accuracy pass (zone-focus compact)

Owner: film-camera-expert. Written Nov 19, 2026, on branch `research/model-01-02-checks`.
Scope: an accuracy check of Model 02's specs and features as built. Nothing was changed outside `research/cameras/`.

**Labels used**
- **Verified**: a cited source says so.
- **Typical**: true of most cameras of this type, but not checked against a primary source in this pass.
- **Assumed**: Latent's own choice, or a guess, with no real-camera backing.
- **Calc**: my own arithmetic from verified inputs. The formula is shown so it can be checked.

## 1. What Model 02 is, as built

These details come from `Assets/09 Source code/Latent cameras (master).html` and `Latent Project Record.md` sections 3.2, 4.5 and 5.

| Item | As built | Where it is in the source |
|---|---|---|
| Kind | Zone-focus compact, 35 mm film, 36 exposures | caption, lines 193–194; record 5 |
| Lens | 40 mm f/2.8, "Four elements in three groups, multicoated", six-blade iris, 43 mm filter thread | lines 1629, 1638, 1643, 1656 |
| Aperture ring | A, 2.8, 4, 5.6, 8, 11, 16 | lines 1622, 1647–1650 |
| Focus | Four zones engraved 1, 1.5, 3, ∞. Knurled ring, 90° throw. | lines 1624–1625, 1652–1654 |
| Exposure | "Selenium cell, runs the meter with no battery". A rectangular ribbed window, 24.2 × 10.2 mm, on the front of the top plate. | line 1711 |
| Film speed | Top dial, ISO 100, 200, 400, 800 | lines 1826–1831 |
| Shutter | **No type or speeds stated anywhere.** The release is "Threaded for a cable release". | line 1751 |
| Finder | "Bright-line finder, 0.6x". Front window 17.2 × 10.2 mm. | line 1705 |
| Advance | Lever, "Single stroke, 130 degrees", pivot at x = −25. No animation. | line 1770 |
| Counter | "Resets when the back opens" | line 1786 |
| Shoe | "Hot shoe with flash contact" | line 1804 |
| Rewind | Top knob with fold-out crank at x = +43. Release button on the bottom at x = −34. | lines 1816, 1902 |
| Film window | On the back at **x = −30** | line 1881 |
| Tripod | 1/4 inch, steel insert | line 1896 |
| Body | 117 W × 67.8 H × 33 D mm. The lens stands about 23.6 mm proud, so overall depth is about 56 mm (calc from lines 1596–1629). | |
| Price | $179 | line 195 |

## 2. Reference cameras

### Olympus Trip 35 (1967–1984): the primary reference
All of the following come from the Olympus Trip 35 instruction manual on butkus.org / cameramanuals.org unless noted.
- Lens: 40 mm D Zuiko f/2.8, "(4 elements in 3 groups)". **Verified.**
- Shutter: program, "Automatic 1/40 sec. or 1/200 sec." Manual apertures fire at 1/40 with X sync. **Verified.** No bulb (Ken Rockwell).
- Aperture: auto f/2.8–f/22; manual (for flash) f/2.8–f/22. **Verified.**
- Metering: "built-in electric eye meter", range **EV 8.3–17.1 at ASA 100**. **Verified.** Selenium "around lens" (Ken Rockwell; Camerapedia). **Verified.**
- Film speed: **ASA 25–400**, set on a ring at the front of the lens barrel. **Verified.**
- Mechanism: a trap needle. Pressing the release raises arms that clamp the meter needle; the needle's position picks 1/40 or 1/200 and sets the aperture. The shutter press supplies the energy, not the cell. Source: Photrio thread (Qualls, Crumbo). **Verified (secondary, a repair-level description).** The same principle is described for the Super Kodak Six-20 and the Agfa Optima in Amateur Photographer.
- Low light: the shutter locks and a red mark appears in the finder. **Verified.**
- Focus: four zones. Camerapedia gives 1 m, 1.5 m, 3 m, ∞. **Verified.**
- Finder: "Luminous bright frame finder (Magnification 0.55)" with parallax marks; Albada type (Camerapedia). **Verified.**
- Advance: "thumb-operated winding wheel on the camera back". **Verified.**
- Rewind: crank on the **top** (Ken Rockwell: "the little crank on the top"; idarmethod teardown). Rewind button on the bottom (manual). **Verified.**
- Counter: "Exposed counting, self-resetting type". **Verified.**
- Shoe: "cordless flash contact" (manual), "Hot shoe and PC terminal" (Ken Rockwell). **Verified.**
- Aperture blades: "Two bladed, diamond-shaped" (Ken Rockwell). **Verified.**
- Filter: 43.5 mm. **Verified.**
- Size and weight: 116 × 70 × 57 mm, 410 g (manual). Ken Rockwell measured 124.77 × 72.67 × 57.62 mm and 390.5 g. The width difference probably comes from the lugs. **Verified.**

### Canon Demi (1963): a second selenium zone-focus camera
Selenium meter; EV 8–17 at ISO 100; film speeds ISO 10–400; 1/30 at f/2.8 to 1/250 at f/22. Source: Canon Camera Museum. **Verified.** This supports the view that selenium cameras of this class stop at about ISO 400.

### Pentax K1000 and Olympus OM-1 (lever references)
- K1000: "160° throw and 10° play" (K1000 manual). **Verified.**
- OM-1 (M-1): "Winding angle 150°", "Play angle 30°" (M-1 brochure). **Verified.**

## 3. Item by item

| # | Spec or feature | Verdict | Label | Notes and sources |
|---|---|---|---|---|
| 1 | 40 mm f/2.8 | Correct | verified (Trip 35) | |
| 2 | Four elements in three groups | Correct | verified (Trip 35) | "Multicoated" is a Latent claim (assumed). The Trip's coating isn't specified in the manual. |
| 3 | Aperture f/2.8–f/16 plus A | **Plausible, but the top of the range is short.** The Trip runs to f/22. | verified (Trip), calc | Brightest exposure the camera can make, at ISO 100, assuming Trip-like 1/200: EV = log₂(16²) + log₂(200) ≈ 15.6. The Trip reaches 17.1. That matters with fast film (row 6). |
| 4 | Automatic exposure from a battery-free selenium cell | **Correct in principle.** But the cell doesn't "drive" the aperture. It deflects a meter needle, and the shutter press traps the needle and sets aperture and speed mechanically. | verified (Trip, trap needle; Agfa Optima battery-free program, Camerapedia) | Copy is safe as written ("automatic exposure with no battery"). Don't write that the light cell "powers" or "moves" the aperture. Expect a long, firm shutter press. That is part of how a Trip feels (the manual tells you to press with "the flat part of the index finger"). |
| 5 | Cell as a separate rectangular window on the top-plate front | Plausible deviation. The Trip's cell is a ring around the lens. | typical (separate honeycomb windows were common on selenium-metered cameras; not verified for an auto-exposure example in this pass) | Consequences: (a) A separate cell does not see through a filter. The Trip's ring cell "automatically incorporates any filter factors" (Ken Rockwell). So don't claim filter compensation. (b) Selenium output scales with cell area (typical physics). The Trip's ring area is unknown, so whether 24.2 × 10.2 mm (about 247 mm²) gives enough low-light range is **unknown**. Hand to hardware-engineer. |
| 6 | Film speed dial ISO 100–800 | **Questionable at 800.** Both selenium references stop at 400 (Trip ASA 25–400; Demi ISO 10–400). | verified (references), assumed (800) | It is also internally inconsistent with f/16. ISO 800 in sun needs about EV 18 equivalent at ISO 100; the camera's limit is about 15.6, so it would overexpose about 2.4 stops (calc). Negative film tolerates some of that, but it is a design flaw on paper. **Fix: change the dial to 100, 200, 400** (or 25–400). Smallest change: dial text (line 1826). **3d-designer.** |
| 7 | Shutter type and speeds | **Missing.** The iris sits between the groups, which implies a leaf shutter, but no shutter is named and no speeds are given. | assumed (gap) | If copy needs it: "two-speed program, 1/40 and 1/200; manual apertures at 1/40 for flash", flagged as borrowed from the Trip 35. **brand-ux-designer** (copy). Caitlin should decide whether to name speeds at all. |
| 8 | Manual apertures 2.8–16 | Needs a stated behaviour | verified (Trip: manual f-stops are for flash, at 1/40) | Without a stated speed, "f/2.8 to f/16" implies full manual control, which the camera doesn't have. Copy fix: "A for automatic; f/2.8–f/16 for flash". |
| 9 | Zone focus, four zones 1 / 1.5 / 3 / ∞ m | Correct. It matches the Trip exactly. | verified (Camerapedia, Trip manual: four positions) | Depth of field at f/2.8, 40 mm, c = 0.03 mm: H ≈ 19.1 m. Set at 1 m, sharp from about 0.95 to 1.06 m; at 3 m, about 2.6 to 3.6 m (calc). Zone focus is forgiving only when the auto exposure stops down in daylight. In dim light it opens to f/2.8 and misjudged zones blur. The Trip behaves the same way. No fix; useful copy truth ("made for daylight"). |
| 10 | Focus ring 90° throw | Plausible | typical | The Trip's ring "does not rotate 360°" (manual), but its throw angle is unknown. |
| 11 | 43 mm filter thread | Plausible. The Trip uses 43.5 mm, a deliberately odd size (Ken Rockwell). | verified (Trip), assumed (Latent) | 43 mm is a common size and a sensible choice. No fix. |
| 12 | Six-blade iris | Plausible but atypical for this class. The Trip uses two diamond blades. | verified (Trip), assumed | A six-blade iris is fine to show, but a trap-needle program shutter usually uses a simpler two-blade aperture. No fix needed. Don't brag about it in copy unless Caitlin wants an "upgrade" story. |
| 13 | Bright-line finder 0.6x | Plausible | verified (Trip: luminous bright frame, 0.55x) | A low-light warning (a red flag in the finder) is the Trip's signature behaviour. Model 02 doesn't mention one. Optional copy. |
| 14 | Advance lever, single stroke 130° | A deliberate deviation from the Trip (thumbwheel), and within the real lever range | verified (K1000 160°/10°, OM-1 150°/30°) | 130° is a little short of those SLRs but credible for a compact. No fix. If Caitlin wants it on record, log the departure from the Trip. |
| 15 | Counter resets when the back opens | Correct | verified (Trip self-resetting; K1000 automatic reset) | |
| 16 | Hot shoe with flash contact | Correct | verified (Trip) | |
| 17 | Rewind knob with fold-out crank on top, release on the bottom | Correct | verified (Trip: crank on top, button on the bottom; K1000: button on the bottom) | The release at x = −34 is on the take-up side, where the sprocket is. That's right. |
| 18 | **Film window at x = −30 on the back** | **Inaccurate.** The rewind knob (x = +43) sits over the cassette, so the cassette is on the +x side. x = −30 is over the **take-up spool**, where no cassette label can be seen. | calc from the source geometry | A "shows which film is loaded" window must sit over the cassette chamber. **Fix: move the window to the +x side** (around x = +35 to +40 at the same height; it clears the eyepiece at y ≈ 59.8). **3d-designer** (line 1881). |
| 19 | Tripod socket, 1/4 inch | Plausible | typical | The Trip manual doesn't mention a socket, so its presence on the Trip is unknown. |
| 20 | Shutter release threaded for a cable release | Plausible | typical | Unknown for the Trip. |
| 21 | Body 117 × 67.8 × 33 mm, about 56 mm deep with the lens | Plausible. It is very close to the Trip (116 × 70 × 57). | verified (Trip), calc | |
| 22 | 36 exposures | Correct for 35 mm film. 24-exposure rolls also exist. | verified (Trip manual: counter reads "36, 20 or 12" at the end) | Copy fix only if the site says "36 per roll": use "24 or 36 exposures". |
| 23 | Price $179 | A business call | assumed | No reference price was checked. |

## 4. Fixes, ranked

| Rank | Problem | Smallest fix | Who |
|---|---|---|---|
| 1 | The film window sits over the take-up spool, not the cassette | Move it to the +x side of the back | **3d-designer** |
| 2 | ISO 800 exceeds selenium practice and is inconsistent with an f/16 maximum | Change the dial to 100–400. Optionally add f/22 to the ring to match the Trip's EV 17 limit. | **3d-designer** |
| 3 | Shutter speeds and the meaning of the manual apertures are unstated | Copy: "two-speed program (1/40, 1/200); f/2.8–f/16 for flash at 1/40", logged as Trip-derived. Or omit speeds deliberately. | **brand-ux-designer** (copy); Caitlin decides |
| 4 | Copy risk: "the cell runs the exposure" | Keep the wording "automatic exposure with no battery". Don't claim filter compensation. | brand-ux-designer |
| 5 | Low-light range of a 247 mm² separate cell is unknown | A bounded check of selenium output vs the needle requirement | **hardware-engineer** |

What should *not* change: 40 mm f/2.8 4/3, the four zones at 1 / 1.5 / 3 / ∞, the hot shoe, the top rewind crank with a bottom release, the self-resetting counter, and the body size.

## 5. How it feels to use (from the reference camera)
- On a Trip you set ASA once on the lens ring, pick a zone symbol, and press. The press is long and firm because your finger works the trap-needle mechanism. You half-press to lock exposure (Ken Rockwell). In dim light the release locks and a red flag rises in the finder. You wind with a thumbwheel on the back.
- Model 02 replaces the wheel with a 130° lever and moves the cell to a top-plate window. The lever makes it feel more like a rangefinder than a Trip. The trap-needle press is the tactile detail most worth keeping in any interaction or animation.

## 6. Open unknowns and how to resolve them
- The Trip's cell area and focus-ring throw: a service manual or a teardown (Scribd repair PDF, idarmethod).
- An auto-exposure camera with a separate rectangular selenium window, as a precedent: check Camerapedia or the Agfa Optima manual for where its cell window sits.
- Whether the Trip has a tripod socket and a threaded release: check the Trip PR flier (cameramanuals.org, no text layer when fetched) or photos.

## Sources
- Olympus Trip 35 instruction manual (butkus): https://butkus.org/chinon/olympus/olympus_trip_35/olympus_trip_35.htm, PDF https://www.cameramanuals.org/olympus_pdf/olympus_trip_35.pdf
- Camerapedia, Olympus Trip 35: https://camerapedia.fandom.com/wiki/Olympus_Trip_35
- Ken Rockwell, Olympus Trip 35: https://kenrockwell.com/olympus/trip-35.htm
- Trip 35 teardown (top rewind crank, two-blade aperture): https://s3.amazonaws.com/idarmethod/TopFolder/TripIndex.html
- Olympus Trip spare parts, rewind crank: https://olympustrip.co.uk/product/l1-olympus-trip-35-film-rewind-crank/
- Photrio, Trip 35 trap needle: https://www.photrio.com/forum/threads/olympus-trip-35-question.178295
- Amateur Photographer, mechanical automatic exposure: https://amateurphotographer.com/technique/film-photography/unexpected-automation-ingenious-ways-mechanical-cameras-tackled-automatic-exposure/
- Camerapedia, Agfa Optima: https://camerapedia.fandom.com/wiki/Agfa_Optima
- Canon Camera Museum, Canon Demi: https://global.canon/en/c-museum/product/film44.html
- Pentax K1000 manual (06681ENG): https://www.pacificrimcamera.com/rl/00027/00027.pdf
- Pentax K1000 manual text: https://manualmachine.com/pentax/k1000/9265130-user-manual
- Olympus M-1 (OM-1) brochure: https://www.alanwood.net/olympus/m-1-brochure-10.pdf
- Wikipedia, Olympus OM-1: https://en.wikipedia.org/wiki/Olympus_OM-1
