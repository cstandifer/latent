/* ---------- the camera, part by part ---------- */
const cam = new THREE.Group();
cam.scale.setScalar(0.1); // model in mm, world in cm
scene.add(cam);
const parts = []; // name, object and spec line for every part
function part(name, object, pos, info = {}) {
  object.position.set(pos[0], pos[1], pos[2]);
  object.traverse(o => { if (o.isMesh) { o.castShadow = info.cast !== false; o.receiveShadow = info.receive !== false; } });
  object.name = name;
  (info.parent || cam).add(object);
  parts.push({ name, object, spec: info.spec || '' });
  return object;
}
const mesh = (g, m) => new THREE.Mesh(g, m);
const TONE = 'rgba(0,0,0,0.3)'; // tone-on-tone moulded lettering

const W = 110, H = 62, D = 34, R = 11, EDGE = 3;
const ZF = D / 2, ZB = -D / 2;

/* block with a rounded-rect front (w x h), depth d along Z, all edges rounded */
function slabZ(w, h, r, d, bev) {
  const g = new THREE.ExtrudeGeometry(rrShape(w, h, r), {
    depth: d - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev,
    bevelOffset: -bev, bevelSegments: 7, curveSegments: 1,
  });
  g.translate(0, h / 2, -(d - 2 * bev) / 2);
  return crease(g, 40);
}
/* thin rounded-rect outline, used for moulded seams */
function outlineZ(w, h, r, line, t) {
  const s = rrShape(w, h, r);
  s.holes.push(new THREE.Path(rrShape(w - 2 * line, h - 2 * line, Math.max(0.2, r - line)).getPoints()));
  return new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 1 });
}
const back = o => { o.rotation.y = Math.PI; return o; };   // face the rear
const down = o => { o.rotation.x = Math.PI / 2; return o; }; // face the floor

/* body: one moulded block, with the parting line where the front and back shells meet */
part('Body', mesh(slabZ(W, H, R, D, EDGE), M.body), [0, 0, 0], { spec: 'Moulded ABS, colour all the way through' });
{
  const s = rrShape(W + 0.08, H + 0.08, R + 0.04);
  s.holes.push(new THREE.Path(rrShape(W - 3, H - 3, R - 1.5).getPoints()));
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.32, bevelEnabled: false, curveSegments: 1 });
  part('Parting line', mesh(g, M.seam), [0, H / 2, -5.2], { cast: false, spec: 'Where the front and back shells meet' });
}

/* ---- front ---- */
// lens
const LX = 2, LY = 25;
const lens = new THREE.Group();
lens.position.set(LX, LY, ZF - 0.3);
cam.add(lens);
const L = (name, object, z, info = {}) => part(name, object, [0, 0, z], { parent: lens, ...info });
L('Lens surround', mesh(latheZ([[18, 0], [18, 1.6], [17.2, 2.4], [7.3, 2.4]]), M.bodyDS), 0, { spec: 'Raised ring moulded into the front shell' });
L('Lens bezel', mesh(latheZ([
  [15.4, 0], [15.4, 1.7], [14.8, 2.3], [11.6, 2.3], [10.9, 1.95], [7.7, 1.2], [7.0, 1.2], [7.0, 0.1],
]), M.blackGloss), 2.4, { spec: 'Gloss black, stepped to cut stray light' }).receiveShadow = false;
// everything optical sits above the body surface, so the stack is shallow
L('Inner baffle', mesh(latheZ([[0, 0.4], [4.4, 0.4], [4.4, 1.2], [5.5, 1.2], [5.5, 1.9], [7.1, 1.9], [7.1, 2.7]]), M.pit), 0, { cast: false });
L('Rear element', mesh(sphereCap(4.1, 0.6), M.glassInner), 0.45, { cast: false });
L('Front element', mesh(sphereCap(6.9, 1.4), M.glass), 2.6, { cast: false, spec: '22 mm f/9.5, two elements, focus fixed from 1 m to infinity' });
{
  const S = 1024, c = canvasOf(S, S), x = c.getContext('2d'), k = S / 32; // 32 mm square
  x.fillStyle = INK_LIGHT;
  arcText(x, '22mm  1:9.5', S / 2, S / 2, 13.2 * k, 0, 1.35 * k, 0.28 * k, false);
  arcText(x, '01', S / 2, S / 2, 13.2 * k, 180, 1.35 * k, 0.36 * k, true);
  const d = decal(c, 32, 32);
  d.position.set(0, 0, 2.4 + 2.3 + 0.02);
  lens.add(d);
}

// viewfinder: portrait, because half-frame photos are upright
const VX = 2, VY = 51.4;
{
  const vf = new THREE.Group();
  vf.add(mesh(frameZ(11.4, 14.4, 2.4, 8.6, 11.6, 1.3, 1.0, 0.3), M.blackGloss));
  const optic = mesh(plateZ(9.0, 12.0, 1.4, 0.12, 0.04), new THREE.MeshStandardMaterial({ color: 0x0c1013, roughness: 0.5 })); optic.position.z = 0.08; vf.add(optic);
  {
    // looking in: dark tunnel walls, and the small bright eyepiece opening at the far end
    const k = 40, cw = Math.round(8.6 * k), ch = Math.round(11.6 * k), c = canvasOf(cw, ch), x = c.getContext('2d');
    const g = x.createRadialGradient(cw / 2, ch / 2, 0, cw / 2, ch / 2, ch * 0.62);
    g.addColorStop(0, 'rgb(104,120,132)'); g.addColorStop(0.45, 'rgb(54,66,76)'); g.addColorStop(1, 'rgb(12,16,19)');
    x.fillStyle = g; x.fillRect(0, 0, cw, ch);
    const rr = (px, py, w, h, r) => { x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath(); };
    x.fillStyle = 'rgb(26,33,39)'; rr(1.5 * k, 2.0 * k, 5.6 * k, 7.6 * k, 0.8 * k); x.fill();           // far wall
    x.shadowColor = 'rgba(190,205,215,0.8)'; x.shadowBlur = 0.5 * k;
    x.fillStyle = 'rgb(184,198,208)'; rr(2.9 * k, 3.9 * k, 2.8 * k, 3.8 * k, 0.5 * k); x.fill();         // eyepiece light
    const view = mesh(new THREE.PlaneGeometry(8.6, 11.6), new THREE.MeshStandardMaterial({ map: labelTexture(c), roughness: 0.55 })); view.position.z = 0.24; vf.add(view);
  }
  const gl = mesh(new THREE.ShapeGeometry(rrShape(8.8, 11.8, 1.4)), M.coverGlass); gl.position.z = 0.72; vf.add(gl);
  part('Viewfinder window', vf, [VX, VY, ZF - 0.05], { spec: 'Upright finder to match the half-frame format' });
}

// flash: reflector and tube behind a ribbed lens
const FX = 33, FY = 51.4;
{
  const fl = new THREE.Group();
  fl.add(mesh(frameZ(26, 13.6, 2.6, 23.2, 10.8, 1.5, 1.0, 0.3), M.blackGloss));
  const refl = mesh(plateZ(23.8, 11.4, 1.6, 0.15, 0.05), M.reflector); refl.position.z = 0.04; fl.add(refl);
  {
    // the reflector is a curved trough: dark where it turns away, bright along the middle
    const c = canvasOf(8, 128), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, 'rgb(70,72,78)'); g.addColorStop(0.28, 'rgb(188,190,194)'); g.addColorStop(0.5, 'rgb(246,246,246)');
    g.addColorStop(0.72, 'rgb(188,190,194)'); g.addColorStop(1, 'rgb(70,72,78)');
    x.fillStyle = g; x.fillRect(0, 0, 8, 128);
    const trough = mesh(new THREE.PlaneGeometry(23.2, 10.8), new THREE.MeshPhysicalMaterial({ map: labelTexture(c), metalness: 1, roughness: 0.22 })); trough.position.z = 0.2; trough.castShadow = false; fl.add(trough);
  }
  const tg = new THREE.CylinderGeometry(0.85, 0.85, 16, 20); tg.rotateZ(Math.PI / 2);
  const tube = mesh(tg, M.tube); tube.scale.z = 0.4; tube.position.z = 0.38; fl.add(tube);
  for (const sx of [-1, 1]) {
    const eg = new THREE.CylinderGeometry(0.95, 0.95, 1.8, 16); eg.rotateZ(Math.PI / 2);
    const end = mesh(eg, M.screw); end.scale.z = 0.4; end.position.set(sx * 8.6, 0, 0.38); end.castShadow = false; fl.add(end);
  }
  const ribs = mesh(ribbed(23.8, 11.4, 0.95, 0.2), M.fresnel); ribs.position.z = 0.62; fl.add(ribs);
  part('Flash', fl, [FX, FY, ZF - 0.05], { spec: 'Built-in flash, runs on one AAA battery' });
  ribs.castShadow = false; ribs.receiveShadow = false; tube.castShadow = false;
}

// flash switch: a small slider under the flash
{
  const sw = new THREE.Group();
  sw.add(mesh(plateZ(13, 5.2, 2.6, 0.3, 0.1), M.seam));
  const knob = mesh(plateZ(5.4, 4.0, 1.5, 1.5, 0.5), M.bodyDS); knob.position.set(3.0, 0, 0.2); sw.add(knob);
  for (let i = -1; i <= 1; i++) { const rib = mesh(new THREE.BoxGeometry(0.45, 2.4, 0.3), M.seam); rib.position.set(3.0 + i * 1.25, 0, 1.72); sw.add(rib); }
  part('Flash switch', sw, [38, 33.6, ZF - 0.05], { spec: 'Slide right to charge the flash' });

  // moulded icons: off dot on the left, flash bolt on the right
  const k = 40, c = canvasOf(13 * k, 3.4 * k), x = c.getContext('2d');
  x.strokeStyle = TONE; x.fillStyle = TONE; x.lineWidth = 0.22 * k;
  x.beginPath(); x.arc(2.4 * k, 1.7 * k, 0.9 * k, 0, Math.PI * 2); x.stroke();
  x.beginPath();
  const bx = 10.6 * k, by = 0.25 * k, u = 0.29 * k;
  x.moveTo(bx + 1.2 * u, by); x.lineTo(bx - 2.0 * u, by + 5.6 * u); x.lineTo(bx + 0.1 * u, by + 5.6 * u);
  x.lineTo(bx - 1.2 * u, by + 10 * u); x.lineTo(bx + 2.2 * u, by + 4.1 * u); x.lineTo(bx + 0.2 * u, by + 4.1 * u);
  x.closePath(); x.fill();
  const d = decal(c, 13, 3.4);
  d.position.set(38, 39.3, ZF + 0.03);
  cam.add(d);
}

// finger ridge for the right hand
part('Finger ridge', mesh(plateZ(6, 34, 3, 1.9, 0.95), M.bodyDS), [-43, 27, ZF - 0.25], { spec: 'Raised ridge for grip' });

// brand mark placeholder, moulded tone-on-tone
{
  const mark = new THREE.Group();
  const ring = mesh(new THREE.RingGeometry(2.25, 2.6, 48), M.seam); ring.position.z = 0.02; mark.add(ring);
  part('Brand mark', mark, [-38, VY, ZF], { cast: false, spec: 'Placeholder for the logo' });
}

/* ---- top ---- */
{
  // shutter release
  const sh = new THREE.Group();
  sh.add(mesh(latheY([[7.2, 0], [7.2, 0.7], [6.6, 1.3], [5.9, 1.3], [5.9, 0.3], [0, 0.3]]), M.bodyDS));
  const btn = mesh(latheY([[5.6, 0], [5.6, 2.3], [5.0, 2.9], [3.2, 2.9], [0.01, 2.55]]), M.btn);
  btn.position.y = 0.3; sh.add(btn);
  part('Shutter release', sh, [-34, H, 2], { spec: 'Large and easy to find without looking' });

  // frame counter
  const fc = new THREE.Group();
  fc.add(mesh(latheY([[4.4, 0], [4.4, 0.5], [4.0, 0.9], [3.3, 0.9], [3.2, 0.4], [0, 0.4]], 48), M.blackGloss));
  const S = 128, c = canvasOf(S, S), x = c.getContext('2d');
  x.fillStyle = '#efece5'; x.fillRect(0, 0, S, S);
  x.fillStyle = '#1a1a1a'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = `600 56px ${FONT}`; x.fillText('24', S / 2, S / 2 + 3);
  x.fillStyle = '#b3402e'; x.fillRect(S / 2 - 3, 6, 6, 16);
  const face = mesh(new THREE.CircleGeometry(3.2, 40), new THREE.MeshStandardMaterial({ map: labelTexture(c), roughness: 0.7 }));
  face.rotation.x = -Math.PI / 2; face.rotation.z = Math.PI; face.position.y = 0.41; fc.add(face);
  const dome = mesh(sphereCap(3.2, 0.6), new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.06, transmission: 1, thickness: 0.2, ior: 1.5, envMapIntensity: 0.5, specularIntensity: 0.6 }));
  dome.rotation.x = -Math.PI / 2; dome.position.y = 0.43; fc.add(dome);
  part('Frame counter', fc, [-14, H, -1], { cast: false, spec: 'Counts up to 72' });
}

{
  // rewind knob with fold-out crank
  const rw = new THREE.Group();
  let kn = knurlZ(8.4, 4.4, 44, 0.5); kn.rotateX(-Math.PI / 2);
  rw.add(mesh(kn, M.bodyDS));
  const top = mesh(latheY([[7.0, 0], [7.0, 0.45], [6.6, 0.75], [0, 0.75]]), M.bodyDS); top.position.y = 4.4; rw.add(top);
  let cr = new THREE.ExtrudeGeometry(rrShape(12, 3.8, 1.9), { depth: 0.5, bevelEnabled: true, bevelThickness: 0.3, bevelSize: 0.3, bevelOffset: -0.3, bevelSegments: 2, curveSegments: 1 });
  cr.rotateX(-Math.PI / 2); cr.translate(0, 0.3, 0); cr = crease(cr);
  const crank = mesh(cr, M.blackGloss); crank.position.set(-1.0, 5.15, 0); crank.rotation.y = 0.5; rw.add(crank);
  const pin = mesh(latheY([[1.7, 0], [1.7, 1.2], [1.3, 1.6], [0, 1.6]], 32), M.blackGloss);
  pin.position.set(-1.0 + 4.0 * Math.cos(0.5), 6.25, -4.0 * Math.sin(0.5)); rw.add(pin);
  const hub = mesh(latheY([[1.5, 0], [1.5, 0.5], [0, 0.5]], 24), M.screw);
  hub.position.set(-1.0 - 4.0 * Math.cos(0.5), 6.2, 4.0 * Math.sin(0.5)); rw.add(hub);
  part('Rewind crank', rw, [33, H, -2], { spec: 'Fold out the crank and wind the film back' });
}

/* ---- back ---- */
{
  // eyepiece
  const eye = new THREE.Group();
  eye.add(mesh(frameZ(10.6, 12.6, 2.6, 5.6, 7.6, 1.2, 1.7, 0.5), M.blackSoft));
  const gl = mesh(new THREE.ShapeGeometry(rrShape(6.0, 8.0, 1.3)), M.window); gl.position.z = 0.55; eye.add(gl);
  part('Eyepiece', back(eye), [VX, VY, ZB + 0.05], { spec: 'Finder eyepiece' });

  // flash-ready light
  const led = new THREE.Group();
  led.add(mesh(latheZ([[2.0, 0], [2.0, 0.3], [1.7, 0.5], [1.3, 0.5], [1.3, 0.2], [0, 0.2]], 32), M.blackGloss));
  const bulb = mesh(sphereCap(1.3, 0.55), M.led); bulb.position.z = 0.2; led.add(bulb);
  part('Flash-ready light', back(led), [14, VY, ZB + 0.05], { cast: false, spec: 'Glows when the flash is charged' });

  // film advance thumbwheel in its slot
  const slot = mesh(plateZ(16, 6.8, 1.2, 0.2, 0.06), M.pit);
  part('Thumbwheel slot', back(slot), [-38, 53, ZB + 0.12], { cast: false });
  let wg = knurlZ(9, 5.2, 40, 0.6); wg.rotateX(-Math.PI / 2);
  part('Film advance wheel', mesh(wg, M.wheel), [-38, 53 - 2.6, -11], { spec: 'Turn with your thumb until it stops' });

  // moulded arrow showing which way the wheel turns
  {
    const k = 40, c = canvasOf(7 * k, 3 * k), x = c.getContext('2d');
    x.fillStyle = TONE; x.strokeStyle = TONE; x.lineWidth = 0.34 * k; x.lineCap = 'round';
    x.beginPath(); x.moveTo(0.6 * k, 1.5 * k); x.lineTo(5.0 * k, 1.5 * k); x.stroke();
    x.beginPath(); x.moveTo(6.6 * k, 1.5 * k); x.lineTo(4.6 * k, 0.5 * k); x.lineTo(4.6 * k, 2.5 * k); x.closePath(); x.fill();
    const d = back(decal(c, 7, 3));
    d.position.set(-38, 46.6, ZB - 0.03);
    cam.add(d);
  }

  // thumb grip ribs
  const ribs = new THREE.Group();
  for (let i = 0; i < 5; i++) { const r = mesh(plateZ(12, 0.9, 0.44, 0.7, 0.3), M.bodyDS); r.position.set(0, i * 2.3, 0); ribs.add(r); }
  part('Thumb grip', back(ribs), [-38, 32, ZB + 0.15], { spec: 'Moulded ribs under the thumbwheel' });

  // film door outline
  part('Film door seam', back(mesh(outlineZ(98, 42, 5, 0.34, 0.12), M.seam)), [0, 4 + 21, ZB + 0.02], { cast: false, spec: 'Hinged at the right, latched at the left' });

  // moulded lettering on the door
  const k = 30, c = canvasOf(46 * k, 3 * k), x = c.getContext('2d');
  x.fillStyle = TONE; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = `500 ${1.9 * k}px ${FONT}`;
  try { x.letterSpacing = (0.22 * k) + 'px'; } catch (e) {}
  x.fillText('35mm film  ·  72 exposures', 23 * k, 1.5 * k);
  const d = back(decal(c, 46, 3));
  d.position.set(6, 9.5, ZB - 0.03);
  cam.add(d);
}

/* ---- sides ---- */
{
  // strap eyelet on the grip side
  let eg = frameZ(5.4, 10.6, 2.5, 2.0, 6.6, 1.0, 3.0, 0.8);
  part('Strap eyelet', mesh(eg, M.bodyDS), [-W / 2 - 1.45, 41, -1.5], { spec: 'For a wrist strap' });

  // door latch on the other side
  const latch = new THREE.Group();
  latch.add(mesh(plateZ(6.2, 16, 3.1, 0.3, 0.1), M.seam));
  const tab = mesh(plateZ(4.2, 7.6, 2.1, 1.3, 0.45), M.bodyDS); tab.position.set(0, 2.6, 0.2); latch.add(tab);
  for (let i = -1; i <= 1; i++) { const rib = mesh(new THREE.BoxGeometry(2.6, 0.45, 0.3), M.seam); rib.position.set(0, 2.6 + i * 1.4, 1.52); latch.add(rib); }
  latch.rotation.y = Math.PI / 2;
  part('Door latch', latch, [W / 2 - 0.05, 25, -7], { spec: 'Slide down to open the back' });
}

/* ---- bottom: flat moulded details, seen from underneath ---- */
{
  const flat = (g, m, x, z, y = -0.02) => { const o = down(mesh(g, m)); o.position.set(x, y, z); return o; };
  const bottom = new THREE.Group();
  const outline = (w, h, r, line) => { const s = rrShape(w, h, r); s.holes.push(new THREE.Path(rrShape(w - 2 * line, h - 2 * line, r - line).getPoints())); return new THREE.ShapeGeometry(s); };

  // battery door
  bottom.add(flat(outline(32, 17, 3, 0.35), M.seam, -20, 1));
  for (let i = 0; i < 4; i++) bottom.add(flat(new THREE.ShapeGeometry(rrShape(0.6, 7, 0.3)), M.seam, -31.5 + i * 1.5, 1));
  // rewind release
  bottom.add(flat(new THREE.RingGeometry(2.2, 2.9, 40), M.seam, 5, -7));
  // screws
  {
    const S = 96, c = canvasOf(S, S), x = c.getContext('2d');
    x.fillStyle = '#c9c9c6'; x.beginPath(); x.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#3a3a38'; x.lineWidth = 9; x.lineCap = 'round';
    x.beginPath(); x.moveTo(S * 0.27, S / 2); x.lineTo(S * 0.73, S / 2); x.moveTo(S / 2, S * 0.27); x.lineTo(S / 2, S * 0.73); x.stroke();
    const sm = new THREE.MeshStandardMaterial({ map: labelTexture(c), metalness: 0.9, roughness: 0.4, transparent: true });
    for (const [sx, sz] of [[-40, -10], [41, 10.5]]) {
      bottom.add(flat(new THREE.RingGeometry(1.5, 1.95, 28), M.seam, sx, sz));
      bottom.add(flat(new THREE.CircleGeometry(1.5, 28), sm, sx, sz, -0.03));
    }
  }
  bottom.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  bottom.name = 'Bottom details';
  cam.add(bottom);
  parts.push({ name: 'Battery door', object: bottom, spec: 'One AAA battery for the flash' });
  parts.push({ name: 'Rewind release', object: bottom, spec: 'Press before rewinding' });

  // moulded lettering
  const k = 30, c = canvasOf(24 * k, 6.4 * k), x = c.getContext('2d');
  x.fillStyle = TONE; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = `600 ${2.6 * k}px ${FONT}`; x.fillText('AAA', 12 * k, 1.8 * k);
  x.font = `500 ${1.6 * k}px ${FONT}`; x.fillText('1.5 V', 12 * k, 4.6 * k);
  const d = decal(c, 24, 6.4);
  d.rotation.x = Math.PI / 2;
  d.position.set(-18, -0.04, 1);
  d.userData.bottomText = true;
  cam.add(d);

  const c2 = canvasOf(30 * k, 8 * k), x2 = c2.getContext('2d');
  x2.fillStyle = TONE; x2.textAlign = 'center'; x2.textBaseline = 'middle';
  x2.font = `600 ${3.6 * k}px ${FONT}`; x2.fillText('01', 15 * k, 2.4 * k);
  x2.font = `500 ${1.6 * k}px ${FONT}`;
  try { x2.letterSpacing = (0.2 * k) + 'px'; } catch (e) {}
  x2.fillText('35mm half frame', 15 * k, 6.0 * k);
  const d2 = decal(c2, 30, 8);
  d2.rotation.x = Math.PI / 2;
  d2.position.set(27, -0.04, 1);
  cam.add(d2);
}

