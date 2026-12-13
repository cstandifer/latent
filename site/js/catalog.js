/* Latent catalog: everything on the Film and gear pages and the Depth of Field journal.
   EDIT HERE. Every name, line of copy, photo and journal entry on those pages comes from this file.

   Prices are NOT here. They live in js/cart.js (PRICES), so the cart, checkout and these pages always agree.
   Text in [square brackets] is a placeholder to write. A photo left as '' shows a labelled Paper box;
   put a path to a picture in site/img/ to show it instead (for example 'img/gear/shoulder-strap-stone.jpg').
   Photos must be royalty-free. */
window.LatentCatalog = {

  /* ---------- Film and gear ----------
     id       the address of the product page (shop-item.html#id) and the cart's sku. Keep it matching js/cart.js.
     type     'film' or 'gear' (the filter tabs on the shop page)
     group    small label in the breadcrumb: Color, Black and white, Straps, Cases, Extras
     meta     one short line under the price on the card
     lede     the line under the name on the product page
     note     what the grey photo box says until a real photo is in
     colors   optional. One entry per color; 'on' marks the one picked first.
     details  the three rows at the bottom of the product page */
  items: [
    {
      id: 'film-400-3', type: 'film', group: 'Color',
      name: '[Film name] 400, 3 rolls', meta: 'Color, 36 exposures each',
      lede: '[One line about this film.]',
      photo: '', note: 'Three rolls, boxed',
      details: { Details: '[To write: ISO 400 color negative, 35mm, 36 exposures. Develop C-41.]', Fits: 'Every Latent camera.', 'Shipping and returns': '[To write]' },
    },
    {
      id: 'film-bw-400-3', type: 'film', group: 'Black and white',
      name: '[Film name] 400 B&W, 3 rolls', meta: 'Black and white, 36 exposures each',
      lede: '[One line about this film.]',
      photo: '', note: 'Three rolls, boxed',
      details: { Details: '[To write: ISO 400 black and white negative, 35mm, 36 exposures.]', Fits: 'Every Latent camera.', 'Shipping and returns': '[To write]' },
    },
    {
      id: 'shoulder-strap', type: 'gear', group: 'Straps',
      name: 'Shoulder strap', meta: 'Woven',
      lede: 'Keeps it on you, so it’s there when something happens.',
      photo: '', note: 'Shoulder strap, coiled, shot from above',
      colors: [
        { name: 'Ink', hex: '#1C1C1A', photo: '' },
        { name: 'Stone', hex: '#7A7872', photo: '', on: true },
        { name: 'Bone', hex: '#ECEAE5', photo: '' },
      ],
      details: { Details: '[To write]', Fits: 'Models 02, 03 and 04.', 'Shipping and returns': '[To write]' },
    },
    {
      id: 'wrist-strap', type: 'gear', group: 'Straps',
      name: 'Wrist strap', meta: 'For Model 01',
      lede: '[One line about this strap.]',
      photo: '', note: 'Wrist strap, looped',
      colors: [
        { name: 'Butter', hex: '#E8D384', photo: '' },
        { name: 'Sage', hex: '#A4B596', photo: '' },
        { name: 'Lagoon', hex: '#4A9D96', photo: '' },
        { name: 'Tomato', hex: '#D2543E', photo: '', on: true },
        { name: 'Lilac', hex: '#B4A5D6', photo: '' },
        { name: 'Bone', hex: '#E9E4D8', photo: '' },
      ],
      details: { Details: '[To write]', Fits: 'Model 01.', 'Shipping and returns': '[To write]' },
    },
    {
      id: 'soft-case', type: 'gear', group: 'Cases',
      name: 'Soft case', meta: 'Fits Model 02',
      lede: '[One line about the case.]',
      photo: '', note: 'Case, closed',
      details: { Details: '[To write]', Fits: 'Model 02.', 'Shipping and returns': '[To write]' },
    },
    {
      id: 'cable-release', type: 'gear', group: 'Extras',
      name: 'Cable release', meta: 'For Models 03 and 04',
      lede: '[One line about the cable release.]',
      photo: '', note: 'Cable, coiled',
      details: { Details: '[To write]', Fits: 'Models 03 and 04.', 'Shipping and returns': '[To write]' },
    },
    {
      id: 'lens-cap', type: 'gear', group: 'Extras',
      name: 'Lens cap', meta: 'For Models 03 and 04',
      lede: '[One line about the lens cap.]',
      photo: '', note: 'Cap, front',
      details: { Details: '[To write]', Fits: '[Which models and lens sizes]', 'Shipping and returns': '[To write]' },
    },
    {
      id: 'aaa-battery', type: 'gear', group: 'Extras',
      name: 'Rechargeable AAA', meta: 'For the Model 01 flash',
      lede: '[One line about the battery.]',
      photo: '', note: 'Battery',
      details: { Details: '[To write]', Fits: 'Model 01 (flash).', 'Shipping and returns': '[To write]' },
    },
  ],

  /* ---------- Depth of Field (journal) ----------
     Photo-led: each entry is a title, a date, what it was shot on, and its photos.
     Titles, dates and captions below are stand-ins to replace.
     ratio is '3:2' (landscape) or '2:3' (portrait). camera is '01' to '04' (links to that camera's page).
     The first photo is the entry's cover on the journal page. */
  journal: [
    {
      id: 'low-tide', title: 'Low tide', date: '2026-12-04', camera: '03', film: '[Film name] 400', place: '[Place]',
      photos: [
        { ratio: '3:2', photo: '', note: 'Wide beach at low tide', caption: '' },
        { ratio: '2:3', photo: '', note: 'Footprints in wet sand', caption: '[Caption]' },
        { ratio: '2:3', photo: '', note: 'Someone walking a dog', caption: '' },
        { ratio: '3:2', photo: '', note: 'Pier from below', caption: '[Caption]' },
      ],
    },
    {
      id: 'first-roll', title: 'First roll', date: '2026-11-20', camera: '02', film: '[Film name] 400', place: '[Place]',
      photos: [
        { ratio: '2:3', photo: '', note: 'Friend in a doorway', caption: '' },
        { ratio: '3:2', photo: '', note: 'Street corner, late light', caption: '[Caption]' },
        { ratio: '3:2', photo: '', note: 'Kitchen table', caption: '' },
      ],
    },
    {
      id: 'night-market', title: 'Night market', date: '2026-11-06', camera: '01', film: '[Film name] 400', place: '[Place]',
      photos: [
        { ratio: '3:2', photo: '', note: 'Stall lights, flash', caption: '' },
        { ratio: '2:3', photo: '', note: 'Half-frame pair, left', caption: '' },
        { ratio: '2:3', photo: '', note: 'Half-frame pair, right', caption: '[Caption]' },
      ],
    },
    {
      id: 'first-snow', title: 'First snow', date: '2026-10-29', camera: '04', film: '[Film name] 400 B&W', place: '[Place]',
      photos: [
        { ratio: '2:3', photo: '', note: 'Trees in snow, black and white', caption: '' },
        { ratio: '3:2', photo: '', note: 'Empty park bench', caption: '[Caption]' },
        { ratio: '3:2', photo: '', note: 'Window, frost', caption: '' },
      ],
    },
    {
      id: 'road-trip', title: 'Road trip', date: '2026-10-12', camera: '01', film: '[Film name] 400', place: '[Place]',
      photos: [
        { ratio: '3:2', photo: '', note: 'Highway through the windshield', caption: '' },
        { ratio: '2:3', photo: '', note: 'Motel sign', caption: '[Caption]' },
        { ratio: '2:3', photo: '', note: 'Friend asleep in the back seat', caption: '' },
      ],
    },
    {
      id: 'kitchen-light', title: 'Kitchen light', date: '2026-09-28', camera: '03', film: '[Film name] 400 B&W', place: '[Place]',
      photos: [
        { ratio: '2:3', photo: '', note: 'Morning light on a counter', caption: '' },
        { ratio: '3:2', photo: '', note: 'Hands, coffee', caption: '[Caption]' },
      ],
    },
    {
      id: 'the-lake', title: 'The lake', date: '2026-09-14', camera: '04', film: '[Film name] 400', place: '[Place]',
      photos: [
        { ratio: '3:2', photo: '', note: 'Lake, mirrored hills', caption: '' },
        { ratio: '3:2', photo: '', note: 'Dock at dusk', caption: '[Caption]' },
        { ratio: '2:3', photo: '', note: 'Swimmer on the ladder', caption: '' },
      ],
    },
  ],
};
