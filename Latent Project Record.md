# Latent: project record

SVA Interaction Design MFA, UX Essentials. An e-commerce site for Latent, a fictional minimalist film camera brand, styled after Light Phone.
Record compiled November 18, 2026. Everything in the `Assets` folder next to this file is listed in section 9.

How exact each part is:

| Part | Source | Precision |
|---|---|---|
| Figma inventory (section 6) | Read from the Figma file on Nov 18 | Exact: names, node IDs, values |
| Artifacts (section 7) | Artifact tools | Exact: links, slugs, versions |
| Renders chat log (section 3) | This chat | Turn by turn, every request and outcome |
| Branding chat log (section 4) | Searches of that chat | Every major request, change and decision. Not word for word: that chat is about 165 turns and each carries thousands of lines of code |
| Assets (section 9) | Files on disk | Exact: every file, size and dimensions |

Where something couldn't be captured exactly, it says so and links to the source.

---

## 1. Brief and direction

- **Class:** UX Essentials, SVA Interaction Design MFA.
- **Assignment:** design an e-commerce site.
- **Style reference:** Light Phone (the favorite). Analogue and Teenage Engineering were added as references.
- **Product:** a fictional film camera line inspired by the Kodak Ektar, Pentax K1000, Olympus OM-1N and Olympus Trip. Three to five cameras, priced from under $100 to $500.
- **Model 04:** $499, the top of the line. Exploded views are planned for models 03 and 04 only.
- **Look:** retro, aimed at Gen Z. Multiple colors, 3D, plus flat pictures from several angles. Each backdrop matches the camera body.
- **Accent:** teal (Shutter, #17807B). Brand rule: "teal means press." The one thing to press on a page is teal.

### Research (Figma, Research page, text node 6:11)
- **Direct competitors:** Leica, Sigma, Fujifilm X.
- **Direct comparators:** Light Phone, Cowboy, Analogue, Teenage Engineering.

---

## 2. The two chats

| Chat | What happened there | Link |
|---|---|---|
| **Camera company branding** | Naming, the 12 logo directions, the 05B logo, the Figma file (brand, components, sitemap, headers, footers), and the combined "Latent cameras" page with all camera detail changes after Nov 16 | https://claude.ai/chat/79072515-65c6-4e64-bc96-6d697238fffa |
| **This chat (renders)** | 3D camera models 02 and 01, realistic rendering, AI photo tests, PNG angle sets, two new headers, and this record | the current chat |

**The Latent cameras page is the source for the 3D models.** It started from the two Camera Study pages built in the renders chat and was developed further in the branding chat. Every step is listed in section 4.8. The Camera Study pages are retired and kept only for history.

---

## 3. Renders chat, turn by turn

### 3.1 Planning the line
1. **Request:** Mock up a film camera line, 3 to 5 cameras, under $100 to $500, with exploded views in mind. Talk through the thinking before designing. 3D.
2. **Request:** Model 04 at $499. Multiple colors on the cheapest model, retro, Gen Z. 3D plus flat pictures from several angles, backdrop matching the body. No exploded view on the cheapest. Teal accent depends on the model.
   **Outcome:** the line was set up, and model 02 was built first as a Three.js page.

### 3.2 Model 02, from model to realism
3. **Request:** "3D version looks great." Just the button in teal. Asked whether the back should have a more normal viewfinder, and what other standard features were missing. Asked for a version that looks like a real photograph.
4. **Request:** Yes to the features recommended, including the battery-free light cell, and no to the ones advised against.
   **Mid-turn:** "Did you not consider this?" The front should have a large rectangular viewfinder window and the back a small rectangular eyepiece. **Outcome:** both were added.
5. **AI photo test (Figma Weave, Nano Banana Pro):** Weave was linked to Caitlin Standifer's team. A clean render was uploaded as the reference (`08 AI photo tests/01`) and two runs were approved at 11 credits each (`08/02`, `08/03`). They were only captured as 800 px browser screenshots, because Figma asset downloads are blocked from here.
6. **Request:** "Let's try option 2 first", meaning push the realtime render itself rather than relying on AI photos. Then: "push the render a bit."
7. **Request:** The metal was closer but should look more real, and the plastic part of the lens looked rendered.
   **Outcome:**
   - a studio environment light
   - shadowed spot lights
   - anisotropic brushed steel
   - normal maps for leatherette and bead-blast
   - a coated lens with an iridescent reflection
8. **Request:** Glitchiness under the top accessory shoe while rotating. Some steel parts went close to white.
   **Outcome:** the shoe geometry was fixed and the steel highlights were brought down.
9. **Request:** The metal near the shutter button was too bright, especially in three-quarter view.
   **Outcome:** that area was toned down.
10. **Request:** The part behind it with the lever should match; the side of the round cap looked bright in comparison.
    **Mid-turn:** push the lens body a bit, because the lighting looked fake.
    **Mid-turn:** the plastic top and bottom looked fake, especially on the black body.
    **Outcome:** the lever housing and cap were matched, then the lens barrel and the plastic top and bottom were retuned, with the Soft black body checked on its own (`02 Model 02 progress sheets/Model 02 three-quarter soft black.png`). Each pass is a numbered sheet in that folder.
11. "Looks good. That's enough for tonight."

### 3.3 Model 02 PNG angles
12. **Request:** Show the PNG from each angle.
    **Outcome:** six angles (three-quarter, front, top, back, side, bottom) at 2400×1800, flat and transparent. These came from the Camera Study page and are now in `10 Earlier renders (Camera Study pages)/Model 02`. The three-quarter and front were also made with a see-through viewfinder window.

### 3.4 Model 01
13. **Request:** Design model 01 with every small element a camera like this would have. No exploded view.
    **Outcome:** a half-frame point-and-shoot (22 mm f/9.5 fixed-focus lens, built-in flash, 72 photos per roll, $79) with:
    - a front viewfinder and flash window, and a flash switch
    - a finger ridge and strap lug
    - a shutter button, frame counter, rewind crank, film door with latch, eyepiece and thumb ribs
    - a battery door and tripod socket
14. **Request:** Could it have "the crank like 02"? Asked what the red dot is, whether the viewfinder front lens is accurate, whether there should be one neutral color, and what the white band inside the flash is. Yes to the accent button.
    **Outcome:** each question was answered in the chat and the viewfinder front was revised. The exact answers weren't kept when this chat was compacted, so they aren't restated here.
15. **Clarification:** She meant the little knob on the top right, the advance lever. On model 02 that's the lever behind the shutter button. "I don't want the other one."
    **Outcome:** the rewind knob was removed and a film advance lever, pivoting behind the shutter button, was added.
16. **Mid-turn:** "Yes, for colors let's do 6."
    **Outcome:** Butter, Sage, Lagoon, Tomato, Lilac and Bone (Bone is the neutral). Values are in section 6.3.
17. **Mid-turn:** The crank blends in too much and needs another color on the pivot.
    **Outcome:** the pivot got a contrasting finish (`04 Model 01 progress sheets/Model 01 colors v4.png`).
    Stills of this stage are in `10 Earlier renders (Camera Study pages)/Model 01`.

### 3.5 Website headers (Figma)
18. **Request:** "On the website build, can you add two more versions of the header."
    **Choice:** Floating pill and Ink bar.
    **Outcome:**
    - added to the Header component set (22:557) as Style=Pill and Style=Ink bar, desktop and mobile
    - in-use boards made: Pill on desktop 55:474, Pill on mobile 55:479, Ink bar on desktop 55:496, Ink bar on mobile 55:501
    - Pill floats the nav in a rounded pill over the hero, built from the camera page pill controls, with the cart as a filled pill
    - Ink bar is the Bar layout on ink, to pair with the Dark footer
    - the Footer set was moved down 236 px to make room

### 3.6 This record
19. **Request:** A document with details of everything done so far, showing the changes with images, saved in a folder on her computer.
    **Choice:** whole Latent project, a web page, on the Desktop.
    **Outcome:** `Latent Project Record.html`, first version.
20. **Request:** "Be more precise with all of this... I need every conversation and every asset documented precisely."
    **Choice:** record plus Assets folder, set up for a Claude Project.
    **Outcome:** this file, the HTML version, and the Assets folder.

---

## 4. Branding chat, by request and decision

### 4.1 Name
- **Directions considered:** Field, Latent, Still, DoF. **Latent won.** It's the name for an exposed but undeveloped image.
- **Journal:** "Depth of Field" became the journal's name.
- **Voice ideas:**
  - "develop, don't pop"
  - two-digit frame-counter numbering (01, 02...)
  - the tagline idea "See it later."
  - packaging ideas

### 4.2 Logo, 12 directions (canvas: Latent logo explorations)

| # | Direction | Typeface |
|---|---|---|
| 01 | Undeveloped e | Hanken Grotesk |
| 02 | Test strip | Archivo, 125 width |
| 03 | Contact sheet keeper | Libre Caslon italic |
| 04 | Blind emboss | Manrope 800 |
| 05 | Bright-line frame | Red Hat Display |
| 06 | Negative | Schibsted Grotesk |
| 07 | Edge print | IBM Plex Mono |
| 08 | Half-frame pair | Archivo 75 |
| 09 | Shutter e | Figtree |
| 10 | Lever and button | Barlow Condensed |
| 11 | Rangefinder patch | Work Sans |
| 12 | Frame counter | Hanken Grotesk + IBM Plex Mono |

**Round 2 (variations on 05):**
- 05A Framelines
- 05B Frame follows format
- 05C The L is the corner (Barlow Condensed)

**Chosen: 05B.** The mark is an empty frame:
- landscape 3:2 for models 02 to 04
- portrait 2:3 for the half-frame model 01
- the lockup sets LATENT, tracked out, inside the frame

A nested-frames "DoF" idea was discussed; the decision was to keep Latent. The 05B refined row shows the Lockup, the Mark, the mark On the camera, and a site artboard.

### 4.3 Logo on the cameras
- **Rule:** the empty frame goes on the body, and the name goes on the lens ring.
- **Model 02:**
  - The lockup was first matched to the window frames: 13 mm tall, sharing their top and bottom lines, with a 14.5 mm margin from the plate end.
  - Later it was made **about 15% smaller**, centered on the windows' center line with an even 1 mm inset, and centered under the shutter button and lever.
- **Model 01:**
  - Option A: the tall frame sits directly above the finger ridge, on the center line shared by the viewfinder and flash.
  - The flash switch was centered under the flash.
  - The film door stops 2 mm below the eyepiece, the thumb ribs moved up beside the eyepiece, and the latch grooves moved down about 4 mm to the middle of the door.

### 4.4 Model 01 top plate
- **The question:** "Can the counter be balanced better? How does the winder work? Does the trigger get in the way?"
- **Chosen: option 1**, the K1000 / OM-1 layout:
  - the shutter button sits inside the lever's pivot
  - the counter sits on the lens axis
  - the seam moved back
- **Lever, step by step:**
  1. It became one gloss-black piece, with a **Wind on** animation button.
  2. She asked whether it should be yellow, with the circle above it black, since it looked too close to the body.
     **Outcome:** the lever turned body-colored and was lifted on a narrower pedestal, with a gloss-black collar around the button. Claude's verdict: "Yes, that reads better."
  3. The arm was shortened from 23 mm to 15 mm. Half-frame moves the film half as far, so the Wind on stroke went from about 120° to about 70°.
  4. **"Can the pedestal be black too."** Yes. The yellow lever now sits between two black rings.
- **Rewind:** a **Rewind** animation button, with a turn arrow molded into the crank.
- **Battery:** the door became a round coin-slot cap.

### 4.5 Model 02 detail
- **Bottom ("the bottom of 02 looks fake"):** rebuilt as real geometry, replacing printed circles:
  - real openings for the tripod bush and rewind button, with countersunk bevels
  - a steel tripod bush with a threaded bore
- **Screws:** no visible screws on either base.
- **Controls:** the pill controls moved to base-4 spacing.

### 4.6 The combined page: Latent cameras
- **What it is:** one page with both cameras and an 01/02 switch.
  - Model 01 has Color (6), View (6) and the Wind on and Rewind buttons.
  - Model 02 has Body (Light gray, Soft black) and View.
  - Screenshots: `07 Live camera pages`.
- **Sharing:** the page is shared publicly.
- **Source:** exported from the page on Nov 18 (version 1794891663-724a, 2,174 lines) and saved as `Assets/09 Source code/Latent cameras (master).html`. Every final render is made from this file.

### 4.7 Figma build-out
- **Pages:** organized as Brand, Component Library, Sitemap, Research, Playground. Full inventory in section 6.
- **Foundations:**
  - base-4 spacing, from 4 to 160
  - radius 4, 8 and full
  - Grid/Desktop 1440: 12 columns, 48 margins, 24 gutters
  - Grid/Mobile 390: 4 columns, 20 margins, 16 gutters
- **Color proportion:** Bone 50, Paper 20, Ink 15, Stone 10, Line 5. Shutter is used only for things to press.
- **Sitemap:** Film and Gear each have a nested Product page. Gear means straps, cases, cable release, lens caps and rechargeable AAA batteries.
- **Headers (Nov 16):**
  - **Transparent** sits over the hero, like Light Phone
  - **Bar** is the traditional version with a hairline
  - **Centered** puts the small lockup in the middle
  - **Minimal** hides the nav behind Menu
  - Pill and Ink bar were added Nov 18 (section 3.5)
- **Footers:**
  - **Columns:** the full traditional footer
  - **Line:** one quiet row, closest to Light Phone
  - **Dark:** ink, with the big lockup. It's the strongest brand moment.
  - **Newsletter:** leads with the Depth of Field signup
  - The Sign up button is teal in every version. The placeholder copy ("New journal entries and film notes, about once a month") and an Instagram link are there to change or drop.
- **Menu overlay:** its main component (25:180) is no longer in the file. An instance remains on Playground (22:611).


### 4.8 How the 3D models got to where they are now, step by step

The **Latent cameras** page (https://claude.ai/artifact/3m9ymKWGAaJ4W9hTAmn16n) is the source for the 3D models. Every change to it was published as a new version. The version IDs start with a timestamp, so they give the order. A version is listed where the chat shows it; "-" means the step happened between the versions on either side.

**Before the combined page (renders chat, section 3)**

| # | Step |
|---|---|
| A | Model 02 built as its own page and made realistic: studio lighting, brushed steel, leatherette, coated lens, then fixes for bright metal, the shoe glitch and fake-looking plastic (3.2) |
| B | Model 02 PNG angles (3.3) |
| C | Model 01 built as its own page: half-frame, every small part, rewind knob swapped for an advance lever, six colors, contrasting pivot (3.4) |

**The combined page (branding chat)**

| # | Version it replaced | What changed | Who asked |
|---|---|---|---|
| 1 | new page | Both studies combined on one page with an 01/02 switch. Model 02 loads only when you switch to it, and #01 or #02 on the link opens a camera directly. Logo added to both: model 02's lockup engraved on the front plate left of the light cell, model 01's tall frame moulded tone on tone above the finger ridge, and "LATENT 22mm 1:9.5" on 01's lens ring. The two study pages were left as they were. | Claude proposed, Caitlin: "ok" |
| 2 | - | Model 02's lockup sized to the window frames (13 mm tall, same top and bottom lines, 14.5 mm from the plate end). Model 01: tall frame directly above the finger grip on the viewfinder and flash center line, flash switch centered under the flash, film door stopped 2 mm below the eyepiece, thumb ribs moved up beside the eyepiece, latch grooves moved down about 4 mm. | Caitlin: "02 yes better. 01 yes option 1 and proposed changes" |
| 3 | - | Model 01 top, option 1 (K1000 / OM-1 layout): teal shutter button in the middle of the lever's pivot with a black hub, counter on the lens axis, seam moved back in front of the film door. | Caitlin asked to balance the counter and whether the shutter gets in the lever's way; chose option 1 |
| 4 | 1794373644-8d7f | Lever made one gloss-black piece. **Wind on** button added to play the stroke. | follow-up on the lever |
| 5 | 1794373798-0336 | Lever turned body color and lifted on a narrower pedestal, with a gloss-black collar around the button. | Caitlin: "or should it be yellow and the circle above it be black. It looks too close to the camera body" |
| 6 | - | Lever arm shortened from 23 to 15 mm; Wind on stroke cut from about 120° to about 70°, since half-frame advances half as far. | Caitlin flagged the arm length |
| 7 | 1794374000-bb23 | Pedestal under the lever made gloss black: the yellow lever now sits between two black rings. | Caitlin: "can the pedestal be black too" |
| 8 | - | Model 02 bottom rebuilt as real geometry: real openings for the tripod socket and rewind button, countersunk edges, a steel tripod bush with a threaded bore, four cross-head plate screws, and the engraving "LATENT 02 / 35mm · No. 0002417" (made-up serial). | Caitlin: "the bottom of 02 looks fake" |
| 9 | 1794374337-a7c2 | Model 02's four bottom screws removed. | Caitlin: "do we need the screws?", then "yeah no screws" |
| 10 | 1794374447-28b6 | Model 01's two bottom screws removed. | Caitlin: "01 gone too" |
| 11 | - | Model 02's tripod socket thread reworked so the turns show as rings from straight below. | Caitlin: "earlier on 02 you had a screw look inside the tripod socket - that looked good" |
| 12 | 1794374643-276e | Model 02's logo made about 15% smaller, centered on the windows' center line with an even 1 mm inset, and centered under the shutter button and lever. | Caitlin: "can the latent logo on 02 be slightly smaller" |
| 13 | 1794375115-4057 | Model 02 locked to the frame-only logo (empty 3:2 frame, name on the lens ring, matching model 01). The Logo switch and the with-name version were removed. | Caitlin chose frame only |
| 14 | 1794375194-a968 | Model 01's long battery hatch replaced with a small round cap with a coin slot, near the front of the base, with "AAA 1.5 V" beside it. The page was shared publicly from here on. | Caitlin asked about the battery |
| 15 | - | Flicker on model 01's base fixed: the bottom details were lifted slightly off the surface so they stop fighting with it as the camera turns. Rewind crank kept on the bottom. | Caitlin: "bottom is fine if it's required... It has some glitchyness though when you spin it round" |
| 16 | - | Turn arrow molded over the rewind crank's recess, and a **Rewind** button added: it turns the camera over, flips the crank out, winds twice and folds it back. | Caitlin asked for both |
| 17 | 1794721572-b5c6 | Rewind crank animation turned the same way as the arrow. | fix after checking |
| 18 | latest: 1794891663-724a | Controls moved to base-4 spacing to match Figma: pills padded 16 by 8 (12 by 8 on phones), pill group padding and gaps 4, label to pills 8, Wind on and Rewind buttons 20 by 12. | Caitlin: "can you fix it now so I don't forget" |
| 19 | renders | Final renders made from the exported page (version 1794891663-724a) for `01 Model 02 final renders` and `03 Model 01 final renders`. The earlier renders moved to `10 Earlier renders`. | Caitlin: this page "should be used for the 3D models" |

What stayed the same the whole way: model 01's six colors with matching backdrops, model 02's Light gray and Soft black bodies, the six views, and the studio lighting from the study pages.

Not captured: the exact wording of every reply, and steps 2, 3, 6, 8, 11, 15 and 16, whose version numbers didn't show up in my searches. Their order comes from the conversation.

---

## 5. Camera specs as built

| | Model 01 | Model 02 |
|---|---|---|
| Kind | Half-frame point-and-shoot | Zone-focus compact |
| Lens | 22 mm f/9.5 fixed focus, two elements | 40 mm f/2.8, aperture f/2.8 to f/16 plus A |
| Exposure | Fixed, built-in flash | Automatic, from a battery-free light cell |
| Frames | 72 per roll (half-frame) | 36 (35 mm film) |
| Price | $79 | $179 |
| Colors | Butter, Sage, Lagoon, Tomato, Lilac, Bone | Light gray, Soft black |
| Accent | Teal shutter button; on Lagoon (a teal body) the button is cream, #F0E9D8 | Teal shutter button |

Specs are taken from each page's caption and part labels. Models 03 and 04 ($499) are not designed yet.

---

## 6. Figma file inventory (read from the file, Nov 18, 2026)

**File:** Latent: https://www.figma.com/design/gIOOgP0GiWYZhh5O3QkCx5/Latent (fileKey gIOOgP0GiWYZhh5O3QkCx5)

### 6.1 Pages and nodes

| Page | Node | Contents |
|---|---|---|
| Brand | 0:1 | Logo 38:101, Typeface 38:98, Color 38:99; Controls and caption in use 38:100 moved to Component Library as "Molecules: in use" (section 13) |
| Component Library | 1:11 | Components below, plus the Foundations section 42:429 |
| Sitemap | 1:10 | Sitemap board 24:98 |
| Research | 6:10 | Research text 6:11 |
| Playground | 22:322 | Nav logo, Header, Footer, Menu overlay, in-use boards |

### 6.2 Components

| Component | Node | Variants / properties | Description in Figma |
|---|---|---|---|
| Pill | 9:362 | State = Default, Selected. Label (text), Swatch (boolean) | One option in a pill group. Selected is ink with paper text. Turn Swatch on for color options and recolor the dot. |
| Pill group | 12:149 | none | A row of pills where one is selected. Hide or duplicate pills to change the count. |
| Control | 12:177 | Label (text) | A labeled pill group, as used under the camera for Color, Body and View. |
| Product caption | 12:221 | Number, Kind, Spec, Price (text) | Model number, kind, one-line spec and price, as shown top left on a camera page. |
| Lockup | 3:25 | Color = Ink, Bone | Smallest size 108 px wide; below that use the Frame mark alone. |
| Frame mark | 3:18 | Format = Landscape, Portrait × Color = Ink, Bone | Landscape (3:2) for models 02 to 04, portrait (2:3) for model 01. Keep it empty. |
| Nav logo | 22:547 | Type = Mark 22:548, Mark and name 22:550, Lockup 22:554 | Small logos sized for the header. |
| Header | 22:557 | Style × Viewport, Cart (text). Transparent D 22:558 / M 22:566 · Bar D 22:571 / M 22:581 · Centered D 22:586 / M 22:595 · Minimal D 22:601 / M 22:606 · Pill D 55:410 / M 55:421 · Ink bar D 55:429 / M 55:442 | Site header in six styles. |
| Footer | 28:405 | Style × Viewport. Columns D 28:200 / M 28:238 · Line D 28:274 / M 28:285 · Dark D 28:295 / M 28:331 · Newsletter D 28:365 / M 28:385 | The Sign up button is teal because it is the one thing to press. |

**In-use boards on Playground:**
- **Headers:**
  - Transparent: desktop instance 22:333, mobile 22:334
  - Bar: desktop instance 22:347, mobile 22:348
  - Centered: desktop 22:357, mobile 22:362
  - Minimal: desktop 22:371, mobile 22:376
  - Pill: desktop 55:474, mobile 55:479
  - Ink bar: desktop 55:496, mobile 55:501
- **Footers:**
  - Columns: desktop 28:412, mobile 28:459
  - Line: desktop 28:508, mobile 28:528
  - Dark: desktop 28:551, mobile 28:596
  - Newsletter: desktop 28:643, mobile 28:672

### 6.3 Variables

**Color**

| Variable | Value |
|---|---|
| neutral/bone | #ECEAE5 |
| neutral/paper | #F5F4F0 |
| neutral/ink | #1C1C1A |
| neutral/stone | #7A7872 |
| neutral/line | #D2CFC8 |
| accent/shutter | #17807B |
| interface-helpers/panel | #FFFFFF at 62% |
| interface-helpers/muted | #1C1C1A at 66% |
| interface-helpers/line | #1C1C1A at 16% |

**Model 01 colorway** (one mode per color)

| Mode | body | backdrop |
|---|---|---|
| Butter | #E8D384 | #EAD78D |
| Sage | #A4B596 | #A9B99C |
| Lagoon | #4A9D96 | #52A39C |
| Tomato | #D2543E | #D65B45 |
| Lilac | #B4A5D6 | #B9ABD9 |
| Bone | #E9E4D8 | #E8E3D7 |

**Spacing**
- **Scale:** space/4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160 (each equals its number in px).
- **Radius:** radius/4 = 4, radius/8 = 8, radius/full = 999.
- **Aliases:**
  - pill/radius → radius/full
  - pill/padding-x → space/16
  - pill/padding-y → space/8
  - pill/gap → space/8
  - pill-group/padding → space/4
  - pill-group/gap → space/4
  - control/gap → space/8

**Type**
- family = Hanken Grotesk
- size/display = 44
- size/wordmark = 36
- size/body = 14
- size/button = 13
- size/label = 12
- size/lede = 20 (added Dec 8 by design-system-designer for the checkout build: cart subtotal, order total, sheet titles; the site already used it as `--size-lede`)

### 6.4 Text styles (all Hanken Grotesk)

| Style | Weight | Size | Line height | Tracking |
|---|---|---|---|---|
| Display/Model number | Medium | 44 | 100% | −2% |
| Wordmark/Lockup | Medium | 36 | 100% | 22% |
| Wordmark/Nav | Medium | 14 | 100% | 22% |
| Body/Regular | Regular | 14 | 140% | 0 |
| Body/Strong | Medium | 14 | 140% | 0 |
| UI/Button | Medium | 13 | 140% | 0 |
| UI/Hint | Regular | 13 | 140% | 0 |
| UI/Label | Regular | 12 | 140% | 0 |
| Body/Lede | Regular | 20 | 140% | 0 (added Dec 8) |
| Body/Lede Strong | Medium | 20 | 140% | 0 (added Dec 8) |
| UI/Label Strong (added Dec 8) | Medium | 12 | 140% | 0 |
| Mobile/Display (added Dec 8) | Medium | 36 | 100% | −2% |
| Mobile/Body (added Dec 8) | Regular | 16 | 140% | 0 |
| Mobile/Body Strong (added Dec 8) | Medium | 16 | 140% | 0 |
| Mobile/Fact (added Dec 8) | Medium | 28 | 100% | as used |
| Display/Frame count (added Dec 8) | Medium | 64 | auto | as used |

### 6.5 Grid styles
- **Grid/Desktop 1440:** 12 columns, gutter 24, margin 48.
- **Grid/Mobile 390:** 4 columns, gutter 16, margin 20.

There are no paint or effect styles; color lives in the variables.

---

## 7. Artifacts

| Artifact | Link | Live version (Nov 18) | Notes |
|---|---|---|---|
| Latent cameras | https://claude.ai/artifact/3m9ymKWGAaJ4W9hTAmn16n | 1794891663-724a | **The source for the 3D models.** Both cameras. Shared publicly. Source: `Assets/09 Source code/Latent cameras (master).html` |
| Model 02 Camera Study | https://claude.ai/artifact/EErxtuTQ2UFuDvCdwYd6uo | 1794320295-edee | Retired. Source: `Assets/09 Source code/Retired Camera Study pages/Model 02` |
| Model 01 Camera Study | https://claude.ai/artifact/RikijHG8i4knXBEdqenUfU | 1794320418-0cbf | Retired. Source: `Assets/09 Source code/Retired Camera Study pages/Model 01` |
| Latent logo explorations | https://claude.ai/artifact/Hc9ptcxihPmo6odzNa1nMJ | 1794375248-0803 | Design canvas: the 12 directions, 05A to C, 05B refined, the camera artboard. Source not captured; overview screenshot only. |

---

## 8. Open items
- **Models 03 and 04:** not designed yet. Model 04 is $499. Exploded views are planned for both.
- **Logo canvas:** the small camera drawing on it may still show an older lever position. The branding chat noted it would be updated once the top was settled.
- **Placeholder copy:** the footer copy and Instagram link are placeholders.
- **Menu overlay:** the main component is gone. Rebuild it or detach the remaining instance.
- **Header and footer choice:** resolved Nov 22 (Transparent header, Line footer; section 13).

---

## 9. Assets folder

Every file is listed in `Assets/CATALOG.md`, with dimensions and size. Summary:

| Folder | What's in it |
|---|---|
| 01 Model 02 final renders | From the Latent cameras page: Light gray and Soft black in three-quarter, plus Light gray front, top, back, side and bottom. 2400×1800, flat and transparent. |
| 02 Model 02 progress sheets | Every comparison sheet from the realism passes, in order (angles v1 to v9, three-quarter v1 to v7, soft black, accent comparison) |
| 03 Model 01 final renders | From the Latent cameras page: all six colors in three-quarter, plus Butter front, top, back, side and bottom. 2400×1800, flat and transparent. |
| 04 Model 01 progress sheets | Color sheets v1 to v4 and angle sheets v1 to v3 |
| 05 Logo | Lockup and Frame mark (landscape and portrait), ink and bone. SVG straight from Figma, plus PNG. |
| 06 Figma boards | Brand sections, Foundations, Sitemap, header set before and after, every header in use, footer set |
| 07 Live camera pages | Screenshots of the Latent cameras page and the logo canvas (the canvas overview is low resolution) |
| 08 AI photo tests | The reference render and both Weave results (800 px browser captures) |
| 09 Source code | `Latent cameras (master).html` (the model source), the script that renders from it, the Figma variables as JSON, and the retired Camera Study pages with their parts and earlier versions |
| 10 Earlier renders (Camera Study pages) | The renders made from the retired Camera Study pages, before the later changes: Model 02's six angles plus see-through-viewfinder versions, and Model 01 in six colors and five angles |

---

## 10. AI Use

Added Nov 18, 2026. Each agent adds a row with the `log-decision` skill. The agents and their rules are in `CLAUDE.md` and `claude-setup/` (or `.claude/` once moved).

| Date | Agent | What it supplied | What Caitlin decided or changed |
|---|---|---|---|
| Nov 18 | Claude (project setup) | Proposed an agent team, folder ownership, a roadmap to Dec 15, and five skills adapted from the Hello World course agent library | Chose the full roster to practice a multi-agent workflow (rejected a slimmer start); added a Hardware Engineer agent; set the deadline as Dec 15; chose to build both Models 03 and 04 over 04-only or teasers |
| Nov 19 | film-camera-expert | Spec accuracy pass with sources | Accepted the findings; chose ISO 100–400 and the 140° lever |
| Nov 19 | hardware-engineer | Fit and power check, labeled preview or estimate | Chose the taller door and the tripod socket |
| Nov 19 | 3d-designer | Applied the 10 model changes; proposed the door notch | Chose the notch over an eyepiece-in-door or a taller body |
| Nov 19 | code-reviewer | Review of the model changes | Flagged the lever swing direction for a check; Caitlin to decide |
| Nov 22 | film-camera-expert | Model 02 lever check against the C35, 35 SP, 35 RC, Canonet and M6 | Accepted the moved pivot; chose to fold the lever in at 12° (option B) over the 30° stand-off, which hung past the back edge |
| Nov 22 | hardware-engineer | Rewind shaft vs viewfinder cross-section; gear-train check behind the moved lever | Accepted moving the finder, light cell and logo 2.5 mm toward the middle |
| Nov 22 | 3d-designer (with Claude) | Applied the lever, finder, cell and logo moves; rendered two lever options; deepened the tripod thread | Chose the shorter arm (option B); approved the tripod fix |
| Nov 22 | brand-ux-designer (Claude) | Four lo-fi checkout wireframes in Figma, an express drawer revision, Apple Pay and Shop Pay rules from their official guidelines, and their official button artwork | Chose the express drawer; moved express pay to the top of checkout only; asked for smaller pay buttons, Shop Pay beside Apple Pay, and the account checkbox (unticked); dropped discounts (section 13) |
| Nov 22 | Claude (product page plan) | Storyboard stills for the Model 01 and 02 product pages, copy options, a strap and Gear page pattern modelled on Polaroid's strap pages, and the stills sent to a new Figma Wireframes page | Chose the scroll story per camera; rewrote or rejected several copy lines; rejected hand-drawn straps on the renders; chose Transparent header and Line footer; asked for real photos, not renders, for add-ons |
| Nov 22 | code-builder (with Claude) | Built both product pages in `site/` and tested them in a browser at 1440 and 390 wide | Asked that scroll drive the motion directly, but slowly; approved building both pages and opening a pull request |
| Nov 22 | code-reviewer | Read-only review of `site/` on a lighter model | Approved using a lighter model for review; findings fixed before the pull request |
| Nov 25 | Claude (project setup) | Proposed a design-system agent, an audit skill, the page split and the 8 / 4 spacing rule (section 17) | Asked for the agent and made it the expert on organization; chose separate pages in one file over one page with two columns or separate library files; agreed to 8 with 4 inside components |
| Dec 8–9 | code-builder (Claude) | Built the express drawer checkout in `site/` (section 20) and tested the full flow in a browser at 1440 and on an iPhone 13 size | Asked for the chosen concept built on the site, the final screens moved to the hi-fi pages, and everything kept to the design system as far as Apple and Shop Pay allow |
| Dec 8–9 | code-reviewer | Two read-only reviews of the checkout build | Findings fixed before Caitlin saw it (section 20) |
| Dec 8–9 | design-system-designer | New and updated checkout components in both library pages, the `size/lede` token and two text styles; ran `design-system-audit` | Not yet reviewed by Caitlin |
| Dec 8 | design-system-designer (Claude) | Audited every non-checkout hi-fi screen against the two library pages, built the missing masters (section 23), relinked the web and phone screens to them, ran `design-system-audit` and fixed its findings | Asked for the missing parts ("the component library is missing stuff like the menu") and for every hi-fi part to link to its master; review of the result pending |
| Nov 25 | film-camera-expert | Tested the proposed line-up (rangefinder 03, SLR 04) against the market and the brief; pushed back that 03 needed more than a focus patch, that the Gen Z rangefinder claim was unsourced, and that a new $499 SLR is not plausible; offered an autofocus 03 as the alternative; then wrote the 03 and 04 spec files (section 19) | Chose rangefinder 03 and SLR 04; set the audience (Gen Z for 01 only; 02 to 04 for film lovers with taste) |
| Nov 25 | hardware-engineer | Paper cross-sections for 03 (top plate, passes at 124 mm with 1 mm spare) and 04 (lens axis, passes with a 46 mm flange); found no current leaf or cloth focal-plane shutter supplier, CdS cells out under EU RoHS, cream not possible by anodising; recommended spec changes listed in `research/hardware/model-03.md` and `model-04.md` | Accepted all recommended spec changes (Nov 29, section 19.2) |
| Nov 29 | film-camera-expert, hardware-engineer, 3d-designer, brand-ux-designer | Read-only review of the 03 and 04 specs before any modelling; all four asked for a two-axis explode (section 26) | Accepted all the recommendations, including ISO 25 to 800; rejected leader lines; asked for the build in one go instead of a day-by-day schedule |
| Nov 29–30 | 3d-designer (with Claude) | Restructured the master (shared core, one model per page, explode engine), then built Models 03 and 04 with exploded views, mechanisms and a blueprint look (section 21) | Not yet reviewed by Caitlin |
| Nov 29–30 | film-camera-expert, hardware-engineer, code-reviewer | Reviewed the 03 and 04 builds from stills and the shared code; each returned "pass with fixes", and the fixes were applied (section 21) | Not yet reviewed by Caitlin |
| Nov 30 | 3d-designer (with Claude) | Applied Caitlin's review edits to 03 and 04 (surface, layout, then working insides, section 22) | Chose the logo treatments, kept brass, asked for the finder to explode; said the build had not considered how the cameras work |
| Nov 30 | film-camera-expert | Ergonomics audit of all four cameras; research on how new film cameras are built (Pentax 17, Rollei 35AF, Leica); updated the 03 and 04 spec files | Asked for the audit to cover all cameras; chose to raise 02's button; chose the metal blade shutter and the three meter lights |
| Nov 30 | hardware-engineer | Unit architecture, wind train, blade shutter fit check and the build brief for the insides (paper estimates) | Decisions as above |
| Nov 30 | brand-ux-designer | Film cassette label spec with more clear space around the wordmark | Asked for it ("Ask brand"); not yet reviewed |
| Nov 30 | 3d-designer | Finish pass on the insides of 03 and 04, 04 blade shutter rebuilt, frame mark centred under the capture button (section 22.5) | Set the direction ("doesn't look finished", logo under the button); review pending |
| Nov 30 | 3d-designer | Matte pass on the insides of 03 and 04: satin metals, matte black plates, contact shade (section 22.6) | Set the direction ("very rendered and shiny"); review pending |
| Nov 30 | 3d-designer | Edge breaks, per-finish generated textures, softer highlight and lens ring fix on the insides of 03 and 04 (section 22.7) | Chose the PBR order and asked for better texture; review pending |
| Nov 30 | 3d-designer | Rebuilt gears (involute teeth, thin rim, turned web), brass colour, a studio for the works metals, tighter shadows (section 22.8) | Called the gears and metal fake; approved nothing yet, review pending |
| Dec 1 | 3d-designer | Lever, shutter arm and lens brass fixes; bottoms with tripod thread and battery cap; rewind crank; hidden halves of the controls (section 22.9) | Listed each fix; review pending |
| Dec 1 | Claude (thread), 3d-designer | Home page outline and recommendations; blueprint fade value in the 3D master (section 22.10) | Chose 03 as lead, real camera first, blueprint take-apart, no rotation on home |

### 10.1 The agent team
| Agent | Domain |
|---|---|
| orchestrator | Keeps the work on `ROADMAP.md` and the Dec 15 deadline |
| 3d-designer | The camera models in `Latent cameras (master).html` and their renders |
| brand-ux-designer | Figma file, logo, components, headers, footers, pages |
| code-builder | The e-commerce site in `site/` |
| code-reviewer | Read-only review of code and design |
| film-camera-expert | How real film cameras work; notes in `research/cameras/` |
| hardware-engineer | Whether the designs could physically be built; notes in `research/hardware/` |
| design-system-designer | Tokens, the Foundations and Library pages, component structure, naming, grid; runs `design-system-audit` (added Nov 25, section 17) |

---

## 11. Realism checks and fixes (Nov 18–19)

### 11.1 Checks
1. **Request:** an accuracy pass on the Model 01 and 02 specs against the K1000, OM-1N, Trip and Ektar, plus a hardware check of Model 01's film path, AAA and flash and Model 02's light cell and cartridge chamber.
   **Outcome:** reports in `research/cameras/model-01.md`, `model-02.md` (film-camera-expert) and `research/hardware/model-01.md`, `model-02.md` (hardware-engineer). The Kodak Ektar H35 is confirmed as Model 01's reference; the two bodies are the same 110 × 62 mm size. Main problems found:
   - Model 01's film door (39 mm) was too short for a 135 cartridge (about 45 mm).
   - Model 02's film window sat over the take-up spool.
   - Model 02's ISO 800 setting went beyond selenium-cell precedent.
   - Model 01's AAA battery cleared the film path by under 1 mm.
   - "72 exposures" is only true for 36-exposure rolls.
   - Model 01 had no tripod socket, although section 3.4 lists one.

### 11.2 Decisions
2. **Choice:** Model 01's door made taller. Rejected keeping the 39 mm door, because film couldn't load.
   **Choice, at 62 mm body height:** notch the door around the eyepiece. Rejected putting the eyepiece in the door, and making the body taller (that would lose the H35-matched size).
   This supersedes the "door stops 2 mm below the eyepiece" rule in 4.3; the 2 mm gap now holds around the eyepiece notch.
3. **Choice:** Model 01's lever stroke goes from about 70° to about 140°. Real levers swing 145–160° (K1000 160°, OM-1 150°). This corrects the reasoning in 4.4: stroke is set by gearing and feel, not by film travel. Rejected keeping 70°.
4. **Choice:** Model 02's ISO dial becomes 100 / 200 / 400, keeping "automatic exposure with no battery". Rejected keeping ISO 800 and dropping the no-battery claim.
5. **Choice:** add a 1/4"-20 tripod socket to Model 01, under the lens axis. This makes section 3.4 true. Rejected correcting the record instead.

6. **Follow-up (Nov 19):** the reviewer flagged the lever's direction. The camera expert checked the Canon A-1 and Nikon FM2 manuals (research/cameras/model-01.md section 7): real levers park tucked along the back with a stand-off, and the thumb pushes them rearward and around to the end.
   **Outcome:** Model 01's lever now rests at a 20° stand-off pointing toward the middle and sweeps 140° through the back to the near end. Before, it parked pointing out and ended near the front. Caitlin asked for this check.

### 11.3 Model changes (`Assets/09 Source code/Latent cameras (master).html`, branch `model/01-02-realism-fixes`)
- **Model 01:**
  - The door is 48 mm tall over the cartridge end and steps down around the eyepiece and flash-ready light. The latch is re-centred.
  - The lever stroke is 140°.
  - A tripod bush was added.
  - The AAA cap moved 2 mm toward the lens (x −13 → −11).
  - The rewind release moved to the take-up side (x 10 → −22).
  - The door lettering now reads "35mm film · half frame", and the caption reads "up to 72 photos per 36-exposure roll".
- **Model 02:**
  - The ISO dial is 100/200/400.
  - The film window moved to the cartridge side (x −30 → +39).
  - The back door now wraps the cartridge end.
- **Not changed:** existing renders in `Assets/01`–`04` and the live artifact still show the earlier models. Re-rendering is a separate step.
- **Still physically unvalidated:** everything in the hardware reports is a geometric preview or planning estimate. A foam-core 1:1 mockup with a real cartridge is proposed.

The AI contributions for this work are logged in section 10.

## 12. Model 02 follow-up checks (Nov 22)

1. **Request:** Caitlin asked whether Model 02 had been checked as thoroughly as Model 01. It hadn't: the lever pose and the rewind shaft were open.
2. **Findings** (research/cameras/model-02.md section 7, research/hardware/model-02.md sections 7–8):
   - The 130° lever stroke matches real compacts (120–150°), but the lever parked where a real one ends its stroke, pointing out past the shutter button.
   - The rewind shaft and its sleeve would cut about 1.6 mm into the viewfinder (estimate).
3. **Choice:** move the lever pivot to (−35, top, −8). Rest it folded in at 12°, with the arm 2 mm shorter (19.5 mm), so it stays inside the body outline and about 3 mm from the hot shoe. It pulls out to a 30° ready position before winding. Rejected the 30° stand-off (tip hung about 5 mm past the back) and 12° with the full-length arm (about 1 mm from the shoe).
4. **Choice:** move the viewfinder window and eyepiece from x 34 to x 31.5. Also move the light cell (x 6.5 → 4.0) and logo (x −44 → −41.5), so the front keeps its approved spacing (logo and finder both 17 mm from their ends).
5. **Choice:** deepen the tripod thread from one turn to about 3.5 turns (4.4 mm), running up into the chassis. Visual only.
6. **Gear-train check (hardware report section 8): marginal, accepted on paper.** A 130° stroke can drive one 38 mm frame with about a 3 : 1 ratio. It fits behind the moved lever only if (a) the lever shaft stays in the top deck, (b) the train uses an idler or two stages, and (c) the shutter-release linkage runs above the take-up spool. These are rules for a real internal design; nothing outside changes. The gaps rest on an assumed 12 mm take-up core.
7. **Logged as an assumption, not tested:** that the 24.2 × 10.2 mm selenium cell can run the meter with no battery. Settling it needs a caliper measurement of a real Trip 35's cell (hardware report section 4). Optional f/22 was not added.
8. **Left for the product page copy:** don't say the cell "powers" the exposure or compensates for filters; describe f/2.8–f/16 as "for flash"; decide whether to name shutter speeds.

Branches: `research/model-02-lever-shaft` (PR #3) and `model/02-lever-finder` (PR #4). Renders in `Assets/01`–`04` and the private 3D link still show the earlier model until re-rendered and republished.

---

## 13. Checkout flow (Nov 22)

Wireframes are in Figma on the Playground page (node 22:322), under the "Checkout Ideas" heading (node 119:460). The shared wireframe parts are local components in the "Checkout kit" frame (node 118:454). They are not part of the Component Library.

1. **Request:** "in figma, can you help me design 3-4 different wireframes for checkout flows? put it in the playground."
   **Outcome:** four lo-fi concepts, all using the same cart (Model 02 Light gray $179 + Model 01 Butter $79 = $258) so that only the flow changes. Concept 1, Single page (node 119:462). Concept 2, Accordion (node 120:607). Concept 3, Express drawer (node 121:702). Concept 4, One question per screen (node 122:821). The classic multi-step stepper was left out because it tests the same idea as the Accordion; Caitlin agreed.
2. **Choice:** Concept 3, Express drawer. "Add to cart" opens a cart drawer instead of a cart page, checkout is guest-first, and an account is optional. Rejected: Single page, Accordion, One question per screen. Caitlin's reason: she liked the express drawer best and, from Polaroid's checkout, preferred collapsible drawers to a long scroll.
3. **Choice (revision 2, node 129:907):**
   - The checkout uses Polaroid-style drawers (Contact, Ship to, Delivery, Payment), one open at a time, each closing to a one-line summary.
   - Account: a "Create an account with this email" checkbox under the email field, **unticked by default**. If it is ticked, a link to set a password is emailed after the order. Rejected: a password field in checkout (one more field), and a pre-ticked box (reads as a dark pattern).
   - Express pay shows **only at the top of the checkout page**: Apple Pay first, Shop Pay beside it, the same size. The cart drawer has one press, the teal Check out. Rejected: Apple Pay in the drawer (Caitlin's call) and other wallets (she wants few options).
   - Desktop pay buttons are 318 px (3 grid columns). Caitlin found full width far too big.
   - **No discount code field:** Latent won't run discounts.
4. **Button rules followed:**
   - Apple Pay ([Apple HIG, Apple Pay](https://developer.apple.com/design/human-interface-guidelines/apple-pay), read Nov 22): the button can't be smaller than other payment buttons, shouldn't need a scroll to find, and comes first; it can only be black or white; the corner radius may change, so it keeps the Latent pill. It reads "Check Out with Apple Pay" on desktop and plain "Apple Pay" on the half-width phone buttons. The artwork comes from Apple's Apple Pay Mark download; the label is set in Inter Semi Bold standing in for SF Pro, which the Figma file couldn't render. On the live site the button must come from Apple's Apple Pay on the web code, not an image.
   - Shop Pay ([Shop Pay UX guidelines](https://shopify.dev/docs/api/commerce-components/pay/design-guidelines), read Nov 22): the button must be Shop purple #5433EB; the logo's color, size and position are fixed; width, height and radius may change. The logo-only version is the one recommended for checkout. The 18 px logo height is an approximation.
   - Apple Pay and Shop Pay are treated as exceptions to "teal means press": they are the payment companies' own buttons, not Latent's.
5. **Effect on the roadmap:** the Phase 2 Cart page becomes a cart drawer (`ROADMAP.md`).
6. **Request (Nov 22, evening):** move the checkout to the wireframe page, ungroup unnecessary layers, keep every main component in the Component Library, organized by atomic design ([Brad Frost, Atomic Design ch. 2](https://atomicdesign.bradfrost.com/chapter-2/)), and add a square grid.
   **Choices:**
   - **Foundations get their own page** (node 162:98), between Brand and Component Library. Rejected: merging them into Brand, or keeping them in the library. The Foundations section (42:429) moved there unchanged. It gained color-token and text-style tables and a square-grid specimen. The Brand page's Color and Typeface boards stay where they are; they hold the usage rules.
   - **Component Library** (page 1:11) is split into sections:
     - Atoms (163:98): Button/Primary, Button/Secondary, Apple Pay button, Shop Pay button, Pill, Nav logo, Frame mark, Lockup, and the new Checkbox, Radio and Divider.
     - Molecules (163:101): Field, Line item, Summary row, Pill group, Control, Product caption, and the new Checkbox row, Delivery option and Drawer row.
     - Organisms (163:104): Header, Footer, and the new Order summary and Cart drawer.
     - Wireframe kit, not for production (163:107): the dashed notes, the stand-in checkout headers, and the grey placeholder pay button.
     Header (22:557), Footer (28:405) and Nav logo (22:547) moved here from Playground; their instances stay linked. This supersedes their locations in section 6.2. The old "Checkout kit" frame on Playground was removed.
   - **The checkout flow moved** to the Hi-Fi Wireframes page (149:118), under "Checkout: express drawer (lo-fi)", as six top-level frames that use the library components. The four concepts and revision 1 stay on Playground as exploration, with a pointer where revision 2 used to be.
   - **Grid:** an 8 px square grid with lighter 4 px lines inside, added *alongside* the column grids rather than replacing them. The new styles are "Grid/Square 8 with 4" and "Grid/Mobile 390 + square". The second one is on by default for 390 frames; at 1440 the square grid is available but off.
    - **"Controls and caption in use" moved** (Caitlin, Nov 22) from the Brand page to the Component Library as the section "Molecules: in use" (38:100, same node), directly below Molecules. It shows component usage on surfaces, not brand identity. A pointer stays on Brand. This supersedes its Brand location in the Figma map; the exported PNG `Assets/04 Brand, Controls and caption in use.png` is unchanged.
    - **Header and footer** (Caitlin, Nov 22): the library shows only the picked styles, Transparent header and Line footer (sets 22:557 and 28:405, desktop and mobile). The other styles became "Header explorations (not picked)" (169:1335) and "Footer explorations (not picked)" (169:1524) on Playground, and the boards there stay linked to them. This supersedes the variant lists in the component table above. While moving them, 20 header instances (the product page stills and the Transparent board) turned out to be linked to a hidden leftover copy of the header set; they were relinked to the library set.
    - **Library regrouped** (Caitlin, Nov 22): related components became variant sets: Button (Type = Primary, Secondary; 170:330), Pay button (Provider = Apple Pay, Shop Pay; 170:331) and Wireframe/Header stand-in (Viewport = Desktop, Mobile; 170:332). All 56 instances and their overrides survived the merge. Checkbox and Radio stay separate sets, because they mean different things. Sections sit side by side across the page in atomic order; inside each, components stack vertically in labeled clusters (for example Actions, Brand marks, Selection, Structure). Sections keep a Line-colored border but no background fill.

---

## 14. Product pages for Models 01 and 02 (Nov 22)

Planned on a storyboard (https://claude.ai/artifact/PFYUmLNZ9WrfZJkgJ2FcbA), sent as stills to the Figma Wireframes page (node 149:118), then built in `site/`. Product page is due Tuesday, Nov 24.

1. **Request:** product pages that show what each camera is like to use, decided from stills.
   **Choice:** each page opens on the live 3D camera with pill selectors, then tells a short scroll story, then ends in a buy area. Model 02: zone focus, wind on, carry. Model 01: hands on, half-frame pairs, flash. Rejected: a cameras category page (the nav has a Cameras dropdown instead) and a configurator. Reason for both: ask Caitlin.
   **Outcome:** `site/product/model-02.html`, `site/product/model-01.html`.
2. **Request:** copy should describe the experience, not the spec.
   **Choice:** Model 02 "It won't / happen twice.", "Ready before you are.", "Pick near, middle or far. Then just shoot." Model 01 "you had / to be there.", "made for your hands.", "every photo gets a plus one.", "nobody saw / it coming." Rejected: "just look" ("I don't like 'just look'") and a "forget the camera" line ("doesn't make sense").
   **Outcome:** copy is in the two pages. No copy sits over a photo. No sound anywhere.
3. **Request:** "maybe leave it off the render. it looks bad. both of them." (hand-drawn straps on the camera renders)
   **Choice:** straps come off the renders. The strap is its own Gear product, shown with real photos, following Polaroid's strap pages. Model 02's is called "Shoulder strap", Model 01's "Wrist strap". Rejected: drawing over 3D renders.
   **Outcome:** add-on rows use photo slots. All photos are placeholders; Caitlin will look for royalty-free photos later.
4. **Request:** "for header let's go with transparent header 1 and the minimal line footer 2"
   **Choice:** Transparent header, Line footer. Rejected: the other header and footer options in the Figma Playground.
   **Outcome:** both are on the Figma stills and in `site/`. ROADMAP.md still lists this as open; that file belongs to the orchestrator.
5. **Request:** "i like that scroll controls the motion - i dont like when it just moves too fast"
   **Choice:** scroll position drives every motion directly. Chapters are tall (320vh) and values follow scroll with a soft lag. Rejected: animations that play on their own once a chapter is reached. The camera's turn between angles stays the model's own 0.8 second move for now ("design as is and we can change it if i dont like it").
   **Outcome:** `site/js/product.js`, `site/css/product.css`.
6. **Build choices by Claude, not yet reviewed by Caitlin:**
   - The 3D master file is not edited. The page shows it in a frame, hides its controls, and presses its buttons.
   - Model 01's hands-on chapter uses a three-item list instead of the still's leader lines, because lines cannot track the live 3D model reliably.
   - The flash is a brief full-screen white frame, fired once.
   - Nav labels follow the sitemap (Cameras, Film, Gear, Journal). The Figma header component says Cameras, Accessories, Journal, About. Open: which one.
   - Tech specs follow section 12 item 8: exposure reads "Automatic. No battery." and aperture "f/2.8 to f/16 for flash".
7. **Not final:** photos, add-on prices, the film's name, size and weight, accordion text, and checkout are placeholders, marked in square brackets on the page. See `site/README.md`.

## 15. Product page review and 3D detail fixes (Nov 22–23)

Caitlin reviewed both pages as private previews (Model 02 https://claude.ai/artifact/Ktr9PmBmUYZu9BTtQm4gZo, Model 01 https://claude.ai/artifact/A7cAzn4YiN8WzvQmsZ9yNs) and sent corrections. All work is on PR #5.

### 14.1 Page decisions
1. **Camera in the landing section** can be dragged, pinched and zoomed. A dark-mode white box behind the camera was a bug and is fixed.
2. **Header** hides on scroll down and returns on a Paper band on scroll up.
3. **Buy area** locks at the bottom of the page, takes one more scroll to reach the footer, and its Paper panel fades in.
4. **No graphics over the 3D camera.** Rejected in turn: leader lines ("i don't like the lines"), rings on Model 02 ("definitely no circle on 03/no battery"), and moving the camera in on a part ("I don't like how 01 moves around"). Kept: one circle on Model 01's frame counter, a shutter press and the wind-on on 01, and a soft glow on 02's light cell.
5. **Model 02 chapter 3** is now "Nothing to charge. Ever." about the light cell, replacing the pocket chapter ("the pocket animation on 02 is odd"; "0 batteries - what does that even mean?").
6. **Taglines removed** from both landing sections ("they work great for a home page but not here").
7. **Cameras menu** is a full-width panel with a picture, number, kind and price per camera; no underlines, medium weight on hover.
8. **Model 01 flash strip** is larger and rises with the scroll ("maybe they need to scroll up instead").

### 14.2 3D model changes (`Assets/09 Source code/Latent cameras (master).html`, made by the 3d-designer agent at Caitlin's request)
All dimensions below are visual choices by the agent, not sourced, and have not been through `hardware-check`.
1. **Viewfinders, both models, front and back:** the painted finder is replaced by a shaded tunnel with real parallax; the back eyepiece shows light through. The light takes the backdrop colour (Caitlin: "would the color through the lens look a slight shade of the backdrop?").
2. **Model 01 underside:** tripod bush with a dark threaded bore, rewind release as a domed button, battery cap with relief, contact shadows softened ("too strong").
3. **Model 01 rewind crank** is a rocker lever (Caitlin: "press an end into the body and the other end pops up like a lever. Then you rotate it."). Opens 45 degrees on a hidden pivot a quarter along a 13 mm bar. 60 degrees was tried and rejected because the tip lands on the turning axis. A detent to hold it flat is assumed and not modelled. Lever material: steel, like the tripod bush, at the current size (Caitlin's pick from an options sheet, Nov 23). Rejected: body colour (too quiet at rest), black plastic (reads as a slot), a bigger 19 mm disc.
4. **Model 02 underside:** tripod bore matched to 01, release button set deeper. No screws added (research/hardware/model-02.md says none on the base).
5. **Not done:** renders in `Assets/01`-`04` and the older 3D links still show the earlier models.

## 16. Mobile product pages and Figma update (Nov 24)

Caitlin reviewed a 390-wide storyboard of both built product pages in Claude before anything went to Figma, and decided:

- **Menu** covers the whole screen on a phone. The word "Menu" is replaced by a two-line icon that turns into a cross. The four cameras are listed as soon as the menu opens.
- **Add-ons and buy** covers the whole screen on a phone (before, a panel rose over the camera and hid most of it).
- **Landing, name block:** one teal button carries the price ("Add to cart · $79"); the description runs full width below. Chosen over price beside the button and over a full-width button at the bottom.
- **Landing, controls:** colour dots replace the pill rail on a phone. The view buttons, Wind on and Rewind are dropped there because a sideways drag turns the camera (checked by touch test: drag turns it, a vertical swipe scrolls). Chosen over two wrapped rows, two chips that open a sheet, and a faded swipe row.
- **Model 01 flash:** the strip is vertical and large, as on desktop. The camera moves left and the strip runs down the right, so nothing is covered. Chosen over the strip passing over a centred camera.
- Model 02's No battery screen stays as built.

Figma: mobile screens live on their own page, **Mobile Hi-Fi Wireframes** (25 frames at 390). The desktop product frames on Hi-Fi Wireframes were replaced with 25 frames taken from the built pages; the Nov 22 storyboard stills moved to Playground. In both, text and controls are editable layers and the 3D camera is a flat picture.

AI use: Claude captured the built pages, converted them into Figma layers, mocked the option stills and made the phone changes in `site/`. By mistake it briefly renamed and moved the Brand page while placing the import, then restored the name and position; nothing on the page was changed.

## 17. Design system agent (Nov 25)

After the merges of Nov 25 the product page sections are 14, 15, 16 and 18.

1. **Request:** "if we need a design system agent we should add that. This is something that really matters to me." Then: "use it as the expert on how this should be organized. I like logical systems that are well documented and visually organized."
   **Context:** Component Library cleanups kept slipping: frames too small and clipping their contents, uneven spacing, values off the 8px grid, background fills she didn't want, and mobile and desktop mixed together.
   **Choice:** a new agent, `design-system-designer`, that owns the Foundations and Library pages, every main component, variable and style, and `Assets/09 Source code/Figma variables and styles.json`. `brand-ux-designer` keeps the look, screens, flows and Playground, and hands components over. A companion skill, `design-system-audit`, checks for clipping, overlap, off-grid values, fills on sections and sets, fixed sizes that should hug, unbound tokens and generic names, and must pass before anything is shown to Caitlin. Rejected: adding these rules to `brand-ux-designer`, because the same agent designing and tidying is where the tidying slipped.
   **Outcome:** `.claude/agents/design-system-designer.md`, `.claude/skills/design-system-audit/SKILL.md`, and the spec `design-system/README.md`. `CLAUDE.md`, `brand-ux-designer.md`, `code-builder.md` and `code-reviewer.md` updated to hand design-system work to it.
2. **Choice: one Figma file, split by page:** Foundations (primitive and semantic tokens; Brand and Foundations kept as they are), Component Library · Web, Component Library · Mobile (iOS sizing). Rejected: separate library files, because publishing and linking libraries adds overhead three weeks from the deadline; and one library page with Desktop and Mobile columns (her Nov 25 morning layout), which she replaced with this. Components identical on both viewports live once on Component Library · Web, marked Shared.
   **Status:** already done in the product page thread as Component Library · Web (1:11) and Component Library · Mobile (324:198) (see "Library split" on that branch). The spec uses those page names; the agent audits and builds on them.
3. **Choice: spacing.** Positions, sizes and gaps are multiples of 8; 4 only for small spacing inside a component. This replaces "base-4 spacing" in `CLAUDE.md`. Rejected: strict 8 everywhere. Reason given by Claude, which Caitlin agreed with: it would break the existing 4px pill-group padding.

## 18. Models 03 and 04 defined (Nov 25)

1. **Request:** "ask the camera expert what the best range is." Then, on the audience: "gen z is targeted for 01. The rest are for analog and film loves that have taste and aesthetic values for how the camera they buy looks and functions."
   **Choice:** Model 03 is a fixed-lens 35 mm rangefinder at $299 (40 mm f/1.7, coupled rangefinder, manual exposure with a needle meter, leaf shutter). Model 04 is the $499 flagship, a fully manual mechanical 35 mm SLR (50 mm f/1.8 on an interchangeable bayonet, cloth focal-plane shutter, match-needle meter). Each model up the line adds one control. Rejected: an autofocus compact as 03 (about $349), because these buyers pay for control and its exploded view would be mostly a circuit board; swapping the two (SLR as 03), because a $299 SLR is even less plausible and the flagship should have the strongest exploded view; medium format for 04, because it adds a second film type.
   **Caveat, logged on purpose:** no new 35 mm SLR is in production, so a new $499 SLR is a fiction for the brand. All 03 and 04 specs and prices are design assumptions unless marked Verified in the files.
   **Outcome:** `research/cameras/model-03.md` and `research/cameras/model-04.md` (specs, reference cameras, control layout, exploded-view parts lists, open questions). Hardware check in `research/hardware/model-03.md` and `model-04.md`.
2. **Request (Nov 29):** "on your 03 questions, I will do whatever you recommend."
   **Choice (Claude's recommendation, applied as decided):** Model 03 keeps 1/8 plus B as its slowest speeds and ISO 25 to 1600, because a slow-speed escapement adds parts and the faster film, f/1.7 lens and B carry low light. 49 mm filter, shared with Model 04. No Quick Load: a conventional hinged back, a deliberate deviation from the Canonet, for fewer parts. Rangefinder focus plus manual exposure together are 03's step up. Hardware fixes accepted for both models: meter cell in 03's lens bezel (reads through filters, out of the rangefinder light path); meter wakes on the advance lever stand-off on both (a deliberate deviation from the always-on K1000, for battery life); silicon cells, since CdS is out under EU RoHS; Paper and Stone in paint or powder coat, engraved after coating and filled with Ink, because anodising can't make cream; 04 flange 46.0 mm (OM-1 value) and "50 mm deep to the mount face"; SR44 with LR44 accepted; shutters and both prices labelled concept, because no supplier sells these shutters today.
   **Outcome:** `research/cameras/model-03.md` and `model-04.md` updated, with closed and still-open lists. Still open: custom needle movement size, a sample plate for engraving, and one bench measurement of a real 50/1.8's rear protrusion before the Model 04 build.
3. **Request (Nov 29, exploded-view thread):** "On decisions for me - i agree with you recommendations." One of those recommendations capped Model 03's film speed at ISO 800.
   **Choice:** ISO 25 to 800, replacing the 25 to 1600 set earlier the same day in 18.2. Reason: at 1600 in bright sun the camera runs out of shutter speed and aperture by about 2 stops (calc in `research/cameras/model-03.md`); 800 matches the Canonet, 35 RC and 35 SP.
   **Outcome:** `research/cameras/model-03.md` film speed row, decision line and closed list updated.

---

## 19. Phone review rounds and Figma refresh (Nov 24–25)

Caitlin reviewed both product pages live on her phone over several rounds and decided:

- **Menu:** camera rows show the picture, number and kind only. No price and no tile behind the picture, so the pictures and names can be bigger.
- **No numbered eyebrow labels** ("02 / Half-Frame") anywhere, desktop or phone. She reads them as an AI pattern.
- **Model 01 flash strip** never stops: it keeps rising as you scroll and leaves with the chapter.
- **3D on a phone:** the landing camera no longer takes touches, so a swipe always scrolls. An **Explore in 3D** button opens it full screen, where every touch turns or zooms it. The same button then reads **Exit 3D** (she preferred this to a cross in the corner). Chosen over a two-finger turn and over leaving drag-to-turn on the landing.
- **Colour dots** fade more slowly (over a third of a screen). Past the landing they **stay at the top of the screen** so the colour can be changed all the way down; they step aside on the photo-pairs section and the buy screen.
- **Add to cart screen (phone):** the Paper covers the whole screen and rises under the live camera, which locks into its spot at the top. No fade, no flat picture, and no dip at any scroll speed (measured frame by frame on fast and slow scrolls).
- **Add-ons start unticked** on desktop and phone.
- **Cameras are bigger on a phone:** landing about 30% bigger, story sections and buy screen 15 to 20%. Desktop stays as it was.
- **Model 01 hands-on:** the shutter press gets a close-up and a deeper press; the wind lever gets a close-up too. Copy: "count down the night." / "capture the moment." / "wind on. slow down."
- **Model 02 photos are true 3:2 on a phone** ("Ready before you are" and "Nothing to charge"). To fit, the no-battery paragraph is one sentence on a phone: "It reads the light and sets the exposure for you." Short phones get a slightly smaller camera there.

Figma (Nov 25): new components in the Component Library, built on the file's colour, spacing and type tokens. Atoms: Swatch (Size × Selected; colour comes from the Model 01 colorway variable), Menu icon (Closed, Open), 3D button (Explore, Exit). Molecules: Colour picker (Landing, Pinned), Add-on row (Checked Off, On), Step row (Default, Current), Fact. Organisms: Mobile menu, Buy panel (phone); the mobile Header now uses the Menu icon. Mobile Hi-Fi Wireframes and the desktop product rows on Hi-Fi Wireframes were replaced with frames taken from the live pages; the earlier frames moved to Playground. Story frames are still flat copies of the page, not built from instances, except the two menu frames. The mobile storyboard was refreshed to match.

Library split (Nov 25, Caitlin's decision): the component library is now two pages, following the common "base file, web file, mobile file" structure but kept inside this one Figma file. Brand and Foundations stay as they are and act as the base (tokens, type, grids). **Component Library · Web** (1:11) holds every desktop component and every part both sizes share: Atoms, Molecules, Molecules: in use, Organisms, Wireframe kit. **Component Library · Mobile** (324:198) holds the phone-only components (Menu icon, 3D button, Colour picker, mobile Header, mobile Footer, Mobile menu, Buy panel, mobile checkout header stand-in) and, under "Shared with web (linked copies)", instances of the shared parts, so a shared part has one master and a change on the web page shows on the mobile page. Header, Footer and the wireframe header stand-in are now separate web and mobile components instead of one set with a Viewport variant. Mobile assumes iOS for sizing only (390 wide); no native iOS components were added. Both pages sit on the 8px grid: 80 padding, 48 between components, 96 between clusters, 120 between sections; sections and variant sets have no background fill unless a white variant needs one to be seen. Options not taken: one page with desktop and mobile columns (tried first, read as cluttered) and separate Figma files (shared tokens would need a published team library).

Phone companions for the remaining desktop screens (Nov 25, Caitlin's request): every desktop screen on Hi-Fi Wireframes now has a 390 version on **Mobile Hi-Fi Wireframes**. Two 390 checkout frames that had been left on the desktop page moved to the mobile page first. New frames: Checkout (390) · 2 Checkout opens (333:395), Checkout (390) · 4 Confirmation (333:456), Gear (390) · 1 Strap page (333:531), Gear (390) · 2 Gear listing (333:598). The checkout frames are assembled from library components (mobile header stand-in, Pay button, Drawer row, Field, Checkbox row, Summary row, Order summary); the Gear frames reuse the desktop frames' layers under the mobile Header and Footer. Layout choices made by Claude, open for review: on the confirmation the order summary stacks under the message and stays open; on the strap page the photo comes first and Add to cart is full width; on the Gear listing there are two cards per row and the price drops under the name so names are not cut off. No new components were made. The mobile storyboard shows all six checkout and Gear phone screens.

AI use: Claude made every site change in `site/`, measured the scroll behaviour with scripted phone tests, built the Figma components and re-imported the frames. Copy alternatives it offered ("press. it's yours.", "wind on. take your time.") were not taken.


---

## 20. Checkout built on the site (Dec 8–9)

20. **Request:** "can we work in the checkout flow we riffed through on Figma", then "also move the finalized version to the hi fi page" and "make sure this all follows our design system (to the degree that apple and shop let us)".
   **Choice:** build concept 3, express drawer, revision 2 (section 13) as it was chosen: a cart drawer with one teal Check out and no Apple Pay; express pay only at the top of the checkout page (Apple Pay first, Shop Pay beside it, same size, 318 wide on desktop, half width each on a phone); four drawers (Contact, Ship to, Delivery, Payment), one open at a time; guest first, with an unticked "Create an account with this email" box under the email; no discount field; a short order confirmation.
   **Outcome:**
   - Site (branch `claude/project-thread-1pmnag`, built on the product page branch from PR #5): new `site/checkout.html`, `site/order-confirmed.html`, `site/js/cart.js`, `site/js/checkout.js`, `site/css/cart.css`, `site/css/checkout.css`; both product pages now use the shared cart (quantities, add-ons as their own lines). On a phone the cart is a bottom sheet and the order summary folds into a bar at the top of checkout. Payment is simulated; only the last four card digits are kept.
   - Choices Claude made, open for review: the confirmation's button reads **Keep shopping**, not "Track your order", because there is no tracking page; billing uses the shipping address (a "different billing address" box was removed because it did nothing); errors are shown with an ink mark and words, not red, since red is not in the palette.
   - Assumptions, not real prices: add-ons (film 3-pack $36, shoulder strap $34, soft case $28, wrist strap $18, AAA battery $4), Express delivery $18, tax 8%. "[Film name]" is still a placeholder.
   - Exceptions to the design system that Apple and Shop require: Apple Pay is black with Apple's mark and SF Pro wording (Inter Semi Bold stands in inside Figma); Shop Pay is #5433EB with Shop's logo unchanged. Both keep the system's 48 height and radius.
   - Figma: the hi-fi screens (8 desktop on Hi-Fi Wireframes under "Checkout: express drawer", 9 phone on Mobile Hi-Fi Wireframes) are flat imports of the built pages. The revision 2 lo-fi frames moved to Playground under "Checkout: express drawer, revision 2 lo-fi (superseded Dec 8 by the hi-fi screens on Hi-Fi Wireframes)"; nothing was deleted.
   - Library (design-system-designer, audited): Pay button 318 x 48; Field is now a set (Default, Focus, Error); new Line item, Summary row, Drawer row (Closed, Open, Not yet), Icon and Quantity stepper; Delivery option and Cart drawer updated; phone masters for the stepper, line item, drawer row, delivery option, order summary bar and bottom-sheet cart. New token `size/lede` and text styles Body/Lede and Body/Lede Strong (sections 6.3 and 6.4).
   - Preview: https://claude.ai/artifact/64STMBKoyTgzPfUV1Lh8YV (private; opens on Model 02, runs through checkout).

21. **Request (Dec 8, after reviewing the preview):** "Change to track your order"; billing: "There should be a check box or they can fill in their shipping"; errors: "Use red. Its a different experience from the web"; placeholder prices and "[Film name]": "That's fine". Then: "01 and 02 need to get rid of view and add the 3D view button", and the whole site as one prototype.
   **Choice:** as asked. The confirmation's teal button is **Track your order**, which opens a new tracking page (`site/track-order.html`, order at "Order placed", then Packed, Shipped, Delivered). Payment has **"Billing address is the same as shipping"**, ticked by default; unticking shows the billing address fields. Errors use the new token **status/error #B3261E** (6:1 on Paper). Product pages 01 and 02 lose the View pills; **Explore in 3D** now shows on desktop too.
   **Outcome:** code on `claude/project-thread-1pmnag`; library: `status/error`, Field Error in red, new Progress step and Order progress components; checkout hi-fi screens rebuilt from library instances (the flat imports moved to Playground). Full-site prototype (Home, four camera pages, cart, checkout, confirmation, tracking): https://claude.ai/artifact/4tBDvha4QhpMAy11BGcktS. The Model 03 and 04 pages in it are stand-ins (live 3D, look, take apart, add to cart) until their product pages are designed.


---

## 21. Models 03 and 04 built, with exploded views (Nov 29–30)

1. **Request:** "Also - why are you breaking this up into days? I just want you to get it done."
   **Choice:** the schedule in section 26 (Nov 30 to Dec 7, four still gates) was dropped. Both cameras were built in one run and are shown to Caitlin together at the end.
   **Outcome:** nine local commits on branch `claude/project-thread-sa7g74`, all in `Assets/09 Source code/Latent cameras (master).html`. Not pushed and not published: that needs Caitlin's OK.
2. **What was built (3d-designer):**
   - **Master restructure.** One shared core, one build function per model, and the page starts only the model named in the address (`#01` to `#04`). Stills of 01 and 02 before and after match pixel for pixel (12 of 12 views).
   - **Explode engine.** One value from 0 to 1, so scroll or a slider can drive it. Two axes, in teardown order (section 26).
   - **Model 03**, 124 × 76 × 34 mm, Paper or Stone plates: lens in separate groups, leaf shutter and iris as separate parts, rangefinder unit, film path.
   - **Model 04**, 138 × 88 × 50 mm, Ink with Stone painted trim: bayonet lens, mirror box, reflex mirror, cloth curtains on drums, focusing screen, pentaprism.
   - **Mechanisms**, each a 0 to 1 value: wind, focus, aperture, and a full shutter release (on 04 the mirror lifts and the curtains travel).
   - **Blueprint look:** a flat line-drawing version of either camera, assembled or exploded.
3. **Reviews, all read-only, all "pass with fixes", all fixes applied:**
   - film-camera-expert and hardware-engineer on Model 03 (`reviews/model-03-review-fixes.md`): unit focus, shutter and iris layout, among others.
   - The same two on Model 04 (`reviews/model-04-review-fixes.md`): thinner shoulders, a front standard for the mirror box, a 22.5° prism roof, among others.
   - code-reviewer on the shared code (`reviews/code-review-fixes.md`): six items, applied. Two small deviations: the blueprint buffer keeps its higher-precision format because it stores depth, and the 2048 px cap applies on phones only.
   - The review files are in the project files folder `latent-03-04-build/reviews/`, not in the repo.
4. **Assumptions and gaps, logged on purpose:**
   - Every internal dimension of 03 and 04 is a design estimate from reference cameras (Canonet G-III, Pentax K1000 class), not a measurement. The outer sizes and the 46.0 mm flange come from the spec files.
   - 04's lens release styling is assumed; hardware-engineer has not re-checked the builds after the fixes.
   - On 04, some screws and shafts pass through plates that have no holes modelled (27 pairs). Not visible assembled.
   - Phone speed was measured only in a software renderer (03 and 04 run at about the same speed as 02 there). Not tested on a real phone.
   - The model's teal material is #1b948d; the token `accent/shutter` is #17807B. This predates 03 and 04 and was left unchanged for Caitlin to decide.
   - The spec files in `research/cameras/` do not yet describe the separate iris, the shutter drums or 04's moved controls. film-camera-expert owns that update.
   - The product pages for 03 and 04 in `site/` are not started.
   **Outcome:** stills in the project files folder `latent-03-04-build/` (`model-03-final/`, `model-04-final/`, `phone/`); the `_v2` files in `model-04-final/` are the current ones.


---

## 22. Caitlin's review of Models 03 and 04, and how the cameras work (Nov 30)

1. **Request:** two lists of edits, one per camera, after seeing the first build (section 21). Among them: "I like the frame logo", "The top piece and bottom pieces (metal?) don't look realistic", "The parts on the top of the camera also look fake and cartoonish", "The capture button looks hard to press", "The top right part of the camera is really busy", and, on the film label, "designed too tightly (Ask brand)".
   **Choice:** fix all of them. Claude had shipped 03 and 04 with the wordmark only; that was a miss, not a decision.
   **Outcome:** thin 0.8 mm plates, a rebuilt accessory shoe (shared with 02), real lens threads, film wound on a take-up spool, leatherette that peels as a front wrap and a door panel, the pentaprism drawn as black-painted glass, the colour picker removed where a model has one colour, a new film label (`film-label-spec.md`, brand-ux-designer).
2. **Request:** "From an ergonomics perspective (is there any agent that can speak to that) it seems difficult to use", then "have them do a bigger audit on that for all cameras".
   **Choice:** film-camera-expert audited all four (`research/cameras/ergonomics-audit.md`). 04's capture button comes out of the lever hub to a separate position further forward. Rejected: the button-in-hub layout Claude had defended as Leica-style, because the button stood 0.5 mm above a collar that turns with the lever. 04's speed dial slims from 22 to 18 mm and the frame counter moves into the lever hub. 03's button moves inboard and its counter window moves out of the corner. 02's button top rises from 4.3 to 5.5 mm (Caitlin, decision card). 01: no change.
   **Note:** every size in the audit is an estimate fitted to the model; no maker publishes control dimensions.
3. **Request:** "from what i can tell there is nothing driving that counter right now", "Seems like wind lever isn't connected to anything either", then: "I do need you to think about how we've designed these cameras to work - how to stick to our premise of clean aesthetic and thoughtful design, and know that many of the reference images are from older cameras so if we are thinking about newer products - there are likely better ways to design these cameras with newer technology. How the camera works is clearly not something you've considered so here is your chance to consider it."
   **Choice:** a design premise for 03 and 04, "built to be opened": a few self-contained units on a machined chassis, opened with one Torx driver, each unit ending in a visible coupling to the next. The film transport lifts out as one bridge. Proposed by Claude, corrected by both experts. Rejected from Claude's first proposal: "sealed modules" (contradicts opening), "one screw type" (one driver is honest), and plastic gears (a buyer would distrust them; the wind train is brass on steel).
   **Choice (Caitlin, decision cards):** Model 04's shutter becomes a mechanically timed metal blade shutter, B and 1 to 1/2000, X at 1/125, replacing the cloth shutter at 1/1000. Rejected: keeping cloth, the hardware engineer's lower-risk option. The meter needle on 03 and 04 becomes three amber lights in the finder, on two SR44 cells in place of one. Rejected: the needle, which needed a custom movement no source was found for.
   **Choice (Caitlin, in words):** keep the brass ("it just aesthetically looks cool"), drawn as real machined brass. The finder optics explode too.
   **Choice (Caitlin, decision cards):** 03 carries a large empty frame in line with its two windows, like 02, with LATENT only on the lens ring. 04 keeps LATENT on the prism and adds the frame under the capture button.
   **Outcome:** `research/hardware/architecture-03-04.md` (units, wind train 24T ratchet, 36T, 28T, 12T at module 0.4, blade shutter fit check, build brief), `research/cameras/modern-architecture.md`, updated `research/cameras/model-03.md` and `model-04.md`. The master now has a working wind train, counter drive, release path, 03 rangefinder linkage and 04 mirror and blade shutter, moved by the wind, fire and focus values.
4. **Assumptions and gaps, logged on purpose:**
   - Every internal dimension, tooth count and position is a paper estimate. The blade shutter's 3.5 mm thickness has no source.
   - As first built, 04's shutter arms cross the picture area while the shutter is open. Sent to hardware-engineer; not yet fixed.
   - The counter's step and 04's small latches are animated, not truly geared. Rewind does not animate.
   - Caitlin's reference links (teardown photos) could not be viewed: the image hosts are blocked in the build environment. Only article text was read.
   - Section 4.4 still describes button-in-hub as "K1000 / OM-1". That is wrong (those cameras have separate buttons) and is left for Caitlin to correct.
   - Reviews after the insides build (camera expert, hardware, code) have not been run yet.
   **Outcome:** stills in the project files folder `latent-03-04-build/` (`model-03-edits/`, `model-04-edits/`, `insides/`).
5. **Finish pass on the insides (Nov 30, later the same day).**
   **Request (Caitlin):** the insides "work, but don't look finished": gears and levers read as a diagram, the brass is flat, 04's shutter is the roughest part. The frame mark should line up with the shutter button, as she asked before. The preview does not need its own 03/04 buttons, and its Rendered/Blueprint switch should not show on 01 and 02.
   **Choice (AI, 3d-designer, within her direction):** restyle the works as machined parts (turned posts, toothed brass gears with hubs, shaped levers) rather than add parts. Rebuild 04's blade shutter to hardware-engineer's corrected pivot layout (architecture section 12.1) so the arms stay clear of the picture area. Centre the frame mark on the capture button's axis: 03's mark is 7.2 x 4.8 mm at x -47, 04's sits at x -52. Hide the enclosed works while the camera is fully closed, which removed the stray one-pixel ticks on 03's top plate.
   **Outcome:** master commits 5995662 (03) and 6ce9177 (04). Models 01 and 02 render pixel-identical to before. Before and after stills in `latent-03-04-build/insides-finish/`. The preview follows the camera page's own 01 to 04 switch and hides its controls on 01 and 02.
   **Still short, logged on purpose:** 03's trip rod is a plain strip; 04's shutter control block is cramped and dark; 04's mirror levers were only restyled; 04's counter step is still eased, not geared; some turned faces blow out to white; nothing is merged for speed (04 draws about 190 to 210 objects, about 170k triangles exploded) and no phone test has been run. The expert, hardware and code reviews are still to run.
   **For code-builder:** the hidden works use `layers.mask = 0` while explode is exactly 0, set from `scene.onBeforeRender`. Picking and export code must allow for it.
6. **Matte pass on the insides (Nov 30, evening).**
   **Request (Caitlin):** "the insides still look very rendered and shiny."
   **Choice (AI, 3d-designer, within her direction):** materials and light only, no geometry. Every works metal had been set as polished metal mirroring the studio. Steels and brass are now satin (roughness about 0.5 to 0.66), black plates are non-metallic matte anodise (0.76), and only gear tooth flanks, faced shaft ends and screw heads stay bright. Roughness varies slightly across each part, and parts darken where they meet (a contact shade baked once at build, no extra render pass). All finish values are judged by eye: assumptions, not measured.
   **Outcome:** master commit 92f06e3. Models 01 and 02 and both blueprint views are pixel-identical; draw calls and triangles are unchanged. Before and after stills in `latent-03-04-build/insides-matte/`.
   **Still short:** the inner faces of the lens rings still blow out white when the lens is apart (they share a mesh with the lens exterior); flat plates and levers have knife-sharp edges with no edge break, which is now the main reason they read as rendered. An edge-break pass (about 5 to 10k triangles) is proposed and is Caitlin's call.
7. **Mesh, texturing, lighting, shaders on the insides (Nov 30, night).**
   **Request (Caitlin):** the shine being gone is "a huge improvement"; now it needs better texture. She asked whether the PBR order she had just learned (mesh, texturing, lighting, shaders) would help.
   **Choice (AI, agreed order, with one pushback):** yes, and the mesh step had been skipped, so edges came first: texture alone on knife-edged parts reads as wallpaper. In order: (1) edge breaks of about 0.1 to 0.3 mm on plates, the 03 bench, levers and bars, shaded as a soft radius at almost no triangle cost; (2) one shared generated grain texture per camera, mapped in real millimetres, giving each finish its own surface (blast on the bench and chassis, fine grain on black plates, brushed grain along stamped levers, coarser grain on sintered parts, a weave on the board, finer turning lines on posts and gears); (3) a wider, softer highlight on the works when the camera is apart; (4) the inner faces of the lens rings no longer burn out white. No photographs or external image files were used. All sizes and scales are judged by eye: assumptions.
   **Outcome:** master commit 905d95a. Models 01 and 02 pixel-identical; draw calls unchanged; under 2,000 extra triangles per camera. All new terms are zero with the camera closed and fade in over the first 15% of the explode. Stills in `latent-03-04-build/insides-texture/`.
   **Still short:** turned posts and pillars keep hard chamfers; some post ends shade as facets; the flex cable is flat amber; sintered grain reads coarse (orange peel) in extreme close-up; brushed grain on levers may be too strong; cast shadows are unchanged. For code-builder: new `look.exploded` hook and one extra texture per camera.
8. **Gears and metal rebuilt (Nov 30, late night).**
   **Request (Caitlin):** the texture pass was "a pretty minor difference"; "the gears and a lot of the metal still looks very fake."
   **Choice (AI diagnosis, stated to her before acting):** the earlier passes treated finish when the causes were shape, colour and what the metal reflects. Fix those on one proof view (03 wind gears) first, then the rest.
   **Found:** tooth size was already about right. The toy look came from 2.2 to 2.3 mm solid slab wheels, straight-sided teeth, lightening holes on a flat web, and a tangent bug that streaked the tooth flanks.
   **Outcome:** master commit 303aa74. Gears now have true 20 degree involute teeth, a 1.2 mm toothed rim, a recessed turned web and a hub boss; tooth counts, centres and meshing are unchanged. Brass is deeper (0xcdb680) when apart. The works metals see their own dark studio with soft panels and black cards when the camera is apart. Shadows between thin parts are tighter. Models 01 and 02 pixel-identical; closed 03 and 04 differ by at most 11 pixels. Triangles up 6.7% (03) and 14.6% (04); draw calls unchanged. Stills in `latent-03-04-build/insides-metal/`.
   **Assumptions:** the 1.2 mm rim and 0.6 mm web (the hardware spec says 2.5 mm wheels; kept as hub length, needs hardware-engineer), the brass colour, every lighting and roughness value.
   **Still short:** stamped levers read flat grey; 04's shutter arms went dark; lens brass is now paler than gear brass (matching it would change the closed camera); no reflections between parts and no true shading in tooth gaps, which is the limit of a live browser model without an extra render pass.
9. **Last realism fixes, bottoms and control depth (Dec 1).**
   **Request (Caitlin):** finish with the three weak spots (flat grey levers, dark 04 shutter arms, lens brass paler than gear brass). Then: the bottoms of 03 and 04 need the realism of 01 and 02 (flat, no tripod thread); the rewind crank on 04 looks flat; pulled apart, most parts that stick out of the body look flat inside.
   **Choice (AI, 3d-designer, within her direction):** match the lens brass only when the camera is apart, so the closed camera is unchanged. Model the hidden half of every through-body control rather than restyle it.
   **Outcome:** master commits 4fc1f11 (levers, a satin steel for 04's shutter arms, lens brass matched when apart; closed 01 to 04 pixel-identical) and 6c4cc58 (geometry). Bottoms: a threaded 1/4-20 tripod bush, a turned battery cap with a real coin slot in a pressed seat, a recessed rewind release, seated Torx screws, a stepped plate edge. Rewind crank: stepped knurled knob, arm lying in a milled channel, handle on a neck, shaft and two-prong fork below. Hidden halves built for the capture button, wind lever, 04 speed dial and counter cap, hot shoe, 03 windows and eyepiece, 04 lens release and door latch; bushes and nuts inside the plates. No new part names. Models 01 and 02 pixel-identical. Stills in `latent-03-04-build/insides-final/` and `bottoms-controls/`.
   **Cost:** about 18 to 22k more triangles per camera (over the 15k guide; exploded totals about 214k and 223k). Phone test still not run.
   **Assumptions:** all new sizes (plate step, cap, crank, ferrules, bushes, detent plate, tripod depth 5.2 / 6.4 mm) are by eye; no feet on the plates; 03 rewind release sits at (-26, -7.4) where research says (-26, -6).
   **Still short:** 03's window baffles are wider than the openings they explode through; strap lugs unchanged; 04's rewind release reads like a thin pin; small unrequested pixel changes near 04's hot shoe and latch when closed.
10. **3D realism closed; home page direction; blueprint fade (Dec 1).**
   **Choice (Caitlin):** "I think I will call this good enough": realism work on 03 and 04 stops at master 6c4cc58. Home page before the 03 and 04 product pages. Model 03 leads the home page. It opens on the real, closed camera, then comes apart in blueprint as you scroll; the real exploded view and free rotation are kept for the product page.
   **AI contribution:** proposed the five-part home page (one camera, one line, one button; the take-apart; the four-camera lineup as stills; film photos; a quiet close), recommended 03 as the lead, opening on the real camera, and scroll-only motion on the home page. Home page design continues in its own thread.
   **Outcome:** master commit a958931 adds `set({ blueprint: t })`, t from 0 (render) to 1 (line drawing), alongside `set({ explode })`. At 0 and at 1 the picture is pixel-identical to before on all four cameras. Stills in `latent-03-04-build/blueprint-fade/`.
   **Known:** it is a straight cross-fade, so the dark body reads flat grey around the midpoint; the camera's framing differs by about 1.3% between scrolling down and back up (already present before this change).


---

## 23. Component library completed and hi-fi screens linked (Dec 8)

Numbered 23 because open branches already use 19 to 22.

1. **Request:** "I noticed the component library is missing stuff like the menu. Can you look through everything we need. Remember our atomic design and make sure you link the hifi components to their parent component."
   **Choice:** audit every hi-fi screen except checkout (the checkout thread was editing those frames), add every missing part as a master on Component Library · Web (shared) or · Mobile (phone-only), then replace the flat parts on the screens with instances. Rejected: building new masters only and leaving screens flat, because then edits to a master would not reach the screens, which was the point of the request.
   **Outcome (Figma file, Dec 8):**
   - New atoms: Text link, Photo placeholder (Bone, Paper, Line), Scrim, Zone icon, Scroll progress, Hotspot ring.
   - New molecules: Spec row, Accordion row, Camera card (Menu, Line-up, Row), Gear card (Web, Mobile), Option tile, Filter tabs, Breadcrumb, Zone row, Fact, Frame count, Photo caption, Status line. Step row gained Web variants.
   - New organisms: Cameras menu (the missing desktop menu), Tech specs sheet, Buy panel · Web; the phone Buy panel became a set (Model 01, 02). Header nav updated to the live site's Cameras / Film / Gear / Journal.
   - Phone page: linked copies of every shared part, set to their phone variants. No duplicate masters.
   - Screens relinked: Product 01 and 02 (web and phone), Home (web and phone), Gear strap page and listing (web and phone). The flat originals are kept on Playground in "Flat screens before relink (Dec 9, superseded)".
   - Five text styles added for sizes the screens already used (section 6.4).
   - `design-system-audit` run on both library pages; what is left open is in item 2.
2. **Left open:** Model 02 body colours are raw hex (no colour tokens yet). Sizes that hug a single line of text (17 or 20 px tall) and the 390 and 844 phone sizes are off the 8 grid. Fills on the Pill, Nav logo, Frame mark and Lockup sets were already there. The Add-on row's 26 px strap-colour indent was already there. The checkout parts (Pay button, Line item, Order progress and others) belong to the checkout thread and will be checked once it finishes.
3. **Checkout frames (added Dec 8, after the checkout thread rebuilt them from library instances):** audited all 10 web and 11 phone checkout screens and closed the gaps it reported.
   - New masters: Checkout header (web 1440 x 96, phone 390 x 64; mark, page name, "Back to shop", as in `site/checkout.html`), replacing the wireframe stand-ins on those screens. Or divider. Note card.
   - Field gained Type (Text, Select) and Viewport (Web, Mobile): Select adds the chevron, and Mobile uses 16 px input text (so iOS doesn't zoom). Phone checkout fields and the State selects now use them.
   - Order summary is now a set: Web (16 under the title and between items, as on the site) and Mobile (350 wide, phone line items, 16 px total), used on the phone confirmation and tracking screens. Order summary bar Open lost its bottom border, as on the site.
   - Text style Mobile/Display (Medium 36) for phone page titles.
   - Left as local layout on purpose: the drawers box, the billing address group, the "What happens next" list and the phone order summary panel. They are arrangements of library instances whose contents change per step, so a master would only hide them.


---

## 24. Film and gear, and Depth of Field, as placeholder pages (Dec 13)

24. **Request:** "Can we bring together all the pages we've spec'd already? The category page and product pages for things like gear into the prototype... Journal needs a placeholder page too. Think like a blog but more a photo journal."
   **Choice (plan approved Dec 13):** pages in the coded site, matched to the Figma Gear listing and Strap page; no new Figma screens. One Film and gear grid (the sitemap's "Accessories, one grid") with All, Film and Gear tabs; one shared product page for every item (sitemap: "one shared template"); Depth of Field as a photo-led grid with only a title and date per entry, and one entry template that is mostly photos. Everything editable is in one data file, `site/js/catalog.js`. Left out on purpose: About, FAQ, Support and the 404 page (not asked for; empty pages add clicks without adding to the story).
   **Outcome:** `site/shop.html`, `site/shop-item.html`, `site/journal.html`, `site/journal-entry.html`, `site/js/catalog.js`, `site/js/pages.js`, `site/css/pages.css` (PR #11). Header Film, Gear and Journal, footer Depth of Field and Order lookup, and "See all film and gear" now lead somewhere. Assumed prices: black and white film 3 rolls $36, cable release $16, lens cap $12. Black and white film was added because the sitemap lists "Color, black and white". Photos are labelled Paper boxes; the seven journal entries' titles, dates and photo notes are stand-ins. Prototype republished: https://claude.ai/artifact/4tBDvha4QhpMAy11BGcktS.
   **AI use:** Claude planned, built and screenshot-tested the pages at 1440 and 390; the code-reviewer agent reviewed them, and its four fixes (focus after a page change, one link per card, named color dots, sizes on tokens) were applied.


---

## 25. Hi-fi frames brought up to the final site (Dec 15)

**Decision (Caitlin):** build the full set of missing hi-fi frames, web and mobile, before the deadline, and add the Journal card to the library. Nothing else needed to move to the library.

**What changed in Figma** (file gIOOgP0GiWYZhh5O3QkCx5):
- Hi-Fi Wireframes - Web: Model 03 and Model 04 scroll stories (7 frames each: landing, turn, finder or taken apart, negative, print, add-ons and buy), Film and gear (all items, film item page), Depth of Field (journal, entry), Home · 7 Depth of Field and footer. Model 01/02 landing frames lost View, Wind on/Rewind and the drag hint and gained Explore in 3D, matching the site.
- Hi-Fi Wireframes - Mobile: the same set at 390, with the phone changes (no landing tagline on 03/04, Explore in 3D bottom centre, Add accessories drawer button).
- Component Library · Web: new Journal card variant set (Standard 3:2, Standard 2:3, Lead) in Molecules; linked copy on Component Library · Mobile.
- Playground: superseded frames (old home photo/close screens, old gear listing, 01/02 landing before Dec 15) moved into "Superseded Dec 15", not deleted.

**AI use:** Claude captured each page state from the prototype in a headless browser, rebuilt the frames in Figma from library instances (header, footer, buttons, gear and journal cards, text styles and colour variables), and audited them for overflow, unbound colours and generic layer names. Scroll-story backgrounds are flattened screenshots of the real renders; the 04 light-path frames use the stills, because the full frame sequence was too large to pull.


---

## 26. Plan for the Model 03 and 04 exploded views (Nov 29)

Numbered 26 when the branches were merged on Dec 15, because 20 was already the checkout. In time it comes before 21.

1. **Request:** "Let's design 03 and 04's exploded view, with realistic specs, construction, and design. It's important that these are done correctly and look the best of all the cameras as they will be the feature of the website. They should both also have the 3D action of 01 and 02. Before you design anything, refer to agents for clarity and accuracy and tell me what your plan is."
   **Finding:** 01 and 02 have no working exploded view. Their "3D action" is the product-page scroll story (`site/js/product.js`). The master only holds an unused explode list for 02, so the explode engine is new work. It is not being added to 01 or 02 (Dec 8 freeze).
   **Choice (Caitlin, Nov 29: "i agree with you recommendations"):**
   - **Explode on two axes:** the lens and back move on z, the top plate and finder stack on y, the bottom on −y, in real teardown order. Rejected: the specs' front-to-back-only explode, because it drags the top plate through the lens and leaves 04's prism behind its mirror. All four agents raised this.
   - **Labels:** part names go in a list beside the camera, and the selected group brightens in 3D. Rejected: leader lines and numbered labels over the 3D (Caitlin: "i don't like the leader lines"), which are her existing no-overlay and no-numbered-label rules.
   - **Strap lugs and a few visible screws:** bottom plate and 04 mount ring; the rest show only when exploded.
   - **04 Stone trim:** paint, for an exact token match. Rejected: bead-blasted clear anodise, because the colour may miss Stone.
   - **03 ISO:** 25 to 800. Rejected: 1600, because in sun the camera runs out of speed and aperture by about 2 stops.
   - **Finder view:** skipped (rangefinder patch, split image), to save time.
   - **Parts added on agent advice:** 03's iris as a separate part from its leaf shutter (Canonet G-III repair manual parts list), and 04's shutter drums. The 04 mirror-box/drum clash is fixed with 7 mm drums at x ±24.5 and the box rear face at z −11 (hardware estimate).
   - **Inspiration: the Hello World Microduck Build Lab.** Taken from it: Assembled, Exploded and Blueprint states; a drag slider for the explode in Explore 3D; a parts panel; specs that link to their sources.
   **Outcome:** plan doc "Models 03 and 04: exploded view plan" (https://claude.ai/artifact/Tij2rSDCKLE9sgz22ZvVvz). Build schedule Nov 30 to Dec 7, with still gates Dec 1, 3, 6 and 7. Built on the product-page branch, because it changes the master.
   **AI use:** film-camera-expert, hardware-engineer, 3d-designer and brand-ux-designer each reviewed the specs (read-only). Claude wrote the plan.


---

## 27. Repo made public, with a README (Dec 15)

1. **Request:** "can we make the github public and write a readme", then "Yup update this all", "Screenshots would be good in the Readme" and "Make sure the prototype has a link in the git".
   **Checked first:** full history of all 15 branches scanned for keys, tokens and .env files (none). Images are our own renders, boards and screenshots, AI tests, and Unsplash photos (Caitlin confirmed all were free downloads, not Unsplash+). The only personal detail in history is the SVA commit email.
   **Choice:** before going public, bring `main` up to the reviewed prototype: merge the open branches (01/02 updates, Film and gear, Depth of Field, compare, checkout, 03/04 3D and product pages), add the home page (until now only a backup outside git), and apply the prototype's changes to the repo sources (shared cart and add-on prices on 03/04, 03/04 in the 01/02 camera menus, no "Model" on screen, closer zoom when pulled apart). 01 and 02 keep the master they were built on, as `site/camera-01-02.html`, as in the prototype. Section 20 was used twice across branches; the exploded-view plan became section 26.
   **Outcome:** README with screenshots (`docs/screenshots/`), credits and the prototype link, which is also the repo's website link. Not included: 04's 26 MB frame packs, which exist only in the prototype, so the repo's 04 page shows its stills. No open-source license (all rights reserved).
   **AI use:** Claude ran the scans, merged the branches, ported the prototype's changes, took the screenshots in a headless browser and wrote the README.
