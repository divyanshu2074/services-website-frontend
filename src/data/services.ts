import capAi from '../assets/cinema/cap-ai.jpg';
import capCloud from '../assets/cinema/cap-cloud.jpg';
import capModernization from '../assets/cinema/cap-modernization.jpg';
import capProduct from '../assets/cinema/cap-product.jpg';
import capSecurity from '../assets/cinema/cap-security.jpg';

export interface ServiceCapability {
  id: string;
  reel: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  image?: string;
  visualType?: 'image' | 'data-canvas';
  duration: string;
  outcomeMetric: string;
  outcomeLabel: string;
  deliverables: string[];
  stack: string[];
  executiveNote: string;
}

export const SERVICES_DATA: ServiceCapability[] = [
  {
    id: 'enterprise-ai',
    reel: 'REEL 03.1',
    code: 'AI-01',
    title: 'Enterprise AI & Agentic Systems',
    shortTitle: 'Enterprise AI',
    tagline: 'Move beyond fragile demos into governed, production-grade agentic operations.',
    summary:
      'We architect model-agnostic inference pipelines, multi-agent orchestration control planes, domain-grounded retrieval layers, and continuous evaluation harnesses built for regulated scale.',
    image: capAi,
    visualType: 'image',
    duration: '6–14 WKS',
    outcomeMetric: '68%',
    outcomeLabel: 'Faster complex workflow resolution',
    deliverables: [
      'Agentic orchestration & policy guardrails',
      'RAG & enterprise knowledge graph pipelines',
      'Automated LLM evaluation & red-team suites',
      'Token cost telemetry & model-routing layer',
    ],
    stack: ['Python', 'TypeScript', 'PyTorch', 'OpenTelemetry', 'vLLM', 'PostgreSQL pgvector'],
    executiveNote:
      'Built to run securely on your own VPC, sovereign cloud, or multi-model mesh with zero vendor hostage risk.',
  },
  {
    id: 'cloud-platforms',
    reel: 'REEL 03.2',
    code: 'CLD-02',
    title: 'Cloud & Platform Engineering',
    shortTitle: 'Cloud Platforms',
    tagline: 'Internal developer platforms engineered for velocity, resilience, and FinOps clarity.',
    summary:
      'From multi-region Kubernetes control planes to golden-path deployment portals, we replace fragile infrastructure tickets with self-service, policy-as-code foundations.',
    image: capCloud,
    visualType: 'image',
    duration: '8–20 WKS',
    outcomeMetric: '37%',
    outcomeLabel: 'Avg. cloud compute cost reduction',
    deliverables: [
      'Multi-region active-active landing zones',
      'GitOps & progressive canary release fabrics',
      'Internal Developer Portals & golden templates',
      'Unit-economics FinOps dashboards & autoscaling',
    ],
    stack: ['Terraform', 'Kubernetes', 'Go', 'Istio', 'ArgoCD', 'AWS / GCP / Azure'],
    executiveNote:
      'Every cluster is codified, reproducible from scratch, and benchmarked under realistic chaos scenarios before cutover.',
  },
  {
    id: 'core-modernization',
    reel: 'REEL 03.3',
    code: 'MOD-03',
    title: 'Legacy Core Modernization',
    shortTitle: 'Core Modernization',
    tagline: 'Untangle decades-old monoliths and mainframes while revenue keeps flowing.',
    summary:
      'Using incremental strangler-fig patterns, automated contract testing, and AI-assisted code comprehension, we decouple mission-critical cores into modular, event-driven domains.',
    image: capModernization,
    visualType: 'image',
    duration: '12–28 WKS',
    outcomeMetric: '0',
    outcomeLabel: 'Unplanned downtime hours during cutover',
    deliverables: [
      'Domain decomposition & bounded-context maps',
      'Shadow-traffic parity verification harnesses',
      'Incremental API gateway & event-bus extraction',
      'Legacy ERP, banking & billing core transitions',
    ],
    stack: ['Java', 'Go', 'Rust', 'Kafka', 'Debezium CDC', 'GraphQL'],
    executiveNote:
      'Risk is retired week by week through dual-run verification rather than catastrophic big-bang rewrites.',
  },
  {
    id: 'product-engineering',
    reel: 'REEL 03.4',
    code: 'PRD-04',
    title: 'Custom Product Engineering',
    shortTitle: 'Product Engineering',
    tagline: 'Flagship web, mobile, and embedded experiences crafted for obsessive speed.',
    summary:
      'Senior product designers and staff engineers operate as one unit — turning validated concepts into tactile, accessible, high-converting digital products across every surface.',
    image: capProduct,
    visualType: 'image',
    duration: '6–18 WKS',
    outcomeMetric: '98+',
    outcomeLabel: 'Core Web Vitals & launch reliability',
    deliverables: [
      'Design systems & accessible component libraries',
      'High-frequency web apps & native mobile suites',
      'Edge-first APIs & sub-50ms interaction budgets',
      'Experimentation telemetry & conversion funnels',
    ],
    stack: ['React', 'TypeScript', 'Next.js', 'Swift / Kotlin', 'Node.js', 'WebGL / GSAP'],
    executiveNote:
      'Visual craft is treated as a competitive moat — never bolted on after backend engineering finishes.',
  },
  {
    id: 'cybersecurity',
    reel: 'REEL 03.5',
    code: 'SEC-05',
    title: 'Cybersecurity & Zero-Trust',
    shortTitle: 'Zero-Trust Security',
    tagline: 'Bake continuous cryptographic defense into every commit, cluster, and prompt.',
    summary:
      'We harden software supply chains, architect identity-first zero-trust meshes, defend AI pipelines against prompt injection and exfiltration, and automate regulatory compliance proof.',
    image: capSecurity,
    visualType: 'image',
    duration: '4–12 WKS',
    outcomeMetric: '91%',
    outcomeLabel: 'Faster mean-time-to-contain anomalies',
    deliverables: [
      'Zero-trust identity & workload mTLS architecture',
      'AI safety gateways & prompt-injection shields',
      'SBOM supply-chain signing & CI policy gates',
      'Automated SOC 2, ISO 27001 & DORA readiness',
    ],
    stack: ['SPIFFE/SPIRE', 'OPA', 'Vault', 'Sigstore', 'eBPF', 'Cloud SIEM'],
    executiveNote:
      'Security accelerates shipping when controls run automatically inside developer pull requests.',
  },
  {
    id: 'data-analytics',
    reel: 'REEL 03.6',
    code: 'DAT-06',
    title: 'Data & Real-Time Analytics',
    shortTitle: 'Data Architecture',
    tagline: 'Turn fragmented operational exhaust into live, decision-ready signal streams.',
    summary:
      'We build unified lakehouse architectures, low-latency streaming backbones, governed data contracts, and executive forecasting models that eliminate spreadsheet latency forever.',
    visualType: 'data-canvas',
    duration: '8–16 WKS',
    outcomeMetric: '120ms',
    outcomeLabel: 'End-to-end streaming event latency',
    deliverables: [
      'Unified lakehouse & Apache Iceberg foundations',
      'Real-time Kafka / Flink event processing fabrics',
      'Automated data lineage, quality & SLA contracts',
      'Executive forecasting & anomaly detection twins',
    ],
    stack: ['Apache Iceberg', 'Kafka', 'Flink', 'dbt', 'Snowflake / BigQuery', 'ClickHouse'],
    executiveNote:
      'Clean, contract-governed data is the single highest-ROI prerequisite for reliable enterprise AI.',
  },
];
