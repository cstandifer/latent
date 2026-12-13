/* Latent: draws the Film and gear page, the gear product page, the Depth of Field journal and a journal entry
   from js/catalog.js. Which one it draws is set by <main data-page="...">.
   Needs js/cart.js (prices, cart) and js/site.js (header, cart drawer) on the same page. */
(() => {
  'use strict';
  const C = window.LatentCatalog;
  const Cart = window.LatentCart;
  const main = document.querySelector('main[data-page]');
  if (!C || !Cart || !main) return;
  const page = main.dataset.page;

  const CAMERAS = { '01': 'Half-frame', '02': 'Zone-focus compact', '03': 'Rangefinder', '04': 'Manual SLR' };
  const price = (id) => Cart.money(Cart.PRICES[id] || 0);
  const find = (id) => C.items.find((i) => i.id === id);
  const entry = (id) => C.journal.find((j) => j.id === id);
  const hashId = () => decodeURIComponent(location.hash.slice(1));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const date = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; };

  /* A photo, or until there is one, a Paper box saying what goes there. */
  function photo(src, note, ratio, alt) {
    const r = ratio ? ` data-ratio="${ratio}"` : '';
    if (src) return `<span class="ph"${r}><img src="${esc(src)}" alt="${esc(alt || '')}" loading="lazy"></span>`;
    return `<span class="ph"${r}><span class="ph-label" aria-hidden="true"><span>Photo</span><span>${esc(note || '')}</span></span></span>`;
  }
  const picked = (item) => (item.colors ? (item.colors.find((c) => c.on) || item.colors[0]) : null);
  function addItem(item, color) {
    Cart.add({ sku: item.id, name: item.name, meta: color ? color.name : '', img: (color && color.photo) || item.photo || '' });
    Cart.set('shop', `shop-item.html#${item.id}`);
    window.LatentSite.openCart();
  }

  /* ---------- Film and gear ---------- */
  function card(item) {
    const c = picked(item);
    const dots = item.colors ? `<span class="dots" role="img" aria-label="Colors: ${item.colors.map((k) => esc(k.name)).join(', ')}">${item.colors.map((k) => `<span style="background:${k.hex}"></span>`).join('')}</span>` : '';
    return `<li class="card">
      ${photo((c && c.photo) || item.photo, item.note, '', '')}
      <div class="card-text">
        <h2><a href="shop-item.html#${item.id}">${esc(item.name)}</a></h2>
        <button class="quick" type="button" data-add="${item.id}" aria-label="Add ${esc(item.name)}${c ? ', ' + esc(c.name) + ',' : ''} to cart">+</button>
        <span class="price">${price(item.id)}</span>
        <span class="muted">${esc(item.meta)}</span>
        ${dots}
      </div>
    </li>`;
  }
  function shop() {
    const f = ['film', 'gear'].includes(hashId()) ? hashId() : 'all';
    const title = { all: 'Film and gear', film: 'Film', gear: 'Gear' }[f];
    document.title = `${title} | Latent`;
    main.querySelector('h1').textContent = title;
    for (const a of main.querySelectorAll('.tabs a')) {
      if (a.dataset.filter === f) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
    for (const a of document.querySelectorAll('.site-header nav > a[data-filter]')) {
      if (a.dataset.filter === f) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
    const list = C.items.filter((i) => f === 'all' || i.type === f);
    main.querySelector('.cards').innerHTML = list.map(card).join('');
  }

  /* ---------- Gear product page ---------- */
  function item() {
    const it = find(hashId()) || null;
    const box = main.querySelector('[data-item]');
    if (!it) {
      document.title = 'Not found | Latent';
      box.innerHTML = `<div class="missing" style="grid-column:1/-1"><h1 class="display">That item isn’t here.</h1><a class="text-link" href="shop.html">See all film and gear</a></div>`;
      main.querySelector('.more').hidden = true;
      return;
    }
    document.title = `${it.name} | Latent`;
    for (const a of document.querySelectorAll('.site-header nav > a[data-filter]')) {
      if (a.dataset.filter === it.type) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
    window.scrollTo(0, 0);
    let color = picked(it);
    const typeName = it.type === 'film' ? 'Film' : 'Gear';
    const options = it.colors ? `<div class="options">
        <span class="label" id="opt-label">Color: <span data-color-name>${esc(color.name)}</span></span>
        <div class="option-row" role="group" aria-labelledby="opt-label">
          ${it.colors.map((k) => `<button class="option" type="button" data-color="${esc(k.name)}" aria-pressed="${k === color}">${k.photo ? photo(k.photo, '', '', '') : `<span class="ph"><span class="swatch" style="background:${k.hex}"></span></span>`}<span>${esc(k.name)}</span></button>`).join('')}
        </div>
      </div>` : '';
    const rows = Object.entries(it.details || {}).map(([k, v]) => `<details><summary>${esc(k)}</summary><p>${esc(v)}</p></details>`).join('');
    box.innerHTML = `
      <div class="item-photo" data-photo>${photo((color && color.photo) || it.photo, it.note + (color ? `, in ${color.name}` : ''), '', it.name)}</div>
      <div class="item-info">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="shop.html#${it.type}">${typeName}</a><span aria-hidden="true">/</span><span>${esc(it.group)}</span></nav>
        <div class="item-name"><h1 class="display">${esc(it.name)}</h1><span class="price">${price(it.id)}</span></div>
        <p class="lede">${esc(it.lede)}</p>
        ${options}
        <button class="press" type="button" data-add-main>Add to cart · ${price(it.id)}</button>
        <div class="rows">${rows}</div>
      </div>`;
    for (const b of box.querySelectorAll('.option')) {
      b.addEventListener('click', () => {
        color = it.colors.find((k) => k.name === b.dataset.color);
        for (const o of box.querySelectorAll('.option')) o.setAttribute('aria-pressed', String(o === b));
        box.querySelector('[data-color-name]').textContent = color.name;
        box.querySelector('[data-photo]').innerHTML = photo(color.photo || it.photo, `${it.note}, in ${color.name}`, '', it.name);
      });
    }
    box.querySelector('[data-add-main]').addEventListener('click', () => addItem(it, color));
    // More film and gear: the others of the same kind first, four in all.
    const others = C.items.filter((i) => i !== it).sort((a, b) => (b.type === it.type) - (a.type === it.type)).slice(0, 4);
    main.querySelector('.more .cards').innerHTML = others.map(card).join('');
    main.querySelector('.more').hidden = false;
  }

  /* ---------- Depth of Field ---------- */
  function entryCard(j, lead) {
    const cover = j.photos[0] || { ratio: '3:2', photo: '', note: '' };
    const what = `<span class="when">${date(j.date)} · Model ${j.camera}</span>`;
    if (lead) {
      return `<a class="entry-card lead" href="journal-entry.html#${j.id}">${photo(cover.photo, cover.note, cover.ratio, cover.note)}<span class="lead-text"><h2>${esc(j.title)}</h2>${what}</span></a>`;
    }
    return `<li><a class="entry-card" href="journal-entry.html#${j.id}">${photo(cover.photo, cover.note, cover.ratio, cover.note)}<h2>${esc(j.title)}</h2>${what}</a></li>`;
  }
  function journal() {
    const all = [...C.journal].sort((a, b) => b.date.localeCompare(a.date));
    main.querySelector('[data-lead]').innerHTML = all.length ? entryCard(all[0], true) : '';
    main.querySelector('.stream').innerHTML = all.slice(1).map((j) => entryCard(j, false)).join('');
  }

  /* ---------- Journal entry ---------- */
  function journalEntry() {
    const all = [...C.journal].sort((a, b) => b.date.localeCompare(a.date));
    const j = entry(hashId()) || all[0];
    if (!j) return;
    document.title = `${j.title} | Depth of Field | Latent`;
    main.querySelector('[data-title]').textContent = j.title;
    main.querySelector('[data-when]').textContent = [date(j.date), `Model ${j.camera}`, j.film, j.place].filter(Boolean).join(' · ');
    // Lay out: landscape wide; portraits in pairs; a portrait with no partner centered on its own.
    const shots = [];
    for (let i = 0; i < j.photos.length; i++) {
      const p = j.photos[i];
      let cls = 'wide';
      if (p.ratio === '2:3') {
        const prev = shots[shots.length - 1];
        const next = j.photos[i + 1];
        if (prev && prev.cls === 'pair-l' && !prev.closed) { cls = 'pair-r'; prev.closed = true; }
        else cls = next && next.ratio === '2:3' ? 'pair-l' : 'alone';
      }
      shots.push({ p, cls });
    }
    main.querySelector('.shots').innerHTML = shots.map(({ p, cls }) => `<figure class="shot ${cls}">${photo(p.photo, p.note, p.ratio, p.note)}${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ''}</figure>`).join('');
    const kind = CAMERAS[j.camera] || '';
    main.querySelector('.shot-on').innerHTML = `
      <span class="tile"><img src="img/home/lineup/lineup_${j.camera}.webp" alt="" width="662" height="494" loading="lazy"></span>
      <span class="shot-on-text"><span class="muted">Shot on</span><strong>Model ${j.camera}</strong><span class="muted">${kind} · ${price('model-' + j.camera)}</span></span>
      <a class="press" href="product/model-${j.camera}.html">Shop Model ${j.camera}</a>`;
    const i = all.indexOf(j);
    const newer = all[i - 1], older = all[i + 1];
    main.querySelector('.next').innerHTML = `
      <a class="text-link" href="journal.html">All entries</a>
      ${older ? `<a class="text-link" href="journal-entry.html#${older.id}">Next: ${esc(older.title)}</a>` : (newer ? `<a class="text-link" href="journal-entry.html#${newer.id}">Newer: ${esc(newer.title)}</a>` : '')}`;
    window.scrollTo(0, 0);
  }

  const draw = { shop, item, journal, entry: journalEntry }[page];
  if (!draw) return;
  draw();
  window.addEventListener('hashchange', () => {
    // A header link to this same page (Film or Gear on the shop page) only changes the hash, so close the phone menu here.
    const header = document.querySelector('.site-header');
    if (header && header.classList.contains('is-open')) header.querySelector('.menu-toggle').click();
    draw();
    // Tell keyboard and screen reader users the page changed: focus moves to the new heading.
    const h1 = main.querySelector('h1');
    if (h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
  });
  // Quick add (the + on a card): the color shown first goes in.
  main.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    const it = find(b.dataset.add);
    if (it) addItem(it, picked(it));
  });
})();
