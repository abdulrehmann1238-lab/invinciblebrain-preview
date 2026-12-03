import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookMarked, FlaskConical, Layers, Scale } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ScientificFigure, type DiagramType } from '../components/ScientificFigure';
import { ArticleCard } from '../components/ArticleCard';
import { Reveal } from '../components/Reveal';
import { articles } from '../data/articles';

const researchThemes = [
  {
    code: 'THEME 01',
    title: 'Synaptic & Systems Plasticity',
    classification: 'Cellular & Network Neuroscience',
    summary:
      'Investigating how coordinated neural firing, dendritic remodeling, and sleep-dependent consolidation allow human circuits to refine across adulthood.',
    diagram: 'synaptic-adaptation' as DiagramType,
    caption:
      'Conceptual educational model illustrating attention-gated synaptic tagging and subsequent offline stabilization.'
  },
  {
    code: 'THEME 02',
    title: 'Sleep Oscillations & Clearance',
    classification: 'Circadian & Sleep Biology',
    summary:
      'Examining how non-REM slow waves, sleep spindles, and REM neurochemistry support memory integration, emotional processing, and nocturnal metabolic clearance.',
    diagram: 'sleep-cycles' as DiagramType,
    caption:
      'Conceptual hypnogram showing how slow-wave sleep predominates early in the night while REM intervals lengthen before waking.'
  },
  {
    code: 'THEME 03',
    title: 'Autonomic Load & Neuroendocrine Balance',
    classification: 'Stress Physiology',
    summary:
      'Studying the dynamic balance between acute adaptive arousal and chronic allostatic strain across prefrontal executive networks and limbic salience systems.',
    diagram: 'stress-curve' as DiagramType,
    caption:
      'Conceptual comparison between adaptive acute mobilization that returns to baseline and sustained unrecovered autonomic load.'
  },
  {
    code: 'THEME 04',
    title: 'Cerebrovascular Health & Metabolic Resilience',
    classification: 'Vascular & Lifespan Neurobiology',
    summary:
      'Exploring how microvascular perfusion, endothelial health, and physical movement sustain the extraordinary metabolic demands of cortical tissue.',
    diagram: 'vascular-flow' as DiagramType,
    caption:
      'Conceptual pathway linking rhythmic physical activity, microvascular perfusion, and supportive trophic signaling.'
  }
];

const evidenceTiers = [
  {
    icon: FlaskConical,
    tier: 'Layer 01 · Mechanistic & Preclinical',
    title: 'Cellular & Animal Models',
    distinction: 'Explains biological possibilities',
    description:
      'Essential for mapping receptors, molecular cascades, and synaptic mechanics—yet findings in cells or animal models cannot be assumed to translate directly into proven human outcomes.'
  },
  {
    icon: Layers,
    tier: 'Layer 02 · Observational & Longitudinal',
    title: 'Human Population Studies',
    distinction: 'Identifies patterns over time',
    description:
      'Tracks large human cohorts across years to reveal meaningful associations between lifestyle, vascular health, and cognitive aging, while requiring careful attention to confounding variables.'
  },
  {
    icon: Scale,
    tier: 'Layer 03 · Interventional & Synthesized',
    title: 'Controlled Trials & Systematic Reviews',
    distinction: 'Tests causal effects & replication',
    description:
      'Well-designed randomized trials and independent systematic reviews provide the strongest basis for distinguishing reliable evidence from isolated or preliminary headlines.'
  }
];

export const Research: React.FC = () => {
  const [selectedThemeIndex, setSelectedThemeIndex] = useState(0);
  const activeTheme = researchThemes[selectedThemeIndex];

  const researchArticles = [
    articles.find((a) => a.slug === 'reading-neuroscience-studies-critically'),
    articles.find((a) => a.slug === 'science-of-neuroplasticity'),
    articles.find((a) => a.slug === 'cognitive-reserve-lifelong-clarity')
  ].filter(Boolean) as typeof articles;

  return (
    <div className="pt-20 bg-ivory">
      {/* 1. RESEARCH & SCIENCE HERO */}
      <section className="py-20 sm:py-28 border-b border-hairline">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[1px] w-8 bg-bronze" aria-hidden="true" />
                <span className="eyebrow text-bronze">Research &amp; Scientific Inquiry</span>
              </div>
              <h1 className="display-hero text-forest">
                Disciplined science. Transparent interpretation.
              </h1>
              <p className="mt-6 body-editorial max-w-xl">
                A structured look at the core themes of contemporary neuroscience—and how we
                separate foundational educational models from established clinical evidence.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-hairline bg-white/75 p-4">
                <div className="overflow-hidden aspect-[16/10] bg-forest">
                  <img
                    src="/images/topic-research.jpg"
                    alt="Precision optical laboratory microscope examination in soft natural daylight"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-stone px-1">
                  <span>Methodology &amp; Observation</span>
                  <span className="text-bronze">Invincible Brain Index</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION TO NEUROSCIENCE */}
      <section className="py-20 sm:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Foundations"
                title="Why neuroscience demands nuance."
              />
            </div>

            <div className="lg:col-span-8 space-y-5 body-editorial lg:pl-8 lg:border-l border-hairline">
              <p>
                The human nervous system is among the most intricate biological networks known:
                tens of billions of neurons communicating across trillions of synaptic junctions,
                supported by glial cells, vascular trees, and endocrine messengers.
              </p>
              <p>
                Because brain function emerges from distributed networks rather than isolated
                switches, responsible science communication avoids simplistic one-cause narratives.
                On this page, we organize key research domains clearly—marking conceptual
                educational explanations distinctly from established clinical consensus.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE KEY RESEARCH THEMES & CONCEPTUAL VISUALIZATION */}
      <section className="py-20 sm:py-28 bg-linen/65 border-y border-hairline">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Key Research Themes"
            title="Four active frontiers in brain science."
            subtitle="Select a theme below to inspect its core focus and accompanying conceptual schematic."
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              {researchThemes.map((theme, idx) => {
                const isSelected = idx === selectedThemeIndex;
                return (
                  <button
                    key={theme.code}
                    type="button"
                    onClick={() => setSelectedThemeIndex(idx)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-6 border transition-all duration-300 ${
                      isSelected
                        ? 'bg-forest text-ivory border-forest'
                        : 'bg-ivory text-forest border-hairline hover:border-bronze'
                    }`}
                  >
                    <span
                      className={`text-[10px] uppercase tracking-[0.2em] font-semibold ${
                        isSelected ? 'text-bronze' : 'text-bronze'
                      }`}
                    >
                      {theme.code} · {theme.classification}
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-[1.65rem] mt-1.5">
                      {theme.title}
                    </h3>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 border border-hairline bg-ivory p-7 sm:p-10">
              <span className="eyebrow text-bronze">
                {activeTheme.code} · {activeTheme.classification}
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl text-forest mt-2">
                {activeTheme.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-stone">
                {activeTheme.summary}
              </p>

              <ScientificFigure
                diagramType={activeTheme.diagram}
                caption={activeTheme.caption}
              />

              <p className="text-xs text-stone bg-linen/70 border-l-2 border-bronze p-4">
                <strong className="text-forest font-semibold">Editorial Distinction: </strong>
                Diagrams above represent simplified educational schematics of general neurobiological
                principles and do not depict individual clinical diagnostics or trial statistics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SCIENTIFIC LITERATURE & EVIDENCE CONTINUUM */}
      <section className="py-24 sm:py-32">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Scientific Literature & Evidence"
            title="Distinguishing educational models from clinical proof."
            subtitle="Understanding how evidence is weighed prevents early exploratory hypotheses from being mistaken for settled medical advice."
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {evidenceTiers.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.tier} delay={idx * 80}>
                  <div className="h-full border border-hairline bg-white/70 p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="flex h-11 w-11 items-center justify-center border border-hairline bg-ivory text-bronze">
                          <Icon className="h-5 w-5" strokeWidth={1.5} />
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.16em] text-stone">
                          {item.distinction}
                        </span>
                      </div>
                      <p className="eyebrow text-bronze mb-2">{item.tier}</p>
                      <h3 className="font-editorial text-3xl text-forest">{item.title}</h3>
                      <p className="mt-4 text-sm leading-relaxed text-stone">{item.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Curated Public Scientific Literature Portals (Verifiable Real Institutions Only) */}
          <div className="mt-14 border border-hairline bg-linen/50 p-7 sm:p-10">
            <div className="flex items-start gap-4">
              <BookMarked className="h-5 w-5 text-bronze shrink-0 mt-1" strokeWidth={1.6} />
              <div>
                <p className="eyebrow text-bronze">Primary Scientific Reading</p>
                <h3 className="font-editorial text-2xl sm:text-3xl text-forest mt-1">
                  Where to consult peer-reviewed neuroscience literature directly.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone max-w-3xl">
                  Rather than citing unverified summary claims, we encourage curious readers to
                  explore established public scientific repositories—including the U.S. National
                  Library of Medicine&rsquo;s PubMed database, the National Institute of
                  Neurological Disorders and Stroke (NINDS), and the Society for Neuroscience&rsquo;s
                  public BrainFacts educational portal—and to discuss personal health decisions with
                  qualified clinicians.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RELATED INSIGHTS */}
      <section className="py-20 sm:py-28 bg-linen/50 border-t border-hairline">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Related Insights"
              title="Monographs on methodology and neurobiology."
            />
            <Link
              to="/insights"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-bronze transition-colors"
            >
              <span>View Full Editorial Archive</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-9">
            {researchArticles.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 80}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="py-20 bg-forest text-ivory surface-grain">
        <div className="container-editorial flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="eyebrow text-bronze mb-3">Scientific Dialogue</p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-ivory leading-tight">
              Interested in editorial collaboration or research inquiry?
            </h2>
          </div>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 bg-ivory px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:bg-bronze transition-colors shrink-0"
          >
            <span>Connect With Our Team</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
};
