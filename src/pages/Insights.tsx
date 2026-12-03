import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterForm } from '../components/NewsletterForm';
import { Reveal } from '../components/Reveal';
import { articleCategories, articles, type ArticleCategory } from '../data/articles';

export const Insights: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ArticleCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(4);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch =
        !normalizedQuery ||
        article.title.toLowerCase().includes(normalizedQuery) ||
        article.excerpt.toLowerCase().includes(normalizedQuery) ||
        article.subtitle.toLowerCase().includes(normalizedQuery) ||
        article.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, normalizedQuery]);

  const showFeaturedBanner =
    selectedCategory === 'All' && !normalizedQuery && filteredArticles.length > 0;

  const featuredArticle = showFeaturedBanner ? filteredArticles[0] : null;
  const gridArticles = showFeaturedBanner ? filteredArticles.slice(1) : filteredArticles;
  const paginatedGridArticles = gridArticles.slice(0, visibleCount);
  const hasMore = visibleCount < gridArticles.length;

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setVisibleCount(4);
  };

  return (
    <div className="pt-20 bg-ivory">
      {/* HEADER */}
      <section className="py-20 sm:py-28 border-b border-hairline">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-[1px] w-8 bg-bronze" aria-hidden="true" />
                <span className="eyebrow text-bronze">Editorial Journal · Insights</span>
              </div>
              <h1 className="display-hero text-forest">
                Essays &amp; monographs on the human mind.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-base leading-relaxed text-stone">
                Long-form reporting, neurobiology explainers, and calm perspectives on sleep,
                plasticity, stress physiology, and lifelong cognitive vitality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FILTER & SEARCH BAR */}
      <section aria-label="Filter and search articles" className="py-8 bg-linen/55 border-b border-hairline sticky top-20 z-30 backdrop-blur-md">
        <div className="container-editorial flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {articleCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleCount(4);
                  }}
                  aria-pressed={active}
                  className={`px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap border transition-all duration-300 ${
                    active
                      ? 'bg-forest text-ivory border-forest'
                      : 'bg-ivory/80 text-charcoal/80 border-hairline hover:border-forest hover:text-forest'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="h-4 w-4 text-stone absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.6}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(4);
              }}
              placeholder="Search titles or topics..."
              aria-label="Search insights articles"
              className="w-full bg-ivory border border-hairline pl-10 pr-9 py-2.5 text-sm text-charcoal placeholder:text-stone/75 focus:outline-none focus:border-forest transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone hover:text-forest p-1"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ARTICLE LISTING */}
      <section className="py-16 sm:py-24">
        <div className="container-editorial">
          {filteredArticles.length === 0 ? (
            <div className="border border-hairline bg-linen/45 py-20 px-6 text-center max-w-2xl mx-auto">
              <p className="eyebrow text-bronze mb-3">No Matching Articles</p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-forest">
                We couldn&rsquo;t find essays matching your criteria.
              </h2>
              <p className="mt-3 text-sm text-stone max-w-md mx-auto">
                Try clearing your search term or switching back to all editorial categories to
                explore our full archive.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-7 bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory hover:bg-evergreen transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              {/* Result Counter when Filtered */}
              {(selectedCategory !== 'All' || normalizedQuery) && (
                <div className="mb-8 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-stone">
                  <span>
                    Showing {filteredArticles.length}{' '}
                    {filteredArticles.length === 1 ? 'Monograph' : 'Monographs'}
                    {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-bronze hover:text-forest font-semibold"
                  >
                    Clear All
                  </button>
                </div>
              )}

              {/* Featured Top Story */}
              {featuredArticle && (
                <Reveal className="mb-14">
                  <ArticleCard article={featuredArticle} variant="featured" />
                </Reveal>
              )}

              {/* Editorial Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-9 gap-y-12">
                {paginatedGridArticles.map((article, idx) => (
                  <Reveal key={article.slug} delay={(idx % 3) * 70}>
                    <ArticleCard article={article} />
                  </Reveal>
                ))}
              </div>

              {/* Load More Interaction */}
              {hasMore && (
                <div className="mt-16 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 3)}
                    className="inline-flex items-center justify-center border border-forest px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-forest hover:bg-forest hover:text-ivory transition-colors"
                  >
                    Load More Monographs ({gridArticles.length - visibleCount} Remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* EDITORIAL NEWSLETTER BAND */}
      <section className="py-20 bg-linen/55 border-t border-hairline">
        <div className="container-editorial max-w-3xl text-center">
          <p className="eyebrow text-bronze mb-3">Never Miss an Issue</p>
          <h2 className="font-editorial text-3xl sm:text-5xl text-forest">
            Receive new monographs directly.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone max-w-xl mx-auto">
            Unhurried writing on brain health, neuroplasticity, and cognitive longevity.
          </p>
          <div className="mt-8 max-w-xl mx-auto">
            <NewsletterForm compact />
          </div>
        </div>
      </section>
    </div>
  );
};
