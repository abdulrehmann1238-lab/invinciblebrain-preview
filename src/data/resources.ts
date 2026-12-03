export type ResourceType = 'Guide' | 'Explainer' | 'Recommended Reading' | 'Topic Collection';

export interface ResourceItem {
  id: string;
  title: string;
  type: ResourceType;
  topic: 'Neuroscience' | 'Sleep & Recovery' | 'Cognitive Performance' | 'Longevity' | 'Research Literacy';
  formatLabel: string;
  summary: string;
  highlights: string[];
  targetRoute: string;
  ctaLabel: string;
  featured?: boolean;
}

export const resourceTypes: ('All' | ResourceType)[] = [
  'All',
  'Guide',
  'Explainer',
  'Recommended Reading',
  'Topic Collection'
];

export const resources: ResourceItem[] = [
  {
    id: 'guide-sleep-foundations',
    title: 'Foundations of Restorative Sleep Architecture',
    type: 'Guide',
    topic: 'Sleep & Recovery',
    formatLabel: 'Editorial Guide · 12 min',
    summary:
      'A structured walkthrough of circadian timing, slow-wave and REM cycles, light exposure cues, and practical evening transitions grounded in sleep physiology.',
    highlights: [
      'Circadian & homeostatic sleep drive explained visually',
      'Evening light, temperature, and consistency checklist',
      'Distinguishing normal sleep variation from clinical concerns'
    ],
    targetRoute: '/insights/architecture-of-sleep',
    ctaLabel: 'Open Sleep Guide',
    featured: true
  },
  {
    id: 'guide-lifelong-plasticity',
    title: 'Everyday Principles of Adult Neuroplasticity',
    type: 'Guide',
    topic: 'Neuroscience',
    formatLabel: 'Editorial Guide · 10 min',
    summary:
      'An accessible reference translating how focused attention, progressive challenge, and deliberate rest work together to support lifelong learning.',
    highlights: [
      'Why active engagement outperforms passive repetition',
      'Structuring focused learning intervals and quiet consolidation',
      'Common myths around brain training vs. real-world skill mastery'
    ],
    targetRoute: '/insights/science-of-neuroplasticity',
    ctaLabel: 'Read Plasticity Guide',
    featured: true
  },
  {
    id: 'explainer-brain-regions',
    title: 'Key Functional Regions of the Human Brain',
    type: 'Explainer',
    topic: 'Neuroscience',
    formatLabel: 'Interactive Primer',
    summary:
      'Explore an interactive conceptual schematic of the prefrontal cortex, hippocampus, amygdala, and cerebellum—and how these networks cooperate in daily life.',
    highlights: [
      'Executive control, memory consolidation, salience & coordination',
      'Clear distinction between network cooperation and outdated localization myths',
      'Direct links to deeper educational essays'
    ],
    targetRoute: '/#brain-explorer',
    ctaLabel: 'Launch Brain Explorer',
    featured: true
  },
  {
    id: 'explainer-stress-autonomic',
    title: 'Understanding the Autonomic Stress Response',
    type: 'Explainer',
    topic: 'Sleep & Recovery',
    formatLabel: 'Visual Explainer · 6 min',
    summary:
      'A concise breakdown of acute sympathetic activation, HPA-axis signaling, allostatic load, and evidence-informed recovery mechanisms.',
    highlights: [
      'Acute alertness vs. chronic strain physiology',
      'Prefrontal–amygdala communication under load',
      'Bottom-up and top-down pathways to equilibrium'
    ],
    targetRoute: '/insights/how-stress-influences-the-brain',
    ctaLabel: 'Read Explainer'
  },
  {
    id: 'reading-scientific-literacy',
    title: 'Evaluating Neuroscience Headlines & Evidence',
    type: 'Recommended Reading',
    topic: 'Research Literacy',
    formatLabel: 'Critical Reading Framework',
    summary:
      'Essential methodological principles for reading public science reporting calmly—covering study design, replication, confounders, and realistic interpretation.',
    highlights: [
      'Preclinical mechanisms vs. human clinical evidence',
      'Understanding correlation, causation, and effect size',
      'Editorial checklist for spotting overstated claims'
    ],
    targetRoute: '/insights/reading-neuroscience-studies-critically',
    ctaLabel: 'Explore Framework'
  },
  {
    id: 'reading-cognitive-longevity',
    title: 'Curated Perspectives on Cognitive Reserve',
    type: 'Recommended Reading',
    topic: 'Longevity',
    formatLabel: 'Reading Monograph · 7 min',
    summary:
      'An editorial synthesis examining how intellectual curiosity, vascular care, and meaningful social engagement support adaptability across decades.',
    highlights: [
      'Brain maintenance vs. functional cognitive reserve',
      'Role of lifelong novelty and sensory preservation',
      'Measured, hype-free longevity outlook'
    ],
    targetRoute: '/insights/cognitive-reserve-lifelong-clarity',
    ctaLabel: 'Read Monograph'
  },
  {
    id: 'collection-movement-cognition',
    title: 'Movement, Circulation & Mental Clarity Collection',
    type: 'Topic Collection',
    topic: 'Cognitive Performance',
    formatLabel: 'Curated Collection · 3 Modules',
    summary:
      'Bringing together our core educational modules on cerebrovascular health, neurotrophic signaling, and cerebellar skill coordination.',
    highlights: [
      'Cerebral perfusion and cardiovascular foundations',
      'Motor-cognitive coordination and lifelong agility',
      'Integrating steady movement into knowledge work'
    ],
    targetRoute: '/insights/movement-and-vascular-brain-health',
    ctaLabel: 'View Collection'
  },
  {
    id: 'collection-research-hub',
    title: 'Research Themes & Neurobiology Index',
    type: 'Topic Collection',
    topic: 'Research Literacy',
    formatLabel: 'Structured Hub',
    summary:
      'Browse our structured overview of major domains in contemporary neuroscience—from glial biology and sleep oscillations to executive network dynamics.',
    highlights: [
      'Systems neuroscience overview & conceptual frameworks',
      'Clear separation of educational models and clinical evidence',
      'Curated entry points into deeper Insights monographs'
    ],
    targetRoute: '/research',
    ctaLabel: 'Visit Research Hub'
  }
];
