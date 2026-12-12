/* Latent checkout. Guest first. Four Polaroid-style drawers, one open at a time:
   Contact, Ship to, Delivery, Payment. Each closes to a one-line summary and can be reopened.
   Express pay (Apple Pay, Shop Pay) sits only at the top of this page. No discount codes. */
(() => {
  'use strict';
  const Cart = window.LatentCart;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const money = Cart.money;
  const STEPS = ['contact', 'ship', 'delivery', 'payment'];
  const STATES = ['AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'];

  // The checkout remembers what was typed until the order is placed, then forgets it. Card details are never kept: only the last four digits, for the summary line.
  const form = Object.assign({ delivery: 'standard', account: false, billSame: true }, Cart.get('checkout', {}));
  const done = new Set(Cart.get('checkoutDone', []));
  done.delete('payment');   // card details are never kept, so payment is always entered again
  const save = () => { Cart.set('checkout', form); Cart.set('checkoutDone', [...done]); };

  /* ---------- Links back to the shop ---------- */
  const shop = Cart.get('shop', 'product/model-02.html');
  for (const a of $$('[data-shop]')) a.setAttribute('href', shop);

  /* ---------- State list ---------- */
  for (const sel of [$('#state'), $('#bstate')]) {
    for (const s of STATES) { const o = document.createElement('option'); o.value = s; o.textContent = s; sel.appendChild(o); }
  }

  /* ---------- Billing address ---------- */
  // Ticked (the default): billing is the shipping address. Unticked: the billing fields appear. A disabled fieldset is skipped when checking and saving.
  const billSame = $('input[name="billSame"]');
  const billing = $('[data-billing]');
  const syncBilling = () => { billing.disabled = billSame.checked; };
  billSame.addEventListener('change', () => {
    syncBilling();
    if (!billSame.checked) $('#bfirst').focus();
  });

  /* ---------- Totals ---------- */
  function totals() {
    const sub = Cart.subtotal();
    const ship = Cart.SHIPPING[form.delivery] ? Cart.SHIPPING[form.delivery].price : 0;
    const hasAddress = done.has('ship');
    const tax = hasAddress ? Math.round((sub + ship) * Cart.TAX_RATE * 100) / 100 : null;
    return { sub, ship, tax, total: sub + ship + (tax || 0) };
  }
  function row(label, value, cls) {
    const p = document.createElement('p');
    p.className = 'sum-row' + (cls ? ' ' + cls : '');
    const a = document.createElement('span'); a.textContent = label;
    const b = document.createElement('span'); b.textContent = value;
    p.append(a, b);
    return p;
  }
  function renderSummary() {
    const t = totals();
    for (const box of $$('[data-summary]')) {
      box.textContent = '';
      const ul = document.createElement('ul');
      ul.className = 'cart-lines';
      Cart.lines().forEach((l, i) => ul.appendChild(Cart.lineItem(l, i, '', false)));
      const rows = document.createElement('div');
      rows.className = 'sum-rows';
      rows.append(
        row('Subtotal', money(t.sub)),
        row('Shipping', t.ship ? money(t.ship) : 'Free'),
        row(t.tax === null ? 'Tax' : 'Estimated tax', t.tax === null ? 'After address' : money(t.tax)),
      );
      box.append(ul, rows, row('Total', money(t.total), 'sum-total'));
    }
    for (const el of $$('[data-total]')) el.textContent = money(t.total);
    $('[data-pay]').textContent = `Pay ${money(t.total)}`;
  }

  /* ---------- Empty cart ---------- */
  function renderEmpty() {
    const empty = Cart.lines().length === 0;
    $('[data-has-items]').hidden = empty;
    $('[data-no-items]').hidden = !empty;
    $('.summary-bar').hidden = empty;
    $('.co-summary').hidden = empty;
  }

  /* ---------- Drawers ---------- */
  const drawers = Object.fromEntries(STEPS.map((s) => [s, $(`.drawer[data-step="${s}"]`)]));
  const formOf = (s) => $('form', drawers[s]);
  const CARD = new Set(['card', 'exp', 'cvc', 'ccname']);
  let current = null;

  function summaryText(step) {
    if (!done.has(step)) return 'Not yet';
    if (step === 'contact') return form.email + (form.account ? ' · account link by email' : '');
    if (step === 'ship') return `${form.first} ${form.last}, ${form.address}${form.apt ? ' ' + form.apt : ''}, ${form.city} ${form.state} ${form.zip}`;
    if (step === 'delivery') { const d = Cart.SHIPPING[form.delivery]; return `${d.name}, ${d.when} · ${d.price ? money(d.price) : 'Free'}`; }
    if (step === 'payment') return `Card ending ${form.last4}` + (form.billSame ? '' : ` · billed to ${form.baddress}, ${form.bcity} ${form.bstate}`);
    return '';
  }
  // A drawer can be opened once it is done, or when it is the next one to fill in.
  const nextStep = () => STEPS.find((s) => !done.has(s)) || null;
  const reachable = (s) => done.has(s) || s === nextStep();

  function paint() {
    for (const s of STEPS) {
      const d = drawers[s];
      const open = s === current;
      const head = $('.drawer-head button', d);
      d.classList.toggle('is-open', open);
      d.classList.toggle('is-done', done.has(s));
      head.setAttribute('aria-expanded', String(open));
      head.disabled = !open && !reachable(s);
      $('[data-sum]', d).textContent = open ? '' : summaryText(s);
      $('.drawer-body', d).inert = !open;
    }
    // Teal means press: the Pay button only appears when every drawer is done and closed, so there is one teal button at a time.
    $('.pay-now').hidden = !(current === null && STEPS.every((s) => done.has(s)));
    renderSummary();
  }
  function fill(step) {
    const f = formOf(step);
    for (const el of f.elements) {
      if (!el.name || form[el.name] === undefined) continue;
      if (el.type === 'checkbox') el.checked = Boolean(form[el.name]);
      else if (el.type === 'radio') el.checked = el.value === form[el.name];
      else if (!CARD.has(el.name)) el.value = form[el.name];   // card details are never refilled
    }
    if (step === 'payment') syncBilling();
  }
  function open(step, focus) {
    current = step;
    if (step) fill(step);
    paint();
    if (!step) return;
    const d = drawers[step];
    // Bring the open drawer into view after it has started to open, then focus its first field.
    requestAnimationFrame(() => {
      const top = d.getBoundingClientRect().top;
      const headerH = $('.co-header').offsetHeight;
      if (top < headerH || top > window.innerHeight * 0.6) window.scrollTo({ top: window.scrollY + top - headerH - 16, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      if (focus) { const first = $('input:not([type="hidden"]), select', d); if (first) first.focus({ preventScroll: true }); }
    });
  }
  for (const s of STEPS) {
    $('.drawer-head button', drawers[s]).addEventListener('click', () => {
      if (current === s) {
        // Closing an open drawer keeps what was typed but only counts it once Continue has checked it.
        current = null; paint();
      } else if (reachable(s)) open(s, true);
    });
  }

  /* ---------- Validation ---------- */
  const digits = (v) => String(v || '').replace(/\D/g, '');
  const RULES = {
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    first: (v) => v.trim().length > 0,
    last: (v) => v.trim().length > 0,
    address: (v) => v.trim().length > 2,
    city: (v) => v.trim().length > 1,
    state: (v) => STATES.includes(v),
    zip: (v) => /^\d{5}(-?\d{4})?$/.test(v.trim()),
    bfirst: (v) => v.trim().length > 0,
    blast: (v) => v.trim().length > 0,
    baddress: (v) => v.trim().length > 2,
    bcity: (v) => v.trim().length > 1,
    bstate: (v) => STATES.includes(v),
    bzip: (v) => /^\d{5}(-?\d{4})?$/.test(v.trim()),
    card: (v) => { const n = digits(v).length; return n === 15 || n === 16; },
    exp: (v) => {
      const m = digits(v); if (m.length !== 4) return false;
      const mm = Number(m.slice(0, 2)); const yy = Number(m.slice(2));
      if (mm < 1 || mm > 12) return false;
      const now = new Date(); const y = now.getFullYear() % 100; const mo = now.getMonth() + 1;
      return yy > y || (yy === y && mm >= mo);
    },
    cvc: (v) => /^\d{3,4}$/.test(v.trim()),
    ccname: (v) => v.trim().length > 1,
  };
  function check(el) {
    const rule = RULES[el.name];
    if (!rule || el.matches(':disabled')) return true;
    const ok = rule(el.value);
    el.setAttribute('aria-invalid', String(!ok));
    // The error is linked to the field only while it shows, so a screen reader never reads it on a field that is fine.
    const err = document.getElementById(el.id + '-err');
    if (err) err.hidden = ok;
    if (ok) el.removeAttribute('aria-describedby'); else el.setAttribute('aria-describedby', el.id + '-err');
    return ok;
  }
  // Errors show after leaving a field or pressing Continue, and clear as soon as the field is fixed.
  for (const el of $$('.drawer input, .drawer select')) {
    el.addEventListener('blur', () => { if (el.value) check(el); });
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });
    el.addEventListener('change', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });
  }

  /* Card number in groups of four (Amex 4-6-5), expiry as MM / YY. */
  $('#card').addEventListener('input', (e) => {
    const d = digits(e.target.value).slice(0, 16);
    const amex = /^3[47]/.test(d);
    const groups = amex ? [d.slice(0, 4), d.slice(4, 10), d.slice(10, 15)] : d.match(/.{1,4}/g) || [];
    e.target.value = groups.filter(Boolean).join(' ');
  });
  $('#exp').addEventListener('input', (e) => {
    const d = digits(e.target.value).slice(0, 4);
    e.target.value = d.length > 2 ? `${d.slice(0, 2)} / ${d.slice(2)}` : d;
  });
  $('#cvc').addEventListener('input', (e) => { e.target.value = digits(e.target.value).slice(0, 4); });

  for (const s of STEPS) {
    formOf(s).addEventListener('submit', (e) => {
      e.preventDefault();
      const f = e.target;
      let firstBad = null;
      for (const el of f.elements) if (el.name && !check(el) && !firstBad) firstBad = el;
      if (firstBad) {
        const n = [...f.elements].filter((el) => el.getAttribute('aria-invalid') === 'true').length;
        announce(n > 1 ? `${n} fields need a fix.` : '');
        firstBad.focus();
        return;
      }
      for (const el of f.elements) {
        if (!el.name || el.matches(':disabled')) continue;
        if (el.type === 'checkbox') form[el.name] = el.checked;
        else if (el.type === 'radio') { if (el.checked) form[el.name] = el.value; }
        else if (CARD.has(el.name)) { if (el.name === 'card') form.last4 = digits(el.value).slice(-4); }
        else form[el.name] = el.value.trim();
      }
      done.add(s);
      save();
      const next = nextStep();
      if (next) open(next, true);
      else { open(null); requestAnimationFrame(() => $('[data-pay]').focus({ preventScroll: false })); }
    });
  }
  // Changing the delivery speed updates the totals straight away.
  for (const r of $$('input[name="delivery"]')) r.addEventListener('change', () => { if (r.checked) { form.delivery = r.value; save(); renderSummary(); } });

  /* ---------- Paying ---------- */
  const status = $('.paying');
  const live = $('[data-live]');
  function announce(text) { live.textContent = ''; if (text) setTimeout(() => { live.textContent = text; }, 50); }
  function placeOrder(method) {
    const t = totals();
    // Express pay brings its own address, contact and shipping choice (standard, free here), so tax is on the subtotal alone.
    const tax = method === 'Card' ? t.tax : Math.round(t.sub * Cart.TAX_RATE * 100) / 100;
    const order = {
      number: 'LT-' + String(Math.floor(10000 + Math.random() * 90000)),
      placed: Date.now(),
      method,
      email: method === 'Card' ? form.email : '',
      account: method === 'Card' && form.account,
      delivery: method === 'Card' ? form.delivery : 'standard',
      lines: Cart.lines(),
      sub: t.sub, ship: method === 'Card' ? t.ship : 0, tax,
    };
    order.total = order.sub + order.ship + order.tax;
    Cart.set('order', order);
    Cart.clear();
    Cart.set('checkout', {});
    Cart.set('checkoutDone', []);
    window.location.href = 'order-confirmed.html';
  }
  function paying(button, method) {
    if (document.body.classList.contains('is-paying')) return;
    document.body.classList.add('is-paying');
    button.setAttribute('aria-busy', 'true');
    status.hidden = false;
    status.textContent = method === 'Card' ? 'Paying…' : `Opening ${method}…`;
    setTimeout(() => placeOrder(method), 1200);
  }
  $('[data-pay]').addEventListener('click', (e) => paying(e.currentTarget, 'Card'));
  for (const b of $$('[data-express]')) b.addEventListener('click', () => paying(b, b.dataset.express));

  /* ---------- Phone order summary bar ---------- */
  const bar = $('.summary-bar');
  bar.addEventListener('toggle', () => { $('summary span', bar).textContent = bar.open ? 'Hide order summary' : 'Show order summary'; });

  // Coming back from the confirmation with the Back button: the page may be restored mid-payment, so reset it.
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    document.body.classList.remove('is-paying');
    status.hidden = true;
    for (const b of $$('[aria-busy]')) b.removeAttribute('aria-busy');
    renderEmpty(); renderSummary();
  });

  /* ---------- Start ---------- */
  window.addEventListener('latent:cart', () => { if (document.body.classList.contains('is-paying')) return; renderEmpty(); renderSummary(); });
  renderEmpty();
  // Start with the first drawer still to fill in, open. A returning shopper sees what they already entered.
  open(nextStep(), false);
})();
