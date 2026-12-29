export interface IndustryVertical {
  id: string;
  code: string;
  name: string;
  headline: string;
  description: string;
  pressures: string[];
  outcomes: { value: string; label: string }[];
  linkedCapabilities: string[];
  caseRefId: string;
}

export const INDUSTRIES_DATA: IndustryVertical[] = [
  {
    id: 'fintech',
    code: 'V-01',
    name: 'FinTech & Banking',
    headline: 'Sub-millisecond resilience inside the strictest regulatory perimeters.',
    description:
      'Core ledger modernization, instant payment rails, algorithmic risk platforms, and sovereign AI underwriting designed for continuous auditability.',
    pressures: ['ISO 20022 & DORA readiness', 'Zero-downtime core migrations', 'Real-time fraud graph scoring'],
    outcomes: [
      { value: '11ms', label: 'Settlement p99' },
      { value: '−44%', label: 'Run-rate infra' },
    ],
    linkedCapabilities: ['Legacy Core Modernization', 'Cybersecurity & Zero-Trust', 'Data & Real-Time Analytics'],
    caseRefId: 'meridian-clearing',
  },
  {
    id: 'healthcare',
    code: 'V-02',
    name: 'Healthcare & Life Sciences',
    headline: 'Auditable AI and interoperable data fabrics where accuracy saves lives.',
    description:
      'Sovereign clinical reasoning copilots, genomics data lakes, FHIR interoperability platforms, and HIPAA/GDPR-hardened patient ecosystems.',
    pressures: ['Zero external data egress', 'Mandatory citation grounding', 'Longitudinal record unification'],
    outcomes: [
      { value: '64%', label: 'Faster triage prep' },
      { value: '99.2%', label: 'Citation accuracy' },
    ],
    linkedCapabilities: ['Enterprise AI & Agentic Systems', 'Cybersecurity & Zero-Trust', 'Custom Product Engineering'],
    caseRefId: 'helios-diagnostics',
  },
  {
    id: 'mobility',
    code: 'V-03',
    name: 'Mobility & Automotive',
    headline: 'Software-defined vehicle clouds operating at millions of moving endpoints.',
    description:
      'Fleet telemetry meshes, ring-based OTA firmware delivery, connected cabin interfaces, and predictive EV battery health systems.',
    pressures: ['Intermittent edge connectivity', 'Cryptographic OTA signing', 'High-volume egress control'],
    outcomes: [
      { value: '1.8M', label: 'Live endpoints' },
      { value: '−58%', label: 'Egress spend' },
    ],
    linkedCapabilities: ['Cloud & Platform Engineering', 'Data & Real-Time Analytics', 'Custom Product Engineering'],
    caseRefId: 'kestrel-autonomy',
  },
  {
    id: 'energy',
    code: 'V-04',
    name: 'Energy & Climate',
    headline: 'Physics-informed digital twins balancing volatile renewable grids.',
    description:
      'SCADA ingestion clouds, short-horizon generation forecasting, carbon accounting ledgers, and field-ops dispatch applications.',
    pressures: ['Harsh remote edge buffering', '5-minute market balancing', 'Asset lifespan optimization'],
    outcomes: [
      { value: '+$38M', label: 'Annual efficiency' },
      { value: '−23%', label: 'Forecast error' },
    ],
    linkedCapabilities: ['Data & Real-Time Analytics', 'Enterprise AI & Agentic Systems', 'Cloud & Platform Engineering'],
    caseRefId: 'nordic-grid',
  },
  {
    id: 'commerce',
    code: 'V-05',
    name: 'Retail & Commerce',
    headline: 'Composable high-velocity storefronts built for peak-season surges.',
    description:
      'Headless commerce platforms, real-time inventory allocation engines, hyper-personalized discovery AI, and sub-50ms global edge storefronts.',
    pressures: ['10× flash-sale concurrency', 'Omnichannel inventory sync', 'Instant page interactivity'],
    outcomes: [
      { value: '+29%', label: 'Conversion lift' },
      { value: '99.99%', label: 'Peak uptime' },
    ],
    linkedCapabilities: ['Custom Product Engineering', 'Cloud & Platform Engineering', 'Enterprise AI & Agentic Systems'],
    caseRefId: 'meridian-clearing',
  },
  {
    id: 'media',
    code: 'V-06',
    name: 'Telecom & Media',
    headline: 'Global streaming pipelines and real-time subscriber intelligence.',
    description:
      'Multi-CDN video orchestration, OSS/BSS modernization, edge ad-decision engines, and high-craft interactive entertainment platforms.',
    pressures: ['Global latency budgets', 'Legacy BSS decoupling', 'Live churn prediction'],
    outcomes: [
      { value: '4.2×', label: 'Release velocity' },
      { value: '120ms', label: 'Signal latency' },
    ],
    linkedCapabilities: ['Data & Real-Time Analytics', 'Legacy Core Modernization', 'Custom Product Engineering'],
    caseRefId: 'kestrel-autonomy',
  },
];
