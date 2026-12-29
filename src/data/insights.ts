export interface InsightDispatch {
  id: string;
  issue: string;
  date: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

export const INSIGHTS_DATA: InsightDispatch[] = [
  {
    id: 'agentic-economics',
    issue: 'DISPATCH 041',
    date: 'NOV 2026',
    category: 'ENTERPRISE AI',
    readTime: '6 MIN READ',
    title: 'From Pilot Fatigue to Unit-Economics AI',
    excerpt:
      'Why 78% of enterprise agent pilots stall before production — and the three control-plane patterns separating compounding returns from novelty demos.',
    author: 'S. Okafor',
    authorRole: 'Partner, AI & Agents Practice',
    paragraphs: [
      'Over the past eighteen months, almost every Fortune 2000 leadership team funded at least a dozen AI pilots. Most produced dazzling internal demos. Far fewer survived the first contact with regulatory audit, unpredictable latency spikes, or quarterly token invoices.',
      'The organizations converting AI into durable operating leverage treat models as swappable commodities inside a permanent control plane. Evaluation harnesses run in CI like unit tests. Policy gateways scrub sensitive payloads before egress. Dynamic routers steer simple classification calls to small, fast sovereign weights while reserving frontier reasoning strictly for ambiguous edge cases.',
      'When engineering leaders measure cost-per-resolved-outcome alongside hallucination rates from day one, AI stops being an innovation lab line item and becomes core business infrastructure.',
    ],
    keyTakeaways: [
      'Build automated evaluation suites before optimizing prompts or switching model families.',
      'Enforce hard per-workflow token ceilings and human-in-the-loop escape hatches.',
      'Invest 60% of effort in clean operational data contracts and 40% in orchestration.',
    ],
  },
  {
    id: 'strangler-modernization',
    issue: 'DISPATCH 040',
    date: 'OCT 2026',
    category: 'CORE SYSTEMS',
    readTime: '7 MIN READ',
    title: 'Swapping the Jet Engine Without Grounding the Fleet',
    excerpt:
      'A field manual for decoupling decades-old monoliths and mainframes via shadow-traffic parity instead of career-ending big-bang rewrites.',
    author: 'M. Alvarez',
    authorRole: 'Principal Architect, Core Modernization',
    paragraphs: [
      'Multi-year "freeze the roadmap and rewrite everything" programs fail for a predictable reason: the business cannot pause for thirty months while competitors compound. By the time the replacement launches, half its assumptions are already obsolete.',
      'High-performing modernization programs slice along economic value streams. Using change-data capture and shadow-traffic mirrors, new services run quietly beside the legacy core, validating every single edge case on live production payloads for weeks before shifting real customer traffic.',
      'The payoff is cultural as well as technical. Teams ship tangible business wins inside the first ninety days, retiring risk incrementally and earning executive trust for the hardest core transitions.',
    ],
    keyTakeaways: [
      'Decompose by revenue domain, never by technical layer alone.',
      'Require 99.9%+ automated parity diffing before routing live customer traffic.',
      'Combine senior architects with AST-assisted refactoring tools to cut discovery time in half.',
    ],
  },
  {
    id: 'craft-as-moat',
    issue: 'DISPATCH 039',
    date: 'SEP 2026',
    category: 'PRODUCT CRAFT',
    readTime: '5 MIN READ',
    title: 'Why Software Craft & Motion Speed Are Now Executive Strategy',
    excerpt:
      'In an era where generating average boilerplate costs pennies, taste, latency discipline, and kinetic clarity become the strongest differentiation signals left.',
    author: 'C. Moreau',
    authorRole: 'Head of Product & Experience',
    paragraphs: [
      'When everyone can assemble generic interfaces in an afternoon, sameness becomes invisible. Enterprise buyers and consumers alike make subconscious trust decisions inside the first three seconds of interacting with a product or flagship site.',
      'Speed, intentional typography, calm visual hierarchy, and physically grounded motion signal engineering rigor long before a prospect reads a white paper. The best technology brands understand that cinema-grade storytelling and sub-50ms responsiveness are two halves of the same promise.',
      'True craft never fights accessibility or utility: GPU-composited motion paired with crisp reduced-motion respect creates an experience that feels unmistakably human and effortlessly precise.',
    ],
    keyTakeaways: [
      'Treat interaction latency budgets (<50ms) and frame stability as first-class KPIs.',
      'Build design tokens and motion easings together so every surface feels directed by one mind.',
      'Always provide effortless navigation and instant reduced-motion clarity.',
    ],
  },
];
