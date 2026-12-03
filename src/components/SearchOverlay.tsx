import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { articles } from '../data/articles';
import { resources } from '../data/resources';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const normalized = query.trim().toLowerCase();

  const matchingArticles = useMemo(() => {
    if (!normalized) return articles.slice(0, 3);
    return articles.filter(
      (a) =>
        a.title.toLowerCase().includes(normalized) ||
        a.excerpt.toLowerCase().includes(normalized) ||
        a.category.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const matchingResources = useMemo(() => {
    if (!normalized) return resources.slice(0, 3);
    return resources.filter(
      (r) =>
        r.title.toLowerCase().includes(normalized) ||
        r.summary.toLowerCase().includes(normalized) ||
        r.topic.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Invincible Brain"
      className="fixed inset-0 z-[80] bg-forest/75 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4 pb-8 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-ivory border border-hairline shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-hairline">
          <Search className="h-5 w-5 text-bronze shrink-0" strokeWidth={1.6} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search neuroscience topics, sleep, plasticity, stress..."
            className="w-full bg-transparent text-base sm:text-lg text-forest placeholder:text-stone/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-8 w-8 items-center justify-center text-stone hover:text-forest transition-colors"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[65vh] overflow-y-auto p-6 space-y-7">
          {matchingArticles.length === 0 && matchingResources.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-editorial text-2xl text-forest">No matching entries found</p>
              <p className="mt-2 text-sm text-stone">
                Try searching for &ldquo;neuroplasticity&rdquo;, &ldquo;sleep&rdquo;, &ldquo;stress&rdquo;, or &ldquo;longevity&rdquo;.
              </p>
            </div>
          ) : (
            <>
              {matchingArticles.length > 0 && (
                <div>
                  <p className="eyebrow text-bronze mb-3">
                    {normalized ? `Insights (${matchingArticles.length})` : 'Featured Insights'}
                  </p>
                  <div className="divide-y divide-hairline">
                    {matchingArticles.map((article) => (
                      <Link
                        key={article.slug}
                        to={`/insights/${article.slug}`}
                        onClick={onClose}
                        className="group flex items-start justify-between gap-4 py-3.5 hover:bg-linen/50 -mx-3 px-3 transition-colors"
                      >
                        <div>
                          <span className="text-[11px] uppercase tracking-[0.16em] text-stone">
                            {article.category} · {article.readingTime}
                          </span>
                          <h4 className="font-editorial text-xl text-forest group-hover:text-bronze transition-colors mt-0.5">
                            {article.title}
                          </h4>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-stone group-hover:text-bronze shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {matchingResources.length > 0 && (
                <div>
                  <p className="eyebrow text-bronze mb-3">
                    {normalized ? `Resources (${matchingResources.length})` : 'Curated Resources'}
                  </p>
                  <div className="divide-y divide-hairline">
                    {matchingResources.map((item) => (
                      <Link
                        key={item.id}
                        to={item.targetRoute}
                        onClick={onClose}
                        className="group flex items-start justify-between gap-4 py-3 hover:bg-linen/50 -mx-3 px-3 transition-colors"
                      >
                        <div>
                          <span className="text-[11px] uppercase tracking-[0.16em] text-stone">
                            {item.type} · {item.topic}
                          </span>
                          <h4 className="font-medium text-sm sm:text-base text-forest group-hover:text-bronze transition-colors mt-0.5">
                            {item.title}
                          </h4>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-stone group-hover:text-bronze shrink-0 mt-1" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Hint */}
        <div className="flex items-center justify-between px-6 py-3 bg-linen/70 border-t border-hairline text-xs text-stone">
          <span>Press Esc to close</span>
          <Link to="/insights" onClick={onClose} className="text-forest hover:text-bronze font-medium">
            Browse all Insights →
          </Link>
        </div>
      </div>
    </div>
  );
};
