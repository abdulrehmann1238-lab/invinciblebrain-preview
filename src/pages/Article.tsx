import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Info } from 'lucide-react';
import { ScrollProgress } from '../components/ScrollProgress';
import { ScientificFigure } from '../components/ScientificFigure';
import { ArticleCard } from '../components/ArticleCard';
import { NewsletterForm } from '../components/NewsletterForm';
import { articles, getArticleBySlug } from '../data/articles';
import { NotFound } from './NotFound';

export const Article: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return <NotFound />;
  }

  const relatedArticles = article.relatedSlugs
    .map((s) => articles.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a))
    .slice(0, 3);

  return (
    <div className="pt-20 bg-ivory">
      <ScrollProgress />

      {/* ARTICLE HEADER */}
      <article>
        <header className="pt-12 sm:pt-16 pb-12 border-b border-hairline">
          <div className="container-editorial max-w-5xl">
            <Link
              to="/insights"
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-stone hover:text-forest transition-colors mb-8"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
                strokeWidth={1.6}
              />
              <span>Back to Insights</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em] text-stone mb-5">
              <span className="text-bronze font-semibold">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.6} />
                {article.readingTime}
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedDate}</span>
            </div>

            <h1 className="display-hero text-forest max-w-4xl">{article.title}</h1>

            <p className="mt-6 text-lg sm:text-xl leading-relaxed text-stone max-w-3xl font-light">
              {article.subtitle}
            </p>

            <div className="mt-8 pt-5 border-t border-hairline/80 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-stone">
              <span>By {article.authorLabel}</span>
              <span>Evidence-Informed Educational Monograph</span>
            </div>
          </div>
        </header>

        {/* FEATURED IMAGE */}
        <div className="container-editorial max-w-5xl mt-10 sm:mt-14">
          <figure>
            <div className="overflow-hidden aspect-[16/9] bg-forest">
              <img
                src={article.image}
                alt={article.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-stone tracking-wide">
              {article.imageAlt}
            </figcaption>
          </figure>
        </div>

        {/* ARTICLE BODY + STICKY TABLE OF CONTENTS */}
        <div className="container-editorial max-w-6xl py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Table of Contents Sidebar */}
            <aside className="lg:col-span-3 lg:sticky lg:top-28 order-1">
              <div className="border-t border-hairline pt-5">
                <p className="eyebrow text-bronze mb-4">In This Monograph</p>
                <nav aria-label="Table of contents">
                  <ol className="space-y-3 text-sm">
                    {article.sections.map((section, idx) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="group flex items-baseline gap-2.5 text-stone hover:text-forest transition-colors"
                        >
                          <span className="text-[11px] font-medium text-bronze">
                            0{idx + 1}
                          </span>
                          <span className="leading-snug">{section.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>

            {/* Long-Form Reading Column */}
            <div className="lg:col-span-8 lg:col-start-5 order-2 max-w-reading">
              {/* Key Takeaways Box */}
              <div className="mb-10 border border-hairline bg-linen/55 p-6 sm:p-8">
                <p className="eyebrow text-bronze mb-4">Key Takeaways</p>
                <ul className="space-y-3">
                  {article.keyTakeaways.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-[0.95rem] leading-relaxed text-charcoal"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-bronze shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Introduction with Drop Cap */}
              <div className="article-prose">
                <p className="drop-cap">{article.introduction}</p>

                {article.sections.map((section) => (
                  <section key={section.id} id={section.id} className="scroll-mt-28">
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}

                    {section.bulletPoints && (
                      <ul>
                        {section.bulletPoints.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}

                    {section.pullQuote && (
                      <blockquote className="my-10 border-l-2 border-bronze pl-6 sm:pl-8 py-2">
                        <p className="!font-editorial !text-2xl sm:!text-[1.85rem] !leading-[1.32] !text-forest italic !mb-3">
                          &ldquo;{section.pullQuote.quote}&rdquo;
                        </p>
                        <footer className="text-xs uppercase tracking-[0.18em] text-stone">
                          — {section.pullQuote.context}
                        </footer>
                      </blockquote>
                    )}

                    {section.figure && (
                      <ScientificFigure
                        diagramType={section.figure.diagramType}
                        caption={section.figure.caption}
                      />
                    )}
                  </section>
                ))}
              </div>

              {/* Educational Disclaimer */}
              <div className="mt-12 border border-hairline bg-white/75 p-6 flex items-start gap-3.5">
                <Info className="h-4 w-4 text-bronze shrink-0 mt-0.5" strokeWidth={1.7} />
                <p className="text-xs leading-relaxed text-stone">
                  <strong className="text-forest font-semibold">Editorial Note: </strong>
                  {article.educationalNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* RELATED ARTICLES */}
      {relatedArticles.length > 0 && (
        <section className="py-20 sm:py-24 bg-linen/55 border-t border-hairline">
          <div className="container-editorial">
            <p className="eyebrow text-bronze mb-3">Continue Reading</p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-forest mb-10">
              Related monographs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-9">
              {relatedArticles.map((related) => (
                <ArticleCard key={related.slug} article={related} variant="compact" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NEWSLETTER CTA */}
      <section className="py-20 bg-ivory border-t border-hairline">
        <div className="container-editorial max-w-3xl text-center">
          <p className="eyebrow text-bronze mb-3">Stay Informed</p>
          <h2 className="font-editorial text-3xl sm:text-4xl text-forest">
            Thoughtful neuroscience, delivered with restraint.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone">
            Subscribe to preview future monographs on brain health, sleep, and cognitive longevity.
          </p>
          <div className="mt-8 max-w-xl mx-auto">
            <NewsletterForm compact />
          </div>
        </div>
      </section>
    </div>
  );
};
