import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, ShieldCheck, Sparkles } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal } from '../components/Reveal';

const principles = [
  {
    icon: ShieldCheck,
    title: 'Scientific Discipline',
    description:
      'We clearly distinguish established neurobiological consensus from early exploratory studies—favoring accuracy and intellectual honesty over sensationalism.'
  },
  {
    icon: Eye,
    title: 'Editorial Clarity',
    description:
      'Complex brain science deserves language that respects the reader’s intelligence without burying insight beneath inaccessible jargon.'
  },
  {
    icon: Compass,
    title: 'Practical Stewardship',
    description:
      'Knowledge becomes meaningful when it illuminates daily rhythms—how we sleep, focus, move, recover, and keep learning across decades.'
  },
  {
    icon: Sparkles,
    title: 'Human Dignity',
    description:
      'Rather than treating the mind like a machine to be pushed endlessly, we honor human biology as adaptive, rhythmic, and deeply interconnected.'
  }
];

export const About: React.FC = () => {
  return (
    <div className="pt-20 bg-ivory">
      {/* 1. ABOUT HERO */}
      <section className="py-20 sm:py-28 lg:py-32 border-b border-hairline">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-[1px] w-8 bg-bronze" aria-hidden="true" />
                <span className="eyebrow text-bronze">About Invincible Brain</span>
              </div>
              <h1 className="display-hero text-forest">
                Understanding the brain.
                <span className="block italic text-forest/85">Expanding human potential.</span>
              </h1>
            </div>

            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-stone">
                An editorial platform and educational initiative dedicated to making the science of
                brain health clear, credible, and deeply human.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION & EDITORIAL PHOTOGRAPH */}
      <section className="py-20 sm:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-7">
              <div className="overflow-hidden bg-linen aspect-[16/10]">
                <img
                  src="/images/topic-cognition.jpg"
                  alt="Calm architectural library bathed in warm light looking toward quiet greenery"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-stone">
                Contemplative inquiry · Bridging academic research and lived experience
              </p>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5 space-y-5 body-editorial">
              <p className="eyebrow text-bronze">01 · Brand Introduction</p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-forest leading-tight">
                A calmer, more rigorous voice in brain health.
              </h2>
              <p>
                Modern conversations about cognitive performance often swing between two extremes:
                dense clinical literature inaccessible to everyday readers, or breathless wellness
                claims disconnected from sound biology.
              </p>
              <p>
                Invincible Brain occupies the thoughtful space between them. Designed with the
                calm precision of a research publication and the warmth of an editorial monograph,
                our platform invites curious minds to understand the organ that shapes every
                chapter of life.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. OUR MISSION & WHY BRAIN HEALTH MATTERS */}
      <section className="py-20 sm:py-28 bg-linen/65 border-y border-hairline">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="02 · Our Mission"
                title="Empowering lifelong clarity through scientific literacy."
              />
              <p className="mt-6 body-editorial">
                Our mission is to translate contemporary neuroscience into accessible, trustworthy
                educational resources—helping readers make sense of sleep, attention, stress
                physiology, neuroplasticity, and healthy cognitive aging.
              </p>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-7 lg:pl-8 lg:border-l border-hairline space-y-6">
              <p className="eyebrow text-bronze">03 · Why Brain Health Matters</p>
              <h3 className="font-editorial text-3xl sm:text-4xl text-forest leading-tight">
                Lifespan means little without cognitive vitality.
              </h3>
              <p className="body-editorial">
                Advances in medicine have extended how long many people live, bringing a deeper
                question into focus: how well do our memory, emotional steadiness, creativity, and
                independence endure alongside those added years?
              </p>
              <p className="body-editorial">
                Brain health is not a concern reserved exclusively for later life. The neural
                habits we cultivate in early and middle adulthood—protecting restorative sleep,
                sustaining cardiovascular vitality, managing chronic strain, and pursuing lifelong
                learning—quietly shape cognitive resilience across every decade.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. OUR PHILOSOPHY */}
      <section id="philosophy" className="py-24 sm:py-32">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="04 · Our Philosophy"
            title="Scientific sophistication without clinical coldness."
            subtitle="Four guiding commitments shape every essay, illustration, and interactive tool published under Invincible Brain."
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {principles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 70}>
                  <div className="h-full border border-hairline bg-white/65 p-8 sm:p-10 transition-colors hover:border-bronze/60">
                    <div className="flex items-center justify-between mb-6">
                      <span className="flex h-11 w-11 items-center justify-center border border-hairline bg-ivory text-bronze">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </span>
                      <span className="text-xs tracking-[0.2em] text-stone">0{idx + 1}</span>
                    </div>
                    <h3 className="font-editorial text-3xl text-forest">{item.title}</h3>
                    <p className="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-stone">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SCIENTIFIC CURIOSITY & EVIDENCE-INFORMED KNOWLEDGE */}
      <section className="py-24 sm:py-32 bg-forest text-ivory surface-grain">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-bronze" aria-hidden="true" />
                <span className="eyebrow text-bronze">05 · Evidence-Informed Standards</span>
              </div>
              <h2 className="display-section text-ivory">
                Curiosity paired with intellectual restraint.
              </h2>
              <p className="text-base leading-relaxed text-ivory/75">
                Neuroscience is a living, evolving discipline. New imaging methods and cellular
                discoveries continually refine what we understand about memory, sleep, and brain
                metabolism.
              </p>
              <p className="text-base leading-relaxed text-ivory/75">
                Because credibility is earned through restraint, we never present educational
                concepts as medical diagnoses, never claim lifestyle practices cure neurological
                disease, and transparently note the boundary between foundational science and
                clinical guidance.
              </p>
              <div className="pt-2">
                <Link
                  to="/research"
                  className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-bronze hover:text-ivory transition-colors"
                >
                  <span>Explore Research &amp; Science</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.7}
                  />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-6">
              <div className="overflow-hidden border border-ivory/15 aspect-[16/10]">
                <img
                  src="/images/topic-research.jpg"
                  alt="Researcher examining biological slides through a precision optical microscope"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. OUR VISION & 7. CTA */}
      <section className="py-24 sm:py-32 bg-ivory">
        <div className="container-editorial">
          <Reveal className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="h-[1px] w-7 bg-bronze" aria-hidden="true" />
              <span className="eyebrow text-bronze">06 · Our Vision</span>
              <span className="h-[1px] w-7 bg-bronze" aria-hidden="true" />
            </div>

            <h2 className="display-section text-forest">
              A world where caring for the mind is as intuitive and respected as caring for the
              body.
            </h2>

            <p className="mt-6 body-editorial max-w-2xl mx-auto">
              Whether you are exploring neuroplasticity for the first time or seeking disciplined
              perspectives on cognitive longevity, Invincible Brain is designed as a calm, enduring
              companion for lifelong inquiry.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/brain-health"
                className="group inline-flex items-center justify-center gap-2.5 bg-forest px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory hover:bg-evergreen transition-colors"
              >
                <span>Explore Brain Health</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.7}
                />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center border border-hairline px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:border-forest transition-colors"
              >
                Start a Conversation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
