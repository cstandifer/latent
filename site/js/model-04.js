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
    const lines = [[`Model ${model}`, `$${price}`]];   // one colour, so no colour name on the line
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
  let freeFrom = () => 8;
  let lastY = window.scrollY;
  function headerOnScroll() {
    const y = window.scrollY;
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
      } else if (tries > 200) {
        clearInterval(exWait);
        exploreStatus.textContent = 'The live camera is taking too long to load. Close this and try again.';
      }
    }, 100);
  }
  function openExplore() {
    if (exFrame) return;
    exFrame = document.createElement('iframe');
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
    pshA = $('.psh.a', stage), pshB = $('.psh.b', stage), veil = $('.veil', stage), status = $('.seq-status'), statusPct = $('[data-loaded]', status);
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
    const tall = vh > vw, tw = tall ? vw * .72 : vw * .37, cx = tall ? vw * .5 : vw * .75, cy = tall ? vh * .72 : vh * .52, b = fw * .034;
    PR = { x: cx - vw / 2, y: cy - vh / 2, s: tw / fw, b };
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

  // where each stop rests
  const REST = [
    () => { draw(F.R[0]); Object.assign(V, base); },
    () => { draw(F.R[24]); Object.assign(V, base); },
    () => { draw(F.E[79]); Object.assign(V, base); },
    () => { draw(F.C[65]); Object.assign(V, base, { finder: 1 }); },
    () => { draw(F.C[65]); Object.assign(V, base, { film: 1, emerge: 1, dev: 1, print: 1 }); },
  ];
  const LAST = REST.length - 1;
  function setRest(i) { REST[i](); view(); tone(i === 3 ? 'dark' : 'light'); body.classList.toggle('seq-moved', i !== 0); }
  // how each stop arrives when you scroll down into it. Every one starts moving on the first frame.
  const ENTER = [
    async id => {},
    async id => { await play(F.R, 18, id, t => 1 - Math.pow(1 - t, 1.35)); },                                         // a part turn, to the other front corner
    async id => { await play(F.E, 15, id); },                                              // a slow, steady separation
    // one run, no stops: the room goes dark as the view swings in on the lens and mirror, then the picture goes in through the lens,
    // off the mirror, up through the prism and out the eyepiece
    async id => { setTimeout(() => { if (id === run) tone('dark'); }, 1000);   // half way through the two seconds the room takes to go dark
      for (const [k, fps] of [['T', 20], ['A', 24], ['B', 24], ['C', 24]]) { await play(F[k], fps, id); if (id !== run) return; }
      await tween(1700, t => { V.fz = t; V.finder = sm(0, .22, t); view(); }, id, t => 1 - Math.pow(1 - t, 2.4)); },
    // the press, without leaving the viewfinder: black, a strip of dark film, the negative, the picture, then back out to a print beside the camera
    async id => { await tween(60, t => { V.dark = t; view(); }, id, lin); if (id !== run) return;
      Object.assign(V, base, { film: 1, dark: 1 }); view(); await tween(450, t => { V.dark = 1 - t; view(); }, id, out); if (id !== run) return;
      await wait(600); if (id !== run) return;
      await tween(2400, t => { V.emerge = t; view(); }, id, out); if (id !== run) return;
      await wait(300); if (id !== run) return;
      // the negative turns into the picture and, without a pause, it pulls back to the print: one move, steady, no lingering tail
      await tween(5200, t => { V.dev = Math.min(1, t / .58); const u = Math.min(1, Math.max(0, (t - .44) / .56)); V.print = 1 - Math.pow(1 - u, 2); view(); if (V.print > .3) tone('light'); }, id, t => t); },
  ];
  let stop = 0;
  async function go(n) {
    if (n === stop) return; const id = ++run, from = stop; stop = n; status.classList.add('off');
    if (n === from + 1) { veil.style.opacity = 0; setRest(from); body.classList.add('seq-moved'); await ENTER[n](id); if (id === run) setRest(n); return; }
    // any other move: a short dip, then the stop at rest
    body.classList.add('seq-moved');
    veil.style.background = n < 3 ? BONE : BLACK;
    await tween(350, t => { veil.style.opacity = t; }, id); if (id !== run) return;
    setRest(n);
    await tween(450, t => { veil.style.opacity = 1 - t; }, id); veil.style.background = BLACK;
  }

  /* The page really scrolls, so direction, speed and device all follow the visitor's own settings.
     Stop i rests at the top of the sequence plus i screens. Leaving a rest by more than 6px starts the next or the
     previous stop and holds the page still until it has played. Past the last stop nothing is held: the page scrolls
     on into the buy section. Coming back up, the page is caught once at the last stop's rest. */
  const rest = i => top + Math.round(i * vh);
  /* mode: 'loading' until the frames are in, then 'live' (the sequence plays and holds the page) or 'stills' (it never will on
     this visit). Only 'live' holds the page: while loading and in stills the page scrolls freely. */
  let mode = 'loading', busy = false, lastScroll = 0, below = false, gliding = false;
  /* Between the last stop and the cart section the page moves itself one screen, and the camera leaves its place beside the
     print and glides to its place in the cart section (and back again on the way up). */
  async function glide(down) {
    busy = gliding = true; playingStop = true; setInert();
    const end = rest(LAST), y0 = scrollY, y1 = down ? end + vh : end;
    const br = buyImg.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    const a = down ? { x: sr.left + CAM.x, y: sr.top + CAM.y, w: CAM.w, h: CAM.h } : { x: br.left, y: br.top, w: br.width, h: br.height };
    const b = down ? { x: br.left, y: br.top + y0 - y1, w: br.width, h: br.height } : { x: CAM.x, y: CAM.y, w: CAM.w, h: CAM.h };
    const at = t => { fly.style.transform = `translate(${a.x + (b.x - a.x) * t}px,${a.y + (b.y - a.y) * t}px) scale(${(a.w + (b.w - a.w) * t) / 840})`; };
    at(0); fly.style.display = 'block'; cam.style.visibility = buyImg.style.visibility = 'hidden';
    const t0 = performance.now();
    await new Promise(res => { const tick = now => { const t = Math.min(1, (now - t0) / 1300), e = 1 - Math.pow(1 - t, 2.2); at(e); scrollTo(0, y0 + (y1 - y0) * e); t < 1 ? requestAnimationFrame(tick) : res(); }; requestAnimationFrame(tick); });
    const done = performance.now();
    while (performance.now() - lastScroll < 140 && performance.now() - done < 900) { scrollTo(0, y1); await new Promise(r => setTimeout(r, 40)); }
    scrollTo(0, y1); below = down;
    cam.style.visibility = buyImg.style.visibility = ''; fly.style.display = 'none';
    gliding = busy = false; playingStop = false; setInert();
  }
  const pin = () => { if (Math.abs(scrollY - rest(stop)) > 1) scrollTo(0, rest(stop)); };
  async function hold(playing) {
    busy = true;
    if (playing) { playingStop = true; setInert(); }   // Tab cannot reach the buy section or footer while a stop plays
    root.classList.add('seq-held');   // the stage is fixed to the screen while the page is held, so a scroll cannot nudge it even for one frame
    const t0 = performance.now(); pin();
    try { await playing; } finally {
      const end = performance.now();
      while (performance.now() - t0 < 900 || (performance.now() - lastScroll < 140 && performance.now() - end < 1200)) await new Promise(r => setTimeout(r, 40));
      pin(); busy = false; root.classList.remove('seq-held');
      if (playingStop) { playingStop = false; setInert(); }
    }
  }
  function step(n) {
    if (busy) return; if (n === stop) { pin(); return; }
    hold(go(n));   // go() changes the stop at once, so the page is held at the new stop's rest while it plays
  }
  freeFrom = () => rest(LAST) + 6;
  addEventListener('scroll', () => {
    if (mode !== 'live') return;
    lastScroll = performance.now();
    if (gliding) return;
    if (busy) { pin(); return; }
    const y = scrollY, end = rest(LAST);
    if (y > end + 6) {
      // below the sequence. If the page got here in one jump (a link, the keyboard), leave the sequence at its last stop.
      if (stop !== LAST) { run++; stop = LAST; veil.style.opacity = 0; status.classList.add('off'); setRest(LAST); below = true; return; }
      if (!below) { if (y < end + vh * .75) glide(true); else below = true; }   // a small move down from the print: the camera glides to the cart
      else if (y < end + vh - 6) glide(false);                                  // back up out of the cart section: it glides back beside the print
      return;
    }
    if (below) {
      below = false;
      if (y > end - vh * .75) { hold(null); return; }   // back up from the buy section: caught at the last stop's rest
    }
    if (stop === LAST && y >= end) return;
    const d = y - rest(stop);
    if (Math.abs(d) > vh * .75) step(Math.min(LAST, Math.max(0, Math.round((y - top) / vh))));   // a jump (a link to the top, Home): straight to the nearest stop
    else if (Math.abs(d) > 6) step(stop + (d > 0 ? 1 : -1));
  }, { passive: true });
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  addEventListener('resize', () => {
    if (mode !== 'live') { size(); return; }
    const off = scrollY - rest(LAST);
    size(); view();
    if (below || off > 6) scrollTo(0, rest(LAST) + off);   // below the sequence: stay on the same content
    else if (!busy) scrollTo(0, rest(stop));
  });
  size(); view();
  // The stills, for the rest of this visit: the frames failed, took too long, or arrived after the visitor had scrolled on.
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
    layout(); status.classList.add('off');
    // Already scrolled while the frames were coming in: the sequence still comes on, at the stop nearest to where the visitor is.
    if (scrollY > rest(LAST) + 6) { stop = LAST; below = true; }
    else stop = Math.min(LAST, Math.max(0, Math.round((scrollY - top) / vh)));
    setRest(stop);
    if (!below && Math.abs(scrollY - rest(stop)) > 1) hold(null);
  }, useStills);
})();
