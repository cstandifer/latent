# Latent site

Plain HTML, CSS and JavaScript. No build step and no libraries of its own.

## Pages

- `product/model-02.html`: Model 02 product page
- `product/model-01.html`: Model 01 product page
- `product/model-04.html`: Model 04 product page (a pre-rendered scroll sequence, not the live 3D story; see below)

## How to open it

The pages load the live 3D camera from `Assets/09 Source code/Latent cameras (master).html`, so they must be served over http from the **repo root**. Opening the file directly (file://) shows a message instead of the camera.

```
cd latent
python3 -m http.server 8000
```

Then open http://localhost:8000/site/product/model-02.html

The 3D model loads Three.js from a CDN and the pages load Hanken Grotesk from Google Fonts, so both need an internet connection.

## How it fits together

- `css/tokens.css`: brand tokens, copied from `Assets/09 Source code/Figma variables and styles.json`. Change values there first, then here.
- `css/product.css`: layout for both product pages. Where the camera sits in each chapter is set by `--sx`, `--sy`, `--ss` and `--so` on `.chapter[data-chapter=…]` near the end of the file.
- `js/product.js`: connects the page to the 3D model, drives the scroll story, and runs the add-ons and cart drawer.

The 3D master file is not edited. The page shows it in a frame, hides its own controls, and presses its buttons for it.

Scroll drives every motion directly. Chapters are tall (`.chapter { height: 320vh }`) and each value follows scroll with a soft lag (`EASE` in `product.js`). To slow the story down, make chapters taller. To make it feel looser or tighter, change `EASE`.

## Placeholders, not final

- Every photo is a labelled grey box.
- Add-on prices show as `[price]`. The film has no name yet.
- Size and weight in tech specs say `[to confirm]`. Accordion text says `[To write]`.
- Film, Gear, Journal and the footer links go nowhere yet.
- The small Add to cart button by the product name adds the camera alone. Add-ons go in from the buy area at the end.
- The cart holds one order at a time and forgets it on reload. Check out does nothing: checkout is the next page.

## Model 04

Model 04 does not use `js/product.js`. Its files are `product/model-04.html`, `css/model-04.css` and `js/model-04.js`, on top of `tokens.css` and `product.css`.

- The camera on the page is a list of pre-rendered frames (`img/model-04/d.json` for landscape windows, `m.json` for portrait), drawn on a canvas. The finder, film and print are ordinary page elements.
- The sequence has five stops. The stage sticks to the top of the screen inside a container five screens tall. Stop `i` rests at the container's top plus `i` screens. Scrolling more than 6px away from a rest plays the next or previous stop and holds the page still until it ends. After the last stop the page scrolls on into the buy section.
- Timings and frame order are in `ENTER` and `SEQ` in `model-04.js`.
- Explore in 3D adds the live master file in a frame only when it is opened, and removes it on close. "Pull apart" calls the master's `cam04.set({ explode })`.
- Reduced motion, or frames that fail to load: nothing is held, and the stops appear as stills (`.stills`).
- The cart, tech specs sheet and header menu code is a copy of the same parts of `product.js`. A change to one should be made in both.
