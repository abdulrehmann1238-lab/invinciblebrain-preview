import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import { brainRegions, type BrainRegion } from '../data/brainRegions';
import { SectionHeading } from './SectionHeading';

export const BrainExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<BrainRegion['id']>('prefrontal-cortex');

  const selected =
    brainRegions.find((region) => region.id === selectedId) ?? brainRegions[0];

  return (
    <section
      id="brain-explorer"
      aria-labelledby="brain-explorer-heading"
      className="py-24 sm:py-32 bg-linen/70 border-y border-hairline"
    >
      <div className="container-editorial">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <SectionHeading
            eyebrow="Interactive Neuroanatomy Atlas"
            title="Explore key regions of the human brain."
            subtitle="Select an anatomical marker below to examine how distinct cortical, limbic, and cerebellar systems collaborate in cognition, memory, emotion, and coordination."
          />

          <p className="text-xs uppercase tracking-[0.16em] text-stone max-w-xs lg:text-right">
            Conceptual Lateral–Limbic Schematic · Educational Reference
          </p>
        </div>

        {/* Main Interactive Grid: Brain Illustration First (Mobile & Desktop Left), Info Panel Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Interactive Brain Diagram Plate */}
          <div className="lg:col-span-7 bg-forest text-ivory border border-forest p-5 sm:p-8 lg:p-10 flex flex-col justify-between surface-grain relative overflow-hidden">
            {/* Subtle Plate Header */}
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-ivory/55 border-b border-ivory/12 pb-4 relative z-10">
              <span>Plate 01 · Functional Systems Overview</span>
              <span className="text-bronze hidden sm:inline">Tap or click a region</span>
            </div>

            {/* Precision SVG Conceptual Brain Visualization */}
            <div className="relative z-10 my-6 sm:my-8 flex items-center justify-center">
              <svg
                viewBox="0 0 640 460"
                role="img"
                aria-label="Conceptual anatomical illustration of the human brain with interactive markers for the Prefrontal Cortex, Hippocampus, Amygdala, and Cerebellum"
                className="w-full max-w-[600px] h-auto select-none"
              >
                <defs>
                  <radialGradient id="brainGlow" cx="50%" cy="46%" r="52%">
                    <stop offset="0%" stopColor="#B18B65" stopOpacity="0.16" />
                    <stop offset="60%" stopColor="#A8B1A1" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#172522" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="cortexFill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#263732" />
                    <stop offset="100%" stopColor="#1A2925" />
                  </linearGradient>
                  <linearGradient id="activeRegionFill" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#B18B65" stopOpacity="0.52" />
                    <stop offset="100%" stopColor="#B18B65" stopOpacity="0.22" />
                  </linearGradient>
                </defs>

                {/* Architectural Measurement Grid */}
                <g stroke="#F7F5EF" strokeOpacity="0.06" strokeWidth="0.8">
                  <line x1="40" y1="70" x2="600" y2="70" />
                  <line x1="40" y1="230" x2="600" y2="230" strokeDasharray="3 6" />
                  <line x1="40" y1="390" x2="600" y2="390" />
                  <line x1="320" y1="36" x2="320" y2="424" strokeDasharray="3 6" />
                </g>

                <circle cx="315" cy="222" r="205" fill="url(#brainGlow)" />

                {/* Orientation Labels */}
                <text
                  x="62"
                  y="56"
                  fill="#A8B1A1"
                  fillOpacity="0.65"
                  fontSize="10"
                  letterSpacing="2.2"
                >
                  ANTERIOR (FRONT)
                </text>
                <text
                  x="442"
                  y="56"
                  fill="#A8B1A1"
                  fillOpacity="0.65"
                  fontSize="10"
                  letterSpacing="2.2"
                >
                  POSTERIOR (REAR)
                </text>

                {/* Brainstem (Medulla / Pons conceptual outline) */}
                <path
                  d="M326 308 C332 342, 344 378, 362 414 L394 406 C380 374, 376 346, 378 312 Z"
                  fill="#1C2C28"
                  stroke="#A8B1A1"
                  strokeOpacity="0.4"
                  strokeWidth="1.2"
                />

                {/* Main Cerebrum Outer Silhouette */}
                <path
                  d="M118 228
                     C108 175, 134 122, 186 92
                     C236 64, 306 58, 372 72
                     C438 86, 496 124, 514 184
                     C526 224, 516 266, 484 288
                     C456 306, 412 308, 378 300
                     C354 316, 314 324, 276 318
                     C234 312, 200 296, 174 286
                     C140 274, 124 256, 118 228 Z"
                  fill="url(#cortexFill)"
                  stroke="#F7F5EF"
                  strokeOpacity="0.52"
                  strokeWidth="1.6"
                />

                {/* Delicate Cortical Sulci & Gyri Etching */}
                <g
                  fill="none"
                  stroke="#A8B1A1"
                  strokeOpacity="0.34"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                >
                  {/* Frontal & Central Sulci */}
                  <path d="M168 136 C192 146, 214 142, 236 128" />
                  <path d="M148 184 C178 188, 204 176, 224 158" />
                  <path d="M276 74 C272 114, 260 154, 244 192" />
                  <path d="M326 72 C320 118, 308 158, 294 196" />
                  {/* Parietal & Occipital folds */}
                  <path d="M378 86 C368 124, 378 158, 408 178" />
                  <path d="M438 118 C422 152, 434 184, 466 196" />
                  <path d="M474 166 C452 198, 462 232, 490 246" />
                  {/* Lateral Sylvian fissure & Temporal folds */}
                  <path
                    d="M214 236 C258 224, 308 214, 368 202"
                    stroke="#F7F5EF"
                    strokeOpacity="0.28"
                    strokeWidth="1.4"
                  />
                  <path d="M244 288 C294 282, 344 268, 398 250" />
                </g>

                {/* REGION 1: Prefrontal Cortex Highlight Zone */}
                <path
                  d="M120 226
                     C112 178, 136 126, 186 94
                     C206 82, 224 76, 236 74
                     C230 120, 222 176, 212 234
                     C184 246, 152 256, 134 252
                     C125 246, 122 237, 120 226 Z"
                  fill={selectedId === 'prefrontal-cortex' ? 'url(#activeRegionFill)' : '#B18B65'}
                  fillOpacity={selectedId === 'prefrontal-cortex' ? 1 : 0.08}
                  stroke="#B18B65"
                  strokeOpacity={selectedId === 'prefrontal-cortex' ? 0.95 : 0.35}
                  strokeWidth={selectedId === 'prefrontal-cortex' ? 1.8 : 1}
                  className="cursor-pointer transition-all duration-500"
                  onClick={() => setSelectedId('prefrontal-cortex')}
                />

                {/* Deep Limbic Translucent Window (indicating medial internal structures) */}
                <ellipse
                  cx="306"
                  cy="242"
                  rx="76"
                  ry="48"
                  fill="#13201D"
                  fillOpacity="0.62"
                  stroke="#A8B1A1"
                  strokeOpacity="0.35"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />

                {/* REGION 2: Hippocampus (Curved Medial Arch) */}
                <path
                  d="M276 266
                     C284 242, 304 222, 334 220
                     C358 218, 372 230, 366 244
                     C360 256, 340 248, 322 252
                     C306 256, 294 268, 286 274 Z"
                  fill={selectedId === 'hippocampus' ? 'url(#activeRegionFill)' : '#A8B1A1'}
                  fillOpacity={selectedId === 'hippocampus' ? 1 : 0.2}
                  stroke={selectedId === 'hippocampus' ? '#E4C3A0' : '#A8B1A1'}
                  strokeWidth={selectedId === 'hippocampus' ? 1.8 : 1.1}
                  className="cursor-pointer transition-all duration-500"
                  onClick={() => setSelectedId('hippocampus')}
                />

                {/* REGION 3: Amygdala (Anterior Almond Nucleus) */}
                <ellipse
                  cx="266"
                  cy="268"
                  rx="18"
                  ry="13"
                  transform="rotate(-16 266 268)"
                  fill={selectedId === 'amygdala' ? 'url(#activeRegionFill)' : '#A8B1A1'}
                  fillOpacity={selectedId === 'amygdala' ? 1 : 0.24}
                  stroke={selectedId === 'amygdala' ? '#E4C3A0' : '#A8B1A1'}
                  strokeWidth={selectedId === 'amygdala' ? 1.8 : 1.1}
                  className="cursor-pointer transition-all duration-500"
                  onClick={() => setSelectedId('amygdala')}
                />

                {/* REGION 4: Cerebellum (Posterior-Inferior Foliated Structure) */}
                <g
                  className="cursor-pointer transition-all duration-500"
                  onClick={() => setSelectedId('cerebellum')}
                >
                  <path
                    d="M380 298
                       C412 288, 466 286, 488 304
                       C504 318, 496 348, 468 362
                       C438 376, 396 368, 380 344
                       C374 332, 374 312, 380 298 Z"
                    fill={selectedId === 'cerebellum' ? 'url(#activeRegionFill)' : '#21332E'}
                    fillOpacity={selectedId === 'cerebellum' ? 1 : 0.92}
                    stroke={selectedId === 'cerebellum' ? '#E4C3A0' : '#F7F5EF'}
                    strokeOpacity={selectedId === 'cerebellum' ? 0.95 : 0.45}
                    strokeWidth={selectedId === 'cerebellum' ? 1.8 : 1.3}
                  />
                  {/* Characteristic cerebellar folia lines */}
                  <g
                    fill="none"
                    stroke={selectedId === 'cerebellum' ? '#F7F5EF' : '#A8B1A1'}
                    strokeOpacity={selectedId === 'cerebellum' ? 0.65 : 0.35}
                    strokeWidth="0.9"
                  >
                    <path d="M390 314 C422 308, 456 308, 486 318" />
                    <path d="M386 328 C420 322, 458 324, 486 334" />
                    <path d="M392 342 C424 338, 454 340, 476 348" />
                    <path d="M406 355 C430 352, 450 354, 466 358" />
                  </g>
                </g>

                {/* Interactive Callout Markers */}
                {brainRegions.map((region) => {
                  const isActive = region.id === selectedId;
                  return (
                    <g
                      key={region.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${region.name}`}
                      aria-pressed={isActive}
                      onClick={() => setSelectedId(region.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(region.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      {/* Invisible enlarged touch target (44px+) */}
                      <circle cx={region.marker.x} cy={region.marker.y} r="24" fill="transparent" />

                      {/* Leader line to subtle label */}
                      <line
                        x1={region.marker.x}
                        y1={region.marker.y}
                        x2={region.marker.labelX}
                        y2={region.marker.labelY}
                        stroke={isActive ? '#B18B65' : '#F7F5EF'}
                        strokeOpacity={isActive ? 0.9 : 0.3}
                        strokeWidth={isActive ? 1.2 : 0.8}
                      />

                      {/* Animated pulse ring on active marker */}
                      {isActive && (
                        <circle
                          cx={region.marker.x}
                          cy={region.marker.y}
                          r="16"
                          fill="none"
                          stroke="#B18B65"
                          strokeWidth="1.2"
                          className="animate-marker-ring"
                          style={{ transformOrigin: `${region.marker.x}px ${region.marker.y}px` }}
                        />
                      )}

                      {/* Outer Ring */}
                      <circle
                        cx={region.marker.x}
                        cy={region.marker.y}
                        r={isActive ? 10 : 7.5}
                        fill={isActive ? '#172522' : '#172522'}
                        stroke={isActive ? '#E4C3A0' : '#F7F5EF'}
                        strokeWidth={isActive ? 2 : 1.3}
                      />

                      {/* Inner Core Dot */}
                      <circle
                        cx={region.marker.x}
                        cy={region.marker.y}
                        r={isActive ? 4 : 2.8}
                        fill={isActive ? '#B18B65' : '#F7F5EF'}
                      />

                      {/* Crisp Diagram Label */}
                      <text
                        x={region.marker.labelX}
                        y={region.marker.labelY - 6}
                        textAnchor={region.marker.labelX < 260 ? 'start' : region.marker.labelX > 420 ? 'end' : 'middle'}
                        fill={isActive ? '#F7F5EF' : '#D5D8D1'}
                        fontSize="11.5"
                        fontWeight={isActive ? '600' : '400'}
                        letterSpacing="0.8"
                      >
                        {region.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Region Selector Strip (Touch-Friendly & Accessible on All Screens) */}
            <div
              role="tablist"
              aria-label="Select brain region"
              className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-ivory/12"
            >
              {brainRegions.map((region, index) => {
                const isActive = region.id === selectedId;
                return (
                  <button
                    key={region.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(region.id)}
                    className={`px-3 py-3 text-left border transition-all duration-300 ease-editorial ${
                      isActive
                        ? 'border-bronze bg-ivory/10 text-ivory'
                        : 'border-ivory/12 bg-transparent text-ivory/65 hover:border-ivory/35 hover:text-ivory'
                    }`}
                  >
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-bronze">
                      0{index + 1}
                    </span>
                    <span className="block text-xs sm:text-[0.82rem] font-medium mt-0.5 truncate">
                      {region.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Scientific Publication Information Panel */}
          <div className="lg:col-span-5 bg-ivory border border-hairline p-7 sm:p-10 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-hairline pb-4">
                    <span className="eyebrow text-bronze">{selected.classification}</span>
                  </div>

                  <h3 className="font-editorial text-4xl sm:text-[2.65rem] leading-[1.08] text-forest mt-5">
                    {selected.name}
                  </h3>
                  <p className="font-editorial italic text-base text-stone mt-1">
                    {selected.latinName}
                  </p>

                  {/* General Function */}
                  <div className="mt-7">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest mb-2">
                      General Function
                    </h4>
                    <p className="text-sm sm:text-[0.95rem] leading-relaxed text-charcoal/85">
                      {selected.generalFunction}
                    </p>
                  </div>

                  {/* Why It Matters */}
                  <div className="mt-6">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest mb-2">
                      Why It Matters
                    </h4>
                    <p className="text-sm sm:text-[0.94rem] leading-relaxed text-stone">
                      {selected.whyItMatters}
                    </p>
                  </div>

                  {/* Key Processes */}
                  <div className="mt-6 pt-5 border-t border-hairline">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest mb-3">
                      Core Processes
                    </h4>
                    <ul className="space-y-2">
                      {selected.keyProcesses.map((proc) => (
                        <li
                          key={proc}
                          className="flex items-start gap-2.5 text-sm text-charcoal/85"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-bronze shrink-0"
                          />
                          <span>{proc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Everyday Context */}
                  <div className="mt-6 bg-linen/70 border-l-2 border-bronze p-4">
                    <p className="text-xs leading-relaxed text-charcoal/80">
                      <strong className="font-semibold text-forest">Research Context: </strong>
                      {selected.everydayConnection}
                    </p>
                  </div>
                </div>

                {/* Related Educational Article Link */}
                <div className="mt-8 pt-6 border-t border-hairline">
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-stone mb-2">
                    <BookOpen className="h-3.5 w-3.5 text-bronze" strokeWidth={1.6} />
                    <span>Related Monograph</span>
                  </span>
                  <Link
                    to={`/insights/${selected.relatedArticleSlug}`}
                    className="group flex items-center justify-between gap-4 text-forest hover:text-bronze transition-colors"
                  >
                    <span className="font-editorial text-xl sm:text-[1.35rem] leading-snug">
                      {selected.relatedArticleTitle}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-hairline group-hover:border-bronze transition-colors">
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                        strokeWidth={1.6}
                      />
                    </span>
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
