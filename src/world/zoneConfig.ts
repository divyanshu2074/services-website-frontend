export interface WorldZone {
  id: string;
  reel: string;
  name: string;
  subtitle: string;
  startPct: number;
  endPct: number;
  zStart: number;
  zEnd: number;
  fogColor: number;
  fogDensity: number;
  accentHex: string;
  ambientHex: number;
}

export const WORLD_ZONES: WorldZone[] = [
  {
    id: 'gate',
    reel: '01',
    name: 'THE CITADEL GATE',
    subtitle: 'Threshold of the Sanctum — Opening Title',
    startPct: 0,
    endPct: 0.1,
    zStart: 12,
    zEnd: -48,
    fogColor: 0x070607,
    fogDensity: 0.014,
    accentHex: '#e8a33d',
    ambientHex: 0x2a1f14,
  },
  {
    id: 'tunnel',
    reel: '02',
    name: 'THE HYPER-TUNNEL',
    subtitle: 'Executive Prologue & Manifesto',
    startPct: 0.1,
    endPct: 0.21,
    zStart: -48,
    zEnd: -115,
    fogColor: 0x06080d,
    fogDensity: 0.015,
    accentHex: '#73adc7',
    ambientHex: 0x132230,
  },
  {
    id: 'monoliths',
    reel: '03',
    name: 'HALL OF MONOLITHS',
    subtitle: 'Six Core Engineering Practices',
    startPct: 0.21,
    endPct: 0.36,
    zStart: -115,
    zEnd: -210,
    fogColor: 0x090706,
    fogDensity: 0.011,
    accentHex: '#e8a33d',
    ambientHex: 0x2d2116,
  },
  {
    id: 'reactor',
    reel: '04',
    name: 'IRIS AIRLOCK & REACTOR',
    subtitle: 'Forge/Core · Sentinel/AI · Orbit/Mesh',
    startPct: 0.36,
    endPct: 0.47,
    zStart: -210,
    zEnd: -275,
    fogColor: 0x05090d,
    fogDensity: 0.013,
    accentHex: '#5eead4',
    ambientHex: 0x10282b,
  },
  {
    id: 'bridge',
    reel: '05',
    name: 'BRIDGE OF FOUR ARCHES',
    subtitle: 'Discover → Architect → Engineer → Scale',
    startPct: 0.47,
    endPct: 0.57,
    zStart: -275,
    zEnd: -338,
    fogColor: 0x0b0805,
    fogDensity: 0.012,
    accentHex: '#f5c36d',
    ambientHex: 0x332412,
  },
  {
    id: 'portals',
    reel: '06',
    name: 'PORTAL VORTEX GALLERY',
    subtitle: 'Four Flagship Client Transformations',
    startPct: 0.57,
    endPct: 0.7,
    zStart: -338,
    zEnd: -418,
    fogColor: 0x08070d,
    fogDensity: 0.011,
    accentHex: '#fb923c',
    ambientHex: 0x291a16,
  },
  {
    id: 'prisms',
    reel: '07',
    name: 'CRYSTAL PRISM TUNNEL',
    subtitle: 'Verified Production Telemetry',
    startPct: 0.7,
    endPct: 0.79,
    zStart: -418,
    zEnd: -472,
    fogColor: 0x06090e,
    fogDensity: 0.012,
    accentHex: '#7dd3fc',
    ambientHex: 0x132638,
  },
  {
    id: 'orrery',
    reel: '08',
    name: 'TECH RADAR ORRERY',
    subtitle: 'Six Verticals & Live Engineering Radar',
    startPct: 0.79,
    endPct: 0.88,
    zStart: -472,
    zEnd: -522,
    fogColor: 0x070809,
    fogDensity: 0.01,
    accentHex: '#e8a33d',
    ambientHex: 0x241d15,
  },
  {
    id: 'stargate',
    reel: '09',
    name: 'HYPERSPACE STARGATE',
    subtitle: 'Research Dispatches & Alliances',
    startPct: 0.88,
    endPct: 0.94,
    zStart: -522,
    zEnd: -560,
    fogColor: 0x04060b,
    fogDensity: 0.011,
    accentHex: '#93c5fd',
    ambientHex: 0x121e36,
  },
  {
    id: 'sanctum',
    reel: '10',
    name: 'THE FINAL SANCTUM',
    subtitle: 'End Credits, Global Hubs & Brief',
    startPct: 0.94,
    endPct: 1.0,
    zStart: -560,
    zEnd: -598,
    fogColor: 0x0b0805,
    fogDensity: 0.009,
    accentHex: '#f5c36d',
    ambientHex: 0x382814,
  },
];

export function getZoneForProgress(progress: number): WorldZone {
  const p = Math.max(0, Math.min(0.9999, progress));
  return WORLD_ZONES.find((z) => p >= z.startPct && p < z.endPct) ?? WORLD_ZONES[WORLD_ZONES.length - 1];
}
