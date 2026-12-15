/* Latent: two small things every camera page shares in its buy area.
   1. On a phone the add-ons live in a drawer ("Add accessories"), so the camera and the buy button fit on one screen.
      The same list is moved, not copied, so the ticks, the strap colour and the price on the button keep working.
   2. Where the page has no hold of its own (Models 03 and 04), the buy area stays put for one more screen of scrolling
      before the footer arrives. It uses the browser's own scrolling: the section is sticky and the page is one screen longer. */
(function () {
  const panel = document.querySelector('.buy-panel');
  const list = panel && panel.querySelector('.addons');
  if (list) {
    const home = list.parentElement;
    const phone = window.matchMedia('(max-width: 760px)');
    const row = document.createElement('button');
    row.type = 'button'; row.className = 'addons-open'; row.hidden = true;
    row.innerHTML = '<span data-what>Add accessories</span><span class="n" data-n></span>';
    home.before(row);
    const sheet = document.createElement('dialog');
    sheet.className = 'sheet addons-sheet'; sheet.setAttribute('aria-labelledby', 'addons-title');
    sheet.innerHTML = '<header><h2 id="addons-title">Add to your order</h2><button class="close" type="button" aria-label="Close">&times;</button></header><div data-slot></div><button class="addons-done" type="button">Done</button>';
    document.body.appendChild(sheet);
    const count = () => {
      const n = list.querySelectorAll('input[type="checkbox"]:checked').length;
      row.querySelector('[data-what]').textContent = n ? 'Accessories' : 'Add accessories';
      row.querySelector('[data-n]').textContent = n ? `${n} added` : '';
    };
    const place = () => {
      if (phone.matches) { sheet.querySelector('[data-slot]').appendChild(list); home.hidden = true; row.hidden = false; }
      else { if (sheet.open) sheet.close(); home.appendChild(list); home.hidden = false; row.hidden = true; }
      window.dispatchEvent(new Event('resize'));   // the page measures the buy area to place it
    };
    row.addEventListener('click', () => { if (!sheet.open) sheet.showModal(); });
    sheet.querySelector('.close').addEventListener('click', () => sheet.close());
    sheet.querySelector('.addons-done').addEventListener('click', () => sheet.close());
    sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); });
    sheet.addEventListener('close', () => { count(); row.focus(); });
    list.addEventListener('change', count);
    phone.addEventListener('change', place);
    place(); count();
  }

  const hold = document.querySelector('main > section.buy[data-hold]');
  if (hold) {
    const set = () => hold.style.setProperty('--hold-top', (window.innerHeight - hold.offsetHeight) + 'px');
    window.addEventListener('resize', set);
    if (window.ResizeObserver) new ResizeObserver(set).observe(hold);
    set();
  }
})();
