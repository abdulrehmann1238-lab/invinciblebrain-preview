export interface ScienceTopic {
  id: string;
  slug: string;
  categoryLabel: string;
  title: string;
  shortDescription: string;
  detailedSummary: string;
  image: string;
  imageAlt: string;
  route: string;
  keyPillars: string[];
  relatedArticleSlug: string;
}

export const scienceTopics: ScienceTopic[] = [
  {
    id: 'longevity',
    slug: 'brain-health-longevity',
    categoryLabel: '01 · Longevity',
    title: 'Brain Health & Longevity',
    shortDescription:
      'Examining how vascular health, metabolic resilience, and cognitive reserve shape clarity across decades.',
    detailedSummary:
      'Lifelong brain health is not built in a single season. Contemporary neuroscience views cognitive longevity through the interplay of cerebral blood flow, metabolic balance, cellular housekeeping, and cognitive reserve—the brain’s ability to adapt gracefully over time.',
    image: '/images/topic-longevity.jpg',
    imageAlt: 'Morning sunlight across warm architectural stone and an olive branch shadow',
    route: '/brain-health#longevity',
    keyPillars: [
      'Cerebrovascular integrity & steady oxygenation',
      'Cognitive reserve built through lifelong curiosity',
      'Metabolic stability and cellular maintenance'
    ],
    relatedArticleSlug: 'cognitive-reserve-lifelong-clarity'
  },
  {
    id: 'cognition',
    slug: 'cognitive-performance',
    categoryLabel: '02 · Performance',
    title: 'Cognitive Performance',
    shortDescription:
      'Understanding attention, working memory, and mental energy through the rhythms of human neurobiology.',
    detailedSummary:
      'Sustainable mental performance depends on working with—rather than against—neural architecture. Attention is a finite, rhythmic resource governed by neuromodulatory systems, ultradian cycles, and the deliberate balance between focused effort and cognitive rest.',
    image: '/images/topic-cognition.jpg',
    imageAlt: 'Archival notebook and bronze drafting pen bathed in geometric morning light',
    route: '/brain-health#cognition',
    keyPillars: [
      'Executive attention & working memory capacity',
      'Ultradian focus cycles and strategic rest',
      'Deep learning and neuroplastic reinforcement'
    ],
    relatedArticleSlug: 'science-of-neuroplasticity'
  },
  {
    id: 'research',
    slug: 'neuroscience-research',
    categoryLabel: '03 · Inquiry',
    title: 'Neuroscience & Research',
    shortDescription:
      'Translating peer-reviewed neurobiology into clear, disciplined, and intellectually honest perspectives.',
    detailedSummary:
      'From synaptic remodeling and glial biology to large-scale neuroimaging, neuroscience is advancing rapidly. Separating durable scientific consensus from early exploratory findings requires patience, methodological literacy, and intellectual humility.',
    image: '/images/topic-research.jpg',
    imageAlt: 'Quiet optical laboratory microscope on warm stone in natural window light',
    route: '/research',
    keyPillars: [
      'Systems neuroscience & network connectivity',
      'Distinguishing mechanistic insight from clinical evidence',
      'Critical evaluation of emerging cognitive science'
    ],
    relatedArticleSlug: 'reading-neuroscience-studies-critically'
  },
  {
    id: 'sleep-stress',
    slug: 'sleep-stress-recovery',
    categoryLabel: '04 · Restoration',
    title: 'Sleep, Stress & Recovery',
    shortDescription:
      'Exploring nocturnal restoration, autonomic balance, and how the nervous system recalibrates under load.',
    detailedSummary:
      'Recovery is an active biological process, not merely the absence of exertion. Across structured sleep stages and periods of parasympathetic calm, the brain consolidates memory, clears metabolic byproducts, and recalibrates emotional reactivity.',
    image: '/images/topic-sleep.jpg',
    imageAlt: 'Soft twilight light filtering across pale linen drapery in tranquil bands',
    route: '/brain-health#sleep',
    keyPillars: [
      'Slow-wave & REM sleep stage architecture',
      'Autonomic nervous system flexibility',
      'Circadian alignment and daytime alertness'
    ],
    relatedArticleSlug: 'architecture-of-sleep'
  }
];
