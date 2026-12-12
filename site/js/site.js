/* Shared header cart for pages that are not product pages (product.js does the same job there).
   Opens the cart drawer from the header, keeps the count, closes sheets on a click outside.
   With body[data-header="site"] it also runs the header: cameras menu, hide on scroll, phone menu. */
(() => {
  'use strict';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const Cart = window.LatentCart;
  const cart = $('#cart');
  const root = document.body.dataset.root || '';
  Cart.mountDrawer(cart, root);
  Cart.mountCounts();
  const openSheet = (d) => { if (d && !d.open) d.showModal(); };
  for (const b of $$('[data-open="cart"]')) b.addEventListener('click', (e) => { e.preventDefault(); openSheet(cart); });
  for (const d of $$('dialog.sheet')) {
    d.addEventListener('click', (e) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    });
    for (const b of $$('.close', d)) b.addEventListener('click', () => d.close());
  }
  window.LatentSite = { openCart: () => openSheet(cart) };

  if (document.body.dataset.header !== 'site') return;
  const header = $('.site-header');
  const cameras = $('.cameras');
  const toggle = $('.menu-toggle');
  if (cameras) {
    document.addEventListener('click', (e) => { if (cameras.open && !cameras.contains(e.target) && !e.target.closest('.menu-toggle')) cameras.open = false; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && cameras.open && !header.classList.contains('is-open')) { cameras.open = false; $('summary', cameras).focus(); } });
  }
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < 8) header.classList.remove('is-hidden', 'is-solid');
    else if (header.classList.contains('is-open')) { /* menu open: leave it */ }
    else if (y > lastY + 4) { header.classList.add('is-hidden'); if (cameras) cameras.open = false; }
    else if (y < lastY - 4) { header.classList.remove('is-hidden'); header.classList.add('is-solid'); }
    if (Math.abs(y - lastY) > 4 || y < 8) lastY = y;
  }, { passive: true });
  header.addEventListener('focusin', () => { if (window.scrollY >= 8) header.classList.add('is-solid'); header.classList.remove('is-hidden'); });
  function setMenu(open) {
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    if (cameras) cameras.open = open;
  }
  if (toggle) {
    toggle.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && header.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });
    window.matchMedia('(max-width: 760px)').addEventListener('change', (e) => { if (!e.matches && header.classList.contains('is-open')) setMenu(false); });
  }
})();
