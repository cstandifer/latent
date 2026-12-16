/* Latent, Model 03 product page.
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
  const model = body.dataset.model;   // "03"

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
  const behind = [header, $('main'), $('.site-footer')], belowStage = [$('.buy-03'), $('.site-footer')];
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
     The slider calls the master's own window.cam03.set({ explode: 0..1 }). */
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

  /* ---------- 3. The scroll sequence ----------
     Scroll moves it. The page really scrolls and nothing is ever held: where you are in the tall container is where you are
     in the story, and the picture follows your scrolling with a little smoothing. In screens of scrolling:
       0 to 1.5    the camera turns its back
       1.5 to 3    in through the eyepiece
       3 to 4      the double image in the rangefinder patch slides together: in focus
       4 to 6.5    the press: the leaf shutter closes and opens on blank film, then the negative, the print, and back out to the print beside the camera
       6.5 to 7.5  a rest on the print beside the camera
       7.5 to 8.5  the stage scrolls away and the camera glides to its place in the cart section */
  const seq = $('.seq'), stage = $('.seq-stage');
  const back = $('.back', stage), cv = $('canvas', back), ctx = cv.getContext('2d'), peek = $('.peek', back), peekshade = $('.peekshade', back), dim = $('.dim', stage),
    rf = $('.rf', stage), rview = $('.rview', stage), main = $('.main', stage), ghost = $('.ghost', stage), ghostclip = $('.ghostclip', stage), lines = $('.lines', stage), svgB = $('.blades', stage),
    film = $('.film', stage), turn = $('.turn', stage), strip = $('.fstrip', stage), fr = $('.fr', stage), neg = $('.neg', stage), photo = $('.pic', stage), grain = $('.fr .grain', stage), edge = $('.fr .edge', stage),
    cam = $('.cam', stage), paper = $('.paper', stage), raw = $('.raw', stage), sheen = $('.sheen', stage), pshA = $('.psh.a', stage), pshB = $('.psh.b', stage),
    lineEnd = $('.line-end', stage), status = $('.seq-status'), statusPct = $('[data-loaded]', status);
  const DIR = '../img/model-03/', N = 48, F = [];   // the turn: 48 pictures, front corner to straight-on back
  const EYE = [0.292, 0.262];                        // where the eyepiece sits in the last picture
  const TURN = 1.5, ZOOM = 1.5, FOCUS = 1, FILM = 2.5, HOLD = 1, SPAN = TURN + ZOOM + FOCUS + FILM + HOLD;   // HOLD: a rest on the print beside the camera
  const sm = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t*t*(3 - 2*t); };
  const clamp = v => Math.min(1, Math.max(0, v));
  // how far out of focus the patch is (1 = fully, 0 = sharp, negative = just past it) for a focus progress 0..1
  const HUNT = [[0, 1], [.62, -.13], [1, 0]];
  const hunt = t => { for (let i = 1; i < HUNT.length; i++) if (t <= HUNT[i][0]) { const [a, va] = HUNT[i - 1], [b, vb] = HUNT[i], u = (t - a) / (b - a), e = i === 1 ? 1 - Math.pow(1 - u, 2.2) : u * u * (3 - 2 * u); return va + (vb - va) * e; } return 0; };

  // five shutter blades
  const NS = 'http://www.w3.org/2000/svg', blades = [];
  for (let k = 0; k < 5; k++) { const p = document.createElementNS(NS, 'path'); p.setAttribute('fill', `url(#bl${k % 2})`); p.setAttribute('stroke', 'rgba(150,150,142,.35)'); p.setAttribute('stroke-width', '.5'); svgB.appendChild(p); blades.push(p); }
  svgB.insertAdjacentHTML('afterbegin', '<defs><linearGradient id="bl0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2a28"/><stop offset=".5" stop-color="#121211"/><stop offset="1" stop-color="#1e1e1c"/></linearGradient><linearGradient id="bl1" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232321"/><stop offset=".6" stop-color="#0d0d0c"/><stop offset="1" stop-color="#191918"/></linearGradient></defs>');
  function drawBlades(shut) {            // shut 0 = open (out of sight), 1 = closed
    svgB.style.display = shut <= 0.001 ? 'none' : 'block';
    if (shut <= 0.001) return;
    const r = 190 * (1 - shut), rot = .3 + shut * .35, R = 400;
    for (let k = 0; k < 5; k++) {
      const a0 = rot + k * 2 * Math.PI / 5, a1 = a0 + 2 * Math.PI / 5, am = (a0 + a1) / 2, c = Math.cos, s = Math.sin;
      const bx = (r * 0.86) * c(am), by = (r * 0.86) * s(am);   // a slightly curved leading edge, like a real leaf blade
      blades[k].setAttribute('d', `M${r*c(a0)},${r*s(a0)} Q${bx},${by} ${r*c(a1)},${r*s(a1)} L${R*c(a1)},${R*s(a1)} L${R*c(a0-.5)},${R*s(a0-.5)} Z`);
    }
  }

  let vw = 0, vh = 0, top = 0, shown = false;
  function draw(a, b, t) { if (!a || !a.complete || !a.naturalWidth) return; shown = true; ctx.globalAlpha = 1; ctx.drawImage(a, 0, 0, 1440, 900); if (b && b.complete && b.naturalWidth && t > 0) { ctx.globalAlpha = t; ctx.drawImage(b, 0, 0, 1440, 900); ctx.globalAlpha = 1; } }
  function frameAt(t) { const n = N - 1, f = clamp(t) * n, k = Math.min(n, Math.floor(f)); draw(F[k], k < n ? F[k + 1] : null, f - k); }
  // The camera picture: fitted to the screen at the landing, and by the end of the turn as big as the approved finder sequence had it.
  function placeBack(tt, z) {
    const tall = vh > vw, bw1 = Math.max(vw, Math.min(vh * 1.5, vw * 2.2)), bw0 = tall ? vw * 1.22 : bw1 * .76, bw = bw0 + (bw1 - bw0) * tt, bh = bw / 1.6;
    const sx = .5 + ((bw1 > vw * 1.2 ? .36 : .5) - .5) * tt;
    back.style.width = bw + 'px';
    const k = 1 + Math.pow(z, 2.2) * 22, ex = EYE[0] * bw, ey = EYE[1] * bh;
    // the eyepiece travels to the middle of the screen as we go in
    const cx = bw * sx + (ex - bw * sx) * sm(0, .7, z), cy = bh / 2 + (ey - bh / 2) * sm(0, .7, z);
    back.style.transform = `translate(${-cx * k}px,${-cy * k}px) scale(${k})`;
    peek.style.opacity = peekshade.style.opacity = sm(.96, 1, tt);
    dim.style.opacity = sm(.3, .62, z); rf.style.opacity = sm(.62, 1, z);
  }
  function size() {
    vh = innerHeight; seq.style.setProperty('--seq-h', vh + 'px'); vw = stage.clientWidth;
    top = Math.round(seq.getBoundingClientRect().top + scrollY);
    layout();
  }

  // The first picture comes in by itself, so the landing shows the camera before the rest have arrived.
  for (let i = 0; i < N; i++) F[i] = new Image();
  // The camera beside the print at the end is the cart section's own picture, so it can glide into its place there.
  const buyImg = $('.buy-03 .buy-shot img'), fly = new Image();
  cam.src = fly.src = buyImg.src; fly.className = 'cam-fly'; fly.alt = ''; body.append(fly);
  let CAM = { x: 0, y: 0, w: 0, h: 0 }, PR = { x: 0, y: 0, s: 1, b: 0 };

  function layout() {
    const u = Math.min(vw, vh) / 100, tall = vh > vw * 1.1;
    // a finder window is wider than tall, also on an upright phone
    const vin = tall ? (vh - vw * .8) / 2 : 3.2 * u; rview.style.top = rview.style.bottom = vin + 'px';
    const VW = rview.clientWidth, VH = rview.clientHeight;
    if (VW && VH) {
      // the bright frame lines mark an exact 3:2 picture inside the finder: light projected into it, so it glows and adds to the scene
      let H = VH - (tall ? 12 : 17) * u, W = H * 1.5; if (W > VW - 15 * u) { W = VW - 15 * u; H = W / 1.5; }
      Object.assign(lines.style, { left: (VW - W) / 2 + 'px', top: (VH - H) / 2 + 'px', width: W + 'px', height: H + 'px' });
      ghostclip.style.setProperty('--a', (W * .075) + 'px'); ghostclip.style.setProperty('--b', (W * .048) + 'px'); ghostclip.style.setProperty('--f', (W * .009) + 'px');
      const r = 1.8 * u, ax = W * .36, ay = H * .34, sw = Math.max(1, .15 * u);
      const corner = (x, y, dx, dy) => `M${x + dx * ax},${y} L${x + dx * r},${y} Q${x},${y} ${x},${y + dy * r} L${x},${y + dy * ay}`;
      const d = corner(0, 0, 1, 1) + corner(W, 0, -1, 1) + corner(0, H, 1, -1) + corner(W, H, -1, -1);
      const mx = W * .045, my = H * .05, m = `M${mx},${my + H * .055} L${mx},${my} L${mx + W * .06},${my}`;   // close-focus mark
      const p = (dd, w) => `<path d="${dd}" fill="none" stroke="rgb(255,243,200)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
      $('.glow', lines).innerHTML = p(d, sw * 3); $('.core', lines).innerHTML = p(d, sw); $('.mark', lines).innerHTML = p(m, sw);
    }
    // the film frame, and where the print comes to rest beside the camera
    const fw = Math.min(vw * .9, vh * .66 * 1.5), fh = fw / 1.5, fl = (vw - fw) / 2, ft = (vh - fh) / 2, rb = fh * 5.5 / 24;
    Object.assign(fr.style, { left: fl + 'px', top: ft + 'px', width: fw + 'px', height: fh + 'px' });
    for (const el of [strip, raw]) Object.assign(el.style, { top: (ft - rb) + 'px', height: (fh + 2 * rb) + 'px' });
    const up = vh > vw, tw = up ? vw * .72 : vw * .37, cx = up ? vw * .5 : vw * .75, b = fw * .034;
    // the print and the line under it are one group, centred on the camera's height (on a phone: under the camera)
    const ph = (fh + 2 * b) * tw / fw, lh = parseFloat(getComputedStyle(lineEnd).fontSize) * 1.05, gap = up ? 40 : 64;
    const cy = (up ? vh * .68 : vh * .5) - (gap + lh) / 2;
    PR = { x: cx - vw / 2, y: cy - vh / 2, s: tw / fw, b };
    // right-aligned to the print's right edge (the print is tilted 3.5 degrees, so its lower right corner sits a little further out)
    { const pw = (fw + 2 * b) * tw / fw, edge = cx + pw / 2 + ph / 2 * .061; Object.assign(lineEnd.style, { left: (edge - pw) + 'px', width: pw + 'px', top: (cy + ph / 2 + gap) + 'px' }); }
    const box = { left: (fl - b) + 'px', top: (ft - b) + 'px', width: (fw + 2 * b) + 'px', height: (fh + 2 * b) + 'px' };
    for (const el of [paper, sheen, pshA, pshB]) Object.assign(el.style, box);
    pshA.style.filter = `blur(${b * .16}px)`; pshB.style.filter = `blur(${b * 1.3}px)`;
    const cw = up ? vw * .9 : Math.min(vw * .46, vh * .8 * 1.5), ccx = up ? vw * .5 : vw * .28, ccy = up ? vh * .27 : vh * .5;
    CAM = { x: ccx - cw / 2, y: ccy - cw / 3, w: cw, h: cw / 1.5 };
    Object.assign(cam.style, { left: CAM.x + 'px', top: CAM.y + 'px', width: CAM.w + 'px', height: CAM.h + 'px' });
  }
  // everything on the film: three separate things. The film as it leaves the camera (blank: the picture is there but can't be seen), the developed negative, the paper print.
  const base = { film: 0, emerge: 0, dev: 0, print: 0 }, V = { ...base };
  function view() {
    film.style.opacity = V.film;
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
    pshA.style.transform = `translate(${PR.x * p + PR.b * .05}px,${PR.y * p + PR.b * .09}px) rotate(${-3.5 * p}deg) scale(${1 + (PR.s - 1) * p})`; pshA.style.opacity = .5 * on;
    pshB.style.transform = `translate(${PR.x * p + PR.b * .5 * PR.s}px,${PR.y * p + PR.b * .8 * PR.s}px) rotate(${-3.5 * p + 1.1 * p}deg) scale(${(1 + (PR.s - 1) * p) * .985})`; pshB.style.opacity = .34 * on;
    sheen.style.opacity = sm(.2, .6, p); sheen.style.setProperty('--sw', (sm(.35, 1, p) * 420) + '%');
    lineEnd.style.opacity = sm(.8, 1, p);
  }
  // The header's words are Ink on the light scenes and Paper on the dark ones.
  const tone = t => { if (body.dataset.tone !== t) body.dataset.tone = t; };

  function render(q) {
    Object.assign(V, base);
    const tt = clamp(q / TURN), z = clamp((q - TURN) / ZOOM), f = clamp((q - TURN - ZOOM) / FOCUS);
    if (q < TURN) frameAt(tt); else draw(F[N - 1]);
    placeBack(tt, z);
    // the eye settles on the eyepiece (a moment of softness), then only the double image in the patch moves
    const soft = Math.max(0, 1 - f / .28);
    main.style.filter = soft > .004 ? `blur(${(soft * 0.9).toFixed(2)}vmin)` : 'none';
    ghost.style.transform = `translateX(${(hunt(f) * 7).toFixed(2)}vmin)`;
    let shut = 0;
    if (q >= TURN + ZOOM + FOCUS) {
      const u = clamp((q - (TURN + ZOOM + FOCUS)) / FILM);
      // the swap between the finder and the film happens behind the closed blades
      shut = u < .02 ? u / .02 : 1 - sm(.02, .07, u);
      if (u >= .02) V.film = 1;
      V.emerge = clamp((u - .14) / .26); V.dev = clamp((u - .46) / .3);
      V.print = 1 - Math.pow(1 - clamp((u - .64) / .36), 2);
    }
    drawBlades(shut); view();
    tone(z > .45 && V.print <= .3 ? 'dark' : 'light'); body.classList.toggle('seq-moved', q > .03);
  }

  if (reduce) {
    // Reduced motion: nothing moves. The landing shows the first picture; the rest follow as stills (see .stills).
    F[0].onload = () => draw(F[0]); F[0].src = DIR + 'turn/000.webp';
    size(); placeBack(0, 0); addEventListener('resize', () => { size(); placeBack(0, 0); });
    return;
  }

  let loaded = 0;
  const LOAD_LIMIT = 45000;   // ms to wait for the pictures before settling on the stills
  const pct = () => { statusPct.textContent = `${Math.min(99, Math.round(loaded / N * 100))}%`; };
  pct();
  const ready = Promise.all(F.map((im, i) => new Promise((res, rej) => {
    im.onload = () => { loaded++; pct(); if (i === 0 && mode === 'loading') draw(im); res(); };
    im.onerror = () => rej(new Error('a picture could not be read'));
    im.src = DIR + 'turn/' + String(i).padStart(3, '0') + '.webp';
  })));

  /* mode: 'loading' until the pictures are in, then 'live', or 'stills' if they failed or took too long. The page scrolls freely in all three. */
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
    const w = want(); q += Math.min((q >= TURN - .1 && q < TURN + ZOOM + FOCUS ? PATH_RATE : RATE) * dt, Math.max(-BACK * dt, (w - q) * (1 - Math.exp(-dt / .14)))); if (Math.abs(w - q) < .0005) q = w;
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
  addEventListener('resize', () => { size(); if (mode === 'live') drawn = -1; else placeBack(0, 0); });
  main.addEventListener('load', () => { layout(); drawn = -1; });
  size(); placeBack(0, 0); view();
  const PRESS_SRC = i => `../img/model-03/press-${i}.webp`, PRESS_AT = [407, 194, 96, 57];   // the patch's place in the 1440 by 900 frame
  const tapMap = () => { const r = cv.getBoundingClientRect(), sr = stage.getBoundingClientRect(); return { x: r.left - sr.left, y: r.top - sr.top, s: r.width / 1440 }; };
  function pressDraw(k) { frameAt(0); const im = PRESS[k - 1]; if (k && im.complete && im.naturalWidth) ctx.drawImage(im, PRESS_AT[0], PRESS_AT[1]); }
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
  // The stills, for the rest of this visit: the pictures failed or took too long.
  function useStills() {
    if (mode !== 'loading') return;
    mode = 'stills'; clearTimeout(limit);
    // The sequence's container shrinks to one screen and the stills appear, so keep the buy section where it is if it is on screen.
    const buy = $('.buy-03'), was = buy.getBoundingClientRect().top;
    root.classList.add('stills-on'); freeFrom = () => 8;
    if (was < vh) scrollBy(0, buy.getBoundingClientRect().top - was);
    headerOnScroll();
  }
  const limit = setTimeout(useStills, LOAD_LIMIT);
  ready.then(() => {
    if (mode !== 'loading') return;
    mode = 'live'; clearTimeout(limit);
    status.classList.add('off'); q = want();   // wherever the visitor has scrolled to while the pictures came in, the story is already there
    requestAnimationFrame(tick);
  }, useStills);
})();
