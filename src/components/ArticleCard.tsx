import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import type { Article } from '../data/articles';

interface ArticleCardProps {
  article: Article;
  variant?: 'featured' | 'standard' | 'compact';
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, variant = 'standard' }) => {
  if (variant === 'featured') {
    return (
      <article className="group grid grid-cols-1 lg:grid-cols-12 border border-hairline bg-white/60 transition-colors duration-300 hover:border-bronze/60">
        <Link
          to={`/insights/${article.slug}`}
          className="lg:col-span-7 relative block overflow-hidden aspect-[16/10] lg:aspect-auto lg:min-h-[420px] bg-forest"
        >
          <img
            src={article.image}
            alt={article.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
          />
          <span className="absolute top-5 left-5 eyebrow bg-forest/85 text-ivory px-3 py-1.5 border border-ivory/15">
            Featured Monograph
          </span>
        </Link>

        <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-10 lg:p-12">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-stone">
              <span className="text-bronze font-semibold">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.6} />
                {article.readingTime}
              </span>
            </div>

            <Link to={`/insights/${article.slug}`} className="block mt-5">
              <h3 className="font-editorial text-3xl sm:text-[2.25rem] leading-[1.12] text-forest group-hover:text-bronze transition-colors duration-300">
                {article.title}
              </h3>
            </Link>

            <p className="mt-4 text-[0.95rem] leading-relaxed text-stone">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-hairline flex items-center justify-between">
            <span className="text-xs text-stone">{article.publishedDate}</span>
            <Link
              to={`/insights/${article.slug}`}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest group-hover:text-bronze transition-colors"
            >
              <span>Read Article</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col justify-between border-t border-hairline pt-6 transition-colors">
      <div>
        <Link
          to={`/insights/${article.slug}`}
          className={`relative block overflow-hidden bg-linen ${
            variant === 'compact' ? 'aspect-[16/10]' : 'aspect-[16/10]'
          }`}
        >
          <img
            src={article.image}
            alt={article.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.05]"
          />
        </Link>

        <div className="mt-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-stone">
          <span className="text-bronze font-semibold">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readingTime}</span>
        </div>

        <Link to={`/insights/${article.slug}`} className="block mt-3">
          <h3 className="heading-card text-forest group-hover:text-bronze transition-colors duration-300">
            {article.title}
          </h3>
        </Link>

        <p className="mt-3 text-sm leading-relaxed text-stone line-clamp-3">
          {article.excerpt}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-hairline/70 flex items-center justify-between">
        <Link
          to={`/insights/${article.slug}`}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest group-hover:text-bronze transition-colors"
        >
          <span>Read Article</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            strokeWidth={1.7}
          />
        </Link>
      </div>
    </article>
  );
};
