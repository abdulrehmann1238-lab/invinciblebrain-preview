export interface BrainRegion {
  id: 'prefrontal-cortex' | 'hippocampus' | 'amygdala' | 'cerebellum';
  name: string;
  latinName: string;
  classification: string;
  generalFunction: string;
  whyItMatters: string;
  keyProcesses: string[];
  everydayConnection: string;
  relatedArticleSlug: string;
  relatedArticleTitle: string;
  /** Normalized coordinates on the 640x480 conceptual SVG diagram */
  marker: {
    x: number;
    y: number;
    labelX: number;
    labelY: number;
  };
}

export const brainRegions: BrainRegion[] = [
  {
    id: 'prefrontal-cortex',
    name: 'Prefrontal Cortex',
    latinName: 'Cortex praefrontalis',
    classification: 'Anterior Frontal Lobe · Executive Network',
    generalFunction:
      'Coordinates executive functions including sustained attention, working memory, long-term planning, impulse moderation, and flexible decision-making.',
    whyItMatters:
      'Often described as the brain’s deliberative conductor, the prefrontal cortex allows humans to pause between impulse and action, weigh future consequences, and direct focus toward meaningful goals. It is notably sensitive to sleep deprivation and prolonged psychological stress.',
    keyProcesses: [
      'Working memory & cognitive flexibility',
      'Deliberate attention & task prioritization',
      'Emotional regulation via top-down signaling',
      'Abstract reasoning & forward planning'
    ],
    everydayConnection:
      'Restorative sleep, structured periods of deep focus, and aerobic movement are consistently studied for their supportive relationship with prefrontal network efficiency across the lifespan.',
    relatedArticleSlug: 'science-of-neuroplasticity',
    relatedArticleTitle: 'The Science of Neuroplasticity: How Your Brain Continues to Adapt',
    marker: { x: 162, y: 186, labelX: 112, labelY: 120 }
  },
  {
    id: 'hippocampus',
    name: 'Hippocampus',
    latinName: 'Hippocampus · Medial Temporal Lobe',
    classification: 'Limbic System · Memory Consolidation',
    generalFunction:
      'Plays a central role in forming new declarative memories, encoding spatial navigation maps, and transferring recent experiences into durable cortical networks.',
    whyItMatters:
      'Without healthy hippocampal signaling, new experiences struggle to become lasting memories. It is also one of the few regions of the adult mammalian brain widely investigated in research on structural plasticity and lifelong learning.',
    keyProcesses: [
      'Episodic & semantic memory encoding',
      'Spatial orientation & mental mapping',
      'Sleep-dependent memory consolidation',
      'Contextual integration of experience'
    ],
    everydayConnection:
      'Deep non-REM sleep supports rhythmic dialogue between the hippocampus and neocortex, while novel skill learning and cardiovascular fitness are prominent subjects in hippocampal health research.',
    relatedArticleSlug: 'architecture-of-sleep',
    relatedArticleTitle: 'Understanding the Architecture of Sleep and Nightly Restoration',
    marker: { x: 318, y: 248, labelX: 332, labelY: 165 }
  },
  {
    id: 'amygdala',
    name: 'Amygdala',
    latinName: 'Corpus amygdaloideum',
    classification: 'Deep Limbic Structure · Salience & Threat Detection',
    generalFunction:
      'Evaluates emotional significance, detects environmental uncertainty or potential threat, and coordinates rapid autonomic and hormonal stress responses.',
    whyItMatters:
      'Rather than being purely a “fear center,” the amygdala acts as a rapid salience detector that helps tag emotionally meaningful experiences for memory and prepares the body to respond. Balanced communication between the amygdala and prefrontal cortex underpins emotional resilience.',
    keyProcesses: [
      'Emotional salience & threat appraisal',
      'Autonomic stress-response signaling',
      'Associative emotional memory tagging',
      'Social cue interpretation'
    ],
    everydayConnection:
      'Chronic, unrelieved stress can shift neural balance toward heightened amygdala reactivity, whereas restorative breathing practices, social safety, and recovery habits help restore calm regulation.',
    relatedArticleSlug: 'how-stress-influences-the-brain',
    relatedArticleTitle: 'How Stress Influences the Brain: From Acute Alertness to Chronic Load',
    marker: { x: 266, y: 268, labelX: 205, labelY: 335 }
  },
  {
    id: 'cerebellum',
    name: 'Cerebellum',
    latinName: 'Cerebellum · Posterior Cranial Fossa',
    classification: 'Hindbrain · Precision, Timing & Coordination',
    generalFunction:
      'Integrates sensory feedback to refine motor coordination, posture, balance, and fine timing—while increasingly recognized for contributions to cognitive fluency and procedural learning.',
    whyItMatters:
      'Despite accounting for roughly a tenth of total brain volume, the cerebellum houses the majority of the human brain’s neurons. Modern neuroscience demonstrates that its predictive circuitry refines not only physical movement, but also speech rhythm, timing, and mental automation.',
    keyProcesses: [
      'Motor calibration, balance & precision',
      'Procedural & skill-based learning',
      'Predictive timing & error correction',
      'Sensorimotor & cognitive coordination'
    ],
    everydayConnection:
      'Complex, coordinated movement—such as learning an instrument, racket sports, balance training, or trail walking—continuously engages cerebellar predictive networks.',
    relatedArticleSlug: 'movement-and-vascular-brain-health',
    relatedArticleTitle: 'Movement, Blood Flow, and the Adaptive Brain',
    marker: { x: 438, y: 318, labelX: 486, labelY: 365 }
  }
];
