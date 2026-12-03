import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight, Brain, Leaf, Moon } from 'lucide-react';
import { Hero } from '../components/Hero';
import { SectionHeading } from '../components/SectionHeading';
import { TopicCard } from '../components/TopicCard';
import { BrainExplorer } from '../components/BrainExplorer';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterForm } from '../components/NewsletterForm';
import { Reveal } from '../components/Reveal';
import { scienceTopics } from '../data/topics';
import { articles } from '../data/articles';

const everydayPillars = [
  {
    icon: Moon,
    number: '01',
    title: 'Sleep',
    description:
      'Consistent circadian cues and unhurried sleep cycles support nocturnal memory consolidation, emotional steadiness, and cellular housekeeping.',
    link: '/insights/architecture-of-sleep'
  },
  {
    icon: Activity,
    number: '02',
    title: 'Movement',
    description:
      'Steady aerobic and coordinated physical movement nourishes cerebral blood flow, vascular elasticity, and lifelong sensorimotor adaptability.',
    link: '/insights/movement-and-vascular-brain-health'
  },
  {
    icon: Leaf,
    number: '03',
    title: 'Nutrition',
    description:
      'Nutrient-dense whole foods, essential fatty acids, and balanced metabolic habits provide steady fuel for an organ with high continuous energy demand.',
    link: '/brain-health#lifestyle'
  },
  {
    icon: Brain,
    number: '04',
    title: 'Mental Wellbeing',
    description:
      'Deliberate stress recovery, restorative social connection, and ongoing curiosity help maintain balanced prefrontal–limbic regulation.',
    link: '/insights/how-stress-influences-the-brain'
  }
];

export const Home: React.FC = () => {
  const featuredArticles = articles
    .filter((a) => typeof a.homeFeaturedOrder === 'number')
    .sort((a, b) => (a.homeFeaturedOrder ?? 99) - (b.homeFeaturedOrder ?? 99));

  const primaryArticle = featuredArticles[0];
  const secondaryArticles = featuredArticles.slice(1, 3);

  return (
    <div>
      {/* SECTION 01 — CINEMATIC HERO */}
      <Hero />

      {/* SECTION 02 — BRAND INTRODUCTION */}
      <section
        id="philosophy"
        aria-labelledby="brand-intro-heading"
        className="py-24 sm:py-32 lg:py-36 bg-ivory"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Editorial Imagery Column */}
            <Reveal className="lg:col-span-5 relative">
              <div className="relative overflow-hidden bg-linen aspect-[4/5]">
                <img
                  src="/images/philosophy-neuro.jpg"
                  alt="Warm natural light and delicate organic shadow cast across architectural neutral stone"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-editorial hover:scale-[1.03]"
                />
              </div>
              {/* Subtle Architectural Caption Strip */}
              <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-stone">
                <span>Editorial Perspective</span>
                <span className="text-bronze">Fig. 01 · Clarity &amp; Inquiry</span>
              </div>
            </Reveal>

            {/* Editorial Copy Column */}
            <Reveal delay={110} className="lg:col-span-7 lg:pl-6 relative">
              {/* Subtle decorative typographic numeral */}
              <span
                aria-hidden="true"
                className="font-editorial text-[6.5rem] sm:text-[8.5rem] leading-none text-linen select-none pointer-events-none absolute -top-12 -right-2 hidden sm:block"
              >
                01
              </span>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-5">
                  <span className="h-[1px] w-7 bg-bronze" aria-hidden="true" />
                  <span className="eyebrow text-bronze">The Invincible Brain Philosophy</span>
                </div>

                <h2
                  id="brand-intro-heading"
                  className="display-section text-forest max-w-xl"
                >
                  The future of brain health starts with understanding.
                </h2>

                <div className="mt-8 space-y-5 body-editorial max-w-xl">
                  <p>
                    The human brain governs how we think, remember, create, and relate to the world
                    around us—yet for most people, its daily biology remains distant or obscured by
                    passing trends.
                  </p>
                  <p>
                    Invincible Brain exists to bridge rigorous neuroscience and everyday life. We
                    distill complex neurobiology into clear, calm, evidence-informed knowledge so
                    you can understand how your mind works and steward it thoughtfully over decades.
                  </p>
                </div>

                <div className="mt-10 pt-8 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <p className="font-editorial text-2xl text-forest">Evidence-Informed</p>
                    <p className="mt-1 text-xs leading-relaxed text-stone">
                      Grounded in established neurobiology without hype or shortcuts.
                    </p>
                  </div>
                  <div>
                    <p className="font-editorial text-2xl text-forest">Human-Centered</p>
                    <p className="mt-1 text-xs leading-relaxed text-stone">
                      Designed for clarity, warmth, and real-world comprehension.
                    </p>
                  </div>
                  <div>
                    <p className="font-editorial text-2xl text-forest">Lifelong View</p>
                    <p className="mt-1 text-xs leading-relaxed text-stone">
                      Focused on steady habits that support adaptability over time.
                    </p>
                  </div>
                </div>

                <div className="mt-9">
                  <Link
                    to="/about"
                    className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest hover:text-bronze transition-colors"
                  >
                    <span>Read Our Full Philosophy</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.7}
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="container-editorial">
        <div className="editorial-divider" />
      </div>

      {/* SECTION 03 — EXPLORE THE SCIENCE */}
      <section aria-labelledby="explore-science-heading" className="py-24 sm:py-32 bg-ivory">
        <div className="container-editorial">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Core Domains of Inquiry"
              title="Discover the extraordinary science of your brain."
              subtitle="Four foundational lenses through which Invincible Brain explores human cognition, resilience, and lifelong neurological wellbeing."
            />
            <Link
              to="/brain-health"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest hover:text-bronze transition-colors shrink-0"
            >
              <span>View Brain Health Hub</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </Link>
          </div>

          {/* Asymmetrical Editorial Mosaic (7/5 then 5/7) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Reveal className="lg:col-span-7">
              <TopicCard topic={scienceTopics[0]} layout="tall" />
            </Reveal>
            <Reveal delay={90} className="lg:col-span-5">
              <TopicCard topic={scienceTopics[1]} layout="tall" />
            </Reveal>
            <Reveal delay={60} className="lg:col-span-5">
              <TopicCard topic={scienceTopics[2]} layout="wide" />
            </Reveal>
            <Reveal delay={140} className="lg:col-span-7">
              <TopicCard topic={scienceTopics[3]} layout="wide" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 04 — INTERACTIVE BRAIN EXPLORER */}
      <BrainExplorer />

      {/* SECTION 05 — FEATURED INSIGHTS */}
      <section aria-labelledby="featured-insights-heading" className="py-24 sm:py-32 bg-ivory">
        <div className="container-editorial">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Editorial Journal"
              title="Ideas that change how you think about your brain."
              subtitle="Long-form monographs translating modern neuroscience into thoughtful, readable perspectives."
            />
            <Link
              to="/insights"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-forest hover:text-bronze transition-colors shrink-0"
            >
              <span>Explore All Insights</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </Link>
          </div>

          {/* Varied Layout: 1 Prominent Featured + 2 Supporting Editorial Articles */}
          {primaryArticle && (
            <Reveal>
              <ArticleCard article={primaryArticle} variant="featured" />
            </Reveal>
          )}

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {secondaryArticles.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 90}>
                <ArticleCard article={article} variant="standard" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — SCIENCE MEETS EVERYDAY LIFE (CONTRASTING DEEP FOREST) */}
      <section
        aria-labelledby="everyday-life-heading"
        className="py-24 sm:py-32 bg-forest text-ivory surface-grain relative overflow-hidden"
      >
        <div className="container-editorial relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-16">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Science Meets Everyday Life"
                title="Small daily choices. A lifelong impact."
                subtitle="Brain health is rarely defined by isolated interventions. Across neuroscience literature, four everyday foundations consistently shape cognitive clarity, recovery, and resilience."
                theme="dark"
              />
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-xs leading-relaxed text-ivory/55 max-w-sm lg:ml-auto">
                Educational synthesis highlighting core pillars associated with general neurological
                wellbeing—without unsupported claims or quick-fix promises.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {everydayPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 80}>
                  <Link
                    to={pillar.link}
                    className="group flex h-full flex-col justify-between border border-ivory/14 bg-evergreen/55 p-7 sm:p-8 transition-all duration-500 ease-editorial hover:border-bronze/70 hover:bg-evergreen hover:-translate-y-1"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-8">
                        <span className="flex h-11 w-11 items-center justify-center border border-ivory/18 text-bronze transition-colors duration-300 group-hover:border-bronze group-hover:bg-bronze group-hover:text-forest">
                          <Icon className="h-5 w-5" strokeWidth={1.5} />
                        </span>
                        <span className="text-xs tracking-[0.2em] text-ivory/40">
                          {pillar.number}
                        </span>
                      </div>

                      <h3 className="font-editorial text-3xl text-ivory group-hover:text-bronze transition-colors duration-300">
                        {pillar.title}
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-ivory/72">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-8 pt-5 border-t border-ivory/10 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-ivory/70 group-hover:text-bronze transition-colors">
                      <span>Learn More</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={1.7}
                      />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07 — CINEMATIC BRAND PHILOSOPHY */}
      <section
        aria-label="Invincible Brain philosophy statement"
        className="relative py-28 sm:py-36 lg:py-44 bg-[#121D1A] text-ivory overflow-hidden"
      >
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            src="/images/philosophy-silhouette.jpg"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-center opacity-35"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(23,37,34,0.35) 0%, rgba(18,29,26,0.88) 72%, rgba(16,25,22,0.96) 100%)'
            }}
          />
        </div>

        <div className="container-editorial relative z-10 text-center max-w-4xl mx-auto">
          <Reveal>
            <div className="flex items-center justify-center gap-3 mb-8">
              <span className="h-[1px] w-8 bg-bronze" aria-hidden="true" />
              <span className="eyebrow text-bronze">Human Potential</span>
              <span className="h-[1px] w-8 bg-bronze" aria-hidden="true" />
            </div>

            <blockquote className="display-statement text-ivory space-y-3 sm:space-y-4">
              <span className="block">A healthier brain.</span>
              <span className="block text-ivory/90 italic">A more capable you.</span>
              <span className="block text-ivory/85">
                A deeper understanding of what makes us human.
              </span>
            </blockquote>

            <div className="mt-12">
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 border border-ivory/35 px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ivory transition-all duration-300 ease-editorial hover:bg-ivory hover:text-forest hover:border-ivory active:scale-[0.99]"
              >
                <span>Explore Our Philosophy</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.7}
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 08 — NEWSLETTER */}
      <section
        id="newsletter"
        aria-labelledby="newsletter-heading"
        className="py-24 sm:py-32 bg-ivory border-t border-hairline"
      >
        <div className="container-editorial">
          <Reveal className="max-w-3xl mx-auto text-center border border-hairline bg-linen/50 px-7 py-14 sm:px-14 sm:py-20">
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="h-[1px] w-7 bg-bronze" aria-hidden="true" />
              <span className="eyebrow text-bronze">The Invincible Brain Dispatch</span>
              <span className="h-[1px] w-7 bg-bronze" aria-hidden="true" />
            </div>

            <h2 id="newsletter-heading" className="display-section text-forest">
              Stay curious. Stay informed.
            </h2>

            <p className="mt-4 text-base text-stone max-w-xl mx-auto leading-relaxed">
              Thoughtful perspectives on neuroscience, brain health, and human potential, delivered
              to your inbox.
            </p>

            <div className="mt-9 max-w-xl mx-auto">
              <NewsletterForm />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
