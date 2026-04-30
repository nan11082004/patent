// ═══════════════════════════════════════════════════════════
//  HYBRID STREETLIGHT — CINEMATIC 3D ENGINE v2
//  Three.js r128 + GSAP 3 + ScrollTrigger
// ═══════════════════════════════════════════════════════════

'use strict';

/* ── Helpers ── */
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const rnd = (a, b) => a + Math.random() * (b - a);

/* ── Navbar scroll class ── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ══════════════════════════════════════════════════════
   GSAP Registration
══════════════════════════════════════════════════════ */
gsap.registerPlugin(ScrollTrigger);

/* ══════════════════════════════════════════════════════
   SCENE STATE — all animation state lives here
══════════════════════════════════════════════════════ */
const STATE = {
  scene: 'hero',        // hero | solar | wind | vibration | battery | night
  timeOfDay: 0.1,       // 0=dark  0.1=day  1=sunset  2=night
  solarGlow: 0,
  windSpeed: 0,
  vibrationActive: false,
  batteryLevel: 0,
  ledOn: false,
  camPos: new THREE.Vector3(0, 3, 14),
  camTarget: new THREE.Vector3(0, 2, 0),
  camPosTarget: new THREE.Vector3(0, 3, 14),
  camLookTarget: new THREE.Vector3(0, 2, 0),
  mouseX: 0, mouseY: 0,
};

/* ══════════════════════════════════════════════════════
   THREE.JS SCENE SETUP
══════════════════════════════════════════════════════ */
const canvas = document.getElementById('main-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(52, innerWidth / innerHeight, 0.1, 300);
camera.position.set(0, 3, 14);
camera.lookAt(0, 2, 0);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

window.addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
});

/* ── Mouse parallax ── */
window.addEventListener('mousemove', e => {
  STATE.mouseX = (e.clientX / innerWidth - 0.5) * 2;
  STATE.mouseY = (e.clientY / innerHeight - 0.5) * 2;
}, { passive: true });

/* ── Sky colors by time of day ── */
const SKY_COLORS = {
  day: { bg: 0x061c10, fog: 0x061c10, ambient: 0x223311, sun: 0xffffcc },
  sunset: { bg: 0x1a0a05, fog: 0x200810, ambient: 0x331a08, sun: 0xff7722 },
  night: { bg: 0x010508, fog: 0x010508, ambient: 0x000a14, sun: 0x112244 },
};
const fogInst = new THREE.Fog(0x061c10, 18, 80);
scene.fog = fogInst;

/* ══════════════════════════════════════════════════════
   LIGHTS
══════════════════════════════════════════════════════ */
const ambientLight = new THREE.AmbientLight(0x223311, 1.8);
scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(0xffffcc, 2.5);
sunLight.position.set(6, 12, 6);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.far = 35;
sunLight.shadow.camera.left = -10;
sunLight.shadow.camera.right = 10;
sunLight.shadow.camera.top = 10;
sunLight.shadow.camera.bottom = -10;
scene.add(sunLight);

const blueRim = new THREE.PointLight(0x0044aa, 1.2, 30);
blueRim.position.set(-6, 4, 6);
scene.add(blueRim);

const ledSpot = new THREE.SpotLight(0xffffcc, 0, 15, Math.PI * 0.35, 0.5, 1.5);
ledSpot.position.set(2.2, 4.3, 0);
ledSpot.target.position.set(2.2, -4, 0);
ledSpot.castShadow = false;
scene.add(ledSpot);
scene.add(ledSpot.target);

const ledPoint = new THREE.PointLight(0xffffaa, 0, 10);
ledPoint.position.set(2.2, 3.8, 0);
scene.add(ledPoint);

/* ══════════════════════════════════════════════════════
   GROUND PLANE
══════════════════════════════════════════════════════ */
const groundGeo = new THREE.PlaneGeometry(60, 60, 1, 1);
const groundMat = new THREE.MeshStandardMaterial({ color: 0x0a1a0e, roughness: 0.95, metalness: 0 });
const ground = new THREE.Mesh(groundGeo, groundMat);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -4.4;
ground.receiveShadow = true;
scene.add(ground);

// Ground glow disc
const glowGeo = new THREE.CircleGeometry(5, 64);
const glowMat = new THREE.MeshBasicMaterial({ color: 0x00ff88, transparent: true, opacity: 0, side: THREE.DoubleSide });
const groundGlow = new THREE.Mesh(glowGeo, glowMat);
groundGlow.rotation.x = -Math.PI / 2;
groundGlow.position.y = -4.38;
scene.add(groundGlow);

/* ══════════════════════════════════════════════════════
   POLE ASSEMBLY
══════════════════════════════════════════════════════ */
const poleGroup = new THREE.Group();
scene.add(poleGroup);

function makeMat(color, emissive = 0x000000, eI = 0, metalness = 0.55, roughness = 0.35) {
  return new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: eI, metalness, roughness });
}

// Pole shaft
const poleM = new THREE.Mesh(
  new THREE.CylinderGeometry(0.11, 0.17, 8.2, 18),
  makeMat(0x1a3a22, 0x004422, 0.05)
);
poleM.castShadow = true;
poleGroup.add(poleM);

// Base plate
const baseM = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.58, 0.38, 18), makeMat(0x0d241a));
baseM.position.y = -4.2;
baseM.castShadow = true;
poleGroup.add(baseM);

// Vibration module (glowing ring at base)
const vibMat = makeMat(0x1a2a1c, 0xff6b35, 0.0);
const vibMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.14, 18), vibMat);
vibMesh.position.y = -3.86;
poleGroup.add(vibMesh);

// Cross arm
const armGeo = new THREE.CylinderGeometry(0.055, 0.055, 2.8, 8);
armGeo.applyMatrix4(new THREE.Matrix4().makeRotationZ(Math.PI / 2));
const armM = new THREE.Mesh(armGeo, makeMat(0x1a3a22, 0x004422, 0.04));
armM.position.set(1.2, 4.3, 0);
poleGroup.add(armM);

// LED housing
const ledHouseMat = makeMat(0x0a1e10, 0xffffff, 0.0);
const ledHouseM = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.18, 0.38), ledHouseMat);
ledHouseM.position.set(2.2, 4.3, 0);
ledHouseM.castShadow = true;
poleGroup.add(ledHouseM);

// Solar panel
const solarMat = makeMat(0x001233, 0x0055dd, 0.3, 0.3, 0.5);
const solarM = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.05, 0.85), solarMat);
solarM.position.set(0.55, 5.3, 0);
solarM.rotation.x = -Math.PI / 7;
solarM.castShadow = true;
poleGroup.add(solarM);

// Solar panel cell grid overlay
const solarGridMat = new THREE.MeshBasicMaterial({ color: 0x0033aa, transparent: true, opacity: 0.4, wireframe: true });
const solarGrid = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.01, 0.83), solarGridMat);
solarGrid.position.copy(solarM.position.clone().add(new THREE.Vector3(0, 0.04, 0)));
solarGrid.rotation.copy(solarM.rotation);
poleGroup.add(solarGrid);

// Battery housing
const battMat = makeMat(0x0d2218, 0x00ff44, 0.15);
const battM = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.88, 0.24), battMat);
battM.position.set(-0.25, -0.5, 0);
battM.castShadow = true;
poleGroup.add(battM);

// Controller box
const ctrlMat = makeMat(0x08100a, 0xa78bfa, 0.3);
const ctrlM = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.14), ctrlMat);
ctrlM.position.set(0.27, 0.5, 0);
poleGroup.add(ctrlM);

// Turbine hub
const hubM = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 14), makeMat(0x1a4030, 0x00ff88, 0.35));
hubM.position.set(0, 6.5, 0);
poleGroup.add(hubM);

// Turbine blade group (VAWT)
const turbineGroup = new THREE.Group();
turbineGroup.position.set(0, 6.5, 0);
const bladeShape = new THREE.Shape();
bladeShape.moveTo(0, 0);
bladeShape.quadraticCurveTo(0.13, 0.45, 0.065, 1.0);
bladeShape.quadraticCurveTo(0, 1.1, -0.065, 1.0);
bladeShape.quadraticCurveTo(-0.13, 0.45, 0, 0);
const bladeGeo = new THREE.ShapeGeometry(bladeShape);
const bladeMat = new THREE.MeshStandardMaterial({ color: 0x00aa55, emissive: 0x004422, emissiveIntensity: 0.2, side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
for (let i = 0; i < 3; i++) {
  const angle = (Math.PI * 2 / 3) * i;
  const blade = new THREE.Mesh(bladeGeo, bladeMat);
  blade.rotation.z = angle;
  blade.position.set(Math.sin(angle) * 0.42, Math.cos(angle) * 0.42, 0);
  turbineGroup.add(blade);
}
poleGroup.add(turbineGroup);

/* ══════════════════════════════════════════════════════
   STARS
══════════════════════════════════════════════════════ */
const starsGeo = new THREE.BufferGeometry();
const starCount = 1200;
const starPos = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  starPos[i * 3] = rnd(-90, 90);
  starPos[i * 3 + 1] = rnd(-20, 70);
  starPos[i * 3 + 2] = rnd(-90, -5);
}
starsGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const starsMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.12, transparent: true, opacity: 0 });
const stars = new THREE.Points(starsGeo, starsMat);
scene.add(stars);

/* ══════════════════════════════════════════════════════
   SUN SPHERE
══════════════════════════════════════════════════════ */
const sunMesh = new THREE.Mesh(
  new THREE.SphereGeometry(1.2, 24, 24),
  new THREE.MeshBasicMaterial({ color: 0xFFFF88, transparent: true, opacity: 0 })
);
sunMesh.position.set(8, 14, -15);
scene.add(sunMesh);

// Sun halo rings
const sunHaloMat = new THREE.MeshBasicMaterial({ color: 0xFFDD44, transparent: true, opacity: 0, side: THREE.DoubleSide });
const sunHalo = new THREE.Mesh(new THREE.RingGeometry(1.4, 2.8, 32), sunHaloMat);
sunMesh.add(sunHalo);
sunHalo.lookAt(camera.position);

/* ══════════════════════════════════════════════════════
   SUNLIGHT RAYS (cone shafts)
══════════════════════════════════════════════════════ */
const rayGroup = new THREE.Group();
scene.add(rayGroup);
const rayMat = new THREE.MeshBasicMaterial({
  color: 0xffffcc, transparent: true, opacity: 0,
  blending: THREE.AdditiveBlending, depthWrite: false
});
for (let i = 0; i < 6; i++) {
  const h = rnd(3, 7);
  const rayGeo = new THREE.CylinderGeometry(0.02, rnd(0.15, 0.4), h, 6, 1, true);
  const ray = new THREE.Mesh(rayGeo, rayMat.clone());
  ray.position.set(rnd(0.2, 0.8), 5.3 + h * 0.5, rnd(-0.3, 0.3));
  ray.rotation.x = rnd(-0.1, 0.1);
  ray.rotation.z = rnd(-0.05, 0.05);
  rayGroup.add(ray);
}

/* ══════════════════════════════════════════════════════
   WIND STREAKS
══════════════════════════════════════════════════════ */
const windStreaks = [];
const windGroup = new THREE.Group();
scene.add(windGroup);

for (let i = 0; i < 20; i++) {
  const len = rnd(0.6, 2.5);
  const points = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(len, 0, 0)];
  const geo = new THREE.BufferGeometry().setFromPoints(points);
  const mat = new THREE.LineBasicMaterial({ color: 0x00ddff, transparent: true, opacity: 0, linewidth: 1 });
  const line = new THREE.Line(geo, mat);
  line.position.set(rnd(-4, -1), rnd(5.5, 7.5), rnd(-1.5, 1.5));
  windGroup.add(line);
  windStreaks.push({ line, speed: rnd(0.04, 0.12), len, startX: rnd(-4, -1) });
}

/* ══════════════════════════════════════════════════════
   ROAD + CARS
══════════════════════════════════════════════════════ */
const roadGroup = new THREE.Group();
roadGroup.visible = false;
scene.add(roadGroup);

// Road surface
const roadMat = new THREE.MeshStandardMaterial({ color: 0x111822, roughness: 0.95 });
const roadMesh = new THREE.Mesh(new THREE.BoxGeometry(40, 0.08, 3.4), roadMat);
roadMesh.position.set(0, -4.4, -2.5);
roadGroup.add(roadMesh);

// Lane markings
for (let i = -5; i <= 5; i++) {
  const markMat = new THREE.MeshBasicMaterial({ color: 0xdddd44, transparent: true, opacity: 0.7 });
  const mark = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.01, 0.1), markMat);
  mark.position.set(i * 4, -4.35, -2.5);
  roadGroup.add(mark);
}

// Cars
const carColors = [0xcc2222, 0x2244cc, 0x228833, 0xccaa00, 0x884488, 0x226688];
const cars = [];
for (let i = 0; i < 5; i++) {
  const cg = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: carColors[i % carColors.length], metalness: 0.6, roughness: 0.4 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.38, 0.7), bodyMat);
  body.position.y = 0.19;
  cg.add(body);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.28, 0.66), new THREE.MeshStandardMaterial({ color: 0x223344, metalness: 0.4, roughness: 0.5 }));
  cabin.position.set(-0.15, 0.53, 0);
  cg.add(cabin);
  // headlights
  const hMat = new THREE.MeshBasicMaterial({ color: 0xffffcc });
  const hl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.1), hMat);
  hl.position.set(0.72, 0.28, 0.22);
  cg.add(hl.clone());
  hl.position.z = -0.22;
  cg.add(hl);
  cg.position.set(-18 + i * 7.5, -4.0, -2.5 + rnd(-0.2, 0.2));
  roadGroup.add(cg);
  cars.push({ group: cg, speed: rnd(0.04, 0.12), lane: rnd(-0.3, 0.3) });
}

/* ══════════════════════════════════════════════════════
   VIBRATION RINGS
══════════════════════════════════════════════════════ */
const vibRings = [];
const vibGroup = new THREE.Group();
vibGroup.position.y = -4.35;
vibGroup.rotation.x = -Math.PI / 2;
scene.add(vibGroup);

for (let i = 0; i < 6; i++) {
  const rg = new THREE.Mesh(
    new THREE.RingGeometry(0.1, 0.22, 48),
    new THREE.MeshBasicMaterial({ color: 0xff6b35, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  vibGroup.add(rg);
  vibRings.push({ mesh: rg, t: i / 6 });
}

/* ══════════════════════════════════════════════════════
   ENERGY PARTICLE STREAMS
══════════════════════════════════════════════════════ */
class EnergyStream {
  constructor(pathPoints, color, count = 18) {
    this.path = new THREE.CatmullRomCurve3(pathPoints);
    this.count = count;
    this.offsets = Array.from({ length: count }, (_, i) => i / count);
    this.active = false;

    const geo = new THREE.BufferGeometry();
    this.positions = new Float32Array(count * 3);
    this.sizes = new Float32Array(count);
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(this.sizes, 1));

    // Custom shader material for size-varying particles
    this.mat = new THREE.PointsMaterial({
      color,
      size: 0.14,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.points = new THREE.Points(geo, this.mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
  }

  update(speed = 0.006, bright = 0.85) {
    if (!this.active) return;
    this.offsets = this.offsets.map(o => (o + speed) % 1);
    this.offsets.forEach((o, i) => {
      const pt = this.path.getPoint(o);
      this.positions[i * 3] = pt.x;
      this.positions[i * 3 + 1] = pt.y;
      this.positions[i * 3 + 2] = pt.z;
    });
    this.points.geometry.attributes.position.needsUpdate = true;
    this.mat.opacity = lerp(this.mat.opacity, bright, 0.1);
  }

  fadeOut() {
    this.mat.opacity = lerp(this.mat.opacity, 0, 0.08);
    if (!this.active) return;
    this.offsets.forEach((o, i) => {
      const pt = this.path.getPoint(o);
      this.positions[i * 3] = pt.x;
      this.positions[i * 3 + 1] = pt.y;
      this.positions[i * 3 + 2] = pt.z;
    });
    this.points.geometry.attributes.position.needsUpdate = true;
  }

  show() { this.active = true; }
  hide() { this.active = false; this.mat.opacity = 0; }
}

// Battery position
const BATT_POS = new THREE.Vector3(-0.25, -0.5, 0);

// Solar → Battery stream
const solarStream = new EnergyStream(
  [new THREE.Vector3(0.55, 5.3, 0), new THREE.Vector3(0.3, 3.5, 0), new THREE.Vector3(0, 1.5, 0), BATT_POS.clone()],
  0xFFD700, 22
);

// Wind → Battery stream
const windStream = new EnergyStream(
  [new THREE.Vector3(0, 6.5, 0), new THREE.Vector3(-0.1, 4.5, 0), new THREE.Vector3(-0.15, 2, 0), BATT_POS.clone()],
  0x00d4ff, 22
);

// Vibration → Battery stream
const vibStream = new EnergyStream(
  [new THREE.Vector3(0, -3.8, 0), new THREE.Vector3(-0.1, -2, 0), new THREE.Vector3(-0.2, 0, 0), BATT_POS.clone()],
  0xff6b35, 18
);

// Battery → LED stream
const ledStream = new EnergyStream(
  [BATT_POS.clone(), new THREE.Vector3(0, 2, 0), new THREE.Vector3(1.2, 3.8, 0), new THREE.Vector3(2.2, 4.3, 0)],
  0xffffff, 14
);

/* ══════════════════════════════════════════════════════
   BATTERY FILL MESH (inside battery)
══════════════════════════════════════════════════════ */
const battFillMat = new THREE.MeshBasicMaterial({ color: 0x00ff66, transparent: true, opacity: 0.85 });
const battFillGeo = new THREE.BoxGeometry(0.18, 0.001, 0.18); // starts tiny in Y
const battFillM = new THREE.Mesh(battFillGeo, battFillMat);
battFillM.position.copy(BATT_POS.clone().add(new THREE.Vector3(0, -0.43, 0)));
scene.add(battFillM);

/* ══════════════════════════════════════════════════════
   CAMERA POSITIONS PER SCENE
══════════════════════════════════════════════════════ */
const CAM_CONFIGS = {
  hero: { pos: [0, 3, 14], look: [0, 2, 0] },
  solar: { pos: [3, 6, 9], look: [0.5, 5.3, 0] },
  wind: { pos: [-2, 7.5, 8], look: [0, 6.5, 0] },
  vibration: { pos: [5, -2, 9], look: [0, -3.5, -2] },
  battery: { pos: [2, 1.5, 7], look: [-0.2, -0.5, 0] },
  night: { pos: [0, 3, 13], look: [0, 1, 0] },
};

function setCamTarget(key) {
  const c = CAM_CONFIGS[key];
  STATE.camPosTarget.set(...c.pos);
  STATE.camLookTarget.set(...c.look);
}

/* ══════════════════════════════════════════════════════
   ACTIVATE SCENES — called by ScrollTrigger
══════════════════════════════════════════════════════ */
function activateHero(prog) {
  STATE.scene = 'hero';
  setCamTarget('hero');
  solarStream.hide(); windStream.hide(); vibStream.hide();
  ledStream.hide();
  roadGroup.visible = false;
  vibMesh.material.emissiveIntensity = 0;
  sunMesh.material.opacity = 0;
  rayGroup.children.forEach(r => r.material.opacity = 0);
  windStreaks.forEach(s => s.line.material.opacity = 0);
  starsMat.opacity = 0;
  updateHUD('⚡ Hybrid Streetlight System', prog);
}

function activateSolar(prog) {
  STATE.scene = 'solar';
  setCamTarget('solar');
  solarStream.show();
  windStream.hide(); vibStream.hide(); ledStream.hide();
  roadGroup.visible = false;
  vibMesh.material.emissiveIntensity = 0;
  windStreaks.forEach(s => s.line.material.opacity = 0);
  starsMat.opacity = 0;
  STATE.solarGlow = prog;
  const sunOpacity = clamp(prog * 2, 0, 1);
  sunMesh.material.opacity = sunOpacity * 0.95;
  sunHaloMat.opacity = sunOpacity * 0.4;
  rayGroup.children.forEach(r => r.material.opacity = sunOpacity * 0.18);
  solarMat.emissiveIntensity = 0.2 + prog * 0.8;
  sunLight.intensity = 1.5 + prog * 2;
  updateHUD('☀️ Solar Energy Generation', prog);
  setDotActive(1);
}

function activateWind(prog) {
  STATE.scene = 'wind';
  setCamTarget('wind');
  solarStream.hide(); vibStream.hide(); ledStream.hide();
  windStream.show();
  roadGroup.visible = false;
  vibMesh.material.emissiveIntensity = 0;
  starsMat.opacity = 0;
  sunMesh.material.opacity = 0.3;
  rayGroup.children.forEach(r => r.material.opacity = 0.04);
  STATE.windSpeed = 0.5 + prog * 2.5;
  windStreaks.forEach(s => s.line.material.opacity = clamp(prog * 1.5, 0, 0.75));
  solarMat.emissiveIntensity = 0.15;
  updateHUD('🌀 Wind Energy Generation', prog);
  setDotActive(2);
}

function activateVibration(prog) {
  STATE.scene = 'vibration';
  setCamTarget('vibration');
  solarStream.hide(); windStream.hide(); ledStream.hide();
  vibStream.show();
  roadGroup.visible = true;
  sunMesh.material.opacity = 0;
  rayGroup.children.forEach(r => r.material.opacity = 0);
  windStreaks.forEach(s => s.line.material.opacity = 0);
  starsMat.opacity = 0;
  STATE.vibrationActive = prog > 0.1;
  vibMesh.material.emissiveIntensity = clamp(prog * 1.5, 0, 0.8);
  updateHUD('📳 Vibration Energy Harvesting', prog);
  setDotActive(3);
}

function activateBattery(prog) {
  STATE.scene = 'battery';
  setCamTarget('battery');
  solarStream.show(); windStream.show(); vibStream.show();
  ledStream.hide();
  roadGroup.visible = true;
  STATE.batteryLevel = prog;
  sunMesh.material.opacity = 0.2;
  rayGroup.children.forEach(r => r.material.opacity = 0.05);

  // Update battery fill
  const scaleY = 0.01 + prog * 0.86;
  battFillM.scale.y = scaleY * 1000;
  battFillM.position.y = -0.5 - 0.44 + (scaleY * 0.86) / 2;

  // Update HTML battery UI
  const pct = Math.round(prog * 100);
  const uiFill = document.getElementById('batt-ui-fill');
  const uiPct = document.getElementById('batt-ui-pct');
  if (uiFill) uiFill.style.width = pct + '%';
  if (uiPct) uiPct.textContent = pct + '%';

  battMat.emissiveIntensity = 0.15 + prog * 0.8;
  updateHUD('🔋 Energy Storage Charging...', prog);
  setDotActive(4);
}

function activateNight(prog) {
  STATE.scene = 'night';
  setCamTarget('night');
  solarStream.hide(); windStream.hide(); vibStream.hide();
  ledStream.show();
  roadGroup.visible = false;
  STATE.ledOn = prog > 0.2;
  sunMesh.material.opacity = 0;
  rayGroup.children.forEach(r => r.material.opacity = 0);
  windStreaks.forEach(s => s.line.material.opacity = 0);

  // Stars appear
  starsMat.opacity = clamp(prog * 2.5, 0, 0.85);

  // Sky gets dark
  const nightProg = prog;
  const bgR = lerp(0x06 / 255, 0x01 / 255, nightProg);
  const bgG = lerp(0x1c / 255, 0x05 / 255, nightProg);
  const bgB = lerp(0x10 / 255, 0x08 / 255, nightProg);
  renderer.setClearColor(new THREE.Color(bgR, bgG, bgB), 1);
  fogInst.color.setRGB(bgR * 0.5, bgG * 0.5, bgB * 0.5);

  // LED activates
  const ledBright = clamp((prog - 0.2) * 2.5, 0, 1);
  ledSpot.intensity = ledBright * 4;
  ledPoint.intensity = ledBright * 3;
  ledHouseMat.emissiveIntensity = ledBright;
  groundGlow.material.opacity = ledBright * 0.1;

  // Sun dims completely
  sunLight.intensity = lerp(2.5, 0.1, prog);
  ambientLight.intensity = lerp(1.8, 0.5, prog);
  ambientLight.color.setHex(prog > 0.5 ? 0x0a1a2a : 0x223311);

  updateHUD(prog > 0.2 ? '💡 Smart Lighting · AUTO ON' : '🌆 Day → Night Transition', prog);
  setDotActive(5);
}

/* ══════════════════════════════════════════════════════
   HUD & DOT HELPERS
══════════════════════════════════════════════════════ */
function updateHUD(label, prog) {
  const el = document.getElementById('hud-label');
  const bar = document.getElementById('hud-bar');
  if (el) el.textContent = label;
  if (bar) bar.style.width = Math.round(prog * 100) + '%';
}

function setDotActive(idx) {
  document.querySelectorAll('.sdot').forEach((d, i) => d.classList.toggle('active', i === idx));
}

/* ══════════════════════════════════════════════════════
   GSAP SCROLL TRIGGERS
══════════════════════════════════════════════════════ */
function setupScrollTriggers() {
  ScrollTrigger.create({
    trigger: '#s-hero',
    start: 'top top',
    end: 'bottom top',
    onEnter: () => { activateHero(0); setDotActive(0); },
    onEnterBack: () => { activateHero(1); setDotActive(0); },
  });

  ScrollTrigger.create({
    trigger: '#s-solar',
    start: 'top center',
    end: 'bottom center',
    onUpdate: self => activateSolar(self.progress),
    onEnterBack: self => activateSolar(self.progress),
  });

  ScrollTrigger.create({
    trigger: '#s-wind',
    start: 'top center',
    end: 'bottom center',
    onUpdate: self => activateWind(self.progress),
    onEnterBack: self => activateWind(self.progress),
  });

  ScrollTrigger.create({
    trigger: '#s-vibration',
    start: 'top center',
    end: 'bottom center',
    onUpdate: self => activateVibration(self.progress),
    onEnterBack: self => activateVibration(self.progress),
  });

  ScrollTrigger.create({
    trigger: '#s-battery',
    start: 'top center',
    end: 'bottom center',
    onUpdate: self => activateBattery(self.progress),
    onEnterBack: self => activateBattery(self.progress),
  });

  ScrollTrigger.create({
    trigger: '#s-night',
    start: 'top center',
    end: 'bottom center',
    onUpdate: self => activateNight(self.progress),
    onEnterBack: self => activateNight(self.progress),
  });

  // Reset to daytime after night
  ScrollTrigger.create({
    trigger: '#s-advantages',
    start: 'top center',
    onEnter: () => {
      ledSpot.intensity = 0;
      ledPoint.intensity = 0;
      sunLight.intensity = 2.5;
      ambientLight.intensity = 1.8;
      ambientLight.color.setHex(0x223311);
      renderer.setClearColor(0x061c10, 1);
      starsMat.opacity = 0;
      solarStream.hide(); windStream.hide();
      vibStream.hide(); ledStream.hide();
      roadGroup.visible = false;
    }
  });
}

/* ══════════════════════════════════════════════════════
   SIMULATE BUTTON — auto-scroll through all scenes
══════════════════════════════════════════════════════ */
function runSimulation() {
  const sections = ['#s-solar', '#s-wind', '#s-vibration', '#s-battery', '#s-night'];
  let delay = 0;
  sections.forEach((id, i) => {
    delay += i === 0 ? 0.3 : 2.5;
    gsap.to(window, {
      scrollTo: { y: id, autoKill: false },
      duration: 1.8,
      ease: 'power2.inOut',
      delay,
    });
  });
}

// Only register scrollTo plugin if available, else fallback
function scrollToSection(id) {
  try {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  } catch (e) { }
}

document.getElementById('sim-btn')?.addEventListener('click', () => {
  document.querySelector('#s-solar')?.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    const sects = ['#s-wind', '#s-vibration', '#s-battery', '#s-night'];
    let t = 0;
    sects.forEach((id, i) => {
      t += 2800 + i * 200;
      setTimeout(() => {
        document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
      }, t);
    });
  }, 800);
});

document.getElementById('sim-btn-hero')?.addEventListener('click', () => {
  document.getElementById('sim-btn')?.click();
});

/* ── Scene dot navigation ── */
const DOT_TARGETS = ['#s-hero', '#s-solar', '#s-wind', '#s-vibration', '#s-battery', '#s-night'];
document.querySelectorAll('.sdot').forEach((dot, i) => {
  dot.addEventListener('click', () => {
    document.querySelector(DOT_TARGETS[i])?.scrollIntoView({ behavior: 'smooth' });
  });
});

/* ══════════════════════════════════════════════════════
   MAIN ANIMATION LOOP
══════════════════════════════════════════════════════ */
let clock = new THREE.Clock();

// Set initial clear color
renderer.setClearColor(0x061c10, 1);

function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();
  const t = clock.elapsedTime;

  /* ── Camera smooth follow ── */
  const mouseOffsetX = STATE.mouseX * 0.6;
  const mouseOffsetY = STATE.mouseY * 0.25;

  STATE.camPos.x = lerp(STATE.camPos.x, STATE.camPosTarget.x + mouseOffsetX, 0.04);
  STATE.camPos.y = lerp(STATE.camPos.y, STATE.camPosTarget.y + mouseOffsetY * 0.3, 0.04);
  STATE.camPos.z = lerp(STATE.camPos.z, STATE.camPosTarget.z, 0.04);
  camera.position.copy(STATE.camPos);

  const lookX = lerp(camera.getWorldDirection(new THREE.Vector3()).x, STATE.camLookTarget.x, 0.05);
  camera.lookAt(
    lerp(camera.position.x + camera.getWorldDirection(new THREE.Vector3()).x * 5, STATE.camLookTarget.x, 0.05),
    lerp(camera.position.y + camera.getWorldDirection(new THREE.Vector3()).y * 5, STATE.camLookTarget.y, 0.05),
    STATE.camLookTarget.z
  );

  /* ── Turbine rotation ── */
  turbineGroup.rotation.z += 0.008 * (0.3 + STATE.windSpeed);

  /* ── Pole gentle sway ── */
  poleGroup.rotation.y = Math.sin(t * 0.2) * 0.015;

  /* ── Sun bob ── */
  sunMesh.position.y = 14 + Math.sin(t * 0.3) * 0.3;
  sunHalo.lookAt(camera.position);
  const sunPulse = 0.9 + Math.sin(t * 2) * 0.1;
  sunMesh.scale.setScalar(sunPulse);

  /* ── LED flicker / glow ── */
  if (STATE.ledOn) {
    const flicker = 1 + Math.sin(t * 18) * 0.04;
    ledPoint.intensity = Math.max(0, ledPoint.intensity) * flicker;
    ledHouseMat.emissiveIntensity = 0.85 * flicker;
  }

  /* ── Battery mat pulse ── */
  if (STATE.batteryLevel > 0.1) {
    battMat.emissiveIntensity = 0.2 + Math.sin(t * 2) * 0.1 + STATE.batteryLevel * 0.5;
  }

  /* ── Solar panel glow ── */
  solarMat.emissiveIntensity += (STATE.solarGlow * 0.5 - solarMat.emissiveIntensity) * 0.05;

  /* ── Solar rays animate ── */
  rayGroup.children.forEach((r, i) => {
    r.position.x = 0.55 + Math.sin(t * 0.8 + i) * 0.25;
    r.scale.x = 0.9 + Math.sin(t * 1.5 + i * 1.3) * 0.1;
  });

  /* ── Wind streaks ── */
  windStreaks.forEach(s => {
    s.line.position.x += s.speed * (0.5 + STATE.windSpeed * 0.6);
    if (s.line.position.x > 4) {
      s.line.position.x = -4;
      s.line.position.y = rnd(5.5, 7.5);
      s.line.position.z = rnd(-1.5, 1.5);
    }
  });

  /* ── Cars move ── */
  if (roadGroup.visible) {
    cars.forEach(c => {
      c.group.position.x += c.speed;
      if (c.group.position.x > 22) c.group.position.x = -22;
    });
  }

  /* ── Vibration rings ── */
  if (STATE.vibrationActive) {
    const vibPulse = cars.some(c => Math.abs(c.group.position.x) < 3);
    vibRings.forEach(r => {
      r.t = (r.t + 0.009) % 1;
      const scale = 1 + r.t * 10;
      r.mesh.scale.setScalar(scale);
      r.mesh.material.opacity = Math.max(0, (1 - r.t) * 0.65);
    });
  } else {
    vibRings.forEach(r => r.mesh.material.opacity *= 0.9);
  }

  /* ── Controller blink ── */
  ctrlMat.emissiveIntensity = 0.2 + Math.abs(Math.sin(t * 2.5)) * 0.4;

  /* ── Energy streams ── */
  if (solarStream.active) solarStream.update(0.007, 0.85);
  else solarStream.fadeOut();

  if (windStream.active) windStream.update(0.008, 0.8);
  else windStream.fadeOut();

  if (vibStream.active) vibStream.update(0.006, 0.75);
  else vibStream.fadeOut();

  if (ledStream.active) ledStream.update(0.01, 0.7);
  else ledStream.fadeOut();

  /* ── Render ── */
  renderer.render(scene, camera);
}

/* ══════════════════════════════════════════════════════
   SCROLL-REVEAL for regular sections
══════════════════════════════════════════════════════ */
function setupReveal() {
  const items = document.querySelectorAll('.adv-card, .comp-card, .app-item, .comp-item-row');
  items.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      onEnter: () => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  });
}

/* ══════════════════════════════════════════════════════
   INIT
══════════════════════════════════════════════════════ */
setCamTarget('hero');
setupScrollTriggers();
setupReveal();
animate();

// Initial hero HUD
updateHUD('⚡ Hybrid Streetlight System', 0);

/* ── Patent Diagram Tab Switcher ── */
document.querySelectorAll('.fig-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.fig;
    document.querySelectorAll('.fig-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.fig-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const panel = document.getElementById(target);
    if (panel) {
      panel.classList.add('active');
      // animate SVG paths on show
      panel.querySelectorAll('line, path, rect, circle, ellipse').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transition = `opacity 0.4s ease ${i * 0.004}s`;
        setTimeout(() => { el.style.opacity = '1'; }, 30);
      });
    }
  });
});

console.log('%c⚡ HybridLight Cinematic Engine v2 Initialized', 'color: #00ff88; font-weight: bold; font-size: 13px;');
console.log('%c🎬 Scroll to experience the full cinematic journey', 'color: #00d4ff; font-size: 11px;');
console.log('%c📐 Patent Diagrams: FIG-1, FIG-2, FIG-3 loaded', 'color: #FFD700; font-size: 11px;');

