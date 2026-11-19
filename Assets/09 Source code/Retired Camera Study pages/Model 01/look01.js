/* ---------- options ---------- */
const state = { color: 'butter', button: 'accent', view: 'hero' };
const COLORS = {
  butter: { body: 0xe8d384, bg: '#ead78d' },
  sage:   { body: 0xa4b596, bg: '#a9b99c' },
  lagoon: { body: 0x4a9d96, bg: '#52a39c' },
  tomato: { body: 0xd2543e, bg: '#d65b45' },
  lilac:  { body: 0xb4a5d6, bg: '#b9abd9' },
  bone:   { body: 0xe9e4d8, bg: '#e8e3d7' },
};
let envFor = null, bgRGB = [236, 234, 229];
function applyLook() {
  const c = COLORS[state.color];
  for (const m of [M.body, M.bodyDS]) m.color.setHex(c.body);
  M.seam.color.setHex(c.body).multiplyScalar(0.3);
  const accent = state.button === 'accent';
  M.btn.color.setHex(accent ? (state.color === 'lagoon' ? 0xf0e9d8 : TEAL) : c.body);
  M.btn.clearcoat = accent ? 0.55 : 0.3;
  document.documentElement.style.setProperty('--backdrop', c.bg);
  const bg = new THREE.Color(c.bg);
  bgRGB = [1, 2, 3].map(i => parseInt(c.bg.slice(i * 2 - 1, i * 2 + 1), 16));
  if (envFor !== state.color) {
    // the coloured sweep under and behind the camera tints the light that bounces onto it
    const old = scene.environment;
    scene.environment = buildStudio(0.95, bg);
    if (old) old.dispose();
    envFor = state.color;
  }
  requestRender();
}

