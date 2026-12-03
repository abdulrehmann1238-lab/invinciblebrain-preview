import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktopPointer || prefersReduced) return;

    let rafId = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 10;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setParallax({ x: -nx, y: -ny });
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      aria-label="Invincible Brain introduction"
      className="relative min-h-[100svh] w-full flex flex-col justify-between bg-forest text-ivory overflow-hidden surface-grain"
    >
      {/* Cinematic Sculptural Brain Visual with subtle atmospheric motion & desktop parallax */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none"
      >
        <div
          className="h-full w-full transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`
          }}
        >
          <img
            src="/images/hero-brain.jpg"
            alt=""
            className="h-full w-full object-cover object-[72%_center] sm:object-[68%_center] lg:object-right animate-hero-drift opacity-90"
          />
        </div>

        {/* Multi-layer architectural vignette for effortless left-column readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(16,27,24,0.94) 0%, rgba(23,37,34,0.82) 38%, rgba(23,37,34,0.34) 68%, rgba(16,27,24,0.52) 100%)'
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,27,24,0.55) 0%, rgba(23,37,34,0.0) 28%, rgba(23,37,34,0.08) 72%, rgba(16,27,24,0.92) 100%)'
          }}
        />
      </div>

      {/* Top Spacer matching fixed Navbar */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* Hero Editorial Copy */}
      <div className="container-editorial relative z-10 py-14 sm:py-20 lg:py-24 my-auto">
        <div className="max-w-2xl xl:max-w-[720px]">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 mb-7"
          >
            <span className="h-[1px] w-8 bg-bronze" aria-hidden="true" />
            <span className="eyebrow text-bronze">
              Neuroscience · Longevity · Human Potential
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="display-hero text-ivory"
          >
            Your brain is your greatest asset.
            <span className="block mt-2.5 text-ivory/88 italic font-normal text-[0.68em] leading-[1.18] tracking-[-0.01em]">
              Understand it. Protect it. Unlock its potential.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-base sm:text-[1.08rem] leading-[1.8] text-ivory/76 max-w-xl"
          >
            Explore the science of brain health, cognitive performance, and lifelong mental
            wellbeing through evidence-informed insights and practical knowledge.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <Link
              to="/brain-health"
              className="group inline-flex items-center justify-center gap-3 bg-ivory px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-all duration-300 ease-editorial hover:bg-bronze hover:text-forest active:scale-[0.99]"
            >
              <span>Explore Brain Health</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </Link>

            <Link
              to="/about"
              className="group inline-flex items-center justify-center gap-3 border border-ivory/30 bg-forest/35 backdrop-blur-[2px] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-all duration-300 ease-editorial hover:border-bronze hover:text-bronze active:scale-[0.99]"
            >
              <span>Discover Our Mission</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom Architectural Metadata & Scroll Indicator */}
      <div className="container-editorial relative z-10 pb-8 pt-6 border-t border-ivory/10">
        <div className="flex items-center justify-between gap-6">
          <div className="hidden md:flex items-center gap-10 text-xs text-ivory/60 tracking-wide">
            <span>
              <strong className="text-ivory/90 font-medium">01</strong> · Evidence-Informed
              Neuroscience
            </span>
            <span>
              <strong className="text-ivory/90 font-medium">02</strong> · Interactive Cognitive
              Atlas
            </span>
            <span>
              <strong className="text-ivory/90 font-medium">03</strong> · Editorial Longevity
              Monographs
            </span>
          </div>

          <a
            href="#philosophy"
            className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-ivory/75 hover:text-bronze transition-colors ml-auto"
          >
            <span>Scroll to Explore</span>
            <span
              aria-hidden="true"
              className="relative h-8 w-[1px] bg-ivory/20 overflow-hidden inline-block"
            >
              <span className="absolute inset-x-0 top-0 h-1/2 bg-bronze animate-scroll-cue" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
