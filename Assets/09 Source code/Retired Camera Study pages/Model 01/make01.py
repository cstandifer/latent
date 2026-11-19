"""Assembles camera 01's page from camera 02's rendering engine plus 01's own parts, materials and colours."""
import pathlib

here = pathlib.Path(__file__).parent
src = (here.parent / "cam02" / "index.html").read_text()


def between(text, start, end):
    i = text.index(start)
    j = text.index(end, i)
    return i, j


def swap(text, start, end, new):
    i, j = between(text, start, end)
    return text[:i] + new + text[j:]


def rep(text, a, b):
    assert text.count(a) == 1, (text.count(a), a[:70])
    return text.replace(a, b)


out = src
# page chrome
out = rep(out, "<title>Model 02 Camera Study</title>", "<title>Model 01 Camera Study</title>")
out = rep(out, "  --muted: #7a7872;", "  --muted: rgba(28, 28, 26, 0.66);")
out = rep(out, "  --line: #d2cfc8;", "  --line: rgba(28, 28, 26, 0.16);")
out = rep(out, "  --backdrop: #eceae5;", "  --backdrop: #ead78d;")
out = rep(out, "body {\n  background: var(--backdrop);", "body {\n  background: var(--backdrop);\n  transition: background-color 0.35s ease;")
out = swap(out, '<canvas id="stage"', '<script type="importmap">', (here / "markup01.html").read_text())

# studio: the sweep under and behind the camera takes the backdrop colour
out = rep(out, "function buildStudio(floorValue = 0.95) {", "function buildStudio(floorValue = 0.95, tint = null) {")
out = rep(out, "  const plane = (w, h, pos, v, soft) => {\n    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(v),",
          "  const plane = (w, h, pos, v, soft, col) => {\n    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: col ? col.clone().multiplyScalar(v) : new THREE.Color().setScalar(v),")
out = rep(out, "  plane(64, 64, [0, -12, 0], floorValue);     // floor", "  plane(64, 64, [0, -12, 0], tint ? 1.15 : floorValue, false, tint);     // floor")
out = rep(out, "  plane(64, 64, [0, 0, -31], 0.72);     // back of the sweep", "  plane(64, 64, [0, 0, -31], tint ? 0.9 : 0.72, false, tint);     // back of the sweep")
out = swap(out, "scene.environment = buildStudio();", "scene.environmentIntensity = 0.74;", "")
# plastic needs more light from above and behind than the metal camera did
out = rep(out, "  plane(28, 20, [-7, 22, -10], 2.5, true);   // overhead, set back and left", "  plane(30, 24, [-5, 22, -6], 4.2, true);   // overhead\n  plane(46, 18, [0, 10, -29], 1.5, true);   // back fill")
out = rep(out, "  const s = new THREE.Scene();\n  const grad = (() => {", "  const s = new THREE.Scene();\n  if (tint) tint = tint.clone().lerp(new THREE.Color(1, 1, 1), 0.35); // bounce light is paler than the sweep itself\n  const grad = (() => {")
out = rep(out, "const TARGET = new THREE.Vector3(0, 3.0, 0.5);", "const TARGET = new THREE.Vector3(0, 2.75, 0.2);")

# materials, camera, options
out = swap(out, "/* ---------- materials ---------- */", "/* ---------- geometry helpers (all dimensions in millimetres) ---------- */", (here / "materials01.js").read_text())
out = swap(out, "/* ---------- the camera, part by part ---------- */", "/* ---------- baked contact shadow on the floor ---------- */", (here / "camera01.js").read_text())
out = swap(out, "/* ---------- options ---------- */", "/* ---------- camera, controls, views ---------- */", (here / "look01.js").read_text())

# framing, api
out = rep(out, "const fitDistance = aspect => Math.max(47, 66 / aspect);", "const fitDistance = aspect => Math.max(45, 63 / aspect);")
out = rep(out, "window.cam02 = {", "window.cam01 = {")
out = rep(out, "    const BG = [236, 234, 229];", "    const BG = bgRGB;")
out = rep(out, "      const dist = camera.position.distanceTo(TARGET), zn = dist - 14, zf = dist + 16;", "      const dist = camera.position.distanceTo(TARGET), zn = dist - 14, zf = dist + 16;")

(here / "index.html").write_text(out)
print("built", len(out))
