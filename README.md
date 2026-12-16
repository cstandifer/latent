# Latent

Latent is a fictional film camera brand, and this is its online store. Four cameras, one quiet brand, and a shop that lets you take each camera apart before you buy it.

It is my final project for UX Essentials in the Interaction Design MFA at the School of Visual Arts (fall 2026). Brand, UX, design system, 3D models and front end were all designed for this project. Nothing here is for sale.

**[Open the prototype](https://claude.ai/artifact/4tBDvha4QhpMAy11BGcktS)** (best on a laptop or an iPhone)

![The home page: 03 on Bone with the line "Develop a taste for it." and a Shop 03 button](docs/screenshots/home.jpg)

## The cameras

| | Kind | Price | Who it is for |
|---|---|---|---|
| **01** | Half-frame | $79 | A first film camera. Six colors, 72 photos per roll. |
| **02** | Zone-focus compact | $179 | Point, wind, shoot. No battery for the meter. |
| **03** | Rangefinder | $299 | Focus by eye, quiet leaf shutter. |
| **04** | Manual SLR | $499 | Interchangeable lens, full manual control. |

01 is aimed at Gen Z buyers new to film. 02 to 04 are for people who already love film and care how a camera looks and works.

| | |
|---|---|
| ![01 in Butter on its product page](docs/screenshots/camera-01.jpg) | ![02 in Light gray on its product page](docs/screenshots/camera-02.jpg) |
| ![03 on its product page with the line "Focus, people."](docs/screenshots/camera-03.jpg) | ![04 on its product page with the line "Take a hike."](docs/screenshots/camera-04.jpg) |

## What's in the store

- **Home:** opens on 03 with the tagline "Develop a taste for it." Scrolling takes the camera apart into a blueprint, then walks through the lineup and the journal.
- **Camera pages (01 to 04):** each camera is a live 3D model you can turn and pull apart (01 and 02 also come in colors). Scrolling tells each camera's story. 03 turns around and you look through its finder as the focus patch lines up, then the picture develops into a print. 04 follows light from the lens past the mirror and prism to the film.
- **Compare cameras:** all four side by side (linked from the footer).
- **Film and gear:** one grid with Film and Gear tabs, plus a product page for each item.
- **Depth of Field:** a photo journal, each entry tagged with the camera it was shot on.
- **Cart and checkout:** a cart drawer, express pay at the top of checkout, then four short steps (Contact, Ship to, Delivery, Payment), order confirmation and order tracking.

| | |
|---|---|
| ![Looking through 03's finder at a horse in a meadow, with bright-line frame marks](docs/screenshots/camera-03-finder.jpg) | ![The finished print beside 03, with the line "Hold your horses."](docs/screenshots/camera-03-print.jpg) |
| ![The comparison chart with all four cameras](docs/screenshots/compare.jpg) | ![The Depth of Field journal, led by a lakeside picnic photo](docs/screenshots/journal.jpg) |

![Checkout with express pay at the top, the Contact step open and the order summary beside it](docs/screenshots/checkout.jpg)

![Three phone screens: home, 01 and 03](docs/screenshots/phone.jpg)

## Design system

- **Color:** Bone, Paper, Ink, Stone and Line, used in roughly 50/20/15/10/5 proportion. One accent, Shutter teal (#17807B), is used only for the one thing to press on a page.
- **Type:** Hanken Grotesk.
- **Layout:** 12 columns at 1440 and 4 columns at 390, on an 8px grid.
- **Figma:** [Latent design file](https://www.figma.com/design/gIOOgP0GiWYZhh5O3QkCx5/Latent) with Brand, Foundations (tokens), Component Library for web and for mobile (atoms, molecules, organisms), and hi-fi screens.
- **In code:** tokens are exported to [`Assets/09 Source code/Figma variables and styles.json`](Assets/09%20Source%20code/Figma%20variables%20and%20styles.json) and mirrored in [`site/css/tokens.css`](site/css/tokens.css). The written spec is in [`design-system/`](design-system/).

## Run it locally

The site is plain HTML, CSS and JavaScript with no build step. Serve it from the repo root, because the camera pages load the 3D models from `Assets/`:

```
git clone https://github.com/cstandifer/latent.git
cd latent
python3 -m http.server 8000
```

Then open http://localhost:8000/site/. You need an internet connection: Three.js comes from a CDN and Hanken Grotesk from Google Fonts. Opening the files directly (`file://`) will not load the cameras.

04's scroll animation is a 26 MB set of pre-rendered frames that is not in the repo, so locally the 04 page shows its stills instead. The [prototype](https://claude.ai/artifact/4tBDvha4QhpMAy11BGcktS) has the full animation.

More detail on how the pages fit together is in [`site/README.md`](site/README.md).

## How it was made

Every decision, with the options I turned down and why, is logged in [`Latent Project Record.md`](Latent%20Project%20Record.md). Section 10 records where AI helped. I directed a team of Claude agents (brand and UX, design system, 3D, front end, code review, and film camera and hardware experts), set up in [`CLAUDE.md`](CLAUDE.md). The camera specs were checked against real cameras; notes are in [`research/`](research/).

| Folder | What's inside |
|---|---|
| `site/` | The store |
| `Assets/` | Logo, Figma boards, screenshots and the 3D model source; every file is listed in [`Assets/CATALOG.md`](Assets/CATALOG.md) |
| `design-system/` | Design system spec |
| `research/` | Camera accuracy and hardware notes |
| `docs/screenshots/` | The pictures in this README |

Full-size renders are not in the repo because of their size.

## Credits

Film photos are from [Unsplash](https://unsplash.com), used under the Unsplash License: Annie Spratt, Febe Vanermen, Felipe Prieto, Iryna Marmeladse, Jakob Cotton, Kadri Karmo, Krisjanis Kazaks, Lawrence Chismorie, Letizia Agosta, Marius Spita, Olenka V, Raygar He, Robert Bye, SZM 4, Tanya Prodaan, Wan San Yip, Timur Valiev (the horse on 03) and Tim Stief (the lake on 04).

Apple Pay and Shop Pay marks belong to their owners and appear only to show how checkout would work. Latent is fictional and not affiliated with any camera maker.

© 2026 Caitlin Standifer. All rights reserved.
