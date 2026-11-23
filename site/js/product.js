/* Latent product page.
   Drives the live 3D camera (the unmodified master file, loaded in an iframe) and the scroll story.
   Scroll only decides which moment you are in. Every move then plays at its own pace. */
(() => {
  'use strict';
  const body = document.body;
  const model = body.dataset.model;                       // "01" or "02"
  const frame = document.querySelector('.stage iframe');
  const status = document.querySelector('.stage-status');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

  /* Model 01 backdrops. Source: "Model 01 colorway" collection in Figma variables and styles.json. */
  const BACKDROPS = { butter: '#EAD78D', sage: '#A9B99C', lagoon: '#52A39C', tomato: '#D65B45', lilac: '#B9ABD9', bone: '#E8E3D7' };

  /* ---------- Live 3D bridge ---------- */
  const look = {};            // what the page wants the camera to show, e.g. { view: 'hero', body: 'light' }
  let camDoc = null;

  function press3d(id) {
    const b = camDoc && camDoc.getElementById(id);
    if (b && b.getAttribute('aria-pressed') !== 'true') b.click();
  }
  function applyLook(key) {
    if (!camDoc) return;
    for (const k of key ? [key] : Object.keys(look)) press3d(`c${model}-${k}-${look[k]}`);
  }
  function setLook(key, value) {
    look[key] = value;
    applyLook(key);
    for (const b of $$(`[data-set="${key}"]`)) b.setAttribute('aria-pressed', String(b.dataset.value === value));
    const pressed = $(`[data-set="${key}"][data-value="${value}"]`);
    for (const out of $$(`[data-name-of="${key}"]`)) out.textContent = pressed ? pressed.dataset.name : value;
    if (key === 'color' && BACKDROPS[value]) body.style.setProperty('--backdrop', BACKDROPS[value]);
  }
  function act3d(selector) {
    const b = camDoc && camDoc.querySelector(selector);
    if (b) b.click();
  }

  function connectCamera() {
    let win;
    try {
      win = frame.contentWindow;
      camDoc = frame.contentDocument;
      if (!camDoc || !camDoc.getElementById('cam-' + model)) throw new Error('camera page not reachable');
    } catch (err) {
      camDoc = null;
      if (status) status.textContent = 'The live camera could not load. Open this page through a web server, not as a file.';
      return;
    }
    // Keep the master file untouched: hide its own page furniture and let our backdrop show through.
    const style = camDoc.createElement('style');
    style.textContent = 'html,body,.cam{background:transparent!important}.models,.caption,.hint,.rail,.loading{display:none!important}'
      // Touch: a sideways drag turns the camera, two fingers pinch to zoom, and an up or down swipe still scrolls the page.
      + 'canvas{touch-action:pan-y!important}';
    camDoc.head.appendChild(style);
    // The wheel scrolls the page here. It must not zoom the camera.
    win.addEventListener('wheel', (e) => {
      if (e.ctrlKey) return;
      e.stopImmediatePropagation();
      window.scrollBy(0, e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1));
    }, { capture: true, passive: true });
    win.addEventListener('keydown', (e) => { if (e.key === 'Escape') frame.blur(); });

    let tries = 0;
    const wait = setInterval(() => {
      tries += 1;
      if (win['cam' + model]) {
        clearInterval(wait);
        applyLook();
        hookLeaders(win['cam' + model]);
        body.classList.add('cam-ready');
      } else if (tries > 200) {
        clearInterval(wait);
        if (status) status.textContent = 'The live camera is taking too long to load. Reload the page to try again.';
      }
    }, 100);
  }
  if (frame) {
    const ready = () => { try { return frame.contentDocument && frame.contentDocument.readyState === 'complete' && frame.contentWindow.location.href !== 'about:blank'; } catch (e) { return true; } };
    if (ready()) connectCamera(); else frame.addEventListener('load', connectCamera, { once: true });
  }

  /* ---------- Controls shared by the landing rail and the buy area ---------- */
  for (const b of $$('[data-set]')) {
    b.addEventListener('click', () => {
      if (b.dataset.set === 'strap') return setStrap(b);
      setLook(b.dataset.set, b.dataset.value);
    });
  }
  for (const b of $$('[data-set][aria-pressed="true"]')) if (b.dataset.set !== 'strap') look[b.dataset.set] = b.dataset.value;
  for (const b of $$('[data-act="wind"]')) b.addEventListener('click', () => act3d(`#cam-${model} [data-wind]`));
  for (const b of $$('[data-act="rewind"]')) b.addEventListener('click', () => act3d(`#cam-${model} [data-rewind]`));

  /* ---------- Leader lines (Model 01, hands on) ----------
     Each line runs from a control's label to that part on the live camera. The camera page does not hand out its
     3D camera, so we borrow it: three.js passes it to any mesh's onBeforeRender. From there we project each part's
     position to the screen on every frame, so the lines stay attached while the camera turns or moves. */
  const leaderSvg = $('.leaders');
  const leaderItems = leaderSvg ? $$('.controls li[data-part]') : [];
  let cam3 = null;
  let leaderParts = [];
  let leadersOn = false;
  let leaderDraw = [0, 0, 0];
  function hookLeaders(api) {
    if (!leaderSvg || !api || !api.parts) return;
    const body3 = api.parts.find((p) => p.name === 'Body') || api.parts[0];
    let hooked = false;
    body3.object.traverse((o) => { if (o.isMesh && !hooked) { hooked = true; o.onBeforeRender = (r, s, c) => { cam3 = c; }; } });
    leaderParts = leaderItems.map((li) => (api.parts.find((p) => p.name === li.dataset.part) || {}).object || null);
    const NS = 'http://www.w3.org/2000/svg';
    leaderItems.forEach(() => {
      const path = document.createElementNS(NS, 'path'); path.setAttribute('pathLength', '1');
      const dot = document.createElementNS(NS, 'circle'); dot.setAttribute('r', '3');
      leaderSvg.append(path, dot);
    });
  }
  // The middle of a part, in the 3D world: the average of the centres of its pieces.
  function partCenter(obj) {
    const V = obj.position.constructor;
    const sum = new V(); let n = 0;
    obj.updateWorldMatrix(true, true);
    obj.traverse((o) => {
      if (!o.isMesh || !o.geometry) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      sum.add(o.geometry.boundingBox.getCenter(new V()).applyMatrix4(o.matrixWorld)); n += 1;
    });
    return n ? sum.multiplyScalar(1 / n) : obj.getWorldPosition(new V());
  }
  function drawLeaders() {
    if (!leadersOn) return;
    requestAnimationFrame(drawLeaders);
    if (!cam3 || !frame) return;
    const fr = frame.getBoundingClientRect();
    const box = leaderSvg.getBoundingClientRect();
    const paths = $$('path', leaderSvg), dots = $$('circle', leaderSvg);
    const stacked = window.innerWidth <= 760;   // phone: rows are stacked, so only the current line shows
    leaderItems.forEach((li, i) => {
      const obj = leaderParts[i];
      const amount = leaderDraw[i];
      const on = li.classList.contains('is-on');
      if (!obj || amount <= 0 || (stacked && !on)) { paths[i].style.opacity = 0; dots[i].style.opacity = 0; return; }
      const v = partCenter(obj).project(cam3);
      const x = fr.left + (v.x + 1) / 2 * fr.width - box.left;
      const y = fr.top + (1 - v.y) / 2 * fr.height - box.top;
      const r = li.getBoundingClientRect();
      const endY = r.top - box.top;
      const endX = clamp(x, r.left - box.left + 12, r.right - box.left - 12);
      const elbow = endY - 28 - i * 10;
      paths[i].setAttribute('d', endX === x ? `M${x} ${y}V${endY}` : `M${x} ${y}V${elbow}H${endX}V${endY}`);
      paths[i].style.strokeDashoffset = 1 - amount;
      paths[i].style.opacity = on ? 1 : 0.35;
      dots[i].setAttribute('cx', x); dots[i].setAttribute('cy', y);
      dots[i].style.opacity = on ? 1 : 0.35;
    });
  }
  function setLeaders(on, p) {
    if (!leaderSvg) return;
    // Each line draws in as its control's turn arrives: 0 to 0.34, 0.34 to 0.67, 0.67 to 1.
    leaderDraw = [0.04, 0.34, 0.67].map((start) => (reduceMotion.matches ? (p >= start ? 1 : 0) : clamp((p - start) / 0.1, 0, 1)));
    if (on && !leadersOn) { leadersOn = true; requestAnimationFrame(drawLeaders); }
    if (!on) leadersOn = false;
    leaderSvg.style.opacity = on ? 1 : 0;
  }

  /* ---------- Scroll story ----------
     Scroll position drives every motion directly. Two things keep it from feeling fast:
     chapters are long (see .chapter height), and each value follows its target with a soft lag. */
  const chapters = $$('.chapter');
  const stage = $('.stage');
  const once = new Set();
  let current = null;

  // Smoothed CSS variables: each frame a value moves a fraction of the way to its target.
  const EASE = 0.1;
  const smooth = [];
  let running = false;
  function follow(el, prop, target) {
    let v = smooth.find((s) => s.el === el && s.prop === prop);
    if (!v) { v = { el, prop, cur: target, target }; smooth.push(v); el.style.setProperty(prop, target.toFixed(4)); }
    v.target = target;
    if (reduceMotion.matches) { v.cur = target; el.style.setProperty(prop, target.toFixed(4)); return; }
    if (!running) { running = true; requestAnimationFrame(tick); }
  }
  function tick() {
    let moving = false;
    for (const v of smooth) {
      const d = v.target - v.cur;
      if (d === 0) continue;
      if (Math.abs(d) < 0.0005) v.cur = v.target; else { v.cur += d * EASE; moving = true; }
      v.el.style.setProperty(v.prop, v.cur.toFixed(4));
    }
    if (moving) requestAnimationFrame(tick); else running = false;
  }

  // Where the camera sits in each chapter comes from CSS (--sx, --sy, --ss, --so on .chapter).
  let presets = [];
  function readPresets() {
    presets = chapters.map((c) => {
      const cs = getComputedStyle(c);
      const num = (name, fallback) => { const n = parseFloat(cs.getPropertyValue(name)); return Number.isFinite(n) ? n : fallback; };
      return { x: num('--sx', 0), y: num('--sy', 0), s: num('--ss', 1), o: num('--so', 1) };
    });
  }
  const mix = (a, b, t) => a + (b - a) * t;
  const smoothstep = (t) => t * t * (3 - 2 * t);

  function setIndex(items, index) { items.forEach((el, i) => el.classList.toggle('is-on', i === index)); }

  const scenes = {
    zone(el, p) {
      const i = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
      if (el.dataset.i === String(i)) return;
      el.dataset.i = i;
      const rows = $$('.zones > li', el);
      setIndex(rows, i);
      setIndex($$('.progress span', el), i);
      for (const out of $$('[data-zone-dist]', el)) out.textContent = rows[i].dataset.dist;
    },
    advance(el, p) {
      const step = clamp(p * 4.4, 0, 4);
      follow($('.strip', el), '--step', step);
      const n = Math.round(step);
      if (el.dataset.i === String(n)) return;
      el.dataset.i = n;
      $('.counter .num', el).textContent = 12 + n;
      $$('.beats li', el).forEach((li, i) => li.classList.toggle('is-on', n >= i * 2));
    },
    hands(el, p, onScreen) {
      setLeaders(onScreen && p < 1, p);   // only while the chapter is locked in place
      const i = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
      if (el.dataset.i === String(i)) return;
      el.dataset.i = i;
      setIndex($$('.controls li', el), i);
      if (i === 2 && onScreen) act3d(`#cam-${model} [data-wind]`);
    },
    pairs(el, p) {
      const join = clamp((p - 0.08) / 0.55, 0, 1);
      follow(el, '--join', join);
      $('.counter .num', el).textContent = join >= 0.98 ? 24 : 22;
    },
    flash(el, p, onScreen) {
      follow(el, '--drop', clamp((p - 0.15) / 0.55, 0, 1));
      if (!onScreen || p < 0.1 || once.has('flash')) return;
      once.add('flash');
      const burst = $('.flash-burst');
      if (burst && !reduceMotion.matches) burst.classList.add('fire');
    },
  };

  function onScroll() {
    const vh = window.innerHeight;
    const rects = chapters.map((c) => c.getBoundingClientRect());

    // Which chapter owns the middle of the screen: it sets the camera angle.
    let ai = chapters.length - 1;
    for (let i = 0; i < rects.length; i += 1) { if (rects[i].bottom > vh / 2) { ai = i; break; } }
    const active = chapters[ai];
    const name = active.dataset.chapter;
    if (name !== current) {
      current = name;
      body.dataset.chapter = name;
      if (active.dataset.view) setLook('view', active.dataset.view);
    }

    // Camera placement: glide from one chapter's spot to the next while the next one scrolls in.
    let from = 0, to = 0, t = 1;
    for (let i = 1; i < rects.length; i += 1) {
      if (rects[i].top <= 0) { from = i; to = i; t = 1; }
      else if (rects[i].top <= vh) { from = i - 1; to = i; t = smoothstep(1 - rects[i].top / vh); break; }
      else break;
    }
    const A = presets[from], B = presets[to];
    follow(stage, '--sx', mix(A.x, B.x, t));
    follow(stage, '--sy', mix(A.y, B.y, t));
    follow(stage, '--ss', mix(A.s, B.s, t));
    follow(stage, '--so', mix(A.o, B.o, t));

    for (let i = 0; i < chapters.length; i += 1) {
      const sceneName = chapters[i].dataset.chapter;
      const scene = scenes[sceneName];
      if (!scene) continue;
      const span = Math.max(1, rects[i].height - vh);
      const p = clamp(-rects[i].top / span, 0, 1);
      // One-time triggers (the flash, the wind lever) only fire while their chapter is on screen.
      scene(chapters[i], p, rects[i].top <= 0 && rects[i].bottom > 0);
    }
  }
  let ticking = false;
  const requestScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; onScroll(); }); } };
  window.addEventListener('scroll', requestScroll, { passive: true });
  // The buy area locks to the bottom of the screen for one extra scroll before the footer.
  const buyPin = $('.chapter.buy .pin');
  function placeBuy() { if (buyPin) buyPin.style.top = Math.min(0, window.innerHeight - buyPin.offsetHeight) + 'px'; }
  window.addEventListener('resize', () => { readPresets(); placeBuy(); requestScroll(); });
  readPresets();
  placeBuy();
  onScroll();

  /* ---------- Add-ons and cart ---------- */
  const price = Number(body.dataset.price);
  const cart = $('#cart');
  const specs = $('#specs');

  function setStrap(b) {
    const list = b.closest('.swatches');
    for (const s of $$('button', list)) s.setAttribute('aria-pressed', String(s === b));
    const out = $('[data-name-of="strap"]');
    if (out) out.textContent = b.dataset.name;
  }
  function chosenAddons() {
    return $$('.addons input[type="checkbox"]:checked').map((input) => {
      const li = input.closest('li');
      const strap = $('.swatches button[aria-pressed="true"]', li);
      return $('.what strong', li).textContent + (strap ? ', ' + strap.dataset.name : '');
    });
  }
  function refreshAddons() {
    for (const li of $$('.addons > li')) {
      const sw = $('.swatches', li);
      if (sw) sw.hidden = !$('input', li).checked;
    }
    const n = chosenAddons().length;
    const label = $('[data-cta]');
    if (label) label.textContent = `Add to cart · $${price}` + (n ? ` + ${n} add-on${n > 1 ? 's' : ''}` : '');
  }
  for (const input of $$('.addons input[type="checkbox"]')) input.addEventListener('change', refreshAddons);
  refreshAddons();

  function openSheet(d) { if (d && !d.open) d.showModal(); }
  function addToCart(withAddons) {
    const colorKey = model === '01' ? 'color' : 'body';
    const pressed = $(`[data-set="${colorKey}"][aria-pressed="true"]`);
    const lines = [[`Model ${model}` + (pressed ? ', ' + pressed.dataset.name : ''), `$${price}`]];
    if (withAddons) for (const name of chosenAddons()) lines.push([name, '[price]']);
    const ul = $('.cart-lines', cart);
    ul.textContent = '';
    for (const [what, cost] of lines) {
      const li = document.createElement('li');
      const a = document.createElement('span'); a.textContent = what;
      const b = document.createElement('span'); b.textContent = cost;
      li.append(a, b); ul.appendChild(li);
    }
    $('.cart-total [data-total]', cart).textContent = `$${price}` + (lines.length > 1 ? ' + add-ons' : '');
    $('.cart [data-empty]').hidden = true;
    $('.cart [data-full]').hidden = false;
    for (const c of $$('[data-cart-count]')) c.textContent = '1';
    openSheet(cart);
  }
  // The small button by the product name adds the camera alone. Add-ons only go in from the buy area, where they are visible.
  for (const b of $$('[data-act="add"]')) b.addEventListener('click', () => addToCart(Boolean(b.closest('.buy-panel'))));
  for (const b of $$('[data-open="cart"]')) b.addEventListener('click', (e) => { e.preventDefault(); openSheet(cart); });
  for (const b of $$('[data-open="specs"]')) b.addEventListener('click', (e) => { e.preventDefault(); openSheet(specs); });
  for (const d of $$('dialog.sheet')) {
    // A click outside the sheet (on the dimmed page) closes it. Clicks on the sheet's own padding do not.
    d.addEventListener('click', (e) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    });
    for (const b of $$('.close', d)) b.addEventListener('click', () => d.close());
  }

  /* ---------- Header ---------- */
  const cameras = $('.cameras');
  if (cameras) {
    document.addEventListener('click', (e) => { if (cameras.open && !cameras.contains(e.target)) cameras.open = false; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && cameras.open) { cameras.open = false; $('summary', cameras).focus(); } });
  }
  const header = $('.site-header');
  // Hide on the way down, return on a solid band on the way up, transparent again at the very top.
  let lastY = window.scrollY;
  function headerOnScroll() {
    const y = window.scrollY;
    if (y < 8) header.classList.remove('is-hidden', 'is-solid');
    else if (header.classList.contains('is-open')) { /* menu is open: leave it alone */ }
    else if (y > lastY + 4) { header.classList.add('is-hidden'); if (cameras) cameras.open = false; }
    else if (y < lastY - 4) { header.classList.remove('is-hidden'); header.classList.add('is-solid'); }
    if (Math.abs(y - lastY) > 4 || y < 8) lastY = y;
  }
  window.addEventListener('scroll', headerOnScroll, { passive: true });
  // Keyboard users who tab into a hidden header get it back.
  header.addEventListener('focusin', () => { if (window.scrollY >= 8) header.classList.add('is-solid'); header.classList.remove('is-hidden'); });
  const toggle = $('.menu-toggle');
  function setMenu(open) {
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  }
  if (toggle) {
    toggle.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && header.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });
  }
})();
