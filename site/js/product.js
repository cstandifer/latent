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
    if (key === 'color' || key === 'body') for (const im of $$('.buy-shot img')) im.hidden = im.dataset.shot !== value;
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
      + 'canvas{touch-action:pan-y!important}html.explore canvas{touch-action:none!important}';
    camDoc.head.appendChild(style);
    // The wheel scrolls the page here. It must not zoom the camera.
    win.addEventListener('wheel', (e) => {
      if (e.ctrlKey || body.classList.contains('exploring')) return;   // in Explore in 3D the wheel zooms the camera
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
        hookFocus(win['cam' + model]);
        watchShutterTaps();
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

  /* ---------- Tap the shutter button ----------
     A tap (not a drag) that lands on the shutter button presses it. Taps are read from the page and from inside the
     camera page, because the stage only takes input on the desktop landing and in Explore; on a phone the tap reaches
     the page instead. The target grows to at least 48 px so a finger can find it. */
  function shutterHit(x, y) {
    if (!camDoc || !cam3 || !body.classList.contains('cam-ready')) return false;
    const obj = partObject('Shutter release');
    const canvas = camDoc.querySelector(`#cam-${model} canvas`);
    if (!obj || !canvas) return false;
    const fr = frame.getBoundingClientRect(), cr = canvas.getBoundingClientRect();
    const sx = fr.width / (frame.clientWidth || fr.width), sy = fr.height / (frame.clientHeight || fr.height);
    const left = fr.left + cr.left * sx, top = fr.top + cr.top * sy, w = cr.width * sx, h = cr.height * sy;
    const box = partOnStage(obj);
    if (!box) return false;
    const cx = left + box.u * w, cy = top + box.v * h;
    const hw = Math.max(24, box.w * w / 2), hh = Math.max(24, box.h * h / 2);
    return Math.abs(x - cx) <= hw && Math.abs(y - cy) <= hh;
  }
  function watchTaps(doc, toPage) {
    let down = null;
    doc.addEventListener('pointerdown', (e) => { down = e.isPrimary ? { x: e.clientX, y: e.clientY, t: performance.now() } : null; }, true);
    doc.addEventListener('pointerup', (e) => {
      const d = down; down = null;
      if (!d || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8 || performance.now() - d.t > 500) return;
      if (e.target.closest && e.target.closest('a, button, input, label, select, summary, dialog, .site-header')) return;
      const [x, y] = toPage(e.clientX, e.clientY);
      if (shutterHit(x, y)) pressShutter();
    }, true);
    doc.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || e.buttons) return;
      const [x, y] = toPage(e.clientX, e.clientY);
      const over = shutterHit(x, y);
      doc.documentElement.style.cursor = over ? 'pointer' : '';
    }, { passive: true });
  }
  function watchShutterTaps() {
    watchTaps(document, (x, y) => [x, y]);
    watchTaps(camDoc, (x, y) => {
      const fr = frame.getBoundingClientRect();
      return [fr.left + x * fr.width / (frame.clientWidth || fr.width), fr.top + y * fr.height / (frame.clientHeight || fr.height)];
    });
  }

  /* Near, Middle, Far can be pressed: the page scrolls to that zone's part of the section, and the scroll does the rest. */
  for (const zone of $$('.chapter.zone')) {
    const rows = $$('.zones > li', zone);
    rows.forEach((row, i) => {
      row.setAttribute('role', 'button'); row.tabIndex = 0;
      const go = () => {
        const top = zone.getBoundingClientRect().top + window.scrollY, span = Math.max(1, zone.offsetHeight - window.innerHeight);
        window.scrollTo({ top: top + span * (i + 0.5) / rows.length, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      };
      row.addEventListener('click', go);
      row.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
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

  /* ---------- Finding a part on screen ----------
     The camera page does not hand out its 3D camera, so we borrow it: three.js passes it to any mesh's
     onBeforeRender. With it we can work out where a part of the live model sits on the stage. */
  let cam3 = null;
  let camApi = null;
  function hookFocus(api) {
    if (!api || !api.parts) return;
    camApi = api;
    const body3 = api.parts.find((part) => part.name === 'Body') || api.parts[0];
    let hooked = false;
    body3.object.traverse((o) => { if (o.isMesh && !hooked) { hooked = true; o.onBeforeRender = (r, sc, c) => { cam3 = c; }; } });
  }
  // The middle of a part on the stage, and its size, as fractions of the stage's width and height (0.5, 0.5 is the centre).
  function partOnStage(obj) {
    const V = obj.position.constructor;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    obj.updateWorldMatrix(true, true);
    obj.traverse((o) => {
      if (!o.isMesh || !o.geometry) return;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const { min, max } = o.geometry.boundingBox;
      for (const x of [min.x, max.x]) for (const y of [min.y, max.y]) for (const z of [min.z, max.z]) {
        const v = new V(x, y, z).applyMatrix4(o.matrixWorld).project(cam3);
        x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y);
      }
    });
    if (x0 === Infinity) return null;
    return { u: ((x0 + x1) / 2 + 1) / 2, v: (1 - (y0 + y1) / 2) / 2, w: (x1 - x0) / 2, h: (y1 - y0) / 2 };
  }

  /* ---------- Hands on (Model 01) ----------
     The camera stays where it is. Step 1 puts a ring on the frame counter, step 2 presses the shutter button,
     step 3 winds the lever. The press and the wind repeat gently while their step is current. */
  const ring = $('.ring');
  let handsStep = -1;
  let handsTimer = null;
  function partObject(name) { const q = camApi && camApi.parts.find((x) => x.name === name); return q ? q.object : null; }
  function pressShutter() {
    const group = partObject('Shutter release');
    const btn = group && group.children[group.children.length - 1];   // the button sits on top of its collar
    if (!btn || btn.userData.pressing) return;
    btn.userData.pressing = true;
    const y0 = btn.position.y, t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / 700);
      const k = Math.sin(Math.PI * t);
      btn.position.y = y0 - (model === '02' ? 1.4 : 2.4) * k;   // 02's button is shorter, so it travels less
      btn.scale.setScalar(1 - 0.12 * k);
      camApi.set({});   // asks the camera page to draw a new frame
      if (t < 1) requestAnimationFrame(step); else btn.userData.pressing = false;
    };
    requestAnimationFrame(step);
  }
  /* Close-up: the 3D camera draws a smaller part of its own view, so the zoom stays sharp and nothing is cut off at the
     edge of the stage. The part being shown is pulled part of the way to the middle of the screen. */
  const zoom = { k: 1, to: 1, part: null, running: false };
  function zoomFrame() {
    zoom.running = false;
    if (!cam3 || !camApi) return;
    const d = zoom.to - zoom.k;
    const done = Math.abs(d) < 0.002;
    zoom.k = done || reduceMotion.matches ? zoom.to : zoom.k + d * 0.05;
    const A = cam3.aspect;   // setViewOffset sets the aspect from its first two numbers, so they carry the real one
    const view = cam3.view && cam3.view.enabled ? cam3.view : { offsetX: 0, offsetY: 0, width: A, height: 1 };
    const obj = zoom.part && partObject(zoom.part);
    const at = obj && partOnStage(obj);
    if (zoom.k === 1 || !at) cam3.clearViewOffset();
    else {
      const w = 1 / zoom.k, pull = 0.5 * (1 - w) / (1 - 1 / ZOOM_MAX);
      const u0 = (view.offsetX + at.u * view.width) / A, v0 = view.offsetY + at.v * view.height;   // where the part sits with no zoom
      cam3.setViewOffset(A, 1, (u0 - mix(u0, 0.5, pull) * w) * A, v0 - mix(v0, 0.5, pull) * w, w * A, w);
    }
    cam3.updateProjectionMatrix();
    camApi.set({});   // asks the camera page to draw a new frame
    if (!done) { zoom.running = true; requestAnimationFrame(zoomFrame); }
  }
  const ZOOM_MAX = 2;
  function zoomTo(k, part) {
    zoom.to = k;
    if (part) zoom.part = part;
    if (!zoom.running) { zoom.running = true; requestAnimationFrame(zoomFrame); }
  }
  function ringFrame() {
    if (handsStep < 0) return;
    requestAnimationFrame(ringFrame);
    const obj = partObject('Frame counter');
    if (!ring || !obj || !cam3 || !frame) return;
    const at = partOnStage(obj);
    if (!at) return;
    const fr = frame.getBoundingClientRect(), box = ring.parentElement.getBoundingClientRect();
    const d = Math.max(at.w * fr.width, at.h * fr.height) + 20;
    ring.style.width = ring.style.height = d + 'px';
    ring.style.transform = `translate(${fr.left + at.u * fr.width - box.left - d / 2}px, ${fr.top + at.v * fr.height - box.top - d / 2}px)`;
    ring.style.opacity = handsStep === 0 ? 1 : 0;
  }
  function setHands(step) {
    if (step === handsStep) return;
    const starting = handsStep < 0;
    handsStep = step;
    clearInterval(handsTimer); handsTimer = null;
    // The press and the wind get a close-up. The lever turns around the shutter button, so both zoom on the same spot; the wind stays a little wider so the lever has room to swing.
    zoomTo(step === 1 ? (phone.matches ? 1.8 : 1.5) : step === 2 ? (phone.matches ? 1.6 : 1.4) : 1, 'Shutter release');
    if (step < 0) { if (ring) ring.style.opacity = 0; return; }
    if (starting) requestAnimationFrame(ringFrame);
    if (reduceMotion.matches) return;
    const wind = () => act3d(`#cam-${model} [data-wind]`);
    if (step === 1) { pressShutter(); handsTimer = setInterval(pressShutter, 1900); }
    if (step === 2) { wind(); handsTimer = setInterval(wind, 2600); }
  }

  /* ---------- Light cell (Model 02) ----------
     No overlay graphics: the cell itself lights up softly, as if it has caught the light, while its chapter is
     locked in place. */
  let cellOn = false;
  function cellRibs() { const g = partObject('Light cell'); return g ? g.children[g.children.length - 1] : null; }
  function cellFrame(now) {
    const ribs = cellRibs();
    if (!ribs || !ribs.material || !ribs.material.emissive) return;
    const k = !cellOn ? 0 : reduceMotion.matches ? 0.5 : 0.5 - 0.5 * Math.cos(now / 1000 * Math.PI / 1.3);   // one slow breath every 2.6 s
    // Kept faint on purpose: any brighter and the cell reads as a flash going off.
    ribs.material.emissive.setRGB(1.0 * k, 0.93 * k, 0.75 * k);
    ribs.material.emissiveIntensity = 0.22;
    camApi.set({});   // asks the camera page to draw a new frame
    if (cellOn && !reduceMotion.matches) requestAnimationFrame(cellFrame);
  }
  function setCell(on) {
    if (on === cellOn) return;
    cellOn = on;
    requestAnimationFrame(cellFrame);
  }

  /* ---------- Scroll story ----------
     Scroll position drives every motion directly. Two things keep it from feeling fast:
     chapters are long (see .chapter height), and each value follows its target with a soft lag. */
  const chapters = $$('.chapter');
  const stage = $('.stage');
  const buyPin = $('.chapter.buy .pin');
  const buySheet = $('.buy-sheet'), buyShot = $('.buy-shot');
  const phone = window.matchMedia('(max-width: 760px)');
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
  // hold puts a value exactly on its target with no lag (the camera riding on the buy panel).
  function hold(el, prop, target) {
    const v = smooth.find((s) => s.el === el && s.prop === prop);
    if (!v) { follow(el, prop, target); return; }
    v.cur = target; v.target = target;
    el.style.setProperty(prop, target.toFixed(4));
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

  /* Zone focus (Model 02): the distance scale and the focus ring turn so the picked distance meets the index mark.
     The numbers are engraved at set angles on the master (1 at -40, 1.5 at -18, 3 at 4, infinity at 26 degrees). */
  let focusNow = null, focusAnim = 0;
  function focusParts() {
    const scale = partObject('Distance scale'), ring = partObject('Focus ring');
    if (!scale || !ring) return null;
    const list = [scale, ring];
    // the engraved numbers are a plain mesh beside the scale, not a named part: the label that sits on the scale's length
    for (const o of scale.parent.children) {
      if (!o.isMesh || !o.geometry) continue;
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const b = o.geometry.boundingBox, z0 = b.min.z + o.position.z, z1 = b.max.z + o.position.z;
      if (z0 > 10.2 && z1 < 13.7 && (b.max.x - b.min.x) > 38) list.push(o);
    }
    return list;
  }
  function turnFocus(deg) {
    const parts = focusParts();
    if (!parts || !camApi) return;
    const to = deg * Math.PI / 180, from = focusNow === null ? to : parts[0].rotation.z, t0 = performance.now();
    focusNow = to;
    const id = ++focusAnim;
    const step = (now) => {
      if (id !== focusAnim) return;
      const t = reduceMotion.matches ? 1 : Math.min(1, (now - t0) / 450), e = t * t * (3 - 2 * t);
      for (const o of parts) o.rotation.z = from + (to - from) * e;
      camApi.set({});
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const scenes = {
    zone(el, p) {
      const i = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
      if (el.dataset.i === String(i)) return;
      el.dataset.i = i;
      const rows = $$('.zones > li', el);
      setIndex(rows, i);
      setIndex($$('.progress span', el), i);
      for (const out of $$('[data-zone-dist]', el)) out.textContent = rows[i].dataset.dist;
      // The picture follows the zone, and the lens turns to it.
      const shot = $('.zone-photo img', el);
      if (shot && rows[i].dataset.photo) {
        shot.src = rows[i].dataset.photo; shot.alt = rows[i].dataset.alt || '';
        shot.style.objectPosition = rows[i].dataset.pos || '';
        const by = $('.zone-photo [data-credit]', el); if (by) by.textContent = rows[i].dataset.credit || '';
      }
      turnFocus(Number(rows[i].dataset.turn || 0));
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
    cell(el, p, onScreen) { setCell(onScreen && p > 0.02 && p < 1); },
    hands(el, p, onScreen) {
      const i = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
      setHands(onScreen && p > 0.02 && p < 1 ? i : -1);   // only while the chapter is locked in place
      if (el.dataset.i === String(i)) return;
      el.dataset.i = i;
      setIndex($$('.controls li', el), i);
    },
    pairs(el, p) {
      const join = clamp((p - 0.08) / 0.55, 0, 1);
      follow(el, '--join', join);
      $('.counter .num', el).textContent = join >= 0.98 ? 24 : 22;
    },
    flash(el, p, onScreen) {
      follow(el, '--drop', clamp((p - 0.1) / 0.9, 0, 1));
      if (!onScreen || p < 0.1 || once.has('flash')) return;
      once.add('flash');
      const burst = $('.flash-burst');
      if (burst && !reduceMotion.matches) burst.classList.add('fire');
    },
  };

  const dots = $('.dots');
  const dotsHome = dots && dots.parentElement;
  /* Explore in 3D (desktop and phone): the camera takes the whole screen, every drag and the wheel or pinch; Exit 3D puts it back at its landing angle. */
  const exploreOpen = $('.explore-open');
  function setExplore(on) {
    body.classList.toggle('exploring', on);
    if (camDoc) camDoc.documentElement.classList.toggle('explore', on);
    exploreOpen.textContent = on ? 'Exit 3D' : 'Explore in 3D';
    if (on) { window.scrollTo(0, 0); return; }
    const home = camDoc && camDoc.getElementById('c' + model + '-view-hero');
    if (home) home.click();
    look.view = 'hero';
  }
  if (exploreOpen) {
    exploreOpen.addEventListener('click', () => setExplore(!body.classList.contains('exploring')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && body.classList.contains('exploring')) setExplore(false); });
  }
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
    // The colour dots on the phone landing fade out over the first third of a screen of scrolling.
    if (dots) { const u = clamp(1 - window.scrollY / (vh * 0.33), 0, 1); follow(body, '--top-ui', u); dots.classList.toggle('is-gone', u === 0); if (exploreOpen) exploreOpen.classList.toggle('is-gone', u === 0);
      // Past the landing they are pinned to the top of the screen. They move to the end of the page so they can sit above the header.
      const top = phone.matches && u === 0 && name !== 'landing';
      if (top !== dots.classList.contains('is-top')) { dots.classList.toggle('is-top', top); (top ? body : dotsHome).appendChild(dots); }
    }
    const A = presets[from];
    let B = presets[to];
    // Phone: the buy panel leaves an empty spot for the camera, and the Paper sheet rises under it. The camera first slides to the
    // middle and grows to its buy size. It waits at its own height until the spot rises to meet it, and from then on it is held
    // exactly on the spot with no lag, so it never dips, trails behind or settles afterwards.
    const onBuy = chapters[to].dataset.chapter === 'buy';
    let riding = false;
    if (buySheet && buyShot && phone.matches) {
      const bi = chapters.length - 1;
      buySheet.style.setProperty('--sheet-y', clamp(rects[bi].top, 0, vh).toFixed(1) + 'px');
      if (onBuy) {
        const r = buyShot.getBoundingClientRect();
        const spotY = ((r.top + r.height / 2) / vh - 0.5) * 100;
        const early = t === 1 ? 1 : smoothstep(clamp((1 - rects[bi].top / vh) / 0.5, 0, 1));   // sideways move and growth finish in the first half of the arrival
        follow(stage, '--sx', mix(A.x, B.x, early));
        follow(stage, '--ss', mix(A.s, B.s, early));
        if (spotY <= A.y) hold(stage, '--sy', spotY); else follow(stage, '--sy', A.y);
        riding = true;
      }
    }
    if (!riding) {
      follow(stage, '--sx', mix(A.x, B.x, t));
      follow(stage, '--sy', mix(A.y, B.y, t));
      follow(stage, '--ss', mix(A.s, B.s, t));
    }
    follow(stage, '--so', mix(A.o, B.o, t));

    for (let i = 0; i < chapters.length; i += 1) {
      const sceneName = chapters[i].dataset.chapter;
      // The shopping panel fades in as the buy area arrives and locks.
      if (sceneName === 'buy') {
        const lockTop = buyPin ? parseFloat(buyPin.style.top) || 0 : 0;
        follow(chapters[i], '--panel-in', clamp(1 - (rects[i].top - lockTop) / (vh * 0.3), 0, 1));
      }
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
  function placeBuy() { if (buyPin) buyPin.style.top = Math.min(0, window.innerHeight - buyPin.offsetHeight) + 'px'; }
  window.addEventListener('resize', () => { readPresets(); placeBuy(); requestScroll(); });
  readPresets();
  placeBuy();
  onScroll();

  /* ---------- Add-ons and cart ---------- */
  const price = Number(body.dataset.price);
  const cart = $('#cart');
  window.LatentCart.mountDrawer(cart, '../');
  window.LatentCart.mountCounts();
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
      return { sku: input.dataset.sku, name: $('.what strong', li).textContent, meta: strap ? strap.dataset.name : '' };
    });
  }
  function refreshAddons() {
    for (const li of $$('.addons > li')) {
      const sw = $('.swatches', li);
      if (sw) sw.hidden = !$('input', li).checked;
    }
    const total = chosenAddons().reduce((sum, a) => sum + (window.LatentCart.PRICES[a.sku] || 0), price);
    const label = $('[data-cta]');
    if (label) label.textContent = `Add to cart · $${total}`;
  }
  for (const input of $$('.addons input[type="checkbox"]')) input.addEventListener('change', refreshAddons);
  refreshAddons();

  function openSheet(d) { if (d && !d.open) d.showModal(); }
  function addToCart(withAddons) {
    const Cart = window.LatentCart;
    const colorKey = model === '01' ? 'color' : 'body';
    const pressed = $(`[data-set="${colorKey}"][aria-pressed="true"]`);
    const shot = pressed ? $(`.buy-shot img[data-shot="${pressed.dataset.value}"]`) : null;
    const img = shot ? shot.getAttribute('src').split('../').pop() : `img/model-${model}.png`;
    Cart.add({ sku: `model-${model}`, name: (model + ' ' + ({ '01': 'Half-frame', '02': 'Zone-focus compact', '03': 'Rangefinder', '04': 'Manual SLR' }[model] || '')).trim(), meta: pressed ? pressed.dataset.name : '', img });
    if (withAddons) for (const a of chosenAddons()) Cart.add(a);
    Cart.set('shop', `product/model-${model}.html`);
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
    document.addEventListener('click', (e) => { if (cameras.open && !cameras.contains(e.target) && !e.target.closest('.menu-toggle')) cameras.open = false; });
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
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    if (cameras) cameras.open = open;   // on a phone the four cameras are listed as soon as the menu opens
  }
  if (toggle) {
    toggle.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && header.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });
  }
})();
