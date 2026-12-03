import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ArticleCard } from '../components/ArticleCard';
import { Reveal } from '../components/Reveal';
import { articles } from '../data/articles';
import { resources } from '../data/resources';

interface BrainHealthModule {
  id: string;
  anchor: string;
  label: string;
  title: string;
  overview: string;
  mechanism: string;
  keyConsiderations: string[];
  image: string;
  imageAlt: string;
  articleSlug: string;
  articleTitle: string;
}

const modules: BrainHealthModule[] = [
  {
    id: 'longevity',
    anchor: 'longevity',
    label: 'Longevity',
    title: 'Brain Health & Cognitive Longevity',
    overview:
      'Healthy cognitive aging is shaped by the interplay of cerebrovascular integrity, metabolic steadiness, and cognitive reserve—the brain’s functional flexibility across decades.',
    mechanism:
      'Longitudinal neuroscience research consistently associates cardiovascular stewardship, sensory preservation, intellectual novelty, and meaningful social engagement with stronger cognitive trajectories across the lifespan.',
    keyConsiderations: [
      'Supporting vascular health nourishes dense cortical microcirculation.',
      'Lifelong learning recruits parallel neural pathways that strengthen cognitive reserve.',
      'Early and midlife habits compound quietly over decades.'
    ],
    image: '/images/topic-longevity.jpg',
    imageAlt: 'Sunlit architectural travertine courtyard with glass water vessel and olive branch',
    articleSlug: 'cognitive-reserve-lifelong-clarity',
    articleTitle: 'Cognitive Reserve: Building Mental Resilience Across Decades'
  },
  {
    id: 'neuroplasticity',
    anchor: 'neuroplasticity',
    label: 'Neuroplasticity',
    title: 'Neuroplasticity & Lifelong Adaptation',
    overview:
      'Rather than remaining fixed after youth, neural synapses and functional networks retain the capacity to refine and strengthen whenever guided by focused attention and progressive challenge.',
    mechanism:
      'Targeted neuromodulatory release during alert, effortful learning marks active synapses for structural stabilization, while subsequent quiet rest and sleep consolidate those circuits into fluent skill.',
    keyConsiderations: [
      'Deliberate focus and mild cognitive friction signal circuits to adapt.',
      'Novel real-world skills—language, music, coordination—engage rich distributed networks.',
      'Rest intervals are an active requirement of durable learning.'
    ],
    image: '/images/article-neuroplasticity.jpg',
    imageAlt: 'Microscopic branching cellular pathways rendered in deep forest and warm bronze tones',
    articleSlug: 'science-of-neuroplasticity',
    articleTitle: 'The Science of Neuroplasticity: How Your Brain Continues to Adapt'
  },
  {
    id: 'cognition',
    anchor: 'cognition',
    label: 'Cognitive Function',
    title: 'Attention, Working Memory & Clarity',
    overview:
      'Sustainable cognitive performance respects biological cadence—balancing focused executive effort with deliberate mental whitespace so prefrontal networks can operate clearly.',
    mechanism:
      'Executive control depends on coordinated prefrontal–parietal networks regulated by circadian alertness waves, sleep quality, and uninterrupted attention spans free from constant task-switching.',
    keyConsiderations: [
      'Single-task immersion reduces attentional switching costs.',
      'Aligning demanding intellectual work with natural alertness peaks preserves energy.',
      'Aerobic circulation and hydration support day-to-day mental steadiness.'
    ],
    image: '/images/topic-cognition.jpg',
    imageAlt: 'Minimalist warm-lit architectural library surrounded by calm greenery',
    articleSlug: 'movement-and-vascular-brain-health',
    articleTitle: 'Movement, Blood Flow, and the Adaptive Brain'
  },
  {
    id: 'sleep',
    anchor: 'sleep',
    label: 'Sleep & Recovery',
    title: 'Sleep Architecture & Neural Restoration',
    overview:
      'Each night, alternating slow-wave and REM sleep cycles carry out distinct biological maintenance—consolidating declarative memory, recalibrating emotional reactivity, and clearing metabolic byproducts.',
    mechanism:
      'Circadian light signaling to the suprachiasmatic nucleus coordinates melatonin timing, core temperature rhythm, and the orderly progression of 90-minute non-REM and REM intervals.',
    keyConsiderations: [
      'Consistent wake times anchor circadian stability across the week.',
      'Natural daylight early in the morning reinforces healthy evening sleep onset.',
      'Uninterrupted sleep preserves late-night REM cycles vital for emotional integration.'
    ],
    image: '/images/topic-sleep.jpg',
    imageAlt: 'Calm morning shadows across soft linen bedding',
    articleSlug: 'architecture-of-sleep',
    articleTitle: 'Understanding the Architecture of Sleep and Nightly Restoration'
  },
  {
    id: 'lifestyle',
    anchor: 'lifestyle',
    label: 'Lifestyle & Wellbeing',
    title: 'Everyday Lifestyle & Brain Wellbeing',
    overview:
      'Movement, balanced nutrition, autonomic stress regulation, and supportive relationships form an integrated ecosystem that continuously shapes how the nervous system feels and performs.',
    mechanism:
      'The brain consumes roughly a fifth of resting metabolic energy and responds dynamically to vascular health, inflammatory balance, gut–brain signaling, and perceived psychological safety.',
    keyConsiderations: [
      'Regular aerobic and skill-based movement benefits both vascular and cerebellar systems.',
      'Nutrient-dense whole foods support steady glucose and cellular membrane integrity.',
      'Intentional recovery rituals buffer chronic allostatic load.'
    ],
    image: '/images/lifestyle-movement.jpg',
    imageAlt: 'Serene misty pine forest illuminated by warm early morning light',
    articleSlug: 'how-stress-influences-the-brain',
    articleTitle: 'How Stress Influences the Brain: From Acute Alertness to Chronic Load'
  }
];

const accordions = [
  {
    q: 'Is brain health determined solely by genetics?',
    a: 'Genetics meaningfully shapes biological baseline and individual risk profiles, yet decades of lifespan neuroscience demonstrate that modifiable factors—including cardiovascular health, sleep quality, sustained learning, stress regulation, and social connection—play a substantial role in everyday cognitive wellbeing.'
  },
  {
    q: 'Does adult neuroplasticity mean the brain can rewire instantly?',
    a: 'No. Adult plasticity is genuine, but selective and gradual. Meaningful circuit refinement typically requires consistent, attentive practice paired with restorative sleep and repetition over weeks and months rather than effortless overnight change.'
  },
  {
    q: 'How should I interpret educational brain-health guidance alongside medical care?',
    a: 'Educational neuroscience helps illuminate healthy daily foundations, but it never replaces individualized clinical assessment. Anyone experiencing persistent memory decline, severe sleep disruption, or neurological symptoms should consult a qualified physician.'
  }
];

export const BrainHealth: React.FC = () => {
  const { hash } = useLocation();
  const [activeId, setActiveId] = useState<string>(modules[0].id);
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

  useEffect(() => {
    const cleanHash = hash.replace('#', '').toLowerCase();
    if (cleanHash && modules.some((m) => m.id === cleanHash)) {
      setActiveId(cleanHash);
    }
  }, [hash]);

  const activeModule = modules.find((m) => m.id === activeId) ?? modules[0];
  const featuredEducational = articles.slice(0, 3);
  const relatedResources = resources.slice(0, 3);

  return (
    <div className="pt-20 bg-ivory">
      {/* HERO */}
      <section className="py-20 sm:py-28 border-b border-hairline">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[1px] w-8 bg-bronze" aria-hidden="true" />
                <span className="eyebrow text-bronze">Educational Hub · Brain Health</span>
              </div>
              <h1 className="display-hero text-forest">
                Caring for the mind across every decade of life.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-stone">
                Explore evidence-informed frameworks covering cognitive longevity, adult
                neuroplasticity, executive clarity, sleep restoration, and everyday lifestyle
                foundations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE TOPIC EXPLORER */}
      <section aria-labelledby="topic-explorer-heading" className="py-20 sm:py-28">
        <div className="container-editorial">
          <div className="mb-10">
            <p className="eyebrow text-bronze mb-3">Interactive Topic Explorer</p>
            <h2 id="topic-explorer-heading" className="display-section text-forest">
              Five pillars of neurological wellbeing.
            </h2>
          </div>

          {/* Animated Tab Bar */}
          <div
            role="tablist"
            aria-label="Brain health domains"
            className="flex flex-wrap gap-2 border-b border-hairline pb-4 mb-10"
          >
            {modules.map((mod) => {
              const isActive = mod.id === activeId;
              return (
                <button
                  key={mod.id}
                  id={mod.anchor}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(mod.id)}
                  className={`relative px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive ? 'text-ivory' : 'text-charcoal/75 hover:text-forest bg-linen/60'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="brainHealthActiveTab"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 bg-forest"
                    />
                  )}
                  <span className="relative z-10">{mod.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 border border-hairline bg-white/75 p-6 sm:p-10 lg:p-12"
            >
              <div className="lg:col-span-5">
                <div className="overflow-hidden aspect-[4/3] lg:aspect-[4/5] bg-linen">
                  <img
                    src={activeModule.image}
                    alt={activeModule.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <span className="eyebrow text-bronze">{activeModule.label}</span>
                  <h3 className="font-editorial text-3xl sm:text-5xl text-forest mt-3 leading-tight">
                    {activeModule.title}
                  </h3>
                  <p className="mt-5 body-editorial">{activeModule.overview}</p>
                  <p className="mt-4 text-sm sm:text-[0.95rem] leading-relaxed text-stone">
                    {activeModule.mechanism}
                  </p>

                  <div className="mt-8 pt-6 border-t border-hairline">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest mb-4">
                      Foundational Principles
                    </h4>
                    <ul className="space-y-3">
                      {activeModule.keyConsiderations.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm text-charcoal/85">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-bronze shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-9 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-stone">
                      Recommended Deep Dive
                    </p>
                    <p className="font-editorial text-xl text-forest mt-0.5">
                      {activeModule.articleTitle}
                    </p>
                  </div>
                  <Link
                    to={`/insights/${activeModule.articleSlug}`}
                    className="group inline-flex items-center gap-2 bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory hover:bg-evergreen transition-colors shrink-0"
                  >
                    <span>Read Monograph</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ACCORDION: FREQUENT EDUCATIONAL QUESTIONS */}
      <section className="py-20 sm:py-28 bg-linen/65 border-y border-hairline">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Perspective & Context"
                title="Common questions on lifelong brain health."
                subtitle="Clear, measured answers separating neurobiology from common misconceptions."
              />
            </div>

            <div className="lg:col-span-8 divide-y divide-hairline border-y border-hairline">
              {accordions.map((item, idx) => {
                const isOpen = openAccordion === idx;
                return (
                  <div key={item.q} className="py-6">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-6 text-left group"
                    >
                      <span className="font-editorial text-2xl sm:text-[1.65rem] text-forest group-hover:text-bronze transition-colors">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-bronze shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.6}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-4 pr-8 text-sm sm:text-[0.96rem] leading-relaxed text-stone">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED EDUCATIONAL ARTICLES */}
      <section className="py-20 sm:py-28">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Featured Reading"
              title="Essential monographs on brain health."
            />
            <Link
              to="/insights"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-bronze transition-colors"
            >
              <span>All Insights</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-9">
            {featuredEducational.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 80}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED RESOURCES */}
      <section className="py-20 bg-linen/50 border-t border-hairline">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow text-bronze mb-2">Curated Library</p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-forest">
                Related educational guides &amp; explainers.
              </h2>
            </div>
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-bronze transition-colors"
            >
              <span>Browse Full Resource Library</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedResources.map((res) => (
              <Link
                key={res.id}
                to={res.targetRoute}
                className="group border border-hairline bg-ivory p-7 flex flex-col justify-between hover:border-bronze transition-colors"
              >
                <div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-bronze font-semibold">
                    {res.type}
                  </span>
                  <h3 className="font-editorial text-2xl text-forest group-hover:text-bronze transition-colors mt-2">
                    {res.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone">{res.summary}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest group-hover:text-bronze">
                  <span>{res.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
