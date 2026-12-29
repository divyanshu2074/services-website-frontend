export interface PlatformAccelerator {
  id: string;
  index: string;
  code: string;
  name: string;
  category: string;
  headline: string;
  description: string;
  metrics: { label: string; value: string }[];
  capabilities: string[];
  nodes: { id: string; label: string; sub: string; x: number; y: number }[];
  edges: [number, number][];
}

export const PLATFORMS_DATA: PlatformAccelerator[] = [
  {
    id: 'forge-core',
    index: '01',
    code: 'ENG // FORGE',
    name: 'Forge / Core™',
    category: 'AGENTIC DELIVERY ACCELERATOR',
    headline: 'Industrial-grade software modernization at 4× conventional engineering speed.',
    description:
      'An editable blueprint for your firm’s proprietary delivery platform: combines codebase dependency mapping, automated regression harnesses, and multi-agent code review so human principal engineers focus on architecture and outcomes.',
    metrics: [
      { label: 'MIGRATION LIFT', value: '3.8×' },
      { label: 'TEST PARITY', value: '99.4%' },
      { label: 'MODEL LOCK-IN', value: 'ZERO' },
    ],
    capabilities: ['Automated legacy AST indexing', 'Shadow-traffic diffing engine', 'Policy-enforced PR synthesis'],
    nodes: [
      { id: 'n0', label: 'LEGACY CORE', sub: 'COBOL / MONOLITH', x: 70, y: 120 },
      { id: 'n1', label: 'AST GRAPH', sub: 'DOMAIN MAPPER', x: 240, y: 60 },
      { id: 'n2', label: 'AGENT PODS', sub: 'REFACTOR ENGINE', x: 240, y: 190 },
      { id: 'n3', label: 'PARITY GATE', sub: 'SHADOW DIFF 99.4%', x: 420, y: 120 },
      { id: 'n4', label: 'CLOUD TARGET', sub: 'CANARY LIVE', x: 560, y: 120 },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [3, 4],
    ],
  },
  {
    id: 'sentinel-ai',
    index: '02',
    code: 'GOV // SENTINEL',
    name: 'Sentinel / AI™',
    category: 'AI GOVERNANCE CONTROL PLANE',
    headline: 'Observe, bound, and cost-govern every model call across every cloud.',
    description:
      'A unified runtime gateway for regulated enterprises running dozens of autonomous agents. Enforces PII redaction, prompt-injection defense, real-time hallucination scoring, and per-team spend ceilings from one telemetry layer.',
    metrics: [
      { label: 'OVERHEAD', value: '< 14ms' },
      { label: 'PII LEAKS', value: '0.00%' },
      { label: 'SPEND SAVED', value: '41%' },
    ],
    capabilities: ['Dynamic semantic model routing', 'Inline prompt & egress firewall', 'Full audit-trail replay ledger'],
    nodes: [
      { id: 'n0', label: 'APP / AGENTS', sub: 'MULTI-FRAMEWORK', x: 70, y: 120 },
      { id: 'n1', label: 'POLICY SHIELD', sub: 'PII & INJECTION', x: 225, y: 120 },
      { id: 'n2', label: 'SMART ROUTER', sub: 'COST / LATENCY', x: 380, y: 62 },
      { id: 'n3', label: 'EVAL LEDGER', sub: 'DRIFT & AUDIT', x: 380, y: 186 },
      { id: 'n4', label: 'MODEL MESH', sub: 'VPC / FRONTIER', x: 555, y: 120 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [2, 4],
      [3, 4],
    ],
  },
  {
    id: 'orbit-mesh',
    index: '03',
    code: 'OPS // ORBIT',
    name: 'Orbit / Mesh™',
    category: 'ZERO-DOWNTIME PLATFORM FABRIC',
    headline: 'Day-one multi-region Kubernetes, streaming data, and SRE observability.',
    description:
      'Pre-hardened infrastructure-as-code blueprints tailored for financial, healthcare, and mobility teams that cannot afford six months of undifferentiated plumbing before shipping customer value.',
    metrics: [
      { label: 'BOOTSTRAP', value: '48 HRS' },
      { label: 'REGION RTO', value: '< 30s' },
      { label: 'SLA TARGET', value: '99.99%' },
    ],
    capabilities: ['Signed container supply chain', 'Automated chaos failover drills', 'Unified OpenTelemetry traces'],
    nodes: [
      { id: 'n0', label: 'GITOPS COMMIT', sub: 'SIGNED ARTIFACT', x: 70, y: 120 },
      { id: 'n1', label: 'CONTROL PLANE', sub: 'POLICY AS CODE', x: 230, y: 120 },
      { id: 'n2', label: 'REGION EU-W', sub: 'ACTIVE CLUSTER', x: 400, y: 55 },
      { id: 'n3', label: 'REGION AP-S', sub: 'ACTIVE CLUSTER', x: 400, y: 185 },
      { id: 'n4', label: 'EDGE MESH', sub: '99.99% GLOBAL', x: 560, y: 120 },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [2, 4],
      [3, 4],
    ],
  },
];
