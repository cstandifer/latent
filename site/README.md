# Latent site

Plain HTML, CSS and JavaScript. No build step and no libraries of its own.

## Pages

- `product/model-02.html`: Model 02 product page
- `product/model-01.html`: Model 01 product page
- `product/model-03.html` and `product/model-04.html`: 03 and 04 product pages (pre-rendered scroll sequences, not the live 3D story; see below)
- `checkout.html`: checkout (express pay at the top, then the Contact, Ship to, Delivery and Payment drawers)
- `order-confirmed.html`: order confirmation
- `track-order.html`: track your order (footer: Order lookup)
- `shop.html`: Film and gear, one grid with All, Film and Gear tabs. The header's Film and Gear links open it filtered (`shop.html#film`, `shop.html#gear`).
- `shop-item.html`: one product page for every film and gear item. The item is picked by the address: `shop-item.html#shoulder-strap`.
- `journal.html`: Depth of Field, the journal. A photo-led grid: the newest entry large, the rest in three columns (two on a phone).
- `journal-entry.html`: one journal entry: title, date, camera and film, then the photos. Ends on the camera it was shot on and the next entry. Picked by the address: `journal-entry.html#low-tide`.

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

## Model 04

Model 04 does not use `js/product.js`. Its files are `product/model-04.html`, `css/model-04.css` and `js/model-04.js`, on top of `tokens.css` and `product.css`.

- The camera on the page is a list of pre-rendered frames (`img/model-04/d.json` for landscape windows, `m.json` for portrait), drawn on a canvas. The finder, film and print are ordinary page elements.
- The sequence has five stops. The stage sticks to the top of the screen inside a container five screens tall. Stop `i` rests at the container's top plus `i` screens. Scrolling more than 6px away from a rest plays the next or previous stop and holds the page still until it ends. After the last stop the page scrolls on into the buy section.
- Timings and frame order are in `ENTER` and `SEQ` in `model-04.js`.
- Explore in 3D adds the live master file in a frame only when it is opened, and removes it on close. "Pull apart" calls the master's `cam04.set({ explode })`.
- Reduced motion, or frames that fail to load: nothing is held, and the stops appear as stills (`.stills`).
- The cart, tech specs sheet and header menu code is a copy of the same parts of `product.js`. A change to one should be made in both.
