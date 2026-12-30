import * as THREE from 'three';
import { CASES_DATA } from '../data/cases';
import { EASTER_EGGS, type EasterEggDef } from '../data/easterEggs';
import { SERVICES_DATA } from '../data/services';
import { eggStore } from '../engine/easterEggStore';
import { soundscape } from '../engine/soundscape';
import { getZoneForProgress } from './zoneConfig';

export type SpellKind = 'LUX' | 'PORTAL' | 'CHRONO' | 'ASTRAL' | 'NOVA';

export interface WorldCallbacks {
  onSelectService: (serviceId: string) => void;
  onSelectCase: (caseId: string) => void;
  onEggFound: (egg: EasterEggDef) => void;
  onZoneChange: (zoneId: string, zPos: number) => void;
  onMonolithClickCount?: (count: number) => void;
}

export interface WorldController {
  setTargetProgress: (p: number) => void;
  openCitadelGate: () => void;
  castSpell: (spell: SpellKind) => void;
  setDiscoMode: (on: boolean) => void;
  setArcaneSight: (on: boolean) => void;
  setReducedMotion: (on: boolean) => void;
  getCurrentZ: () => number;
  getCurrentProgress: () => number;
  dispose: () => void;
}

interface ActiveSpellVFX {
  mesh: THREE.Object3D;
  kind: SpellKind | 'BURST';
  age: number;
  life: number;
  pointsVel?: Float32Array;
}

interface ClickableEntry {
  object: THREE.Object3D;
  type: 'egg' | 'service' | 'case' | 'omega' | 'core';
  id: string;
}

function createRuneCanvasTexture(color = '#f5c36d', rings = 3): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 512);
  ctx.translate(256, 256);

  ctx.strokeStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 14;

  for (let i = 0; i < rings; i++) {
    const r = 80 + i * 68;
    ctx.lineWidth = i === 0 ? 3 : 2;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    if (i === 1) {
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, r - 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // Geometric star / arcane sigil polygons
  for (let p = 0; p < 2; p++) {
    ctx.save();
    ctx.rotate((p * Math.PI) / 4);
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let k = 0; k <= 4; k++) {
      const a = (k * Math.PI) / 2;
      const x = Math.cos(a) * 148;
      const y = Math.sin(a) * 148;
      if (k === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Outer arcane tick notches
  for (let i = 0; i < 36; i++) {
    const a = (i * Math.PI * 2) / 36;
    const len = i % 3 === 0 ? 18 : 9;
    ctx.lineWidth = i % 3 === 0 ? 2.5 : 1.2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (224 - len), Math.sin(a) * (224 - len));
    ctx.lineTo(Math.cos(a) * 224, Math.sin(a) * 224);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSparkTexture(hex = '#ffd166'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.28, hex);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeEggGeometry(shape: EasterEggDef['shape']): THREE.BufferGeometry {
  switch (shape) {
    case 'cube':
      return new THREE.BoxGeometry(0.95, 0.95, 0.95);
    case 'torus':
      return new THREE.TorusGeometry(0.56, 0.16, 12, 32);
    case 'icosa':
      return new THREE.IcosahedronGeometry(0.62, 0);
    case 'cone':
      return new THREE.ConeGeometry(0.52, 1.1, 6);
    case 'sphere':
      return new THREE.SphereGeometry(0.52, 16, 16);
    case 'dodeca':
      return new THREE.DodecahedronGeometry(0.6, 0);
    case 'octa':
    default:
      return new THREE.OctahedronGeometry(0.64, 0);
  }
}

export function createWorldEngine(
  container: HTMLElement,
  callbacks: WorldCallbacks
): WorldController | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x050506, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const canvas = renderer.domElement;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.tabIndex = 0;
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const fog = new THREE.FogExp2(0x070607, 0.014);
  scene.fog = fog;

  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;
  renderer.setSize(width, height, false);

  const camera = new THREE.PerspectiveCamera(58, width / Math.max(1, height), 0.15, 220);

  // Shared high-impact textures
  const runeTexAmber = createRuneCanvasTexture('#f5c36d', 3);
  const runeTexCyan = createRuneCanvasTexture('#73adc7', 3);
  const runeTexGreen = createRuneCanvasTexture('#34d399', 2);
  const sparkTexAmber = createSparkTexture('#f5b041');
  const sparkTexCyan = createSparkTexture('#7dd3fc');
  const texLoader = new THREE.TextureLoader();

  // First-person spline path spanning Z = +28 (Opening Movie Intro) -> Z = -596 (Final Sanctum)
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.4, 28),    // 00 Movie Intro outside Citadel
    new THREE.Vector3(0, 0.2, 6),     // 01 Entering Gate 01
    new THREE.Vector3(0, 0.0, -45),   // Threshold into Tunnel
    new THREE.Vector3(-1.8, 0.6, -78), // Curve inside Hyper-Tunnel
    new THREE.Vector3(1.6, -0.3, -108),
    new THREE.Vector3(0, 0.5, -135),  // Hall of Six Monoliths
    new THREE.Vector3(0, 0.2, -198),  // Approaching Iris Airlock
    new THREE.Vector3(0, 0.0, -242),  // Passing Arcane Reactor
    new THREE.Vector3(0, 1.1, -284),  // Rising onto Energy Bridge
    new THREE.Vector3(0, 1.0, -335),
    new THREE.Vector3(-1.2, 0.3, -365), // Portal Vortex Gallery
    new THREE.Vector3(1.2, 0.3, -398),
    new THREE.Vector3(0, 0.0, -432),  // Crystal Prism Tunnel
    new THREE.Vector3(0, 0.4, -472),
    new THREE.Vector3(0, 2.2, -496),  // Rising into Celestial Tech Radar Orrery
    new THREE.Vector3(0, 0.2, -526),  // Hyperspace Stargate entry
    new THREE.Vector3(0, 0.1, -558),
    new THREE.Vector3(0, 0.8, -586),  // Final Sanctum
  ]);

  // Lighting rig
  const ambientLight = new THREE.AmbientLight(0x2a1f14, 1.4);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight(0xf5c36d, 0x0b1622, 0.8);
  scene.add(hemiLight);

  // First-person dynamic headlamp / lantern following camera
  const playerLight = new THREE.PointLight(0xf5c36d, 16, 62, 1.3);
  scene.add(playerLight);

  const spellFlashLight = new THREE.PointLight(0x7dd3fc, 0, 90, 1.1);
  scene.add(spellFlashLight);

  // Clickable object registry
  const clickables: ClickableEntry[] = [];
  const animatedRings: { mesh: THREE.Object3D; speedZ?: number; speedY?: number; speedX?: number }[] = [];

  // Shared materials
  const matObsidian = new THREE.MeshStandardMaterial({
    color: 0x0d0e12,
    metalness: 0.88,
    roughness: 0.28,
  });
  const matDarkBronze = new THREE.MeshStandardMaterial({
    color: 0x241d15,
    metalness: 0.82,
    roughness: 0.34,
  });
  const matGoldEdge = new THREE.MeshBasicMaterial({
    color: 0xe8a33d,
    transparent: true,
    opacity: 0.72,
  });
  const matCyanGlow = new THREE.MeshBasicMaterial({
    color: 0x73adc7,
    transparent: true,
    opacity: 0.65,
  });

  // ═══════════════════════════════════════════════════════════════════════
  // ZONE 00 & 01: COLOSSAL CITADEL GATE (Opening Sliding Blast Doors)
  // ═══════════════════════════════════════════════════════════════════════
  const gateGroup = new THREE.Group();
  const gateLeft = new THREE.Mesh(new THREE.BoxGeometry(10.5, 22, 1.8), matObsidian);
  gateLeft.position.set(-5.25, 0, 12);
  const gateRight = new THREE.Mesh(new THREE.BoxGeometry(10.5, 22, 1.8), matObsidian);
  gateRight.position.set(5.25, 0, 12);

  // Glowing golden vertical seam lock on Citadel doors
  const seamGeo = new THREE.BoxGeometry(0.18, 22, 2.0);
  const seamMat = new THREE.MeshBasicMaterial({ color: 0xf5c36d });
  const seamLeft = new THREE.Mesh(seamGeo, seamMat);
  seamLeft.position.set(5.2, 0, 0);
  gateLeft.add(seamLeft);
  const seamRight = new THREE.Mesh(seamGeo, seamMat);
  seamRight.position.set(-5.2, 0, 0);
  gateRight.add(seamRight);

  // Carved glowing rune sigil across the closed gate seam
  const gateSeal = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 7.2),
    new THREE.MeshBasicMaterial({
      map: runeTexAmber,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  gateSeal.position.set(0, 0.2, 13.05);
  gateGroup.add(gateLeft, gateRight, gateSeal);

  // Monumental outer citadel arch + astrolabe rings
  const outerArch = new THREE.Mesh(new THREE.TorusGeometry(13.5, 0.95, 8, 48, Math.PI * 1.25), matDarkBronze);
  outerArch.rotation.z = -Math.PI * 0.125;
  outerArch.position.set(0, 1.5, 11.8);
  gateGroup.add(outerArch);

  const astroRingA = new THREE.Mesh(
    new THREE.TorusGeometry(10.8, 0.08, 8, 96),
    new THREE.MeshBasicMaterial({ color: 0xe8a33d, transparent: true, opacity: 0.5 })
  );
  astroRingA.position.set(0, 0.2, 15.5);
  gateGroup.add(astroRingA);
  animatedRings.push({ mesh: astroRingA, speedZ: 0.18 });

  const astroRingB = new THREE.Mesh(
    new THREE.TorusGeometry(8.8, 0.05, 8, 96),
    new THREE.MeshBasicMaterial({ color: 0x73adc7, transparent: true, opacity: 0.42 })
  );
  astroRingB.position.set(0, 0.2, 14.2);
  gateGroup.add(astroRingB);
  animatedRings.push({ mesh: astroRingB, speedZ: -0.26, speedX: 0.05 });

  // Second sparking Eldritch Sling-Ring Portal at Z = -16
  const portal01 = new THREE.Mesh(
    new THREE.TorusGeometry(7.2, 0.22, 12, 96),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b })
  );
  portal01.position.set(0, 0.2, -16);
  gateGroup.add(portal01);
  animatedRings.push({ mesh: portal01, speedZ: 0.9 });

  const portal01Rune = new THREE.Mesh(
    new THREE.PlaneGeometry(15.5, 15.5),
    new THREE.MeshBasicMaterial({
      map: runeTexAmber,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  portal01Rune.position.set(0, 0.2, -16);
  gateGroup.add(portal01Rune);
  animatedRings.push({ mesh: portal01Rune, speedZ: -0.38 });

  // Citadel threshold floor grid
  const entryFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 96),
    new THREE.MeshStandardMaterial({ color: 0x0a0a0d, metalness: 0.85, roughness: 0.25 })
  );
  entryFloor.rotation.x = -Math.PI / 2;
  entryFloor.position.set(0, -4.6, -12);
  gateGroup.add(entryFloor);

  // Twin side colonnade beacons leading to the gate
  for (let i = 0; i < 6; i++) {
    const z = 24 - i * 11;
    [-9.5, 9.5].forEach((x) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(1.1, 18, 1.1), matObsidian);
      col.position.set(x, 4, z);
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 14, 0.12),
        i % 2 === 0 ? matGoldEdge : matCyanGlow
      );
      strip.position.set(x * 0.92, 2.2, z);
      gateGroup.add(col, strip);
    });
  }
  scene.add(gateGroup);

  // ═══════════════════════════════════════════════════════════════════════
  // ZONE 02: CURVING OCTAGONAL HYPER-TUNNEL (Z = -48 → -115)
  // ═══════════════════════════════════════════════════════════════════════
  const tunnelGroup = new THREE.Group();
  const ribGeo = new THREE.TorusGeometry(8.4, 0.36, 6, 8);
  const ribGlowGeo = new THREE.TorusGeometry(7.9, 0.06, 6, 8);
  for (let i = 0; i < 20; i++) {
    const t = i / 19;
    const z = -46 - t * 70;
    const xOff = Math.sin(t * Math.PI * 2) * -1.8;
    const rib = new THREE.Mesh(ribGeo, i % 2 === 0 ? matObsidian : matDarkBronze);
    rib.position.set(xOff, 0.1, z);
    rib.rotation.z = Math.PI / 8 + i * 0.04;

    const glow = new THREE.Mesh(ribGlowGeo, i % 3 === 0 ? matGoldEdge : matCyanGlow);
    glow.position.set(xOff, 0.1, z);
    glow.rotation.z = Math.PI / 8 + i * 0.04;
    tunnelGroup.add(rib, glow);
    if (i % 4 === 0) animatedRings.push({ mesh: glow, speedZ: i % 8 === 0 ? 0.45 : -0.45 });
  }
  // Glowing data rails flanking floor
  [-4.2, 4.2].forEach((x) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 74), matCyanGlow);
    rail.position.set(x, -4.1, -82);
    tunnelGroup.add(rail);
  });
  scene.add(tunnelGroup);

  // ═══════════════════════════════════════════════════════════════════════
  // ZONE 03: HALL OF SIX MONOLITHS (Services — Z = -115 → -210)
  // ═══════════════════════════════════════════════════════════════════════
  const hallGroup = new THREE.Group();
  const hallFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(42, 108),
    new THREE.MeshStandardMaterial({ color: 0x09080a, metalness: 0.9, roughness: 0.22 })
  );
  hallFloor.rotation.x = -Math.PI / 2;
  hallFloor.position.set(0, -4.8, -162);
  hallGroup.add(hallFloor);

  // Giant ambient ceiling arches
  for (let i = 0; i < 6; i++) {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(19, 0.7, 6, 32, Math.PI), matDarkBronze);
    arch.position.set(0, -2, -120 - i * 16);
    hallGroup.add(arch);
  }

  SERVICES_DATA.forEach((service, idx) => {
    const side = idx % 2 === 0 ? -1 : 1;
    const z = -128 - Math.floor(idx / 2) * 28;
    const x = side * 9.5;

    const obelisk = new THREE.Group();
    obelisk.position.set(x, 0.8, z);
    obelisk.rotation.y = side * -0.42;

    const body = new THREE.Mesh(new THREE.BoxGeometry(5.6, 8.8, 0.95), matObsidian);
    obelisk.add(body);

    const frame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(5.75, 8.95, 1.05)),
      new THREE.LineBasicMaterial({ color: 0xe8a33d, transparent: true, opacity: 0.68 })
    );
    obelisk.add(frame);

    // Cinema plate mapped onto the front face of each monolith
    const plateMat = new THREE.MeshBasicMaterial({ color: 0x1b1917 });
    if (service.image) {
      texLoader.load(service.image, (t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        plateMat.color.setHex(0xffffff);
        plateMat.map = t;
        plateMat.needsUpdate = true;
      });
    } else {
      // Data architecture monolith gets custom glowing cyan rune shader canvas
      plateMat.color.setHex(0x7dd3fc);
      plateMat.map = runeTexCyan;
    }

    const plate = new THREE.Mesh(new THREE.PlaneGeometry(5.1, 3.1), plateMat);
    plate.position.set(0, 1.15, 0.51);
    obelisk.add(plate);

    const halo = new THREE.Mesh(
      new THREE.PlaneGeometry(8.5, 8.5),
      new THREE.MeshBasicMaterial({
        map: idx % 2 === 0 ? runeTexAmber : runeTexCyan,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    halo.position.set(0, 0.2, -0.65);
    obelisk.add(halo);
    animatedRings.push({ mesh: halo, speedZ: side * 0.22 });

    hallGroup.add(obelisk);
    clickables.push({ object: body, type: 'service', id: service.id });
    clickables.push({ object: plate, type: 'service', id: service.id });
  });
  scene.add(hallGroup);

  // ═══════════════════════════════════════════════════════════════════════
  // ZONE 04: 12-BLADE MECHANICAL IRIS AIRLOCK & ARCANE REACTOR (Z = -210 → -275)
  // ═══════════════════════════════════════════════════════════════════════
  const irisGroup = new THREE.Group();
  irisGroup.position.set(0, 0.1, -214);
  const irisFrame = new THREE.Mesh(new THREE.TorusGeometry(9.2, 0.9, 10, 48), matDarkBronze);
  irisGroup.add(irisFrame);

  const irisBlades: { pivot: THREE.Group; baseAngle: number }[] = [];
  for (let i = 0; i < 12; i++) {
    const angle = (i * Math.PI * 2) / 12;
    const pivot = new THREE.Group();
    pivot.rotation.z = angle;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(5.2, 4.4, 0.65), matObsidian);
    blade.position.set(5.4, 1.1, 0);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.12, 0.72), matCyanGlow);
    edge.position.set(5.4, -1.1, 0);
    pivot.add(blade, edge);
    irisGroup.add(pivot);
    irisBlades.push({ pivot, baseAngle: angle });
  }
  scene.add(irisGroup);

  // Nested 3-ring Arcane Reactor Core inside Z = -248
  const reactorGroup = new THREE.Group();
  reactorGroup.position.set(0, 0.1, -250);
  const rCore = new THREE.Mesh(
    new THREE.IcosahedronGeometry(3.2, 1),
    new THREE.MeshBasicMaterial({ color: 0x5eead4, wireframe: true, transparent: true, opacity: 0.78 })
  );
  const rCoreInner = new THREE.Mesh(
    new THREE.OctahedronGeometry(1.6, 0),
    new THREE.MeshBasicMaterial({ color: 0xf5c36d })
  );
  const rRing1 = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.22, 12, 64), matGoldEdge);
  const rRing2 = new THREE.Mesh(new THREE.TorusGeometry(9.4, 0.16, 12, 64), matCyanGlow);
  const rRing3 = new THREE.Mesh(
    new THREE.TorusGeometry(12.2, 0.12, 12, 64),
    new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.5 })
  );
  reactorGroup.add(rCore, rCoreInner, rRing1, rRing2, rRing3);
  animatedRings.push(
    { mesh: rCore, speedY: 0.4, speedX: 0.25 },
    { mesh: rCoreInner, speedY: -0.9, speedZ: 0.5 },
    { mesh: rRing1, speedX: 0.5, speedY: 0.3 },
    { mesh: rRing2, speedY: -0.45, speedZ: 0.35 },
    { mesh: rRing3, speedZ: 0.2, speedX: -0.22 }
  );
  clickables.push({ object: rCoreInner, type: 'core', id: 'monolith-core' });
  scene.add(reactorGroup);

  // ═══════════════════════════════════════════════════════════════════════
  // ZONE 05: BRIDGE OF FOUR SPELL ARCHES (Method — Z = -275 → -338)
  // ═══════════════════════════════════════════════════════════════════════
  const bridgeGroup = new THREE.Group();
  const bridgeDeck = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.5, 76),
    new THREE.MeshStandardMaterial({ color: 0x0e0d10, metalness: 0.9, roughness: 0.25 })
  );
  bridgeDeck.position.set(0, -2.5, -306);
  bridgeGroup.add(bridgeDeck);

  [-3.55, 3.55].forEach((x) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 76), matGoldEdge);
    rail.position.set(x, -2.1, -306);
    bridgeGroup.add(rail);
  });

  const archGlows: THREE.MeshBasicMaterial[] = [];
  for (let i = 0; i < 4; i++) {
    const z = -282 - i * 16;
    const matA = new THREE.MeshBasicMaterial({ color: 0xe8a33d, transparent: true, opacity: 0.38 });
    archGlows.push(matA);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(8.2, 0.32, 8, 48, Math.PI), matA);
    arch.position.set(0, -2.2, z);
    bridgeGroup.add(arch);

    const runeDisk = new THREE.Mesh(
      new THREE.PlaneGeometry(11.2, 11.2),
      new THREE.MeshBasicMaterial({
        map: runeTexAmber,
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    runeDisk.position.set(0, 1.5, z);
    bridgeGroup.add(runeDisk);
    animatedRings.push({ mesh: runeDisk, speedZ: i % 2 === 0 ? 0.3 : -0.3 });
  }

  // Floating abyssal monolith cubes flanking the bridge
  for (let i = 0; i < 34; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const c = new THREE.Mesh(
      new THREE.BoxGeometry(1.4 + (i % 3) * 0.9, 6 + (i % 5) * 4, 1.4 + (i % 2) * 0.8),
      matObsidian
    );
    c.position.set(side * (9.5 + (i % 7) * 2.4), -12 + (i % 6) * 3.5, -276 - (i * 1.9));
    bridgeGroup.add(c);
  }
  scene.add(bridgeGroup);

  // ═══════════════════════════════════════════════════════════════════════
  // ZONE 06: PORTAL VORTEX GALLERY (4 Case Studies — Z = -338 → -418)
  // ═══════════════════════════════════════════════════════════════════════
  const portalGallery = new THREE.Group();
  CASES_DATA.forEach((cs, idx) => {
    const side = idx % 2 === 0 ? -1 : 1;
    const z = -352 - idx * 18;
    const x = side * 6.4;

    const pGroup = new THREE.Group();
    pGroup.position.set(x, 0.3, z);
    pGroup.rotation.y = side * -0.5;

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(4.4, 0.2, 12, 64),
      new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? 0xf59e0b : 0x73adc7 })
    );
    pGroup.add(ring);
    animatedRings.push({ mesh: ring, speedZ: side * 0.72 });

    const discMat = new THREE.MeshBasicMaterial({ color: 0x161412, side: THREE.DoubleSide });
    texLoader.load(cs.image, (t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      discMat.color.setHex(0xffffff);
      discMat.map = t;
      discMat.needsUpdate = true;
    });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(4.2, 48), discMat);
    pGroup.add(disc);

    const halo = new THREE.Mesh(
      new THREE.PlaneGeometry(11.6, 11.6),
      new THREE.MeshBasicMaterial({
        map: idx % 2 === 0 ? runeTexAmber : runeTexCyan,
        transparent: true,
        opacity: 0.44,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    halo.position.z = -0.15;
    pGroup.add(halo);
    animatedRings.push({ mesh: halo, speedZ: -side * 0.3 });

    portalGallery.add(pGroup);
    clickables.push({ object: disc, type: 'case', id: cs.id });
  });
  scene.add(portalGallery);

  // ═══════════════════════════════════════════════════════════════════════
  // ZONE 07: CRYSTAL PRISM TUNNEL (Impact — Z = -418 → -472)
  // ═══════════════════════════════════════════════════════════════════════
  const prismGroup = new THREE.Group();
  for (let i = 0; i < 16; i++) {
    const z = -422 - i * 3.2;
    const pRing = new THREE.Mesh(
      new THREE.TorusGeometry(9.2, 0.14, 6, 6),
      new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x7dd3fc : 0xf5c36d,
        transparent: true,
        opacity: 0.48,
      })
    );
    pRing.position.set(0, 0, z);
    pRing.rotation.z = i * 0.22;
    prismGroup.add(pRing);
    animatedRings.push({ mesh: pRing, speedZ: i % 2 === 0 ? 0.35 : -0.35 });
  }
  scene.add(prismGroup);

  // ═══════════════════════════════════════════════════════════════════════
  // ZONE 08: CELESTIAL TECH RADAR ORRERY (Z = -472 → -522)
  // ═══════════════════════════════════════════════════════════════════════
  const orreryGroup = new THREE.Group();
  orreryGroup.position.set(0, -1.8, -497);
  [6, 10, 14, 18].forEach((r, idx) => {
    const oRing = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.08, 8, 96),
      new THREE.MeshBasicMaterial({
        color: idx === 0 ? 0xe8a33d : idx === 1 ? 0x73adc7 : 0xc8c1b4,
        transparent: true,
        opacity: 0.55 - idx * 0.08,
      })
    );
    oRing.rotation.x = Math.PI / 2;
    orreryGroup.add(oRing);
  });
  const orrerySweep = new THREE.Mesh(
    new THREE.BoxGeometry(18, 0.06, 0.14),
    new THREE.MeshBasicMaterial({ color: 0xf5c36d })
  );
  orrerySweep.position.y = 0.1;
  orreryGroup.add(orrerySweep);
  animatedRings.push({ mesh: orrerySweep, speedY: 0.5 });

  // 16 glowing blip spheres orbiting the orrery
  for (let i = 0; i < 16; i++) {
    const r = 6 + (i % 4) * 3.8;
    const a = (i * Math.PI * 2) / 16;
    const b = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xe8a33d : 0x73adc7 })
    );
    b.position.set(Math.cos(a) * r, 0.8 + (i % 3) * 0.7, Math.sin(a) * r);
    orreryGroup.add(b);
  }
  scene.add(orreryGroup);

  // ═══════════════════════════════════════════════════════════════════════
  // ZONE 09: HYPERSPACE STARGATE TUNNEL (Z = -522 → -560)
  // ═══════════════════════════════════════════════════════════════════════
  const stargateGroup = new THREE.Group();
  const sgRing = new THREE.Mesh(
    new THREE.TorusGeometry(11.5, 0.55, 10, 64),
    new THREE.MeshBasicMaterial({ color: 0x93c5fd })
  );
  sgRing.position.set(0, 0.1, -552);
  stargateGroup.add(sgRing);
  animatedRings.push({ mesh: sgRing, speedZ: 0.4 });

  // High-velocity starfield warp lines
  const streakCount = 260;
  const streakPos = new Float32Array(streakCount * 6);
  for (let i = 0; i < streakCount; i++) {
    const ang = Math.random() * Math.PI * 2;
    const rad = 3.5 + Math.random() * 14;
    const x = Math.cos(ang) * rad;
    const y = Math.sin(ang) * rad;
    const z = -514 - Math.random() * 48;
    streakPos[i * 6] = x;
    streakPos[i * 6 + 1] = y;
    streakPos[i * 6 + 2] = z;
    streakPos[i * 6 + 3] = x;
    streakPos[i * 6 + 4] = y;
    streakPos[i * 6 + 5] = z - (2.2 + Math.random() * 4.5);
  }
  const streakGeo = new THREE.BufferGeometry();
  streakGeo.setAttribute('position', new THREE.BufferAttribute(streakPos, 3));
  const streaks = new THREE.LineSegments(
    streakGeo,
    new THREE.LineBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.72 })
  );
  stargateGroup.add(streaks);
  scene.add(stargateGroup);

  // ═══════════════════════════════════════════════════════════════════════
  // ZONE 10: FINAL SANCTUM & ASCENSION GATE (Z = -560 → -600)
  // ═══════════════════════════════════════════════════════════════════════
  const sanctumGroup = new THREE.Group();
  sanctumGroup.position.set(0, 0.6, -598);
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(7.2, 32, 32),
    new THREE.MeshBasicMaterial({ color: 0xf5c36d, transparent: true, opacity: 0.24 })
  );
  const finalRune = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshBasicMaterial({
      map: runeTexAmber,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  finalRune.position.z = 1.2;
  sanctumGroup.add(sun, finalRune);
  animatedRings.push({ mesh: finalRune, speedZ: 0.16 });

  const omegaStar = new THREE.Mesh(
    new THREE.OctahedronGeometry(1.15, 0),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  omegaStar.position.set(0, 0, 4.2);
  sanctumGroup.add(omegaStar);
  animatedRings.push({ mesh: omegaStar, speedY: 0.9, speedX: 0.6 });
  clickables.push({ object: omegaStar, type: 'omega', id: 'egg-rn-08' });

  scene.add(sanctumGroup);

  // ═══════════════════════════════════════════════════════════════════════
  // CONTINUOUS STARFIELD & FLOATING EMBERS (Whole 620-unit world!)
  // ═══════════════════════════════════════════════════════════════════════
  const emberCount = 1900;
  const emberPos = new Float32Array(emberCount * 3);
  for (let i = 0; i < emberCount; i++) {
    emberPos[i * 3] = (Math.random() - 0.5) * 62;
    emberPos[i * 3 + 1] = (Math.random() - 0.5) * 32;
    emberPos[i * 3 + 2] = 38 - Math.random() * 655;
  }
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
  const emberPoints = new THREE.Points(
    emberGeo,
    new THREE.PointsMaterial({
      map: sparkTexAmber,
      color: 0xf5c36d,
      size: 0.34,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  scene.add(emberPoints);

  // ═══════════════════════════════════════════════════════════════════════
  // 36 PHYSICAL 3D HIDDEN EASTER EGG RELICS + ARCANE BEACON RAYS
  // ═══════════════════════════════════════════════════════════════════════
  const eggMeshes: { id: string; group: THREE.Group; core: THREE.Mesh; beacon: THREE.Mesh }[] = [];
  EASTER_EGGS.filter((e) => e.category === 'RELIC_3D' && e.pos).forEach((egg) => {
    const g = new THREE.Group();
    g.position.set(egg.pos![0], egg.pos![1], egg.pos![2]);
    const mat = new THREE.MeshStandardMaterial({
      color: egg.color ?? 0xf5c36d,
      emissive: egg.color ?? 0xf5c36d,
      emissiveIntensity: 0.85,
      metalness: 0.6,
      roughness: 0.2,
    });
    const core = new THREE.Mesh(makeEggGeometry(egg.shape), mat);
    core.userData.baseScale = egg.scale ?? 0.72;
    core.scale.setScalar(egg.scale ?? 0.72);
    g.add(core);

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.95, 0.03, 6, 24),
      new THREE.MeshBasicMaterial({ color: egg.color ?? 0xf5c36d, transparent: true, opacity: 0.45 })
    );
    g.add(halo);
    animatedRings.push({ mesh: halo, speedX: 1.1, speedY: 0.8 });

    // Vertical guide beacon visible when Arcane Sight / ASTRAL spell is active
    const beacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 18, 6),
      new THREE.MeshBasicMaterial({
        color: egg.color ?? 0xf5c36d,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    g.add(beacon);

    scene.add(g);
    eggMeshes.push({ id: egg.id, group: g, core, beacon });
    clickables.push({ object: core, type: 'egg', id: egg.id });
    clickables.push({ object: halo, type: 'egg', id: egg.id });
  });

  // ═══════════════════════════════════════════════════════════════════════
  // ACTIVE SPELL & INTERACTION STATE
  // ═══════════════════════════════════════════════════════════════════════
  const activeVFX: ActiveSpellVFX[] = [];
  let targetProgress = 0;
  let currentProgress = 0;
  let prevProgress = 0;
  let gateTargetOpen = 0;
  let gateOpen = 0;
  let chronoTimer = 0;
  let astralBoost = 0;
  let shakeIntensity = 0;
  let discoMode = false;
  let arcaneSight = eggStore.isArcaneSight();
  let reducedMotion = false;
  let monolithClicks = 0;
  let currentZoneId = '';

  const pointerTarget = new THREE.Vector2(0, 0);
  const pointerCurrent = new THREE.Vector2(0, 0);
  const raycaster = new THREE.Raycaster();

  const spawnBurst = (worldPos: THREE.Vector3, colorHex = 0xf5c36d, count = 75) => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = worldPos.x;
      pos[i * 3 + 1] = worldPos.y;
      pos[i * 3 + 2] = worldPos.z;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      const spd = 2.5 + Math.random() * 8;
      vel[i * 3] = Math.sin(ph) * Math.cos(th) * spd;
      vel[i * 3 + 1] = Math.sin(ph) * Math.sin(th) * spd;
      vel[i * 3 + 2] = Math.cos(ph) * spd;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        map: colorHex === 0x7dd3fc ? sparkTexCyan : sparkTexAmber,
        color: colorHex,
        size: 0.42,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(pts);
    activeVFX.push({ mesh: pts, kind: 'BURST', age: 0, life: 1.35, pointsVel: vel });
  };

  const castSpell = (spell: SpellKind) => {
    soundscape.playSpell(spell);
    eggStore.recordSpell(spell, camera.position.z);

    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    const origin = camera.position.clone().addScaledVector(forward, 9.5);

    if (spell === 'LUX') {
      spellFlashLight.color.setHex(0xffc857);
      spellFlashLight.intensity = 90;
      spellFlashLight.position.copy(origin);
      const sigil = new THREE.Mesh(
        new THREE.PlaneGeometry(7.2, 7.2),
        new THREE.MeshBasicMaterial({
          map: runeTexAmber,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      );
      sigil.position.copy(origin);
      sigil.lookAt(camera.position);
      scene.add(sigil);
      activeVFX.push({ mesh: sigil, kind: 'LUX', age: 0, life: 1.8 });
      spawnBurst(origin, 0xffd166, 80);
    } else if (spell === 'PORTAL') {
      const sling = new THREE.Group();
      sling.position.copy(origin);
      sling.lookAt(camera.position);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(3.4, 0.14, 10, 64),
        new THREE.MeshBasicMaterial({ color: 0xff8c1a, transparent: true, opacity: 1 })
      );
      const rune = new THREE.Mesh(
        new THREE.PlaneGeometry(7.8, 7.8),
        new THREE.MeshBasicMaterial({
          map: runeTexAmber,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      );
      sling.add(ring, rune);
      scene.add(sling);
      activeVFX.push({ mesh: sling, kind: 'PORTAL', age: 0, life: 2.3 });
      spawnBurst(origin, 0xf59e0b, 110);
    } else if (spell === 'CHRONO') {
      chronoTimer = 3.2;
      const dial = new THREE.Mesh(
        new THREE.PlaneGeometry(8.6, 8.6),
        new THREE.MeshBasicMaterial({
          map: runeTexGreen,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      );
      dial.position.copy(origin);
      dial.lookAt(camera.position);
      scene.add(dial);
      activeVFX.push({ mesh: dial, kind: 'CHRONO', age: 0, life: 2.5 });
      spellFlashLight.color.setHex(0x34d399);
      spellFlashLight.intensity = 60;
      spellFlashLight.position.copy(origin);
    } else if (spell === 'ASTRAL') {
      astralBoost = 5.5;
      const wave = new THREE.Mesh(
        new THREE.SphereGeometry(1.2, 24, 16),
        new THREE.MeshBasicMaterial({
          color: 0x7dd3fc,
          wireframe: true,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      wave.position.copy(camera.position);
      scene.add(wave);
      activeVFX.push({ mesh: wave, kind: 'ASTRAL', age: 0, life: 2.0 });
      spellFlashLight.color.setHex(0x7dd3fc);
      spellFlashLight.intensity = 70;
      spellFlashLight.position.copy(origin);
    } else if (spell === 'NOVA') {
      shakeIntensity = 0.72;
      spellFlashLight.color.setHex(0xf5c36d);
      spellFlashLight.intensity = 135;
      spellFlashLight.position.copy(origin);
      spawnBurst(origin, 0xf5c36d, 150);
      spawnBurst(origin, 0x7dd3fc, 95);
      const shock = new THREE.Mesh(
        new THREE.TorusGeometry(0.9, 0.25, 10, 48),
        new THREE.MeshBasicMaterial({ color: 0xfff1c2, transparent: true, opacity: 1 })
      );
      shock.position.copy(origin);
      shock.lookAt(camera.position);
      scene.add(shock);
      activeVFX.push({ mesh: shock, kind: 'NOVA', age: 0, life: 1.4 });
    }
  };

  // Pointer & click raycasting directly into 3D world
  const onPointerMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointerTarget.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    pointerTarget.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
  };

  const onCanvasClick = (e: MouseEvent) => {
    const rect = canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
      -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1
    );
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(
      clickables.map((c) => c.object),
      false
    );

    if (hits.length > 0) {
      const hitObj = hits[0].object;
      const entry = clickables.find((c) => c.object === hitObj);
      if (entry) {
        if (entry.type === 'egg' || entry.type === 'omega') {
          const def = EASTER_EGGS.find((item) => item.id === entry.id);
          if (def && eggStore.unlock(def.id)) {
            callbacks.onEggFound(def);
          }
          spawnBurst(hits[0].point, def?.color ?? 0xf5c36d, 90);
          return;
        }
        if (entry.type === 'service') {
          soundscape.playShutterTick(1.2);
          callbacks.onSelectService(entry.id);
          return;
        }
        if (entry.type === 'case') {
          soundscape.playShutterTick(1.1);
          callbacks.onSelectCase(entry.id);
          return;
        }
        if (entry.type === 'core') {
          monolithClicks += 1;
          spawnBurst(hits[0].point, 0x5eead4, 65);
          callbacks.onMonolithClickCount?.(monolithClicks);
          return;
        }
      }
    }

    // Empty-space click casts subtle magic spark burst in 3D space
    const pt = new THREE.Vector3();
    raycaster.ray.at(12, pt);
    spawnBurst(pt, 0xf5c36d, 26);
    soundscape.playShutterTick(1.5);
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  canvas.addEventListener('click', onCanvasClick);

  const onResize = () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  window.addEventListener('resize', onResize);

  const tempColor = new THREE.Color();
  const tempAmbient = new THREE.Color();
  const startTime = performance.now();
  let lastTime = startTime;
  let rafId = 0;
  let disposed = false;

  const animate = () => {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);

    const now = performance.now();
    const rawDt = Math.min(0.05, (now - lastTime) * 0.001);
    lastTime = now;
    const elapsed = (now - startTime) * 0.001;

    if (chronoTimer > 0) chronoTimer = Math.max(0, chronoTimer - rawDt);
    if (astralBoost > 0) astralBoost = Math.max(0, astralBoost - rawDt);
    const timeScale = chronoTimer > 0 ? 0.14 : reducedMotion ? 0.25 : 1;
    const dt = rawDt * timeScale;

    // Smooth first-person scroll interpolation
    prevProgress = currentProgress;
    currentProgress += (targetProgress - currentProgress) * (reducedMotion ? 0.2 : 0.075);
    const scrollVel = (currentProgress - prevProgress) / Math.max(0.008, rawDt);

    pointerCurrent.lerp(pointerTarget, 0.07);

    // Move camera along 620-unit spline
    const splineT = Math.max(0, Math.min(1, currentProgress));
    const camPos = curve.getPointAt(splineT);
    const lookT = Math.min(1, splineT + 0.028);
    const lookTarget = curve.getPointAt(lookT);

    // First-person breathing bob + mouse look yaw/pitch + recoil shake
    const bobY = reducedMotion ? 0 : Math.sin(elapsed * 1.9) * 0.08;
    const shakeX = shakeIntensity > 0 ? (Math.random() - 0.5) * shakeIntensity : 0;
    const shakeY = shakeIntensity > 0 ? (Math.random() - 0.5) * shakeIntensity : 0;
    shakeIntensity = Math.max(0, shakeIntensity - rawDt * 1.8);

    camera.position.set(camPos.x + shakeX, camPos.y + bobY + shakeY, camPos.z);
    lookTarget.x += pointerCurrent.x * 5.2;
    lookTarget.y += pointerCurrent.y * 3.1;
    camera.lookAt(lookTarget);

    // Hyper-warp FOV boost proportional to scroll speed
    const targetFov = reducedMotion ? 58 : Math.min(82, 58 + Math.abs(scrollVel) * 65);
    camera.fov += (targetFov - camera.fov) * 0.08;
    camera.updateProjectionMatrix();

    // Subtle cockpit banking roll on horizontal pointer & velocity
    camera.rotation.z += pointerCurrent.x * -0.045;

    playerLight.position.copy(camera.position);

    // Smooth zone color grading & fog transition
    const zone = getZoneForProgress(currentProgress);
    if (zone.id !== currentZoneId) {
      currentZoneId = zone.id;
      callbacks.onZoneChange(zone.id, camera.position.z);
    }

    if (discoMode) {
      const hue = (elapsed * 0.45) % 1;
      tempColor.setHSL(hue, 0.85, 0.06);
      fog.color.lerp(tempColor, 0.14);
      tempAmbient.setHSL((hue + 0.33) % 1, 0.9, 0.42);
      ambientLight.color.lerp(tempAmbient, 0.18);
      playerLight.color.setHSL((hue + 0.15) % 1, 0.9, 0.62);
    } else {
      tempColor.setHex(zone.fogColor);
      fog.color.lerp(tempColor, 0.05);
      fog.density += (zone.fogDensity - fog.density) * 0.05;
      tempAmbient.setHex(zone.ambientHex);
      ambientLight.color.lerp(tempAmbient, 0.05);
      playerLight.color.setHex(0xf5c36d);
    }

    // Citadel sliding blast gates (Zone 00 -> 01)
    gateOpen += (gateTargetOpen - gateOpen) * 0.055;
    const autoGateOpen = Math.min(1, currentProgress * 18);
    const effectiveGate = Math.max(gateOpen, autoGateOpen);
    gateLeft.position.x = -5.25 - effectiveGate * 9.8;
    gateRight.position.x = 5.25 + effectiveGate * 9.8;
    gateSeal.visible = effectiveGate < 0.72;
    gateSeal.rotation.z = elapsed * 0.25 * timeScale;
    (gateSeal.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.92 - effectiveGate * 1.4);

    // 12-Blade mechanical Iris Airlock (opens cleanly as camera approaches Z = -214)
    const distToIris = Math.abs(camera.position.z - -214);
    const irisFactor = Math.max(0, Math.min(1, 1 - (distToIris - 6) / 36));
    irisBlades.forEach(({ pivot, baseAngle }) => {
      pivot.rotation.z = baseAngle + irisFactor * 0.78;
      pivot.children[0].position.x = 5.4 + irisFactor * 3.8;
      pivot.children[1].position.x = 5.4 + irisFactor * 3.8;
    });

    // Bridge Spell Arches ignite as user glides through Zone 05
    archGlows.forEach((mat, i) => {
      const archZ = -282 - i * 16;
      const proximity = Math.max(0, 1 - Math.abs(camera.position.z - archZ) / 14);
      mat.opacity = 0.25 + proximity * 0.75;
    });

    // Spin rings, portals, runes, and reactor
    animatedRings.forEach((r) => {
      if (r.speedZ) r.mesh.rotation.z += r.speedZ * dt;
      if (r.speedY) r.mesh.rotation.y += r.speedY * dt;
      if (r.speedX) r.mesh.rotation.x += r.speedX * dt;
    });

    // Update floating 36 Easter Eggs & Arcane Sight guide beacons
    const revealBeacons = arcaneSight || astralBoost > 0;
    eggMeshes.forEach((em, idx) => {
      const found = eggStore.isFound(em.id);
      em.core.rotation.y += 1.15 * dt;
      em.core.rotation.x += 0.65 * dt;
      em.group.position.y += Math.sin(elapsed * 2 + idx) * 0.005;
      em.core.scale.setScalar(found ? 0.35 : (em.core.userData.baseScale ?? 0.75));
      (em.core.material as THREE.MeshStandardMaterial).emissiveIntensity = found
        ? 0.2
        : revealBeacons
          ? 2.2
          : 0.85;
      const bm = em.beacon.material as THREE.MeshBasicMaterial;
      bm.opacity = !found && revealBeacons ? 0.42 : 0;
    });

    // Ambient embers drift
    emberPoints.rotation.z += 0.008 * dt;

    // Spell flash decay
    if (spellFlashLight.intensity > 0.2) {
      spellFlashLight.intensity *= Math.pow(0.08, rawDt);
    }

    // Update active spell VFX & particle bursts
    for (let i = activeVFX.length - 1; i >= 0; i--) {
      const vfx = activeVFX[i];
      vfx.age += rawDt;
      const u = vfx.age / vfx.life;

      if (u >= 1) {
        scene.remove(vfx.mesh);
        vfx.mesh.traverse((child) => {
          if ((child as THREE.Mesh).geometry) (child as THREE.Mesh).geometry.dispose();
          const m = (child as THREE.Mesh).material;
          if (Array.isArray(m)) m.forEach((mm) => mm.dispose());
          else if (m) m.dispose();
        });
        activeVFX.splice(i, 1);
        continue;
      }

      if (vfx.kind === 'BURST' && vfx.pointsVel) {
        const pts = vfx.mesh as THREE.Points;
        const arr = (pts.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array;
        for (let k = 0; k < arr.length / 3; k++) {
          arr[k * 3] += vfx.pointsVel[k * 3] * rawDt;
          arr[k * 3 + 1] += vfx.pointsVel[k * 3 + 1] * rawDt;
          arr[k * 3 + 2] += vfx.pointsVel[k * 3 + 2] * rawDt;
        }
        pts.geometry.attributes.position.needsUpdate = true;
        (pts.material as THREE.PointsMaterial).opacity = 1 - u;
      } else if (vfx.kind === 'ASTRAL') {
        vfx.mesh.scale.setScalar(1 + u * 48);
        ((vfx.mesh as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = (1 - u) * 0.7;
      } else if (vfx.kind === 'NOVA') {
        vfx.mesh.scale.setScalar(1 + u * 24);
        ((vfx.mesh as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 1 - u;
      } else if (vfx.kind === 'PORTAL') {
        vfx.mesh.rotation.z += rawDt * 4.5;
        const s = u < 0.2 ? u * 5 : 1 + (u - 0.2) * 0.35;
        vfx.mesh.scale.setScalar(s);
      } else {
        vfx.mesh.rotation.z += rawDt * (vfx.kind === 'CHRONO' ? -2.2 : 1.6);
        vfx.mesh.scale.setScalar(0.85 + Math.sin(u * Math.PI) * 0.55);
        ((vfx.mesh as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 1 - u;
      }
    }

    renderer.render(scene, camera);
  };

  animate();

  return {
    setTargetProgress(p: number) {
      targetProgress = Math.max(0, Math.min(1, p));
    },
    openCitadelGate() {
      gateTargetOpen = 1;
      shakeIntensity = 0.45;
      castSpell('LUX');
      eggStore.unlock('egg-sp-17');
    },
    castSpell,
    setDiscoMode(on: boolean) {
      discoMode = on;
    },
    setArcaneSight(on: boolean) {
      arcaneSight = on;
    },
    setReducedMotion(on: boolean) {
      reducedMotion = on;
    },
    getCurrentZ() {
      return camera.position.z;
    },
    getCurrentProgress() {
      return currentProgress;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('click', onCanvasClick);
      runeTexAmber.dispose();
      runeTexCyan.dispose();
      runeTexGreen.dispose();
      sparkTexAmber.dispose();
      sparkTexCyan.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    },
  };
}
