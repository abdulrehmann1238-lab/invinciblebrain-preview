import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, FileText, Layers, Search, X } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { resources, resourceTypes, type ResourceType } from '../data/resources';

const typeIcons: Record<ResourceType, typeof BookOpen> = {
  Guide: FileText,
  Explainer: Compass,
  'Recommended Reading': BookOpen,
  'Topic Collection': Layers
};

export const Resources: React.FC = () => {
  const [selectedType, setSelectedType] = useState<'All' | ResourceType>('All');
  const [query, setQuery] = useState('');

  const featuredResources = resources.filter((r) => r.featured);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((item) => {
      const matchType = selectedType === 'All' || item.type === selectedType;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [selectedType, query]);

  return (
    <div className="pt-20 bg-ivory">
      {/* HERO */}
      <section className="py-20 sm:py-28 border-b border-hairline">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[1px] w-8 bg-bronze" aria-hidden="true" />
                <span className="eyebrow text-bronze">Curated Library · Resources</span>
              </div>
              <h1 className="display-hero text-forest">
                Guides, explainers, and curated reading on brain health.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-stone">
                Structured entry points designed to help you navigate neuroscience concepts calmly,
                methodically, and at your own pace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED RESOURCES */}
      <section className="py-20 bg-linen/60 border-b border-hairline">
        <div className="container-editorial">
          <p className="eyebrow text-bronze mb-3">Essential Starting Points</p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-forest mb-10">
            Featured resources
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {featuredResources.map((item, idx) => {
              const Icon = typeIcons[item.type];
              return (
                <Reveal key={item.id} delay={idx * 80}>
                  <Link
                    to={item.targetRoute}
                    className="group flex h-full flex-col justify-between bg-forest text-ivory p-8 sm:p-9 border border-forest hover:border-bronze transition-all duration-300 surface-grain"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-7">
                        <span className="eyebrow text-bronze">{item.type}</span>
                        <Icon className="h-5 w-5 text-ivory/65 group-hover:text-bronze transition-colors" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-editorial text-3xl text-ivory group-hover:text-bronze transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-ivory/72">{item.summary}</p>
                    </div>

                    <div className="mt-8 pt-5 border-t border-ivory/15 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-ivory/80 group-hover:text-bronze">
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE RESOURCE DIRECTORY */}
      <section className="py-20 sm:py-28">
        <div className="container-editorial">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 mb-12 border-b border-hairline">
            <div className="flex flex-wrap gap-2">
              {resourceTypes.map((type) => {
                const active = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    aria-pressed={active}
                    className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] border transition-colors ${
                      active
                        ? 'bg-forest text-ivory border-forest'
                        : 'bg-ivory text-charcoal/80 border-hairline hover:border-forest'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                className="h-4 w-4 text-stone absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter resources..."
                aria-label="Filter resources"
                className="w-full bg-white border border-hairline pl-10 pr-9 py-2.5 text-sm text-charcoal placeholder:text-stone/70 focus:outline-none focus:border-forest"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone hover:text-forest p-1"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="border border-hairline bg-linen/45 py-16 px-6 text-center max-w-xl mx-auto">
              <p className="font-editorial text-3xl text-forest">No matching resources</p>
              <p className="mt-2 text-sm text-stone">
                Adjust your selected category or search query to view available guides and
                collections.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedType('All');
                  setQuery('');
                }}
                className="mt-6 bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory"
              >
                Show All Resources
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filtered.map((item, idx) => {
                const Icon = typeIcons[item.type];
                return (
                  <Reveal key={item.id} delay={(idx % 2) * 70}>
                    <div className="h-full border border-hairline bg-white/75 p-8 flex flex-col justify-between hover:border-bronze/70 transition-colors">
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze">
                            {item.type} · {item.topic}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs text-stone">
                            <Icon className="h-3.5 w-3.5 text-bronze" strokeWidth={1.6} />
                            {item.formatLabel}
                          </span>
                        </div>

                        <h3 className="font-editorial text-3xl text-forest leading-snug">
                          {item.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-stone">{item.summary}</p>

                        <ul className="mt-5 pt-5 border-t border-hairline/80 space-y-2">
                          {item.highlights.map((hl) => (
                            <li key={hl} className="flex items-start gap-2.5 text-xs text-charcoal/80">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 rounded-full bg-bronze shrink-0"
                              />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 pt-5 border-t border-hairline">
                        <Link
                          to={item.targetRoute}
                          className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-bronze transition-colors"
                        >
                          <span>{item.ctaLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
