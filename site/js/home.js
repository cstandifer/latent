/* Latent home page.
   1. The scene: scroll chooses a stop, and the pictures of Model 03 play from one stop to the next. Start with THE STOPS table below.
   2. The header: same behaviour as the product pages (copied from product.js). */
(() => {
  'use strict';
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const root = document.documentElement;

  /* ---------- The scene ---------- */
  const FRAMES = 212;       // 000.webp to 211.webp

  /* THE STOPS. Scroll chooses the stop; time plays the pictures from one stop to the next.
     One row per stop, in order:
       frame    the picture the scene rests on at this stop
       caption  which caption shows there (0 to 4, in the order they are written in index.html)
       play     seconds it takes to play the pictures from the stop before to this one (the same going back up)
       scroll   how much scrolling this stop lasts, in vh (100 = one screen height)
     To make a transition slower, raise its play. To make a stop last longer, raise its scroll.
     The scene's height is the sum of the scroll column plus one screen. The 700 in home.css is the same number for the
     moment before this file runs: keep them equal. */
  const STOPS = [
    { frame: 0,   caption: 0, play: 0,   scroll: 100 },               // Develop a taste for it.   The real camera, on the left, its lens towards the caption
    { frame: 36,  caption: 1, play: 1.8, scroll: 100 },               // Simple on purpose.        The camera crosses to the right as it becomes the first full blueprint drawing
    { frame: 58,  caption: 2, play: 0.9, scroll: 100 },               // Thoughtfully designed.    Back open, top lifted
    { frame: 95,  caption: 3, play: 1.4, scroll: 100 },               // Focus on the details.     The lens comes out, the view moves in on it
    { frame: 131, caption: 3, play: 2.4, scroll: 100 },               // (same caption stays)      The focus ring turns. Slow on purpose
    { frame: 211, caption: 4, play: 3.2, scroll: 100 },               // Latent: for the moments in-between.   Back together, the real camera up close
  ];
  const SKIP_SPEED = 3;     // passing several stops at once (a fast scroll, the End key) plays up to this many times faster...
  const TOP_RATE = 60;      // ...but never faster than this many pictures per second, so no picture is ever left out
  const RAMP = 0.2;         // share of each transition spent speeding up, and again slowing down. In between it runs at a steady rate
  const BLEND = [20, 28];   // pictures per second. Slower than the first: neighbouring pictures are cross-faded, so slow motion glides
                            // instead of stepping. Faster than the second: whole pictures only. In between, one turns into the other
  const HANDFUL = 6;        // slow connection: with fewer loaded pictures than this on the way, fade straight to the stop's picture
  const DISSOLVE = 400;     // milliseconds that fade takes
  const EDGE = 6;           // vh of scroll past a stop's edge before the scene moves on, so resting on an edge never flips back and forth
  const ZOOM = [78, 88, 146, 156];   // the close-up on the lens: the picture starts running off its edges, fully zoomed, starts pulling back, clear again
  const AHEAD = 20;         // pictures unpacked ahead of the one playing. The rest stay compressed.
  const BESIDE = 12;        // at rest: pictures kept unpacked on each side of the stop, ready for the next move either way
  const PATIENCE = 2000;    // milliseconds to wait for pictures that have not arrived before playing or showing what there is
  const FADE_OUT = 250, FADE_IN = 400;   // caption fades, milliseconds
  const TRIM = 1.06;        // worked out in steps, the slowing-down lands about 6% early. This brings each transition back to its tabled time
  /* The two sets of pictures. shift = where the picture sits, from the boards: [frame, x, y] in storyboard pixels, eased between rows.
     Wide: in the hero the picture sits mirrored, on the left (camera left, caption right): --mirror, set below, takes it across on the way to the next stop. It starts 24 higher (Main, D2) and settles at 0 as the parts spread (D3 on).
     Tall: M1 (24, 0), M2 (24, 64), M3 (0, 16). No board for the last picture: it is raised 24 so the camera stays clear of the caption. */
  const SETS = {
    wide: { dir: 'img/home/frames/desktop/', w: 1440, h: 960,  shift: [[0, 0, -24], [36, 0, -24], [54, 0, 0]] },
    tall: { dir: 'img/home/frames/phone/',   w: 780,  h: 1100, shift: [[0, 24, 0], [10, 24, 0], [30, 24, 64], [44, 24, 64], [70, 0, 16], [131, 0, 16], [205, 0, -8]] },
  };
  for (const s of Object.values(SETS)) { s.imgs = new Array(FRAMES); s.state = new Array(FRAMES).fill(0); s.tries = new Array(FRAMES).fill(0); s.ready = new Map(); s.loading = 0; s.loadedN = 0; s.reach = STOPS.map(() => 0); s.left = STOPS.map(() => 0); s.soft = STOPS.map(() => 0); }
  const NONE = 0, LOADING = 1, LOADED = 2, FAILED = 3;
  // These two must match the media queries in index.html and home.css.
  const scrubQuery = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 500px)');
  const tallQuery = window.matchMedia('(max-width: 760px), (max-width: 1024px) and (orientation: portrait)');

  /* The playhead runs on a clock, not on frames: each stop sits at a time (the plays added up), so 0 is the first stop and
     1.4 is the second. Playing is moving the clock; the clock position says which picture to show. */
  const LAST = STOPS.length - 1;
  const TIME = [];          // the clock time of each stop
  const EDGES = [];         // where each stop's stretch of scroll starts, in vh
  let SCROLL_VH = 0;
  STOPS.forEach((stop, i) => { TIME[i] = (i ? TIME[i - 1] : 0) + stop.play; EDGES[i] = SCROLL_VH; SCROLL_VH += stop.scroll; });
  // Which two stops the clock is between (the earlier one's number).
  function legAt(t) { let i = 0; while (i < LAST - 1 && t >= TIME[i + 1]) i++; return i; }
  const legRate = (i) => Math.abs(STOPS[i + 1].frame - STOPS[i].frame) / (TIME[i + 1] - TIME[i]);   // pictures per clock second
  function legOfFrame(f) { let i = 0; while (i < LAST - 1 && f >= STOPS[i + 1].frame) i++; return i; }
  function timeOfFrame(f) {
    const i = legOfFrame(f), a = STOPS[i].frame, b = STOPS[i + 1].frame;
    return TIME[i] + (TIME[i + 1] - TIME[i]) * clamp((f - a) / (b - a), 0, 1);
  }
  function frameAtTime(t) {
    const i = legAt(t), span = TIME[i + 1] - TIME[i];
    return STOPS[i].frame + (STOPS[i + 1].frame - STOPS[i].frame) * (span > 0 ? clamp((t - TIME[i]) / span, 0, 1) : 1);
  }

  function scene() {
    const section = $('.scene');
    const stage = $('.scene-stage');
    const media = $('.scene-media');
    const canvas = $('.scene-canvas');
    const caps = $$('.cap', section);
    const ctx = canvas.getContext('2d');
    // Without these the scene cannot run: the error sends the page to its plain stacked form (see the end of this function).
    if (!window.createImageBitmap || !window.fetch) throw new Error('This browser cannot play the scene');
    section.style.setProperty('--scene-vh', SCROLL_VH + 100);

    let on = false;           // is the scroll scene running (or is the page stacked)
    let set = null;           // which pictures are in use
    let top = 0, travel = 1, stageH = 1, sectionH = 1, winH = 1;   // where the scene starts on the page, how far it scrolls, how tall the stage, the scene and the window are.
                              // Measured when the layout changes (measure), never on scroll or while playing
    let scrollY = 0;          // the last scroll position heard
    let goal = 0;             // the stop the scroll has chosen
    let clock = 0;            // the playhead (see TIME above)
    let speed = 0;            // how fast the playhead is moving, in clock seconds per second
    let cruise = 1, push = 1; // this transition's top speed, and how quickly it gets up to it and back down
    let asked = 0;            // when this transition was asked for (used while its pictures are still arriving)
    let rested = 0;           // when the playhead came to rest at the stop
    let waited = false;       // this transition already used up its wait before setting off: no second wait on arrival
    let drawn = -1;           // the frame on the canvas (-1 = nothing yet)
    let dirty = true;         // canvas was resized: draw again
    let running = false;
    let last = 0;
    let settled = false;      // false until just after the page has loaded and the browser has put the scroll position back
    let touched = false;      // the reader has scrolled, tapped or pressed a key
    let pin = null;           // the place to hold on to for a moment after a layout change
    let place = null;         // how far through the scene the page is (0 to 1), or null when it is scrolled past the scene
    let unpackKey = '';
    let sparse = null;        // slow connection: the loaded pictures being played in place of the full run (see plan)
    let dis = null;           // a fade from the picture on screen to another one, at rest (see draw)
    let cut = false;          // the next picture at rest is shown at once, no fade (reload, Back, resize, keyboard)
    let ghost = null;         // a copy of the canvas to fade from
    let mediaLeft = 0, unit = 1, winW = 1, capRight = 0;   // for fitLast: measured with the rest in measure
    let fit = 1;              // how much the last picture is scaled down to keep clear of its caption (wide composition)
    let fading = false;       // a caption is part-way through fading in or out
    let scrolled = false;     // the reader has scrolled at least once: the rest of the pictures may load in the background
    const saveData = !!(navigator.connection && navigator.connection.saveData);
    const opacity = caps.map((cap, n) => (n === 0 ? 1 : 0));
    const shownOpacity = caps.map(() => '');

    function measure() {
      top = section.offsetTop;
      sectionH = section.offsetHeight;
      stageH = stage.offsetHeight;
      winH = window.innerHeight;
      travel = Math.max(1, sectionH - stageH);
      scrollY = window.scrollY;
      // For fitLast: where the picture box sits before any shift, one board pixel in screen pixels, and the right end of the last caption's text.
      mediaLeft = media.offsetLeft; unit = media.offsetWidth / 1440; winW = root.clientWidth; capRight = 0;
      const range = document.createRange();
      for (const el of $$('h2, p, a', caps[STOPS[LAST].caption])) { range.selectNodeContents(el); for (const r of range.getClientRects()) capRight = Math.max(capRight, r.right); }
      fitLast();
    }
    /* The last picture (the real camera, close up) is wider than the drawings and comes close to its caption in windows narrower
       than the board. Wide composition only: scale it down, about its right edge, by just enough to leave 24px between the
       caption and the camera body, and 16px to its soft shadow. At 1440 and wider this is 1 (no change). */
    function fitLast() {
      fit = 1;
      const R = set && set.reach[LAST];
      if (!R || set !== SETS.wide || !on) return;
      const x = mediaLeft + shiftAt(STOPS[LAST].frame)[1] * unit + Math.min(0, winW - 24 - R * unit - mediaLeft);   // the same sum as --focus-slide in home.css
      const right = x + R * unit;
      fit = clamp(Math.min((right - capRight - 24) / ((R - set.left[LAST]) * unit), (right - capRight - 16) / ((R - set.soft[LAST]) * unit)), 0.5, 1);
    }
    // Which stop the scroll position is in. With from = the current stop, an edge has to be passed by EDGE before the stop changes.
    function stopAt(from) {
      const v = clamp((scrollY - top) / travel, 0, 1) * SCROLL_VH;
      let s = from;
      if (s < 0) { s = 0; while (s < LAST && v >= EDGES[s + 1]) s++; return s; }
      while (s < LAST && v > EDGES[s + 1] + EDGE) s++;
      while (s > 0 && v < EDGES[s] - EDGE) s--;
      return s;
    }
    const frameNow = () => frameAtTime(clock);
    const moving = () => clock !== TIME[goal];

    /* Choosing a stop. go(stop) sets the playhead off towards it from wherever it is now: it never jumps and never starts over.
       It speeds up gently, cruises, and slows down gently, and takes the time in the table (several stops at once: up to SKIP_SPEED times faster).
       go(stop, true) goes straight there: used for reload, Back, resize and keyboard focus. */
    function go(stop, straight) {
      if (sparse) { clock = timeOfFrame(sparse.list[Math.round(sparseAt())]); sparse = null; }   // carry on from the picture that is on screen
      goal = stop;
      const dist = Math.abs(TIME[goal] - clock);
      if (straight || dist === 0) { clock = TIME[goal]; speed = 0; waited = false; cut = !!straight; rested = performance.now(); return; }
      const lo = Math.min(clock, TIME[goal]), hi = Math.max(clock, TIME[goal]);
      let between = 0, rate = 1;
      for (let i = 0; i <= LAST; i++) if (TIME[i] > lo + 0.001 && TIME[i] < hi - 0.001) between++;
      for (let i = 0; i < LAST; i++) if (TIME[i] < hi - 0.001 && TIME[i + 1] > lo + 0.001) rate = Math.max(rate, legRate(i));   // the busiest stretch on the way
      const total = dist / clamp(between, 1, SKIP_SPEED);          // seconds this should take
      const ramp = Math.min(clamp(total * RAMP, 0.15, 0.5), total * 0.45);   // seconds spent speeding up, and again slowing down
      cruise = Math.min(dist / (total * TRIM - ramp), TOP_RATE / rate);
      push = cruise / ramp;
      cut = false;
      if (speed === 0) { asked = performance.now(); waited = false; } else plan();
    }
    /* Setting off (or changing stop on the way). If every picture on the way has arrived, nothing to do. If not (a slow
       connection, or files that failed), the pictures that did arrive are played instead, evenly spread over the same time.
       With fewer than a HANDFUL of them, the scene goes to rest at the stop and its picture fades in over the old one (see draw). */
    function plan() {
      const f = whole(frameNow()), g = STOPS[goal].frame, dir = g >= f ? 1 : -1, list = [];
      for (let i = f; i !== g + dir; i += dir) if (set.state[i] === LOADED) list.push(i);
      sparse = null;
      if (list.length === Math.abs(g - f) + 1) return;
      if (list.length >= HANDFUL) {
        // A long way from the last loaded picture to the stop's own: leave that one out. It fades in on arrival instead of cutting.
        if (list[list.length - 1] === g && Math.abs(g - list[list.length - 2]) > 4) list.pop();
        sparse = { list, from: clock, to: TIME[goal] }; return;
      }
      clock = TIME[goal]; speed = 0; waited = true; rested = performance.now();
    }
    // Sparse play: how far along the list the clock is (a decimal).
    const sparseAt = () => clamp((clock - sparse.from) / (sparse.to - sparse.from), 0, 1) * (sparse.list.length - 1);
    // The frame number the view is at, as a decimal: the clock's, or in sparse play the one between the two listed pictures.
    function viewFrame() {
      if (!sparse) return frameNow();
      const at = sparseAt(), i = Math.floor(at), a = sparse.list[i], b = sparse.list[Math.min(i + 1, sparse.list.length - 1)];
      return a + (b - a) * (at - i);
    }

    /* Loading. Only what is about to be needed: the stop's own picture, the pictures of the transition being played, the next
       transition down the page and the one back up. On a fresh load that is frame 000 and the way to the second stop.
       Everything else follows in the background, outward from the stop, but only once the reader has scrolled, only while
       the picture is at rest (so it never competes with playing), and never when the browser asks to save data. */
    function wanted() {
      const s = set, f = whole(frameNow()), g = STOPS[goal].frame;
      const pick = (i) => (i >= 0 && i < FRAMES && s.state[i] === NONE);
      if (pick(g)) return [g, true];
      const dir = g >= f ? 1 : -1;
      for (let i = f; i !== g + dir; i += dir) if (pick(i)) return [i, true];
      if (goal < LAST) for (let i = g; i <= STOPS[goal + 1].frame; i++) if (pick(i)) return [i, true];
      if (goal > 0) for (let i = g; i >= STOPS[goal - 1].frame; i--) if (pick(i)) return [i, false];
      if (scrolled && !saveData && !moving()) for (let d = 1; d < FRAMES; d++) { if (pick(g + d)) return [g + d, false]; if (pick(g - d)) return [g - d, false]; }
      return [-1, false];
    }
    const whole = (f) => clamp(Math.round(f), 0, FRAMES - 1);
    function pump() {
      const s = set;
      if (!on || !s) return;
      for (;;) {
        const [i, urgent] = wanted();
        // A few at a time. The stop's own picture never queues behind the others: it is asked for at once.
        if (i < 0 || (s.loading >= (urgent ? 4 : 2) && i !== STOPS[goal].frame)) return;
        const n = i;
        s.state[n] = LOADING; s.loading++;
        // Fetched as raw bytes, not as an <img>: bytes can be unpacked off the main thread, an <img> cannot.
        fetch(s.dir + String(n).padStart(3, '0') + '.webp').then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then((blob) => {
          s.state[n] = LOADED; s.imgs[n] = blob; s.loading--; s.loadedN++;
          STOPS.forEach((st, k) => { if (st.frame === n) measureReach(s, k, blob); });
          if (s === set && on) { apply(); wake(); }
          pump();
        }, () => {
          // A picture that fails is tried once more. After that it is given up on and skipped.
          s.loading--; s.state[n] = ++s.tries[n] < 2 ? NONE : FAILED;
          if (s === set && on) { apply(); wake(); }
          pump();
        });
      }
    }
    // Have all the pictures between here and the stop arrived (or been given up on)?
    function arrived(from, to) {
      const dir = to >= from ? 1 : -1;
      for (let i = from; i !== to + dir; i += dir) if (set.state[i] === NONE || set.state[i] === LOADING) return false;
      return true;
    }

    /* Unpacking. A compressed picture is small; unpacked it is several megabytes. Only the pictures about to be played are kept
       unpacked: AHEAD of them in the direction of play, or, at rest, BESIDE on each side of the stop (the start of the next move down or up).
       Unpacking happens ahead of time and off the main thread (createImageBitmap), so drawing never has to wait for it. */
    function release(s, keep) {
      for (const [i, b] of s.ready) if (!keep || !keep.has(i)) { if (b && b.close) b.close(); s.ready.delete(i); }
    }
    // The loaded picture nearest to frame c, at any distance. -1 if none has arrived.
    function nearestLoaded(s, c) {
      for (let d = 0; d < FRAMES; d++) {
        if (c - d >= 0 && s.state[c - d] === LOADED) return c - d;
        if (c + d < FRAMES && s.state[c + d] === LOADED) return c + d;
      }
      return -1;
    }
    function unpack(force) {
      const s = set, f = whole(frameNow()), g = STOPS[goal].frame;
      const key = f + ' ' + goal + ' ' + s.loadedN + ' ' + moving() + ' ' + (sparse ? Math.round(sparseAt()) : '');
      if (!force && key === unpackKey) return;   // nothing new to do
      unpackKey = key;
      const keep = new Set([f, g]);
      const add = (from, dir, count) => { for (let n = 0, i = from; n < count && i >= 0 && i < FRAMES; n++, i += dir) keep.add(i); };
      if (sparse) { const at = Math.round(sparseAt()); for (let n = Math.max(0, at - 1); n < sparse.list.length && n <= at + AHEAD; n++) keep.add(sparse.list[n]); }
      else if (moving()) { const dir = g >= f ? 1 : -1; add(clamp(f - 3 * dir, 0, FRAMES - 1), dir, AHEAD + 4); }
      else { add(g, 1, goal < LAST ? BESIDE : 0); add(g, -1, goal > 0 ? BESIDE : 0); }
      const spare = nearestLoaded(s, g);   // kept ready as a stand-in, in case the stop's own picture never arrives
      if (spare >= 0) keep.add(spare);
      release(s, keep);
      for (const i of keep) {
        if (s.state[i] !== LOADED || s.ready.has(i)) continue;
        const n = i;
        s.ready.set(n, null);   // on its way
        createImageBitmap(s.imgs[n]).then(
          (b) => { if (s.ready.get(n) === null && s.ready.has(n)) { s.ready.set(n, b); if (s === set && on) { apply(); wake(); } } else b.close(); },
          () => { if (s.ready.get(n) === null) { s.ready.delete(n); s.state[n] = FAILED; } });   // the file arrived but is not a picture
      }
    }

    // Sized when the window changes, never while drawing.
    function sizeCanvas() {
      const r = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      // Never more pixels than the picture itself has.
      const w = Math.min(Math.round(r.width * dpr), set.w), h = Math.round(w * set.h / set.w);
      if (w && h && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; dirty = true; }
    }

    /* Drawing.
       Moving fast, whole pictures: the playhead is rounded to the nearest picture.
       Moving slowly (the start and end of every transition, and all of the focus ring), two neighbouring pictures are added
       together by the decimal part of the playhead (41.5 = 41 at 50% + 42 at 50%), a true cross-fade, so slow motion glides.
       BLEND says where one becomes the other; between its two rates the cross-fade is squeezed towards a plain switch, so there is no pop.
       A picture that is not ready is skipped (the one before stays).
       At rest, if the stop's own picture never arrives, the nearest picture there is stands in once the wait is over (see late).
       At rest, a picture that is not the neighbour of the one on screen fades in over DISSOLVE instead of cutting. */
    function paint(a, b, t) {
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!b) { ctx.drawImage(a, 0, 0, canvas.width, canvas.height); return; }
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 1 - t; ctx.drawImage(a, 0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = t; ctx.drawImage(b, 0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    }
    function draw(dt) {
      const ready = set.ready;
      if (moving()) dis = null;
      if (moving() && !sparse) {
        const f = frameNow();
        const mix = 1 - smooth(BLEND[0], BLEND[1], Math.abs(speed) * legRate(legAt(clock)));   // 1 = full cross-fade, 0 = whole pictures
        if (mix > 0) {
          const lo = Math.floor(f), a = ready.get(lo), b = ready.get(lo + 1);
          const t = clamp((f - lo - 0.5) / mix + 0.5, 0, 1);
          if (a && b && t > 0.01 && t < 0.99) {
            if (Math.abs(lo + t - drawn) < 0.004 && !dirty) return;
            paint(a, b, t); drawn = lo + t; dirty = false; return;
          }
        }
      }
      let pick = sparse ? sparse.list[Math.round(sparseAt())] : whole(frameNow());
      if (!ready.get(pick)) {
        pick = -1;
        if (!moving() && late()) for (const [i, bmp] of ready) if (bmp && (pick < 0 || Math.abs(i - frameNow()) < Math.abs(pick - frameNow()))) pick = i;
      }
      if (pick < 0) return;
      if (dis && (dis.to !== pick || dirty)) dis = null;
      if (dis) {
        dis.t += (dt || 0) / DISSOLVE;
        if (dis.t < 1) { paint(ghost, ready.get(pick), dis.t); return; }
        dis = null; drawn = -2;   // done: fall through and draw the picture on its own
      }
      if (pick === drawn && !dirty) return;
      if (!moving() && !cut && !dirty && drawn >= 0 && Math.abs(pick - drawn) > 1.5) {
        if (!ghost) ghost = document.createElement('canvas');
        ghost.width = canvas.width; ghost.height = canvas.height;
        ghost.getContext('2d').drawImage(canvas, 0, 0);
        dis = { to: pick, t: 0 };
        return;
      }
      paint(ready.get(pick), null, 0); drawn = pick; dirty = false; cut = false;
    }
    /* At rest and still without the stop's picture: the wait is over once that picture has failed, or PATIENCE has passed,
       or straight away if the transition here already waited that long before it set off. */
    const late = () => waited || set.state[STOPS[goal].frame] === FAILED || performance.now() - rested > PATIENCE;

    function shiftAt(f) {
      const rows = set.shift;
      if (f <= rows[0][0]) return rows[0];
      for (let n = 1; n < rows.length; n++) {
        if (f <= rows[n][0]) { const a = rows[n - 1], b = rows[n], t = smooth(a[0], b[0], f); return [f, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
      }
      return rows[rows.length - 1];
    }
    /* How far right and left the drawing reaches at each stop, in picture pixels, measured from the stop's own picture when it loads.
       home.css uses the right reach to slide the picture left when a stop's drawing is wide (the close-ups), so it stays on screen.
       The left reach (the body, and further out the soft shadow) is for fitLast. */
    function measureReach(s, i, img) {
      if (s.reach[i]) return;
      const W = 360, H = Math.round(W * s.h / s.w);
      createImageBitmap(img, { resizeWidth: W, resizeHeight: H, resizeQuality: 'low' }).then((small) => {   // a thumbnail, made off the main thread
        const c = document.createElement('canvas'); c.width = W; c.height = H;
        const g = c.getContext('2d'); g.drawImage(small, 0, 0); small.close();
        const d = g.getImageData(0, 0, W, H).data;
        let right = 0, left = W, soft = W;
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          const alpha = d[(y * W + x) * 4 + 3];
          if (alpha > 4 && x < soft) soft = x;
          if (alpha > 24) { if (x < left) left = x; if (x > right) right = x; }
        }
        s.reach[i] = Math.round((right + 1) * s.w / W); s.left[i] = Math.round(left * s.w / W); s.soft[i] = Math.round(soft * s.w / W);
        if (s === set && on) { fitLast(); apply(); wake(); }
      }, () => {});
    }
    // The right reach at frame f, eased from one stop's to the next.
    function reachAt(f) {
      const i = legOfFrame(f), a = set.reach[i] || 0, b = set.reach[i + 1] || a;
      return a + (b - a) * smooth(STOPS[i].frame, STOPS[i + 1].frame, f);
    }

    function apply(force, dt) {
      unpack(force);
      draw(dt);
      // The first picture (frame 000) stays until the canvas has really drawn something.
      media.classList.toggle('is-live', drawn >= 0);

      /* Captions. One at a time. The old one fades out as a transition starts; the new one fades in when the playhead is nearly
         there. Two stops with the same caption: it just stays. At rest the caption waits for its picture, but not for ever (late). */
      const leg = legAt(clock), g = STOPS[goal], near = Math.abs(TIME[goal] - clock) <= 0.3;
      const same = STOPS[leg].caption === g.caption && STOPS[leg + 1].caption === g.caption;
      const onScreen = drawn >= 0 ? drawn : 0;   // before the canvas has drawn, the first picture (frame 000) is showing
      const pictureThere = moving() || Math.abs(onScreen - g.frame) < 1 || late();
      const waitingToStart = moving() && speed === 0;   // held while its pictures arrive: the old caption stays
      const want = waitingToStart ? null : ((near || same) && pictureThere ? g.caption : -1);
      fading = false;
      if (want !== null) {
        const others = (n) => opacity.every((o, m) => m === n || o <= 0.02);
        caps.forEach((cap, n) => {
          const to = n === want && others(n) ? 1 : 0;
          const step = dt === undefined ? (force ? 1 : 0) : dt / (to > opacity[n] ? FADE_IN : FADE_OUT);   // no clock tick: no fading, unless going straight there
          opacity[n] = clamp(to, opacity[n] - step, opacity[n] + step);
          if (opacity[n] !== to) fading = true;
        });
      }
      caps.forEach((cap, n) => {
        const o = opacity[n].toFixed(3);
        if (o !== shownOpacity[n]) { shownOpacity[n] = o; cap.style.opacity = o; cap.classList.toggle('is-on', o > 0.5); }
      });
      canvas.dataset.frame = drawn >= 0 ? drawn.toFixed(2) : '';
      canvas.dataset.stop = goal;
      canvas.dataset.playing = moving() ? '1' : '';
      const f = viewFrame(), s = shiftAt(f);
      media.style.setProperty('--dx', s[1].toFixed(2));
      media.style.setProperty('--mirror', (1 - smooth(0, STOPS[1].frame, f)).toFixed(4));   // 1 at the hero (picture on the left), 0 from the second stop on
      media.style.setProperty('--dy', s[2].toFixed(2));
      media.style.setProperty('--reach', reachAt(f).toFixed(0));
      media.style.setProperty('--fit', (1 + (fit - 1) * smooth(STOPS[LAST - 1].frame, STOPS[LAST].frame, f)).toFixed(4));
      // How far into the close-up the playhead is (0 to 1 and back): home.css feathers the picture's edges by this much.
      media.style.setProperty('--zoom', (smooth(ZOOM[0], ZOOM[1], f) * (1 - smooth(ZOOM[2], ZOOM[3], f))).toFixed(3));
    }

    // The clock. Runs only while something is playing, fading or awaited.
    function tick(now) {
      if (!on) { running = false; return; }
      const dt = clamp(now - last, 0, 100); last = now;   // the first tick can carry a time just before wake(): never negative
      if (moving()) {
        const gap = TIME[goal] - clock, far = Math.abs(gap);
        // From rest, wait (up to PATIENCE) for this transition's pictures to arrive before setting off.
        const held = speed === 0 && now - asked < PATIENCE && !arrived(whole(frameNow()), STOPS[goal].frame);
        if (!held && speed === 0) { waited = !arrived(whole(frameNow()), STOPS[goal].frame); plan(); }   // setting off
        if (!held && moving()) {
          const aim = Math.sign(gap) * Math.min(cruise, Math.sqrt(2 * push * far));
          speed += clamp(aim - speed, -push * dt / 1000, push * dt / 1000);
          if (speed === 0) speed = Math.sign(gap) * push * dt / 1000;
          const step = speed * dt / 1000;
          if (far < 0.004 || Math.abs(step) >= far && Math.sign(step) === Math.sign(gap)) { clock = TIME[goal]; speed = 0; sparse = null; rested = now; }
          else clock += step;
        }
      }
      apply(false, dt); pump();
      const awaiting = !moving() && drawn !== STOPS[goal].frame && !late();   // at rest, picture still to come
      running = moving() || fading || awaiting || !!dis;
      if (running) requestAnimationFrame(tick);
    }
    function wake() { if (on && !running) { running = true; last = performance.now(); requestAnimationFrame(tick); } }
    // The scroll has moved: has it chosen another stop?
    function follow() {
      if (scrollY > top + travel + stageH) { if (goal !== LAST || moving()) { go(LAST, true); apply(true); } return; }   // the scene is off screen: nothing keeps playing
      const s = stopAt(goal);
      if (s !== goal) { go(s); pump(); }
      wake();
    }
    // Go straight to the stop for where the page is scrolled to, without playing.
    function snap() {
      measure();
      go(stopAt(-1), true);
      opacity.fill(0);
      pump(); apply(true); wake();
    }

    function start() {
      on = true;
      root.classList.add('scrub');
      const want = tallQuery.matches ? SETS.tall : SETS.wide;
      if (set !== want) { if (set) release(set); set = want; drawn = -1; }   // the other set keeps its downloaded pictures for next time
      sizeCanvas(); dirty = true;
      snap();
    }
    function stop() {
      on = false; running = false;
      root.classList.remove('scrub');
      if (set) release(set);
      drawn = -1; canvas.dataset.frame = ''; unpackKey = ''; sparse = null; dis = null;
      media.classList.remove('is-live');
      for (const name of ['--dx', '--dy', '--mirror', '--reach', '--zoom', '--fit']) media.style.removeProperty(name);
      caps.forEach((cap, n) => { shownOpacity[n] = ''; cap.style.opacity = ''; cap.classList.remove('is-on'); });
    }
    /* Remember how far through the scene the page is, so that when the layout changes (stacked or scroll-driven, wide or tall)
       the reader stays at the same point of the scene instead of landing somewhere further down the page. */
    const layoutSettled = () => scrubQuery.matches === on && (!on || (tallQuery.matches ? SETS.tall : SETS.wide) === set);
    function notePlace() {
      if (!layoutSettled()) return;   // the window has just changed and the scene has not caught up: keep the old note
      const span = sectionH - winH, y = scrollY - top;
      place = span > 0 && y < span + winH / 4 ? clamp(y / span, 0, 1) : null;
    }
    function setMode() {
      const was = place;
      if (scrubQuery.matches) start(); else stop();
      pin = was;
      if (was !== null) setTimeout(() => { if (pin === was) pin = null; }, 3000);
      keepPlace();
      notePlace();
    }
    // Put the page back at the remembered point. Runs again if the scene changes height just after a layout change
    // (the first picture swapping to the other set does that), until the reader scrolls or three seconds pass.
    function keepPlace() {
      measure();
      if (pin === null) return;
      window.scrollTo(0, top + pin * Math.max(0, sectionH - winH));
      if (on) snap(); else scrollY = window.scrollY;
    }
    if (window.ResizeObserver) new ResizeObserver(keepPlace).observe(section);

    // Until the reader does something, a scroll event is the browser restoring the position after a reload or Back: go straight there.
    for (const type of ['wheel', 'touchstart', 'keydown', 'pointerdown']) window.addEventListener(type, () => { touched = true; pin = null; }, { passive: true, capture: true });
    window.addEventListener('load', () => setTimeout(() => { settled = true; }, 500));
    window.addEventListener('scroll', () => { scrollY = window.scrollY; notePlace(); if (!on) return; if (!touched && !settled) snap(); else { scrolled = true; follow(); } }, { passive: true });
    window.addEventListener('pageshow', (e) => { if (on && e.persisted) snap(); });
    window.addEventListener('resize', () => { if (on) { sizeCanvas(); snap(); } else measure(); });
    tallQuery.addEventListener('change', setMode);       // crossing to the other composition swaps to the other set of pictures
    scrubQuery.addEventListener('change', setMode);      // reduced motion, or a very short window: the stacked page
    // Tabbing to a link in a caption that is not on screen takes the scene straight to the first stop with that caption.
    caps.forEach((cap, n) => cap.addEventListener('focusin', () => {
      if (!on || cap.classList.contains('is-on')) return;
      const i = STOPS.findIndex((s) => s.caption === n);
      if (i < 0) return;
      measure();
      window.scrollTo(0, top + ((EDGES[i] + STOPS[i].scroll / 2) / SCROLL_VH) * travel);
      snap();   // no playing: the link that has focus must be visible at once
    }));
    setMode();
  }
  // If anything in the scene fails, the page falls back to plain stacked content (see the note in index.html).
  try { scene(); root.setAttribute('data-scene', 'ready'); }
  catch (err) { root.classList.remove('scrub'); console.error(err); }

  /* ---------- Header (same as product.js) ---------- */
  const header = $('.site-header');
  const cameras = $('.cameras');
  const toggle = $('.menu-toggle');
  document.addEventListener('click', (e) => { if (cameras.open && !cameras.contains(e.target) && !e.target.closest('.menu-toggle')) cameras.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && cameras.open && !header.classList.contains('is-open')) { cameras.open = false; $('summary', cameras).focus(); } });
  // Hide on the way down, return on a solid band on the way up, transparent again at the very top.
  let lastY = window.scrollY;
  function headerOnScroll() {
    const y = window.scrollY;
    if (y < 8) header.classList.remove('is-hidden', 'is-solid');
    else if (header.classList.contains('is-open')) { /* menu is open: leave it alone */ }
    else if (y > lastY + 4) { header.classList.add('is-hidden'); cameras.open = false; }
    else if (y < lastY - 4) { header.classList.remove('is-hidden'); header.classList.add('is-solid'); }
    if (Math.abs(y - lastY) > 4 || y < 8) lastY = y;
  }
  window.addEventListener('scroll', headerOnScroll, { passive: true });
  // Keyboard users who tab into a hidden header get it back.
  header.addEventListener('focusin', () => { if (window.scrollY >= 8) header.classList.add('is-solid'); header.classList.remove('is-hidden'); });
  function setMenu(open) {
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    cameras.open = open;   // on a phone the four cameras are listed as soon as the menu opens
    // Home page only: while the menu covers the page, Tab stays inside it.
    $('main').inert = open; $('.site-footer').inert = open;
  }
  toggle.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && header.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });
  // A link in the open phone menu that stays on this page closes the menu.
  header.addEventListener('click', (e) => { if (header.classList.contains('is-open') && e.target.closest('nav a')) setMenu(false); });
  // The menu only exists at phone width. If the window grows past it while open, close it so the page is not left locked.
  window.matchMedia('(max-width: 760px)').addEventListener('change', (e) => { if (!e.matches && header.classList.contains('is-open')) setMenu(false); });
})();
