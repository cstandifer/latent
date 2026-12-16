# Latent site

Plain HTML, CSS and JavaScript. No build step and no libraries of its own.

## Pages

- `index.html`: home (pre-rendered scroll frames in `img/home/frames/`, code in `css/home.css` and `js/home.js`)
- `product/model-01.html`, `product/model-02.html`: 01 and 02 product pages (live 3D story, `js/product.js`)
- `product/model-03.html`, `product/model-04.html`: 03 and 04 product pages (pre-rendered scroll sequences; see below)
- `compare.html`: all four cameras side by side (footer: Compare cameras)
- `checkout.html`: checkout (express pay at the top, then the Contact, Ship to, Delivery and Payment drawers)
- `order-confirmed.html`: order confirmation
- `track-order.html`: track your order (footer: Order lookup)
- `shop.html`: Film and gear, one grid with All, Film and Gear tabs. The header's Film and Gear links open it filtered (`shop.html#film`, `shop.html#gear`).
- `shop-item.html`: one product page for every film and gear item. The item is picked by the address: `shop-item.html#shoulder-strap`.
- `journal.html`: Depth of Field, the journal. A photo-led grid: the newest entry large, the rest in three columns (two on a phone).
- `journal-entry.html`: one journal entry: title, date, camera and film, then the photos. Ends on the camera it was shot on and the next entry. Picked by the address: `journal-entry.html#low-tide`.

## How to open it

The 03 and 04 pages load the live 3D camera from `Assets/09 Source code/Latent cameras (master).html`. 01 and 02 load `camera-01-02.html`, a copy of the master as it was before 03 and 04 were added, because that is the version their scroll stories were built and reviewed on. Pages must they must be served over http from the **repo root**. Opening the file directly (file://) shows a message instead of the camera.

```
cd latent
python3 -m http.server 8000
```

Then open http://localhost:8000/site/

The 3D model loads Three.js from a CDN and the pages load Hanken Grotesk from Google Fonts, so both need an internet connection.

## How it fits together

- `css/tokens.css`: brand tokens, copied from `Assets/09 Source code/Figma variables and styles.json`. Change values there first, then here.
- `css/product.css`: layout for both product pages. Where the camera sits in each chapter is set by `--sx`, `--sy`, `--ss` and `--so` on `.chapter[data-chapter=…]` near the end of the file.
- `js/product.js`: connects the page to the 3D model, drives the scroll story, and runs the add-ons.
- `js/cart.js`: the cart (prices, quantities, the cart drawer). Shared by every page. It keeps the cart in `localStorage`, or in `window.name` where a sandboxed preview blocks storage.
- `css/cart.css`: line items, quantity stepper, cart drawer and the slow slide-in for sheets.
- `js/checkout.js`, `css/checkout.css`: the checkout and confirmation pages.

The 3D master file is not edited. The page shows it in a frame, hides its own controls, and presses its buttons for it.

Scroll drives every motion directly. Chapters are tall (`.chapter { height: 320vh }`) and each value follows scroll with a soft lag (`EASE` in `product.js`). To slow the story down, make chapters taller. To make it feel looser or tighter, change `EASE`.

## Placeholders, not final

- Every photo is a labelled grey box.
- **Assumed prices, not decided:** add-ons (film 3 rolls $36, shoulder strap $34, soft case $28, wrist strap $18, AAA battery $4), Express delivery $18, and tax as one flat 8% estimate. All in `js/cart.js`. The film has no name yet.
- Payment is not real. Pay, Apple Pay and Shop Pay all wait a moment, then place the order and open the confirmation. A real build replaces the two express buttons with Apple's Apple Pay on the web button and Shop Pay's own component; the artwork here is from their official marks.
- Card details are never stored. Only the last four digits are kept, for the summary line. What the shopper types stays in this browser until the order is placed; the last order (with its email) stays so the confirmation can be reloaded.
- The billing address is always the shipping address for now (no separate billing form).
- Size and weight in tech specs say `[to confirm]`. Accordion text says `[To write]`.
- Support, Instagram and Privacy Policy in the footer go nowhere yet. Film, Gear, Journal, Depth of Field and Order lookup are wired.

## Editing Film and gear and the journal

Everything on `shop.html`, `shop-item.html`, `journal.html` and `journal-entry.html` comes from **`js/catalog.js`**: names, the short lines, color options, the three rows at the bottom of a product page, and every journal entry with its photos. Edit that one file; the four pages redraw from it. `js/pages.js` draws them; `css/pages.css` styles them.

- **Prices** stay in `js/cart.js` (PRICES), so the cart and checkout agree. A new item needs an id in both files.
- **Photos:** each `photo: ''` shows a labelled Paper box saying what goes there. Put a royalty-free picture in `img/` and set its path, for example `photo: 'img/gear/shoulder-strap-stone.jpg'`. Colors can each have their own photo.
- **Assumed, not decided (Dec 13):** black and white film 3 rolls $36, cable release $16, lens cap $12. The film still has no name: `[Film name]`.
- **Stand-in journal entries:** the seven titles, dates and photo notes are stand-ins to replace. Text in [square brackets] is still to write.
- The small Add to cart button by the product name adds the camera alone. Add-ons go in from the buy area at the end.
- The cart keeps quantities (up to 9 of a line) and survives moving between pages.

## 03 and 04

03 and 04 do not use `js/product.js`. Their files are `product/model-0N.html`, `css/model-0N.css` and `js/model-0N.js`, on top of `tokens.css`, `product-0304.css` (the `product.css` they were built on), `cart.css` and `buy-drawer.css`. They use the shared cart (`js/cart.js`).

**04's frames are not in git.** `img/model-04/d.json` (16 MB, landscape) and `m.json` (10 MB, portrait) live only in the published prototype. Without them the page falls back to its stills.

- The camera is drawn on a canvas from pre-rendered frames (03: `img/model-03/turn/`; 04: `img/model-04/d.json` and `m.json`). The finder, film and print are ordinary page elements.
- Scroll moves the story directly, smoothed, with a speed cap so a hard scroll can't race through it (`RATE`, `PATH_RATE` in `model-0N.js`). At the end the camera glides into the buy section.
- Explore in 3D adds the live master file in a frame only when it is opened, and removes it on close. "Pull apart" calls the master's `cam0N.set({ explode })`.
- Reduced motion, or frames that fail to load: the stops appear as stills (`.stills`).
- The tech specs sheet and header menu code is a copy of the same parts of `product.js`. A change to one should be made in both.
