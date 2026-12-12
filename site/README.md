# Latent site

Plain HTML, CSS and JavaScript. No build step and no libraries of its own.

## Pages

- `product/model-02.html`: Model 02 product page
- `product/model-01.html`: Model 01 product page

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
