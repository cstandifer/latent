/* ---------- materials ---------- */
const DS = THREE.DoubleSide;
const M = {
  // molded ABS: one colour through the whole body, with a fine mould texture
  body: new THREE.MeshPhysicalMaterial({ color: 0xe9d68a, roughness: 0.5, metalness: 0, normalMap: blastN, normalScale: new THREE.Vector2(0.1, 0.1), roughnessMap: smudgePlate }),
  bodyDS: new THREE.MeshPhysicalMaterial({ color: 0xe9d68a, roughness: 0.5, metalness: 0, side: DS }),
  seam: new THREE.MeshStandardMaterial({ color: 0x777777, roughness: 0.85, side: DS, polygonOffset: true, polygonOffsetFactor: -1 }),
  btn: new THREE.MeshPhysicalMaterial({ color: 0x1b948d, roughness: 0.3, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.2, side: DS }),
  blackGloss: new THREE.MeshPhysicalMaterial({ color: 0x0e0e0f, roughness: 0.26, metalness: 0, clearcoat: 0.5, clearcoatRoughness: 0.18, side: DS }),
  blackSoft: new THREE.MeshStandardMaterial({ color: 0x0f0f10, roughness: 0.7, metalness: 0, side: DS }),
  wheel: new THREE.MeshStandardMaterial({ color: 0x19191a, roughness: 0.6, metalness: 0, side: DS }),
  pit: new THREE.MeshStandardMaterial({ color: 0x040404, roughness: 0.85, side: DS }),
  glass: new THREE.MeshPhysicalMaterial({
    color: 0xffffff, roughness: 0, metalness: 0, transmission: 1, thickness: 0.3, ior: 1.5,
    iridescence: 0.5, iridescenceIOR: 1.38, iridescenceThicknessRange: [95, 140], envMapIntensity: 1.5,
  }),
  glassInner: new THREE.MeshPhysicalMaterial({
    color: 0x1a1420, roughness: 0.02, metalness: 0, clearcoat: 1, clearcoatRoughness: 0,
    iridescence: 1, iridescenceIOR: 1.5, iridescenceThicknessRange: [230, 330], envMapIntensity: 1.3,
  }),
  window: new THREE.MeshPhysicalMaterial({
    color: 0x090b0d, roughness: 0.04, metalness: 0, clearcoat: 1, clearcoatRoughness: 0,
    iridescence: 0.5, iridescenceIOR: 1.4, iridescenceThicknessRange: [200, 380], envMapIntensity: 1.4,
  }),
  coverGlass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0, transmission: 1, thickness: 0.1, ior: 1.5, iridescence: 0.5, iridescenceIOR: 1.38, iridescenceThicknessRange: [95, 140], envMapIntensity: 1.3 }),
  reflector: new THREE.MeshPhysicalMaterial({ color: 0xe6e6e6, metalness: 1, roughness: 0.2, side: DS }),
  tube: new THREE.MeshPhysicalMaterial({ color: 0x9fabb7, roughness: 0.12, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.9 }),
  fresnel: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.07, transmission: 1, thickness: 0.3, ior: 1.5, envMapIntensity: 1.2 }),
  led: new THREE.MeshPhysicalMaterial({ color: 0xff5a36, roughness: 0.2, emissive: 0xff3b12, emissiveIntensity: 0.8, clearcoat: 1 }),
  screw: new THREE.MeshPhysicalMaterial({ color: 0xb4b4b2, metalness: 1, roughness: 0.42, side: DS }),
};
const TEAL = 0x1b948d;

