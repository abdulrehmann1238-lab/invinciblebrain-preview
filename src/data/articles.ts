export type ArticleCategory =
  | 'Neuroscience'
  | 'Brain Health'
  | 'Cognitive Performance'
  | 'Sleep'
  | 'Longevity'
  | 'Research';

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
  pullQuote?: {
    quote: string;
    context: string;
  };
  figure?: {
    caption: string;
    diagramType: 'synaptic-adaptation' | 'sleep-cycles' | 'stress-curve' | 'vascular-flow';
  };
}

export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  category: ArticleCategory;
  readingTime: string;
  publishedDate: string;
  authorLabel: string;
  featured?: boolean;
  homeFeaturedOrder?: number;
  image: string;
  imageAlt: string;
  excerpt: string;
  introduction: string;
  keyTakeaways: string[];
  sections: ArticleSection[];
  educationalNote: string;
  relatedSlugs: string[];
}

export const articleCategories: ('All' | ArticleCategory)[] = [
  'All',
  'Neuroscience',
  'Brain Health',
  'Cognitive Performance',
  'Sleep',
  'Longevity',
  'Research'
];

export const articles: Article[] = [
  {
    slug: 'science-of-neuroplasticity',
    title: 'The Science of Neuroplasticity: How Your Brain Continues to Adapt',
    subtitle:
      'Far from becoming fixed in early adulthood, neural circuits remain capable of structural and functional refinement throughout life.',
    category: 'Neuroscience',
    readingTime: '8 min read',
    publishedDate: 'Editorial Monograph · Issue 01',
    authorLabel: 'Invincible Brain Editorial',
    featured: true,
    homeFeaturedOrder: 1,
    image: '/images/article-neuroplasticity.jpg',
    imageAlt: 'Fine editorial scientific illustration of branching organic neural pathways in warm bronze and forest tones',
    excerpt:
      'For much of the twentieth century, the adult brain was viewed as largely static. Modern neurobiology reveals a far more dynamic organ—one continuously shaped by attention, repetition, and recovery.',
    introduction:
      'Every conversation you recall, every musical phrase you master, and every habit you gradually refine leaves a physical trace in the architecture of your nervous system. Neuroplasticity—the capacity of the brain to reorganize synaptic connections and functional networks in response to experience—is one of the foundational principles of contemporary neuroscience.',
    keyTakeaways: [
      'Neuroplasticity encompasses both rapid shifts in synaptic efficiency and slower structural remodeling of dendritic connections.',
      'In adulthood, focused attention and deliberate engagement act as essential biological signals that gate which neural circuits are strengthened.',
      'Consolidation of newly formed neural patterns occurs predominantly during quiet rest and structured sleep rather than solely during active practice.'
    ],
    sections: [
      {
        id: 'beyond-the-static-brain',
        heading: 'Beyond the Myth of the Static Adult Brain',
        paragraphs: [
          'Historically, textbook neuroanatomy emphasized developmental critical periods—windows in early childhood when sensory and language networks exhibited extraordinary malleability before seemingly settling into fixed adult architecture. While early development indeed involves rapid synaptogenesis and pruning, decades of cellular and imaging research have thoroughly revised the idea that adult circuits become rigid.',
          'Today, neuroscientists distinguish between developmental plasticity and lifelong experience-dependent plasticity. Although adult remodeling is typically more selective and requires more deliberate engagement than childhood learning, cortical maps, synaptic weights, and network coordination remain responsive well into later decades of life.'
        ],
        pullQuote: {
          quote:
            'The adult brain does not remodel indiscriminately; it prioritizes circuits repeatedly paired with focused attention and meaningful feedback.',
          context: 'Principles of Experience-Dependent Plasticity'
        }
      },
      {
        id: 'mechanisms-of-adaptation',
        heading: 'How Synapses Strengthen and Refine',
        paragraphs: [
          'At the microscopic level, plasticity operates largely at synapses—the specialized junctions where neurons communicate via chemical neurotransmitters and electrical signaling. When two connected neurons participate repeatedly in coordinated activity, the efficiency of communication across their junction can increase, a family of processes broadly studied under long-term potentiation (LTP). Conversely, underused connections can weaken through long-term depression (LTD), allowing networks to stay sharp rather than noisy.',
          'Over longer timescales, repeated practice can encourage subtle structural changes: existing dendritic spines may stabilize or enlarge, axonal myelination may refine conduction timing, and neighboring cortical networks can coordinate more smoothly. Together, functional and structural plasticity explain how effortful new skills eventually become fluid.'
        ],
        figure: {
          caption:
            'Conceptual schematic: repeated focused engagement recruits neuromodulatory signals that mark active synapses for stabilization during subsequent rest and sleep.',
          diagramType: 'synaptic-adaptation'
        }
      },
      {
        id: 'role-of-attention-and-rest',
        heading: 'Why Attention Opens the Gate—and Rest Locks It In',
        paragraphs: [
          'Passive repetition rarely produces robust plastic change in adults. Research in systems neuroscience highlights the importance of alertness and neuromodulators—such as acetylcholine and norepinephrine—which are released when a task demands genuine focus, novelty, or gentle error correction. Feeling mild cognitive friction while learning a challenging skill is often a sign that relevant circuits are actively engaged.',
          'Equally essential is what follows effort. During brief waking pauses and especially during overnight sleep, the brain replays recent patterns of neural firing, stabilizing newly strengthened connections while pruning background noise. Effort initiates the blueprint; recovery completes the construction.'
        ],
        bulletPoints: [
          'Novel, progressively challenging skills recruit broader prefrontal and sensory-motor networks than automated routines.',
          'Brief intervals of quiet, distraction-free rest after intense learning support rapid neural replay.',
          'Consistent sleep duration and quality remain closely linked with next-day retention and skill integration.'
        ]
      },
      {
        id: 'lifelong-perspective',
        heading: 'A Measured View of Lifelong Adaptability',
        paragraphs: [
          'Understanding neuroplasticity invites both optimism and realism. Plasticity is neither an instant hack nor a guarantee against age-related neurological changes; rather, it is a biological capacity that responds steadily to how we direct our attention, move our bodies, manage chronic strain, and protect restorative sleep.',
          'Approached with patience, the science of plasticity reframes brain health from a passive hope into an ongoing, lifelong dialogue with our own biology.'
        ]
      }
    ],
    educationalNote:
      'Educational overview only. This editorial synthesis summarizes foundational neuroscience concepts for general learning and is not medical advice, diagnosis, or treatment.',
    relatedSlugs: ['architecture-of-sleep', 'how-stress-influences-the-brain', 'cognitive-reserve-lifelong-clarity']
  },
  {
    slug: 'architecture-of-sleep',
    title: 'Understanding the Architecture of Sleep and Nightly Restoration',
    subtitle:
      'Sleep is not a uniform state of shutdown—it is a finely choreographed sequence of electrical rhythms essential for memory and renewal.',
    category: 'Sleep',
    readingTime: '7 min read',
    publishedDate: 'Editorial Monograph · Issue 02',
    authorLabel: 'Invincible Brain Editorial',
    featured: false,
    homeFeaturedOrder: 2,
    image: '/images/topic-sleep.jpg',
    imageAlt: 'Tranquil twilight light bands filtering across soft linen drapery',
    excerpt:
      'Every ninety minutes across a healthy night, the brain transitions through distinct non-REM and REM stages—each serving specialized roles in cellular housekeeping, emotional calibration, and memory integration.',
    introduction:
      'From the outside, sleep appears motionless and quiet. Inside the skull, however, sleep is one of the most metabolically organized and electrically expressive chapters of the twenty-four-hour cycle. Rather than powering down, the sleeping brain shifts into specialized modes of maintenance that waking cognition cannot perform simultaneously.',
    keyTakeaways: [
      'Healthy sleep alternates between non-REM (light and deep slow-wave sleep) and REM stages in roughly 90-minute cycles.',
      'Deep slow-wave sleep predominates in the first half of the night and supports synaptic homeostasis and declarative memory stabilization.',
      'REM sleep lengthens toward morning and is closely studied for emotional processing, associative creativity, and neural integration.'
    ],
    sections: [
      {
        id: 'ultradian-sleep-cycles',
        heading: 'The Choreography of Ninety-Minute Cycles',
        paragraphs: [
          'Over the course of a typical night, the brain moves through repeating cycles lasting approximately 80 to 110 minutes. Each cycle progresses from transitional light sleep (N1 and N2) into deep slow-wave sleep (N3), before ascending into rapid eye movement (REM) sleep.',
          'Crucially, the composition of these cycles shifts across the night. Early cycles are rich in slow-wave delta oscillations, whereas cycles in the final hours before waking devote a far greater proportion to REM sleep. Truncating sleep at either end therefore alters not only total duration, but the biological balance of restoration.'
        ],
        figure: {
          caption:
            'Conceptual hypnogram illustrating how deep slow-wave stages cluster earlier in the night while REM intervals expand toward morning.',
          diagramType: 'sleep-cycles'
        }
      },
      {
        id: 'memory-and-clearing',
        heading: 'Memory Consolidation and Nocturnal Maintenance',
        paragraphs: [
          'During deep non-REM sleep, synchronized slow waves, sleep spindles, and hippocampal ripples coordinate to transfer fragile short-term traces into distributed neocortical storage. At the same time, animal and translational research into the brain’s glymphatic clearance pathways has illuminated how interstitial fluid flow increases during sleep states to assist in removing everyday metabolic byproducts.',
          'Later in the night, REM sleep brings heightened cortical activity paired with distinct neurochemistry—notably reduced noradrenergic tone—creating an internal environment suited to integrating emotionally charged memories and forging unexpected conceptual links.'
        ],
        pullQuote: {
          quote:
            'Waking hours gather raw experience; sleep architecture decides what becomes wisdom, what softens in emotional intensity, and what is cleared away.',
          context: 'Circadian & Sleep Neurobiology'
        }
      },
      {
        id: 'protecting-circadian-rhythm',
        heading: 'Aligning Daily Cues with Biological Timing',
        paragraphs: [
          'Sleep architecture does not begin when the lights go out. It is guided all day by two interacting forces: circadian timing anchored by morning light exposure to retinal pathways, and homeostatic sleep pressure that builds steadily across waking hours.',
          'Consistent wake times, bright natural light early in the day, moderating late-afternoon stimulants, and allowing a calm dim-light wind-down window all support the nervous system’s natural transition into deep, uninterrupted cycles.'
        ],
        bulletPoints: [
          'Morning outdoor light helps anchor the suprachiasmatic nucleus, the brain’s master circadian pacemaker.',
          'A cool, quiet, dark sleeping environment supports natural core temperature decline during sleep onset.',
          'Regular timing across weekdays and weekends helps preserve predictable slow-wave and REM proportions.'
        ]
      }
    ],
    educationalNote:
      'Educational overview only. Individuals experiencing persistent insomnia, snoring, daytime sleepiness, or sleep disorders should consult a qualified healthcare professional.',
    relatedSlugs: ['how-stress-influences-the-brain', 'science-of-neuroplasticity', 'movement-and-vascular-brain-health']
  },
  {
    slug: 'how-stress-influences-the-brain',
    title: 'How Stress Influences the Brain: From Acute Alertness to Chronic Load',
    subtitle:
      'Short bursts of stress mobilize clarity and action, yet prolonged activation quietly reshapes the balance between deliberation and vigilance.',
    category: 'Brain Health',
    readingTime: '6 min read',
    publishedDate: 'Editorial Monograph · Issue 03',
    authorLabel: 'Invincible Brain Editorial',
    featured: false,
    homeFeaturedOrder: 3,
    image: '/images/article-stress.jpg',
    imageAlt: 'Calm concentric ripples settling across dark reflective water in warm bronze and forest tones',
    excerpt:
      'Understanding the neurobiology of stress reveals why acute challenge can sharpen focus while unrelenting psychological strain undermines executive clarity and emotional steadiness.',
    introduction:
      'Stress is often framed purely as an adversary, yet from an evolutionary perspective the stress response is an indispensable biological survival instrument. When a genuine challenge arises, coordinated signaling across the brain and endocrine system mobilizes energy, narrows attention, and prepares the body to act. The critical distinction in neuroscience lies not in whether stress occurs, but in its duration, predictability, and recovery.',
    keyTakeaways: [
      'Acute, time-limited stress can temporarily heighten alertness and mobilize physiological readiness.',
      'Prolonged, unrecovered stress alters functional balance between the prefrontal cortex and limbic vigilance networks such as the amygdala.',
      'Deliberate recovery signals—slow exhalation, physical movement, social safety, and restorative sleep—help recalibrate autonomic flexibility.'
    ],
    sections: [
      {
        id: 'acute-vs-chronic-signaling',
        heading: 'Acute Mobilization Versus Chronic Allostatic Load',
        paragraphs: [
          'When the brain appraises uncertainty or threat, the hypothalamus initiates the hypothalamic–pituitary–adrenal (HPA) axis while brainstem nuclei activate sympathetic arousal. Heart rate rises, glucose mobilizes, and attention locks onto immediate priorities.',
          'In brief episodes followed by genuine recovery, these systems return smoothly to baseline. When psychological pressure remains relentless for weeks or months, however, the body accumulates what researchers call allostatic load—the cumulative wear of maintaining high-alert physiology without adequate down-regulation.'
        ],
        figure: {
          caption:
            'Conceptual curve contrasting adaptive acute arousal—which resolves cleanly back to baseline—with sustained high-load strain.',
          diagramType: 'stress-curve'
        }
      },
      {
        id: 'prefrontal-limbic-balance',
        heading: 'The Dialogue Between Prefrontal Control and the Amygdala',
        paragraphs: [
          'Neuroimaging and preclinical research show that prolonged stress hormones and elevated catecholamines can temporarily dampen prefrontal cortex signaling—the region responsible for nuanced reasoning, working memory, and long-term perspective—while favoring more reflexive habits and heightened amygdala vigilance.',
          'This shift explains a familiar human experience: under sustained exhaustion and strain, small inconveniences feel disproportionately urgent, creative problem-solving narrows, and deliberate patience becomes noticeably harder to access.'
        ],
        pullQuote: {
          quote:
            'Resilience is rarely the absence of stress; it is the elasticity with which the nervous system returns to calm once a demand has passed.',
          context: 'Autonomic Regulation & Cognitive Clarity'
        }
      },
      {
        id: 'restoring-autonomic-flexibility',
        heading: 'Practical Pathways Back to Equilibrium',
        paragraphs: [
          'Because the stress response is embodied across both mind and physiology, effective down-regulation works from both directions—top-down cognitive reframing and bottom-up physiological signaling.',
          'Slow, extended-exhale breathing engages vagal pathways linked with parasympathetic calming; rhythmic aerobic movement helps metabolize stress arousal; and predictable boundaries around cognitive workload allow prefrontal networks to replenish.'
        ],
        bulletPoints: [
          'Notice early somatic signals of sustained vigilance before exhaustion compounds.',
          'Build deliberate transition rituals between high-focus work blocks and evening recovery.',
          'Protect genuine social connection, which consistently buffers perceived threat signaling.'
        ]
      }
    ],
    educationalNote:
      'Educational overview only. This content explores general stress physiology and is not intended as clinical mental health diagnosis or treatment.',
    relatedSlugs: ['architecture-of-sleep', 'science-of-neuroplasticity', 'movement-and-vascular-brain-health']
  },
  {
    slug: 'cognitive-reserve-lifelong-clarity',
    title: 'Cognitive Reserve: Building Mental Resilience Across Decades',
    subtitle:
      'Why two brains facing similar age-related wear can experience dramatically different trajectories of clarity and adaptability.',
    category: 'Longevity',
    readingTime: '7 min read',
    publishedDate: 'Editorial Monograph · Issue 04',
    authorLabel: 'Invincible Brain Editorial',
    image: '/images/topic-longevity.jpg',
    imageAlt: 'Warm sunlit travertine courtyard with sculptural glass vessel and olive branch shadow',
    excerpt:
      'Cognitive reserve describes the brain’s functional flexibility—its ability to recruit alternative networks and maintain performance even as biological aging unfolds.',
    introduction:
      'One of the most compelling observations in cognitive aging research is the quiet gap between structural brain changes and lived cognitive function. Epidemiological and neuroimaging studies have repeatedly documented that individuals with richer networks of lifelong learning, social engagement, and vascular health often maintain higher cognitive adaptability later in life. Neuroscientists refer to this functional buffer as cognitive reserve.',
    keyTakeaways: [
      'Cognitive reserve reflects the efficiency and flexibility of neural networks rather than sheer brain size alone.',
      'Intellectually engaging pursuits, rich social interaction, and vascular stewardship each contribute to long-term resilience.',
      'Reserve is not fixed in youth; meaningful engagement in midlife and later adulthood remains valuable.'
    ],
    sections: [
      {
        id: 'defining-reserve',
        heading: 'Distinguishing Brain Maintenance from Cognitive Reserve',
        paragraphs: [
          'Researchers commonly distinguish between two complementary concepts: brain maintenance—preserving cellular, vascular, and structural integrity over time—and cognitive reserve, the functional adaptability that allows networks to compensate dynamically when challenged.',
          'Think of brain maintenance as caring for the quality of a city’s roads, while cognitive reserve resembles having multiple well-mapped routes to reach the same destination.'
        ]
      },
      {
        id: 'pillars-of-lifelong-adaptability',
        heading: 'Habits Associated with Enduring Mental Flexibility',
        paragraphs: [
          'No single puzzle or isolated routine builds reserve on its own. Instead, observational literature points toward a tapestry of sustained curiosity: learning genuinely unfamiliar skills, engaging in nuanced conversation, reading widely, and pairing mental challenge with physical vitality.',
          'Equally vital is protecting sensory inputs—such as hearing and vision—and supporting cardiovascular health, since the brain depends on uninterrupted microcirculation to nourish metabolically active cortex.'
        ],
        pullQuote: {
          quote:
            'Curiosity is more than a personality trait; over decades, it acts as a quiet architectural force shaping how flexibly our neural networks respond to change.',
          context: 'Lifespan Cognitive Neuroscience'
        }
      }
    ],
    educationalNote:
      'Educational overview only. Lifestyle choices support general wellbeing and are not guaranteed to prevent or cure neurodegenerative diseases.',
    relatedSlugs: ['science-of-neuroplasticity', 'movement-and-vascular-brain-health', 'reading-neuroscience-studies-critically']
  },
  {
    slug: 'movement-and-vascular-brain-health',
    title: 'Movement, Blood Flow, and the Adaptive Brain',
    subtitle:
      'Though representing roughly two percent of body weight, the human brain relies on an extraordinary share of circulatory supply.',
    category: 'Cognitive Performance',
    readingTime: '6 min read',
    publishedDate: 'Editorial Monograph · Issue 05',
    authorLabel: 'Invincible Brain Editorial',
    image: '/images/lifestyle-movement.jpg',
    imageAlt: 'Misty morning forest path bathed in serene warm ivory and sage daylight',
    excerpt:
      'Physical movement is one of the most consistently studied lifestyle inputs in brain science—linking cardiovascular circulation, neurotrophic signaling, and cerebellar precision.',
    introduction:
      'We often speak of mind and body as separate domains, yet the human nervous system evolved inside a moving organism. Every step across uneven ground, every shift of balance, and every sustained aerobic effort sends a cascade of vascular, metabolic, and sensory signals directly to the brain.',
    keyTakeaways: [
      'Aerobic and resistance movement support healthy cerebral blood flow and endothelial function.',
      'Exercise stimulates signaling pathways—including brain-derived neurotrophic factor (BDNF)—actively studied in plasticity research.',
      'Skill-rich movement engages cerebellar, motor, and executive attention systems simultaneously.'
    ],
    sections: [
      {
        id: 'vascular-foundation',
        heading: 'The Vascular Engine Behind Mental Clarity',
        paragraphs: [
          'Neurons carry minimal local energy reserves and rely moment to moment on finely regulated blood flow delivering oxygen and glucose. Because vascular health and cognitive health are tightly intertwined, habits that nourish the heart and blood vessels consistently emerge as foundational in brain health literature.',
          'Regular moderate aerobic movement improves vascular elasticity and microcirculatory responsiveness, supporting steadier cerebral perfusion across the day.'
        ],
        figure: {
          caption:
            'Conceptual pathway: rhythmic movement elevates vascular perfusion and neurotrophic signaling while engaging motor-cognitive coordination networks.',
          diagramType: 'vascular-flow'
        }
      },
      {
        id: 'neurotrophic-and-skill-benefits',
        heading: 'From Circulation to Coordination',
        paragraphs: [
          'Beyond blood flow, physical activity influences neurochemistry and trophic factors such as BDNF, which supports synaptic health in regions including the hippocampus. Meanwhile, activities requiring balance, rhythm, and spatial awareness recruit the cerebellum and prefrontal cortex together.',
          'Consistency matters far more than extreme intensity: daily walking, periodic aerobic conditioning, strength work, and varied outdoor movement create sustainable, compound returns.'
        ]
      }
    ],
    educationalNote:
      'Educational overview only. Consult a healthcare professional before beginning a new exercise regimen, particularly if you have existing cardiovascular or medical conditions.',
    relatedSlugs: ['cognitive-reserve-lifelong-clarity', 'science-of-neuroplasticity', 'architecture-of-sleep']
  },
  {
    slug: 'reading-neuroscience-studies-critically',
    title: 'How to Read Neuroscience Research with Scientific Rigor',
    subtitle:
      'A practical editorial framework for distinguishing foundational consensus from early, exploratory headlines.',
    category: 'Research',
    readingTime: '9 min read',
    publishedDate: 'Editorial Monograph · Issue 06',
    authorLabel: 'Invincible Brain Editorial',
    image: '/images/topic-research.jpg',
    imageAlt: 'Precision matte laboratory microscope resting on pale stone in soft daylight',
    excerpt:
      'Brain science headlines often compress nuanced findings into sweeping promises. Learning a few core methodological questions empowers readers to evaluate evidence calmly and accurately.',
    introduction:
      'Neuroscience captures the public imagination like few other fields—and precisely because the brain feels so personal, preliminary findings are frequently overstated by the time they reach everyday media. Developing scientific literacy does not require a doctorate; it begins with asking steady, disciplined questions about how a study was designed and what it can legitimately claim.',
    keyTakeaways: [
      'Animal and cellular studies illuminate biological mechanisms but cannot be equated directly with proven human outcomes.',
      'Observational correlations identify meaningful patterns, whereas randomized controlled trials test causality more directly.',
      'Replication across independent laboratories and transparent effect sizes matter more than a single dramatic headline.'
    ],
    sections: [
      {
        id: 'hierarchy-of-evidence',
        heading: 'Recognizing Where a Study Sits on the Evidence Continuum',
        paragraphs: [
          'Scientific knowledge accumulates in layers. Preclinical cell and animal experiments allow researchers to probe molecular pathways with extraordinary precision, yet human physiology and behavior are vastly more complex. Similarly, small pilot neuroimaging trials are invaluable for generating hypotheses, not establishing universal lifestyle prescriptions.',
          'When reading a claim about brain health, ask first: was this observed in cells, rodents, a small human cohort, or replicated across well-powered longitudinal and randomized studies?'
        ],
        pullQuote: {
          quote:
            'True scientific credibility rarely shouts. It states clearly what is known, what remains provisional, and where meaningful uncertainty still lives.',
          context: 'Editorial Standards at Invincible Brain'
        }
      },
      {
        id: 'correlation-effect-and-replication',
        heading: 'Effect Size, Confounders, and Replication',
        paragraphs: [
          'Statistical significance alone does not tell you whether an effect is practically meaningful in daily life. Equally important is whether findings have been replicated by independent teams using transparent methods.',
          'At Invincible Brain, we treat scientific humility as an aesthetic and intellectual standard—clearly separating established educational principles from emerging hypotheses under active investigation.'
        ],
        bulletPoints: [
          'Check sample size, study duration, and who was actually studied.',
          'Distinguish relative percentage shifts from absolute real-world changes.',
          'Look for systematic reviews and multi-year replication before treating any finding as settled.'
        ]
      }
    ],
    educationalNote:
      'Educational overview only. This methodological guide supports informed reading of public scientific literature.',
    relatedSlugs: ['science-of-neuroplasticity', 'cognitive-reserve-lifelong-clarity', 'how-stress-influences-the-brain']
  }
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
