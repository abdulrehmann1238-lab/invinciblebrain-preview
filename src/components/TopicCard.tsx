import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ScienceTopic } from '../data/topics';

interface TopicCardProps {
  topic: ScienceTopic;
  layout?: 'tall' | 'wide';
}

export const TopicCard: React.FC<TopicCardProps> = ({ topic, layout = 'tall' }) => {
  return (
    <Link
      to={topic.route}
      className={`group relative block overflow-hidden bg-forest border border-hairline/40 focus-visible:outline-bronze ${
        layout === 'wide' ? 'min-h-[380px] lg:min-h-[420px]' : 'min-h-[430px] lg:min-h-[500px]'
      }`}
    >
      {/* Background Image */}
      <img
        src={topic.image}
        alt={topic.imageAlt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.06]"
      />

      {/* Editorial Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#121D1A]/92 via-[#172522]/45 to-[#172522]/15 transition-opacity duration-500 group-hover:from-[#121D1A]/95 group-hover:via-[#172522]/58"
      />

      {/* Animated Bronze Top Accent Line */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2px] w-full bg-bronze origin-left scale-x-0 transition-transform duration-500 ease-editorial group-hover:scale-x-100"
      />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-9">
        <div className="flex items-center justify-between">
          <span className="eyebrow text-ivory/85 bg-forest/55 backdrop-blur-[2px] px-3 py-1.5 border border-ivory/15">
            {topic.categoryLabel}
          </span>
          <span className="flex h-9 w-9 items-center justify-center border border-ivory/25 text-ivory transition-all duration-300 ease-editorial group-hover:border-bronze group-hover:bg-bronze group-hover:text-forest">
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              strokeWidth={1.6}
            />
          </span>
        </div>

        <div className="transform transition-transform duration-500 ease-editorial group-hover:-translate-y-1.5">
          <h3 className="font-editorial text-3xl sm:text-[2.15rem] leading-[1.1] text-ivory">
            {topic.title}
          </h3>
          <p className="mt-3 text-sm sm:text-[0.94rem] leading-relaxed text-ivory/80 max-w-md">
            {topic.shortDescription}
          </p>
          <div className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-bronze font-medium">
            <span>Explore Topic</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5"
              strokeWidth={1.7}
            />
          </div>
        </div>
      </div>
    </Link>
  );
};
