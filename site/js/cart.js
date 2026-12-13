/* Latent cart. Shared by the product pages, the checkout and the order confirmation.
   One small store, one drawer. Prices live here so every page totals the same way. */
(() => {
  'use strict';
  const KEY = 'latent-cart';

  /* Prices. Cameras are set (Project Record). Add-on prices are ASSUMPTIONS for the prototype: see site/README.md. */
  const PRICES = {
    'model-01': 79,
    'model-02': 179,
    'model-03': 299,
    'model-04': 499,
    'film-400-3': 36,
    'shoulder-strap': 34,
    'soft-case': 28,
    'wrist-strap': 18,
    'aaa-battery': 4,
    'film-bw-400-3': 36,    // assumed, same as the color film
    'cable-release': 16,    // assumed (Dec 13)
    'lens-cap': 12,         // assumed (Dec 13)
  };
  const SHIPPING = { standard: { name: 'Standard', when: '3 to 5 business days', price: 0 }, express: { name: 'Express', when: '1 to 2 business days', price: 18 } };
  const TAX_RATE = 0.08;   // ASSUMPTION: one flat estimated rate until a real tax service is wired in.

  /* Storage: localStorage where the browser allows it. Inside a sandboxed preview it may not,
     so the store falls back to window.name, which survives moving between pages in the same tab. */
  function readAll() {
    try { const s = window.localStorage.getItem(KEY); if (s) return JSON.parse(s); } catch (e) { /* blocked */ }
    try { const w = JSON.parse(window.name || '{}'); if (w && w[KEY]) return w[KEY]; } catch (e) { /* not ours */ }
    return {};
  }
  function writeAll(data) {
    let ok = false;
    try { window.localStorage.setItem(KEY, JSON.stringify(data)); ok = true; } catch (e) { /* blocked */ }
    if (!ok) { try { window.name = JSON.stringify({ [KEY]: data }); } catch (e) { /* nothing else to try */ } }
    window.dispatchEvent(new CustomEvent('latent:cart'));
  }
  function get(field, fallback) { const d = readAll(); return d[field] === undefined ? fallback : d[field]; }
  function set(field, value) { const d = readAll(); d[field] = value; writeAll(d); }

  const lines = () => get('lines', []);
  const count = () => lines().reduce((n, l) => n + l.qty, 0);
  const subtotal = () => lines().reduce((n, l) => n + l.qty * (PRICES[l.sku] || 0), 0);
  const money = (n) => '$' + (Number.isInteger(n) ? String(n) : n.toFixed(2));

  function add(item) {
    // item: { sku, name, meta, img } ; the same sku in the same colour adds to the quantity.
    const all = lines();
    const same = all.find((l) => l.sku === item.sku && l.meta === item.meta);
    if (same) same.qty = Math.min(9, same.qty + 1);
    else all.push({ ...item, qty: 1 });
    set('lines', all);
  }
  function setQty(i, qty) {
    const all = lines();
    if (!all[i]) return;
    if (qty <= 0) all.splice(i, 1); else all[i].qty = Math.min(9, qty);
    set('lines', all);
  }
  function clear() { set('lines', []); }

  /* Build one line item. root = path from this page to site/, so pictures resolve from any folder. */
  function lineItem(l, i, root, editable) {
    const li = document.createElement('li');
    li.className = 'line';
    const thumb = document.createElement('span');
    thumb.className = 'line-thumb';
    if (l.img) { const im = document.createElement('img'); im.src = root + l.img; im.alt = ''; im.width = 96; im.height = 64; thumb.appendChild(im); }
    const what = document.createElement('span');
    what.className = 'line-what';
    const name = document.createElement('strong'); name.textContent = l.name;
    const meta = document.createElement('span'); meta.className = 'muted';
    meta.textContent = [l.meta, editable ? '' : 'Qty ' + l.qty].filter(Boolean).join(' · ');
    what.append(name, meta);
    const price = document.createElement('span');
    price.className = 'line-price';
    price.textContent = money(l.qty * (PRICES[l.sku] || 0));
    li.append(thumb, what);
    if (editable) {
      const qty = document.createElement('span');
      qty.className = 'qty';
      qty.innerHTML = '<button type="button" data-step="-1"></button><output></output><button type="button" data-step="1"></button>';
      const [minus, out, plus] = qty.children;
      minus.setAttribute('aria-label', (l.qty === 1 ? 'Remove ' : 'One fewer ') + l.name);
      minus.textContent = '−';
      plus.setAttribute('aria-label', 'One more ' + l.name);
      plus.textContent = '+';
      plus.disabled = l.qty >= 9;
      out.textContent = l.qty;
      out.setAttribute('aria-label', 'Quantity ' + l.qty);
      for (const b of [minus, plus]) b.dataset.line = i;
      for (const b of [minus, plus]) b.addEventListener('click', () => { setQty(i, l.qty + Number(b.dataset.step)); });
      what.appendChild(qty);
    }
    li.appendChild(price);
    return li;
  }

  /* The cart drawer on product pages. */
  function mountDrawer(dialog, root) {
    if (!dialog) return;
    function render() {
      const all = lines();
      const ul = dialog.querySelector('.cart-lines');
      const a = document.activeElement;
      const keep = a && dialog.contains(a) && a.dataset.line ? { line: Number(a.dataset.line), step: a.dataset.step } : null;
      ul.textContent = '';
      all.forEach((l, i) => ul.appendChild(lineItem(l, i, root, true)));
      dialog.querySelector('[data-empty]').hidden = all.length > 0;
      dialog.querySelector('[data-full]').hidden = all.length === 0;
      dialog.querySelector('[data-count]').textContent = count() ? ` (${count()})` : '';
      dialog.querySelector('[data-subtotal]').textContent = money(subtotal());
      // Keep keyboard focus on the same control after a quantity change re-draws the list.
      if (keep) {
        // Same button on the same line; if that line is gone or the button is now disabled, the nearest line's other button, else Close.
        const btns = [...dialog.querySelectorAll('.qty button')].filter((b) => !b.disabled);
        const again = btns.find((b) => Number(b.dataset.line) === keep.line && b.dataset.step === keep.step)
          || btns.find((b) => Number(b.dataset.line) === Math.min(keep.line, all.length - 1));
        (again || dialog.querySelector('.close')).focus();
      }
    }
    render();
    window.addEventListener('latent:cart', render);
  }
  function mountCounts() {
    const paint = () => { for (const c of document.querySelectorAll('[data-cart-count]')) c.textContent = count(); };
    paint();
    window.addEventListener('latent:cart', paint);
    window.addEventListener('storage', (e) => { if (e.key === KEY) window.dispatchEvent(new CustomEvent('latent:cart')); });
  }

  window.LatentCart = { PRICES, SHIPPING, TAX_RATE, lines, count, subtotal, money, add, setQty, clear, get, set, lineItem, mountDrawer, mountCounts };
})();
