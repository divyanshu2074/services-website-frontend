import caseEnergy from '../assets/cinema/case-energy.jpg';
import caseFintech from '../assets/cinema/case-fintech.jpg';
import caseHealthcare from '../assets/cinema/case-healthcare.jpg';
import caseMobility from '../assets/cinema/case-mobility.jpg';

export interface CaseStudy {
  id: string;
  reel: string;
  year: string;
  client: string;
  industry: string;
  title: string;
  headlineMetric: string;
  headlineLabel: string;
  summary: string;
  image: string;
  duration: string;
  challenge: string;
  solution: string;
  architectureHighlights: string[];
  beforeAfter: { metric: string; before: string; after: string }[];
  stack: string[];
  quote: { text: string; attribution: string };
}

export const CASES_DATA: CaseStudy[] = [
  {
    id: 'meridian-clearing',
    reel: 'FEATURE 01',
    year: '2026',
    client: 'TIER-1 EUROPEAN CLEARING BANK',
    industry: 'FinTech & Banking',
    title: 'Re-Architecting a $420B Real-Time Payments Core',
    headlineMetric: '11ms',
    headlineLabel: 'p99 cross-border settlement latency',
    summary:
      'Replaced a 22-year-old batch settlement monolith with an active-active event-driven clearing fabric spanning three sovereign regions — zero downtime across peak trading cutover.',
    image: caseFintech,
    duration: '18 WEEKS',
    challenge:
      'Batch overnight reconciliations blocked instant corporate liquidity products, drove spiraling mainframe licensing fees, and took 11 weeks of freeze testing for every regulatory schema update.',
    solution:
      'Deployed a dual-run strangler-fig architecture powered by Kafka event ledgers, deterministic Go settlement engines, and automated shadow-traffic parity assertions verifying 100% of live messages prior to phased cutover.',
    architectureHighlights: [
      'Bi-directional Debezium CDC mirror bridging legacy ledger and new cloud core',
      'Deterministic idempotent transaction engine with cryptographic audit logs',
      'Automated chaos failover proving <18s regional recovery under load',
    ],
    beforeAfter: [
      { metric: 'Settlement Latency', before: '14 hrs (batch)', after: '11 ms (live)' },
      { metric: 'Release Frequency', before: 'Quarterly', after: 'Daily canary' },
      { metric: 'Annual Compute Cost', before: 'Baseline 100%', after: '−44%' },
    ],
    stack: ['Go', 'Kafka', 'PostgreSQL', 'Kubernetes', 'Terraform', 'OpenTelemetry'],
    quote: {
      text: 'The cutover was eerily quiet. Customers never knew we had swapped the engine mid-flight — they only felt instant speed.',
      attribution: 'SVP Platform Architecture (Template Testimonial Slot)',
    },
  },
  {
    id: 'kestrel-autonomy',
    reel: 'FEATURE 02',
    year: '2026',
    client: 'GLOBAL EV & MOBILITY OEM',
    industry: 'Mobility & Automotive',
    title: 'Autonomous Fleet Telemetry & Over-the-Air OS',
    headlineMetric: '1.8M',
    headlineLabel: 'connected vehicles streaming concurrently',
    summary:
      'Engineered an ultra-low-latency ingestion backbone and predictive diagnostics cockpit unifying edge sensor frames, OTA firmware rollouts, and thermal battery health models.',
    image: caseMobility,
    duration: '22 WEEKS',
    challenge:
      'Siloed telematics pipelines caused 19-minute diagnostic lag, brittle firmware rollbacks, and rising egress charges across 34 operating countries.',
    solution:
      'Constructed a regionalized Rust edge-ingest tier feeding Apache Iceberg lakehouse tables, coupled with staged ring-based OTA rollout automation and an operator command studio built for sub-second fleet filtering.',
    architectureHighlights: [
      'Compression-aware protobuf edge gateway slashing satellite & cellular egress 58%',
      'Staged 1%→10%→100% signed firmware rollout plane with automatic health halt',
      'Live anomaly models flagging cell degradation 14 days prior to warranty failure',
    ],
    beforeAfter: [
      { metric: 'Diagnostic Lag', before: '19 min', after: '0.9 sec' },
      { metric: 'Cellular Egress Spend', before: 'Baseline 100%', after: '−58%' },
      { metric: 'OTA Rollback Time', before: '4.5 hrs', after: '90 sec' },
    ],
    stack: ['Rust', 'Apache Iceberg', 'Flink', 'React', 'WebGL', 'Sigstore'],
    quote: {
      text: 'Our firmware and data teams finally operate off the same live instrument panel at planetary fleet scale.',
      attribution: 'VP Software-Defined Vehicles (Template Testimonial Slot)',
    },
  },
  {
    id: 'helios-diagnostics',
    reel: 'FEATURE 03',
    year: '2025',
    client: 'PRECISION GENOMICS NETWORK',
    industry: 'Healthcare & Life Sciences',
    title: 'Sovereign AI Triage for Clinical Diagnostics',
    headlineMetric: '64%',
    headlineLabel: 'reduction in clinician synthesis turnaround',
    summary:
      'Designed an air-gapped, citation-locked clinical reasoning assistant uniting pathology imaging metadata, genomic variants, and peer-reviewed oncology guidelines.',
    image: caseHealthcare,
    duration: '14 WEEKS',
    challenge:
      'Oncology tumor boards spent hours manually reconciling unstructured PDFs, imaging records, and evolving trial eligibility criteria while strict data residency prohibited external cloud APIs.',
    solution:
      'Deployed a sovereign VPC inference cluster behind Sentinel/AI policy shields, forcing line-level source citations, automated hallucination verification, and physician-in-the-loop sign-off workflows.',
    architectureHighlights: [
      'Zero external data egress via dedicated VPC model hosting & encrypted vector indices',
      'Mandatory citation grounding refusing unsupported clinical assertions automatically',
      'Continuous blind-review evaluation harness scored weekly by senior pathologists',
    ],
    beforeAfter: [
      { metric: 'Case Prep Time', before: '52 min / case', after: '19 min / case' },
      { metric: 'Citation Accuracy', before: 'Manual audit', after: '99.2% verified' },
      { metric: 'Compliance Readiness', before: '12 wks audit', after: 'Continuous' },
    ],
    stack: ['Python', 'vLLM', 'TypeScript', 'React', 'OPA', 'pgvector'],
    quote: {
      text: 'We demanded provable grounding before a single clinician saw it. They shipped science first and hype never.',
      attribution: 'Chief Medical Informatics Officer (Template Testimonial Slot)',
    },
  },
  {
    id: 'nordic-grid',
    reel: 'FEATURE 04',
    year: '2025',
    client: 'OFFSHORE RENEWABLES CONSORTIUM',
    industry: 'Energy & Climate',
    title: 'Digital Twin Forecasting Across 4.6 GW Wind Assets',
    headlineMetric: '+$38M',
    headlineLabel: 'annualized grid balancing efficiency',
    summary:
      'Fused real-time SCADA turbine telemetry, maritime weather radar, and spot-market curves into a live forecasting platform balancing offshore generation at 5-minute intervals.',
    image: caseEnergy,
    duration: '16 WEEKS',
    challenge:
      'Unpredictable North Sea gusts created costly grid imbalance penalties and reactive offshore maintenance dispatches constrained by narrow weather windows.',
    solution:
      'Engineered an event-driven digital twin pairing physics-informed neural forecasts with interactive dispatch planning scenarios across 310 offshore turbines.',
    architectureHighlights: [
      'Resilient offshore edge buffering eliminating telemetry gaps during storm outages',
      '5-minute rolling generation forecast outperforming legacy vendor baselines by 23%',
      'Unified vessel-window scheduler optimizing preventive rotor maintenance crews',
    ],
    beforeAfter: [
      { metric: 'Forecast MAE', before: 'Baseline 100%', after: '−23% error' },
      { metric: 'Emergency Dispatches', before: '41 / year', after: '16 / year' },
      { metric: 'Data Pipeline Freshness', before: '45 min', after: '4 sec' },
    ],
    stack: ['ClickHouse', 'Python', 'Kafka', 'TypeScript', 'Kubernetes', 'PyTorch'],
    quote: {
      text: 'Every point of forecast precision compounds directly into clean megawatts delivered when cities need them most.',
      attribution: 'Director of Grid Operations (Template Testimonial Slot)',
    },
  },
];
