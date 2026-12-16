/* Latent, Model 04 product page.
   Three parts:
   1. Cart, tech specs and header menu. Same behaviour as product.js, copied here because product.js also expects
      the live 3D frame and the chapters of 01 and 02, which this page does not have.
   2. Explore in 3D: the unedited master file in a frame, made only when asked for, with one "Pull apart" slider.
   3. The scroll sequence: a port of the approved preview. Pre-rendered frames play on a canvas; the finder, film and
      print are plain page elements moved by view(). */
(() => {
  'use strict';
  const body = document.body, root = document.documentElement;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const model = body.dataset.model;   // "04"

  /* ---------- 1. Add-ons, cart and sheets (from product.js) ---------- */
  const price = Number(body.dataset.price);
  const cart = $('#cart');
  const specs = $('#specs');

  for (const b of $$('[data-set="strap"]')) b.addEventListener('click', () => {
    for (const s of $$('button', b.closest('.swatches'))) s.setAttribute('aria-pressed', String(s === b));
    const out = $('[data-name-of="strap"]');
    if (out) out.textContent = b.dataset.name;
  });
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
    // The shared cart (js/cart.js), the same one as every other page and the checkout.
    const Cart = window.LatentCart;
    Cart.add({ sku: `model-${model}`, name: (model + ' ' + ({ '01': 'Half-frame', '02': 'Zone-focus compact', '03': 'Rangefinder', '04': 'Manual SLR' }[model] || '')).trim(), meta: '', img: `img/model-${model}.png` });
    if (withAddons) for (const input of $$('.addons input[type="checkbox"]:checked')) {
      const li = input.closest('li');
      const strap = $('.swatches button[aria-pressed="true"]', li);
      Cart.add({ sku: input.dataset.sku, name: $('.what strong', li).textContent, meta: strap ? strap.dataset.name : '' });
    }
    Cart.set('shop', `product/model-${model}.html`);
    openSheet(cart);
  }
  window.LatentCart.mountDrawer(cart, '../');
  window.LatentCart.mountCounts();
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

  /* ---------- Header (from product.js, with one change) ----------
     Inside the sequence the header stays in place and see-through. Below it, it behaves as on 01 and 02:
     hidden on the way down, back on a solid Paper band on the way up. freeFrom() is where "below" starts. */
  const header = $('.site-header');
  const cameras = $('.cameras');
  /* What the keyboard cannot reach. While Explore in 3D is open, nothing behind it. While a stop of the sequence is playing,
     nothing below the stage (the page is held there, and focus must not pull it away). */
  const behind = [header, $('main'), $('.site-footer')], belowStage = [$('.buy-04'), $('.site-footer')];
  let exploring = false, playingStop = false;
  function setInert() {
    for (const el of behind) el.inert = exploring;
    for (const el of belowStage) el.inert = exploring || playingStop;
  }
  if (cameras) {
    document.addEventListener('click', (e) => { if (cameras.open && !cameras.contains(e.target) && !e.target.closest('.menu-toggle')) cameras.open = false; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && cameras.open) { cameras.open = false; $('summary', cameras).focus(); } });
  }
  let freeFrom = () => 8, quietUntil = 0;   // quietUntil: the page script has just nudged the scroll itself, which is not the visitor scrolling up
  let lastY = window.scrollY;
  function headerOnScroll() {
    const y = window.scrollY;
    if (performance.now() < quietUntil) { lastY = y; return; }
    if (y < freeFrom()) header.classList.remove('is-hidden', 'is-solid');
    else if (header.classList.contains('is-open')) { /* menu is open: leave it alone */ }
    else if (y > lastY + 4) { header.classList.add('is-hidden'); if (cameras) cameras.open = false; }
    else if (y < lastY - 4) { header.classList.remove('is-hidden'); header.classList.add('is-solid'); }
    if (Math.abs(y - lastY) > 4 || y < freeFrom()) lastY = y;
  }
  window.addEventListener('scroll', headerOnScroll, { passive: true });
  // Keyboard users who tab into a hidden header get it back.
  header.addEventListener('focusin', () => { if (window.scrollY >= freeFrom()) header.classList.add('is-solid'); header.classList.remove('is-hidden'); });
  const toggle = $('.menu-toggle');
  function setMenu(open) {
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    if (cameras) cameras.open = open;   // on a phone the four cameras are listed as soon as the menu opens
  }
  if (toggle) {
    toggle.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && header.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });
  }

  /* ---------- 2. Explore in 3D ----------
     The frame is made on the first click and thrown away on close, so the page never carries the 3D model unless asked.
     The master file is not edited: as on 01 and 02, its own page furniture is hidden with a style added from here.
     The slider calls the master's own window.cam04.set({ explode: 0..1 }). */
  const MASTER = '../../Assets/09%20Source%20code/Latent%20cameras%20(master).html#' + model;
  const explore = $('.explore'), exploreOpen = $('.explore-open'), exploreStatus = $('.explore-status'), pull = $('#pull');
  let exFrame = null, exWait = null, cam3d = null;

  function connectExplore() {
    const frame = exFrame;
    let win, doc;
    try {
      win = frame.contentWindow; doc = frame.contentDocument;
      if (!doc || !doc.getElementById('cam-' + model)) throw new Error('camera page not reachable');
    } catch (err) {
      exploreStatus.textContent = 'The live camera could not load. Open this page through a web server, not as a file.';
      return;
    }
    const style = doc.createElement('style');
    style.textContent = 'html,body,.cam{background:transparent!important}.models,.caption,.hint,.rail,.loading{display:none!important}'
      + 'canvas{touch-action:none!important}';   // every touch turns or zooms the camera here
    doc.head.appendChild(style);
    win.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeExplore(); });
    let tries = 0;
    exWait = setInterval(() => {
      tries += 1;
      if (frame !== exFrame) { clearInterval(exWait); return; }
      if (win['cam' + model]) {
        clearInterval(exWait);
        cam3d = win['cam' + model];
        pull.disabled = false;
        exploreStatus.hidden = true;
        requestAnimationFrame(() => requestAnimationFrame(() => { frame.style.visibility = ''; }));
      } else if (tries > 200) {
        clearInterval(exWait);
        exploreStatus.textContent = 'The live camera is taking too long to load. Close this and try again.';
      }
    }, 100);
  }
  function openExplore() {
    if (exFrame) return;
    exFrame = document.createElement('iframe');
    exFrame.style.visibility = 'hidden';   // shown once the right camera is up
    exFrame.title = `Live 3D model of camera ${model}. Drag to turn.`;
    exFrame.addEventListener('load', connectExplore, { once: true });
    exFrame.src = MASTER;
    $('.explore-view').appendChild(exFrame);
    pull.value = 0; pull.disabled = true;
    exploreStatus.hidden = false; exploreStatus.textContent = 'Loading the camera';
    explore.hidden = false;
    root.classList.add('explore-on');
    exploring = true; setInert();
    $('.explore-close').focus();
  }
  function closeExplore() {
    if (!exFrame) return;
    clearInterval(exWait);
    exFrame.remove(); exFrame = null; cam3d = null;
    explore.hidden = true;
    root.classList.remove('explore-on');
    exploring = false; setInert();   // before the focus call: a button inside an inert part cannot take focus
    exploreOpen.focus();
  }
  exploreOpen.addEventListener('click', openExplore);
  $('.explore-close').addEventListener('click', closeExplore);
  pull.addEventListener('input', () => { if (cam3d) cam3d.set({ explode: Number(pull.value) }); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && exFrame) closeExplore(); });

  /* ---------- 3. The scroll sequence (port of the approved preview) ---------- */
  const seq = $('.seq'), stage = $('.seq-stage');
  const cv = $('canvas', stage), ctx = cv.getContext('2d'), finder = $('.finder', stage), film = $('.film', stage), turn = $('.turn', stage),
    strip = $('.fstrip', stage), fr = $('.fr', stage), neg = $('.neg', stage), photo = $('.pic', stage), grain = $('.fr .grain', stage), edge = $('.fr .edge', stage),
    dark = $('.dark', stage), cam = $('.cam', stage), fview = $('.fview', stage), paper = $('.paper', stage), raw = $('.raw', stage), sheen = $('.sheen', stage),
    pshA = $('.psh.a', stage), pshB = $('.psh.b', stage), veil = $('.veil', stage), lineMid = $('.line-mid', stage), breakdown = $('.breakdown', stage), lineEnd = $('.line-end', stage), status = $('.seq-status'), statusPct = $('[data-loaded]', status);
  const DIR = '../img/model-04/';
  const SET = innerHeight > innerWidth ? 'm' : 'd';   // phone frames (portrait) or desktop frames
  // R the camera turns to its other front corner, E it comes apart, T the room goes dark as the view swings in on the lens,
  // A B C the picture goes in through the lens, off the mirror, up through the prism and out the eyepiece
  const SEQ = { R: 25, E: 80, T: 40, A: 72, B: 40, C: 66 }, F = {};
  const BONE = '#ECEAE5', BLACK = '#080808';   // the frames' own backdrops
  const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2, out = t => 1 - Math.pow(1 - t, 1.7), lin = t => t;
  const sm = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t*t*(3 - 2*t); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let run = 0, shown = null, grow = 1;
  let vw = 0, vh = 0, top = 0;   // the stage's size, and where the sequence starts on the page

  function size() {
    vh = innerHeight; seq.style.setProperty('--seq-h', vh + 'px'); vw = stage.clientWidth;
    top = Math.round(seq.getBoundingClientRect().top + scrollY);
    const r = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(vw * r); cv.height = Math.round(vh * r);
    if (shown) draw(shown); layout();
  }
  function put(img, a) { const s = SET === 'm' ? Math.min(cv.width / img.naturalWidth, cv.height / img.naturalHeight) : Math.max(cv.width / img.naturalWidth, cv.height / img.naturalHeight), w = img.naturalWidth * s, h = img.naturalHeight * s; ctx.globalAlpha = a; ctx.drawImage(img, (cv.width - w) / 2, (cv.height - h) / 2, w, h); ctx.globalAlpha = 1; }
  function draw(img, over, a) { if (!img || !img.complete || !img.naturalWidth) return; shown = img; ctx.fillStyle = img.bg; ctx.fillRect(0, 0, cv.width, cv.height); put(img, 1); if (over && over.complete && over.naturalWidth) put(over, a); }

  // The first frame is also a small file of its own, so the landing shows the camera before the frame list has arrived.
  const poster = new Image(); poster.bg = BONE;
  poster.onload = () => { if (!shown) draw(poster); };
  poster.src = DIR + 'still-' + SET + '-0.webp';
  // The camera beside the print at the last stop is the cart section's own picture, so it can glide into its place there.
  const buyImg = $('.buy-04 .buy-shot img'), fly = new Image();
  cam.src = fly.src = buyImg.src; fly.className = 'cam-fly'; fly.alt = ''; body.append(fly);
  let CAM = { x: 0, y: 0, w: 0, h: 0 };

  function layout() {
    let fw = Math.min(vw * .9, vh * .66 * 1.5), fh = fw / 1.5; grow = Math.min(vw * .94 / fw, vh * .9 / fh);
    const fl = (vw - fw) / 2, ft = (vh - fh) / 2, rb = fh * 5.5 / 24;
    Object.assign(fr.style, { left: fl + 'px', top: ft + 'px', width: fw + 'px', height: fh + 'px' });
    for (const el of [strip, raw]) Object.assign(el.style, { top: (ft - rb) + 'px', height: (fh + 2 * rb) + 'px' });
    { const W = Math.min(vw * .94, vh * .9 * 1.5), Hh = W / 1.5; Object.assign(fview.style, { left: (vw - W) / 2 + 'px', top: (vh - Hh) / 2 + 'px', width: W + 'px', height: Hh + 'px' }); }
    // where the print comes to rest beside the camera
    const tall = vh > vw, tw = tall ? vw * .72 : vw * .37, cx = tall ? vw * .5 : vw * .75, b = fw * .034;
    // the print and the line under it are one group, centred on the camera's height (on a phone: under the camera)
    const ph = (fh + 2 * b) * tw / fw, lh = parseFloat(getComputedStyle(lineEnd).fontSize) * 1.05, gap = tall ? 40 : 64;
    const cy = (tall ? vh * .68 : vh * .5) - (gap + lh) / 2;
    PR = { x: cx - vw / 2, y: cy - vh / 2, s: tw / fw, b };
    // right-aligned to the print's right edge (the print is tilted 3.5 degrees, so its lower right corner sits a little further out)
    { const pw = (fw + 2 * b) * tw / fw, edge = cx + pw / 2 + ph / 2 * .061; Object.assign(lineEnd.style, { left: (edge - pw) + 'px', width: pw + 'px', top: (cy + ph / 2 + gap) + 'px' }); }
    const box = { left: (fl - b) + 'px', top: (ft - b) + 'px', width: (fw + 2 * b) + 'px', height: (fh + 2 * b) + 'px' };
    for (const el of [paper, sheen, pshA, pshB]) Object.assign(el.style, box);
    pshA.style.filter = `blur(${b * .16}px)`; pshB.style.filter = `blur(${b * 1.3}px)`;
    // the camera sits where it did in the full-screen still (a 1440 x 900 or 720 x 1280 picture filling its box); the cart picture is an 840 x 560 cut of it
    if (tall) { const bw = vw, bh = vh * .46, k = Math.max(bw / 720, bh / 1280), q = 517 * k / 755; CAM = { x: (bw - 720 * k) / 2 + 60 * k - 42.5 * q, y: vh * .03 + (bh - 1280 * k) / 2 + 481 * k - 14 * q, w: 840 * q, h: 560 * q }; }
    else { const bw = vw * .56, k = Math.max(bw / 1440, vh / 900); CAM = { x: (bw - 1440 * k) / 2 + 229.5 * k, y: (vh - 900 * k) / 2 + 205 * k, w: 840 * k, h: 560 * k }; }
    Object.assign(cam.style, { left: CAM.x + 'px', top: CAM.y + 'px', width: CAM.w + 'px', height: CAM.h + 'px' });
    // how much bigger the picture is in the last eyepiece frame than in the finder at rest
    const fm = F.C && F.C[65], fwD = fm && fm.naturalWidth ? fm.naturalWidth * (SET === 'm' ? Math.min(vw / fm.naturalWidth, vh / fm.naturalHeight) : Math.max(vw / fm.naturalWidth, vh / fm.naturalHeight)) : vw;
    S0 = Math.max(1, fwD * (SET === 'm' ? 3.017 : 1.552) / Math.max(fview.clientWidth, fview.clientHeight * 1.5));
  }
  // everything that is not a frame: the finder view, the blackout, the film
  const base = { finder: 0, fz: 1, dark: 0, film: 0, emerge: 0, dev: 0, print: 0 };
  const V = { ...base };
  let PR = { x: 0, y: 0, s: 1, b: 0 }, S0 = 1.6;

  if (reduce) {
    // Reduced motion: nothing is pinned and nothing plays. The landing shows the first frame; the stops follow as stills (see .stills).
    size(); addEventListener('resize', size);
    return;
  }

  // frames: one JSON list of base64 webp pictures, in SEQ order
  let loaded = 0; const total = Object.values(SEQ).reduce((a, b) => a + b, 0);
  const LOAD_LIMIT = 45000;   // ms to wait for the frames before settling on the stills
  const giveUp = new AbortController();
  // The percent is the share of the frame file that has arrived. If the server does not say how big the file is, it is the share of frames decoded.
  let sized = false;
  const pct = f => { statusPct.textContent = `${Math.min(99, Math.round(f * 100))}%`; };
  pct(0);
  async function frameList(r) {
    if (!r.ok) throw new Error('frames not found');
    const size = Number(r.headers.get('content-length'));
    if (!r.body || !size) return r.json();
    sized = true;
    const reader = r.body.getReader(), text = new TextDecoder(); let got = 0, json = '';
    for (;;) { const { done, value } = await reader.read(); if (done) break; got += value.length; json += text.decode(value, { stream: true }); pct(got / size); }
    return JSON.parse(json + text.decode());
  }
  const ready = fetch(DIR + SET + '.json', { signal: giveUp.signal }).then(frameList).then(list => { let n = 0; return Promise.all(Object.entries(SEQ).flatMap(([k, c]) => { F[k] = []; return Array.from({ length: c }, (_, i) => new Promise((res, rej) => {
    const bin = atob(list[n]); list[n++] = null; const u8 = new Uint8Array(bin.length); for (let q = 0; q < bin.length; q++) u8[q] = bin.charCodeAt(q);
    const im = new Image(); im.bg = k === 'R' || k === 'E' ? BONE : k === 'T' ? `rgb(${[236, 234, 229].map(v => Math.round(v + (8 - v) * ((i + 1) / 40))).join(',')})` : BLACK; F[k][i] = im; im.onload = () => { loaded++; if (!sized) pct(loaded / total); res(); };
    im.onerror = () => rej(new Error('a frame could not be read'));   // a broken frame is not a loaded one: the stills are used instead
    im.src = URL.createObjectURL(new Blob([u8], { type: 'image/webp' })); })); })); });

  function play(list, fps, id, map) { return new Promise(res => { const t0 = performance.now(), n = list.length - 1, dur = list.length / fps * 1000;
    // neighbouring frames are blended, so a 12 to 24 a second render plays as smooth motion at the screen's own rate
    const step = now => { if (id !== run) return res(); const tt = Math.min(1, (now - t0) / dur), f = (map ? map(tt) : tt) * n, i = Math.min(n, Math.floor(f)); draw(list[i], i < n ? list[i + 1] : null, f - i); tt < 1 ? requestAnimationFrame(step) : (draw(list[n]), res()); }; requestAnimationFrame(step); }); }
  function tween(ms, fn, id, curve) { return new Promise(res => { const t0 = performance.now(); const step = now => { if (id !== run) return res(); const t = Math.min(1, (now - t0) / ms); fn((curve || ease)(t)); t < 1 ? requestAnimationFrame(step) : res(); }; requestAnimationFrame(step); }); }

  function view() {
    finder.style.opacity = V.finder; dark.style.opacity = V.dark; film.style.opacity = V.film;
    fview.style.transform = V.fz < 1 ? `scale(${(1 + (S0 - 1) * (1 - V.fz)).toFixed(4)})` : 'none';   // the push through the eyepiece carries on into the finder
    // three separate things: the film as it leaves the camera (blank: the picture is there but can't be seen), the developed negative, the paper print
    turn.style.filter = V.emerge < .999 ? `brightness(${(.5 + .5 * V.emerge).toFixed(3)})` : 'none';
    raw.style.opacity = (1 - sm(0, .8, V.emerge)) * (1 - sm(0, .5, V.dev)); neg.style.opacity = sm(.15, 1, V.emerge); photo.style.opacity = V.dev;
    strip.style.opacity = 1 - sm(0, .6, V.dev);
    grain.style.opacity = V.emerge * (.36 - .3 * V.dev) * (1 - V.print); edge.style.opacity = 1 - sm(0, .5, V.dev);
    // the print: the picture pulls back, gets its paper border and lies beside the camera on Bone
    const p = V.print, pb = sm(0, .55, p), c = v => Math.round(11 + (v - 11) * pb);
    film.style.backgroundColor = `rgb(${c(236)},${c(234)},${c(229)})`;
    cam.style.opacity = sm(.55, 1, p);
    fr.style.transform = `translate(${PR.x * p}px,${PR.y * p}px) rotate(${-3.5 * p}deg) scale(${1 + (PR.s - 1) * p})`;
    const tf = fr.style.transform, on = sm(0, .3, p); paper.style.transform = sheen.style.transform = tf; paper.style.opacity = sm(.05, .6, V.dev);
    // the sheet sits a little off the table at one corner: a tight contact shadow and a soft one that slips out further at the lower right
    pshA.style.transform = `translate(${PR.x * p + PR.b * .05}px,${PR.y * p + PR.b * .09}px) rotate(${-3.5 * p}deg) scale(${1 + (PR.s - 1) * p})`; pshA.style.opacity = .5 * on;
    pshB.style.transform = `translate(${PR.x * p + PR.b * .5 * PR.s}px,${PR.y * p + PR.b * .8 * PR.s}px) rotate(${-3.5 * p + 1.1 * p}deg) scale(${(1 + (PR.s - 1) * p) * .985})`; pshB.style.opacity = .34 * on;
    sheen.style.opacity = sm(.2, .6, p); sheen.style.setProperty('--sw', (sm(.35, 1, p) * 420) + '%');
  }
  // The header's words are Ink on the light scenes and Paper on the dark ones.
  const tone = t => { if (body.dataset.tone !== t) body.dataset.tone = t; };

  /* Scroll moves it. The page really scrolls and nothing is ever held: where you are in the tall container is where you are
     in the story, and the picture follows your scrolling with a little smoothing. In screens of scrolling:
       0 to 1     a part turn
       1 to 3     the slow pull-apart
       3 to 4     a rest on the open camera, with a line of copy
       4 to 7.5   the room goes dark and the view follows the picture in through the lens, off the mirror, up through the prism, out the eyepiece
       7.5 to 10  the press, inside the viewfinder: black, blank film, the negative, the print, then back out to the print beside the camera
       10 to 11   a rest on the print beside the camera
       11 to 12   the stage scrolls away and the camera glides to its place in the cart section */
  const SPAN = 11;   // the last screen before the stage scrolls away is a rest on the print beside the camera
  const PATH = [['T', 20], ['A', 24], ['B', 24], ['C', 24]], PUSH = 1.7;   // frames a second each run was made for; seconds of the push into the finder
  const PATH_SECS = PATH.reduce((a, [k, fps]) => a + SEQ[k] / fps, 0) + PUSH;
  const clamp = v => Math.min(1, Math.max(0, v));
  function frameAt(list, t) { const n = list.length - 1, f = clamp(t) * n, k = Math.min(n, Math.floor(f)); draw(list[k], k < n ? list[k + 1] : null, f - k); }
  function render(q) {
    Object.assign(V, base); let darkTone = false;
    if (q < 1) frameAt(F.R, q);
    else if (q < 3) frameAt(F.E, (q - 1) / 2);
    else if (q < 4) draw(F.E[79]);
    else if (q < 7.5) {
      let t = (q - 4) / 3.5 * PATH_SECS, done = false; darkTone = t > 1;
      for (const [k, fps] of PATH) { const d = SEQ[k] / fps; if (t < d) { frameAt(F[k], t / d); done = true; break; } t -= d; }
      if (!done) { draw(F.C[65]); const u = 1 - Math.pow(1 - clamp(t / PUSH), 2.4); V.fz = u; V.finder = sm(0, .22, u); }
    } else {
      draw(F.C[65]); const u = clamp((q - 7.5) / 2.5);
      if (u < .02) { V.finder = 1; V.dark = u / .02; }
      else { V.film = 1; V.dark = 1 - sm(.02, .1, u); }
      V.emerge = clamp((u - .14) / .26); V.dev = clamp((u - .46) / .3);
      V.print = 1 - Math.pow(1 - clamp((u - .64) / .36), 2);
      darkTone = V.print <= .3;
    }
    view(); tone(darkTone ? 'dark' : 'light'); body.classList.toggle('seq-moved', q > .03);
    { const o = sm(2.75, 3.05, q) * (1 - sm(3.8, 4.05, q)); lineMid.style.opacity = o; breakdown.style.visibility = o > .5 ? 'visible' : 'hidden'; } lineEnd.style.opacity = sm(.8, 1, V.print);
  }

  /* mode: 'loading' until the frames are in, then 'live', or 'stills' if they failed or took too long. The page scrolls freely in all three. */
  let mode = 'loading', q = 0, drawn = -1, lastT = 0;
  const want = () => Math.min(SPAN, Math.max(0, (scrollY - top) / vh));
  // The camera's last screen: it leaves its place beside the print and travels to its place in the cart section, exactly with the scroll.
  const HOLD_END = .98;   // the last screen of the story is a rest on the finished print, so the glide may start from anywhere in it
  function glideAt() {
    const u = (scrollY - (top + SPAN * vh)) / vh, on = u > 0 && u < 1 && q >= SPAN - HOLD_END;
    fly.style.display = on ? 'block' : 'none';
    cam.style.visibility = u > 0 && q >= SPAN - HOLD_END ? 'hidden' : ''; buyImg.style.visibility = u < 1 && q >= SPAN - HOLD_END ? 'hidden' : '';
    if (!on) return;
    const br = buyImg.getBoundingClientRect(), by = br.top - (1 - u) * vh, e = u * u * (3 - 2 * u);   // by: where the cart picture will be when the cart section has arrived
    const x = CAM.x + (br.left - CAM.x) * e, y = CAM.y + (by - CAM.y) * e, w = CAM.w + (br.width - CAM.w) * e;
    fly.style.transform = `translate(${x}px,${y}px) scale(${w / 840})`;
  }
  function tick(now) {
    requestAnimationFrame(tick);
    if (mode !== 'live') return;
    const dt = Math.min(.1, (now - lastT) / 1000 || 0); lastT = now;
    // The story has a top speed, so a hard scroll cannot race through it; and the page may only run a little ahead of the story.
    govern();
    const w = want(); q += Math.min((q >= 3.9 && q < 7.5 ? PATH_RATE : RATE) * dt, Math.max(-BACK * dt, (w - q) * (1 - Math.exp(-dt / .14)))); if (Math.abs(w - q) < .0005) q = w;
    if (q !== drawn) { drawn = q; render(q); }
    glideAt();
  }
  const RATE = .85, PATH_RATE = .45, BACK = 2.5, LEAD = .6;   // screens of story a second at most, forwards and backwards; screens the page may be ahead of (or behind) the story
  let prevY = scrollY, freeUntil = 0;
  addEventListener('keydown', e => { if (e.key === 'Home' || e.key === 'End') freeUntil = performance.now() + 1500; });
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('a[href^="#"]')) freeUntil = performance.now() + 1500; });
  function govern() {
    const y = scrollY;
    if (Math.abs(y - prevY) > vh * 2.5 || performance.now() < freeUntil) q = want();   // a jump (the Home or End key, a link): go straight there, nothing is held
    else {
      const hi = top + (q + LEAD) * vh, lo = top + (q - LEAD) * vh;
      if (q + LEAD < SPAN && y > hi) { quietUntil = performance.now() + 200; scrollTo(0, hi); }
      else if (q - LEAD > 0 && y < lo && y <= top + SPAN * vh) { quietUntil = performance.now() + 200; scrollTo(0, lo); }
    }
    prevY = scrollY;
  }
  addEventListener('scroll', () => { if (mode === 'live') { govern(); glideAt(); } }, { passive: true });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  addEventListener('resize', () => { size(); if (mode === 'live') { drawn = -1; } });
  size(); view();
  const PRESS_SRC = i => `../img/model-04/press-${SET}-${i}.webp`, PRESS_AT = SET === 'm' ? [163, 543, 65, 46] : [428, 311, 85, 71];   // the patch's place in the frame
  const fit = () => { const W = SET === 'm' ? 720 : 1440, H = SET === 'm' ? 1280 : 900, s = SET === 'm' ? Math.min(cv.width / W, cv.height / H) : Math.max(cv.width / W, cv.height / H); return { s, x: (cv.width - W * s) / 2, y: (cv.height - H * s) / 2 }; };
  const tapMap = () => { const f = fit(), k = vw / cv.width; return { x: f.x * k, y: f.y * k, s: f.s * k }; };
  function pressDraw(k) { if (!shown) return; draw(shown); const im = PRESS[k - 1]; if (k && im.complete && im.naturalWidth) { const f = fit(); ctx.drawImage(im, f.x + PRESS_AT[0] * f.s, f.y + PRESS_AT[1] * f.s, im.naturalWidth * f.s, im.naturalHeight * f.s); } }
  /* Press the capture button: on the landing, a tap on the camera's own button pushes it down and lets it spring back.
     The pressed button is three small pictures rendered at the landing's angle, drawn over the frame. */
  const tap = document.createElement('button'); tap.type = 'button'; tap.className = 'shutter-tap'; tap.setAttribute('aria-label', 'Press the shutter button'); stage.append(tap);
  const PRESS = [1, 2, 3].map(i => { const im = new Image(); im.src = PRESS_SRC(i); return im; });
  let pressing = 0;
  function placeTap() {
    const m = tapMap(), w = Math.max(48, PRESS_AT[2] * m.s), h = Math.max(48, PRESS_AT[3] * m.s), cx = m.x + (PRESS_AT[0] + PRESS_AT[2] / 2) * m.s, cy = m.y + (PRESS_AT[1] + PRESS_AT[3] / 2) * m.s;
    Object.assign(tap.style, { width: w + 'px', height: h + 'px', transform: `translate(${cx - w / 2}px,${cy - h / 2}px)` });
  }
  tap.addEventListener('click', () => {
    if (pressing || q > .03 || mode === 'stills') return;
    const steps = [1, 2, 3, 3, 3, 2, 1, 0]; let i = 0; pressing = 1;
    (function step() { if (q > .03 || i >= steps.length) { pressing = 0; if (q <= .03) pressDraw(0); return; } pressDraw(steps[i++]); setTimeout(step, 38); })();
  });
  addEventListener('resize', () => requestAnimationFrame(placeTap)); addEventListener('load', placeTap); requestAnimationFrame(placeTap);
  // The stills, for the rest of this visit: the frames failed or took too long.
  function useStills() {
    if (mode !== 'loading') return;
    mode = 'stills'; clearTimeout(limit); giveUp.abort();
    // The sequence's container shrinks to one screen and the stills appear, so keep the buy section where it is if it is on screen.
    const buy = $('.buy-04'), was = buy.getBoundingClientRect().top;
    root.classList.add('stills-on'); freeFrom = () => 8;
    if (was < vh) scrollBy(0, buy.getBoundingClientRect().top - was);
    headerOnScroll();
  }
  const limit = setTimeout(useStills, LOAD_LIMIT);
  ready.then(() => {
    if (mode !== 'loading') return;
    mode = 'live'; clearTimeout(limit);
    layout(); status.classList.add('off'); q = want();   // wherever the visitor has scrolled to while the frames came in, the story is already there
    requestAnimationFrame(tick);
  }, useStills);
})();
