export interface ChapterItem {
  id: string;
  reel: string;
  title: string;
  subtitle: string;
  timecode: string;
}

export interface KpiMetric {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  label: string;
  detail: string;
}

export interface MethodPhase {
  phase: string;
  duration: string;
  title: string;
  summary: string;
  deliverables: string[];
  signal: string;
}

export interface HubLocation {
  city: string;
  region: string;
  timezone: string;
  role: string;
  coordinates: string;
}

export interface CreditEntry {
  role: string;
  name: string;
}

export const SITE_CONFIG = {
  brand: 'MONOLITH',
  brandMark: 'MONOLITH®',
  tagline: 'Global Digital Engineering & AI Advisory',
  heroKicker: 'AN ORIGINAL ENGINEERING PRODUCTION',
  heroTitleLines: ['BUILD WHAT', 'OUTLASTS', 'THE CYCLE'],
  heroLead:
    'We fuse board-level technology strategy with senior principal engineering — turning legacy constraints into autonomous, resilient, category-defining platforms.',
  contactEmail: 'briefings@monolith-template.example',
  pressEmail: 'press@monolith-template.example',
  editionYear: '2026',
  templateNote:
    'Editable Template Identity — Rebrand every title, metric, partner, and case study from src/data/.',

  chapters: [
    { id: 'act-hero', reel: '01', title: 'Overture', subtitle: 'Opening Title & WebGL Monolith', timecode: '00:00:04:18' },
    { id: 'act-prologue', reel: '02', title: 'Prologue', subtitle: 'Executive Thesis & Manifesto', timecode: '00:00:38:04' },
    { id: 'act-capabilities', reel: '03', title: 'Capabilities', subtitle: 'Six Core Engineering Practices', timecode: '00:01:12:22' },
    { id: 'act-platforms', reel: '04', title: 'The Engine', subtitle: 'Proprietary AI & Cloud Accelerators', timecode: '00:02:04:09' },
    { id: 'act-method', reel: '05', title: 'The Method', subtitle: 'Four-Phase Delivery Arc', timecode: '00:02:46:15' },
    { id: 'act-cases', reel: '06', title: 'Features', subtitle: 'Selected Client Transformations', timecode: '00:03:29:11' },
    { id: 'act-impact', reel: '07', title: 'Impact', subtitle: 'Verified Production Telemetry', timecode: '00:04:18:02' },
    { id: 'act-radar', reel: '08', title: 'Tech Radar', subtitle: 'Verticals & Engineering Signals', timecode: '00:05:01:17' },
    { id: 'act-insights', reel: '09', title: 'Dispatches', subtitle: 'Research & Ecosystem Alliances', timecode: '00:05:44:06' },
    { id: 'act-credits', reel: '10', title: 'Credits', subtitle: 'Global Hubs & Start a Brief', timecode: '00:06:19:23' },
  ] satisfies ChapterItem[],

  methodPhases: [
    {
      phase: '01',
      duration: '02 WEEKS',
      title: 'Frame & Diagnose',
      summary:
        'Principal architects and product strategists audit your core topology, data readiness, regulatory perimeter, and highest-leverage economic bottlenecks.',
      deliverables: ['Target Architecture Brief', 'AI Readiness Ledger', 'ROI-Backed Roadmap'],
      signal: 'DISCOVERY LOCK',
    },
    {
      phase: '02',
      duration: '04 WEEKS',
      title: 'Architect & Prove',
      summary:
        'Instead of slideware, embedded squads build a live vertical slice in your target cloud with automated guardrails, evaluation harnesses, and cost telemetry.',
      deliverables: ['Production-Grade Slice', 'Threat & Governance Model', 'Latency Benchmarks'],
      signal: 'FIRST GREEN BUILD',
    },
    {
      phase: '03',
      duration: '08–16 WEEKS',
      title: 'Engineer & Ship',
      summary:
        'Cross-functional pods run two-week release cadences combining senior engineers and agentic delivery workflows — delivering observable software straight to customers.',
      deliverables: ['CI/CD & GitOps Mesh', 'Full-Stack Core Release', 'Automated QA Suite'],
      signal: 'LIVE PRODUCTION',
    },
    {
      phase: '04',
      duration: 'CONTINUOUS',
      title: 'Scale & Transfer',
      summary:
        'Zero lock-in handoff. We pair-program with internal teams, codify runbooks, tune FinOps & model drift controls, and remain on call for critical launches.',
      deliverables: ['SRE Playbooks', 'Team Enablement Labs', 'Quarterly Radar Reviews'],
      signal: 'AUTONOMY ACHIEVED',
    },
  ] satisfies MethodPhase[],

  kpis: [
    {
      id: 'kpi-value',
      value: 2.4,
      prefix: '$',
      suffix: 'B+',
      decimals: 1,
      label: 'Client Value Unlocked',
      detail: 'Sample cumulative impact tracked across enterprise modernization programs.',
    },
    {
      id: 'kpi-uptime',
      value: 99.99,
      suffix: '%',
      decimals: 2,
      label: 'Mission-Critical SLA',
      detail: 'Zero-downtime multi-region deployments across regulated financial & health systems.',
    },
    {
      id: 'kpi-velocity',
      value: 4.2,
      suffix: '×',
      decimals: 1,
      label: 'Faster Release Cadence',
      detail: 'Measured from legacy quarterly freezes to automated daily canary rollouts.',
    },
    {
      id: 'kpi-programs',
      value: 180,
      suffix: '+',
      decimals: 0,
      label: 'Systems Shipped',
      detail: 'Editable portfolio counter spanning AI platforms, cores, and digital products.',
    },
  ] satisfies KpiMetric[],

  alliancesRowA: [
    'HYPERSCALE CLOUD PARTNER',
    'ENTERPRISE AI INFRASTRUCTURE',
    'ZERO-TRUST SECURITY STANDARD',
    'OPEN TELEMETRY NATIVE',
    'KUBERNETES CERTIFIED PRACTICE',
    'ISO 27001 READY ARCHITECTURE',
    'SOC 2 TYPE II BLUEPRINTS',
  ],

  alliancesRowB: [
    'FINANCIAL SERVICES CORE',
    'REGULATED HEALTHCARE AI',
    'AUTONOMOUS MOBILITY OS',
    'GRID-SCALE DIGITAL TWINS',
    'REAL-TIME EVENT MESH',
    'AGENTIC GOVERNANCE FRAMEWORK',
    'FINOPS & GREEN COMPUTE',
  ],

  recognitionSlots: [
    { year: '2026', title: 'Featured Slot — Custom Software Delivery', note: 'Replace with your firm’s analyst listing' },
    { year: '2026', title: 'Featured Slot — Enterprise AI Platforms', note: 'Replace with partner tier badge' },
    { year: '2025', title: 'Featured Slot — Cloud Modernization', note: 'Replace with client recognition award' },
  ],

  hubs: [
    { city: 'BENGALURU', region: 'APAC / HQ', timezone: 'IST +05:30', role: 'AI & Core Systems Lab', coordinates: '12.9716° N / 77.5946° E' },
    { city: 'LONDON', region: 'EMEA', timezone: 'GMT +00:00', role: 'Advisory & FinTech Practice', coordinates: '51.5072° N / 0.1276° W' },
    { city: 'NEW YORK', region: 'AMERICAS', timezone: 'EST −05:00', role: 'Capital Markets & Platforms', coordinates: '40.7128° N / 74.0060° W' },
    { city: 'BERLIN', region: 'EMEA', timezone: 'CET +01:00', role: 'Mobility & Industrial Design', coordinates: '52.5200° N / 13.4050° E' },
    { city: 'SINGAPORE', region: 'APAC', timezone: 'SGT +08:00', role: 'Cross-Border Cloud & Security', coordinates: '1.3521° N / 103.8198° E' },
  ] satisfies HubLocation[],

  billingCredits: [
    { role: 'CHIEF EXECUTIVE', name: 'R. MEHTA' },
    { role: 'HEAD OF ARCHITECTURE', name: 'E. LINDBERG' },
    { role: 'AI & AGENTS PRACTICE', name: 'S. OKAFOR' },
    { role: 'CLOUD PLATFORMS', name: 'D. TAKAHASHI' },
    { role: 'LEGACY MODERNIZATION', name: 'M. ALVAREZ' },
    { role: 'PRODUCT & EXPERIENCE', name: 'C. MOREAU' },
    { role: 'CYBERSECURITY LEAD', name: 'K. NOVAK' },
    { role: 'DELIVERY EXCELLENCE', name: 'A. SUBRAMANIAN' },
  ] satisfies CreditEntry[],
};
