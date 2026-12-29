export type RadarRing = 'ADOPT' | 'TRIAL' | 'ASSESS' | 'HOLD';
export type RadarQuadrant = 'AI & AGENTS' | 'PLATFORMS & CLOUD' | 'DATA & STREAMING' | 'LANGUAGES & CRAFT';

export interface RadarBlip {
  id: string;
  num: number;
  name: string;
  ring: RadarRing;
  quadrant: RadarQuadrant;
  angleDeg: number; // 0..360 positioned inside quadrant
  radiusPct: number; // 0..100 inside SVG radar
  summary: string;
  isNew?: boolean;
}

export const RADAR_RINGS: { name: RadarRing; radius: number; description: string }[] = [
  { name: 'ADOPT', radius: 92, description: 'Proven default for production enterprise delivery.' },
  { name: 'TRIAL', radius: 148, description: 'Strong signal — deploy on strategic programs.' },
  { name: 'ASSESS', radius: 200, description: 'Active lab exploration with promising leverage.' },
  { name: 'HOLD', radius: 244, description: 'Proceed with caution or plan phased exit.' },
];

export const RADAR_QUADRANTS: RadarQuadrant[] = [
  'AI & AGENTS',
  'PLATFORMS & CLOUD',
  'DATA & STREAMING',
  'LANGUAGES & CRAFT',
];

export const RADAR_BLIPS: RadarBlip[] = [
  // AI & AGENTS (top-right: 270..360)
  { id: 'r1', num: 1, name: 'Automated Eval Harnesses', ring: 'ADOPT', quadrant: 'AI & AGENTS', angleDeg: 298, radiusPct: 24, summary: 'Mandatory regression suites gating every prompt, model swap, and agent tool change.', isNew: true },
  { id: 'r2', num: 2, name: 'Sovereign VPC Inference', ring: 'ADOPT', quadrant: 'AI & AGENTS', angleDeg: 332, radiusPct: 31, summary: 'Dedicated quantized serving clusters eliminating regulated data egress.' },
  { id: 'r3', num: 3, name: 'MCP Tool Protocols', ring: 'TRIAL', quadrant: 'AI & AGENTS', angleDeg: 288, radiusPct: 50, summary: 'Standardized typed tool interfaces connecting agentic workflows to internal systems.', isNew: true },
  { id: 'r4', num: 4, name: 'Multi-Agent Policy Gateways', ring: 'TRIAL', quadrant: 'AI & AGENTS', angleDeg: 342, radiusPct: 53, summary: 'Central spend limits, PII scrubbing, and audit replay across autonomous pods.' },
  { id: 'r5', num: 5, name: 'Unbounded Autonomous Loops', ring: 'HOLD', quadrant: 'AI & AGENTS', angleDeg: 315, radiusPct: 90, summary: 'Never deploy looping agents without deterministic circuit breakers and human sign-off.' },

  // PLATFORMS & CLOUD (bottom-right: 0..90)
  { id: 'r6', num: 6, name: 'OpenTelemetry Unified Fabric', ring: 'ADOPT', quadrant: 'PLATFORMS & CLOUD', angleDeg: 28, radiusPct: 25, summary: 'Single vendor-neutral telemetry pipe across logs, traces, metrics, and LLM spans.' },
  { id: 'r7', num: 7, name: 'eBPF Runtime Security', ring: 'TRIAL', quadrant: 'PLATFORMS & CLOUD', angleDeg: 55, radiusPct: 48, summary: 'Kernel-level observability and network enforcement with minimal CPU overhead.', isNew: true },
  { id: 'r8', num: 8, name: 'GitOps Progressive Canaries', ring: 'ADOPT', quadrant: 'PLATFORMS & CLOUD', angleDeg: 68, radiusPct: 32, summary: 'Automated metric-driven rollouts reversing regressions in seconds.' },
  { id: 'r9', num: 9, name: 'Confidential Computing', ring: 'ASSESS', quadrant: 'PLATFORMS & CLOUD', angleDeg: 22, radiusPct: 72, summary: 'Hardware-attested enclaves for zero-trust cross-institution computation.' },
  { id: 'r10', num: 10, name: 'Ticket-Driven Provisioning', ring: 'HOLD', quadrant: 'PLATFORMS & CLOUD', angleDeg: 42, radiusPct: 91, summary: 'Replace manual ticket queues with self-service golden-path developer platforms.' },

  // DATA & STREAMING (bottom-left: 90..180)
  { id: 'r11', num: 11, name: 'Apache Iceberg Tables', ring: 'ADOPT', quadrant: 'DATA & STREAMING', angleDeg: 118, radiusPct: 26, summary: 'Open lakehouse table format freeing multi-petabyte analytics from single-vendor silos.', isNew: true },
  { id: 'r12', num: 12, name: 'Data Product Contracts', ring: 'ADOPT', quadrant: 'DATA & STREAMING', angleDeg: 152, radiusPct: 33, summary: 'Versioned schema & freshness SLAs enforced directly inside producer CI.' },
  { id: 'r13', num: 13, name: 'CDC Strangler Pipelines', ring: 'TRIAL', quadrant: 'DATA & STREAMING', angleDeg: 132, radiusPct: 52, summary: 'Low-impact log capture enabling parallel dual-run legacy core migrations.' },
  { id: 'r14', num: 14, name: 'DuckDB Edge Analytics', ring: 'ASSESS', quadrant: 'DATA & STREAMING', angleDeg: 164, radiusPct: 71, summary: 'Embedded columnar queries inside workers and diagnostic clients at zero cluster cost.' },
  { id: 'r15', num: 15, name: 'Nightly Batch ETL Coupling', ring: 'HOLD', quadrant: 'DATA & STREAMING', angleDeg: 108, radiusPct: 92, summary: 'Brittle overnight chains throttle AI freshness and customer-facing experiences.' },

  // LANGUAGES & CRAFT (top-left: 180..270)
  { id: 'r16', num: 16, name: 'TypeScript Strict End-to-End', ring: 'ADOPT', quadrant: 'LANGUAGES & CRAFT', angleDeg: 205, radiusPct: 23, summary: 'Shared contracts across API, UI, and tooling drastically cutting runtime defects.' },
  { id: 'r17', num: 17, name: 'Rust for Critical Paths', ring: 'TRIAL', quadrant: 'LANGUAGES & CRAFT', angleDeg: 236, radiusPct: 49, summary: 'Predictable tail latency and memory safety for ingestion edges and gateways.', isNew: true },
  { id: 'r18', num: 18, name: 'GPU Scroll Choreography', ring: 'TRIAL', quadrant: 'LANGUAGES & CRAFT', angleDeg: 254, radiusPct: 56, summary: 'GSAP + Lenis + WebGL motion systems bounded by reduced-motion respect.' },
  { id: 'r19', num: 19, name: 'WebGPU Compute Shaders', ring: 'ASSESS', quadrant: 'LANGUAGES & CRAFT', angleDeg: 218, radiusPct: 73, summary: 'Browser-native high-throughput visualization and local inference acceleration.' },
  { id: 'r20', num: 20, name: 'Big-Bang Rewrite Programs', ring: 'HOLD', quadrant: 'LANGUAGES & CRAFT', angleDeg: 245, radiusPct: 90, summary: 'Multi-year freeze rewrites consistently lose to incremental vertical-slice delivery.' },
];
