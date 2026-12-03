import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <section className="pt-20 min-h-[82vh] flex items-center bg-ivory">
      <div className="container-editorial py-24 text-center max-w-2xl mx-auto">
        <p className="eyebrow text-bronze mb-4">Error 404 · Unmapped Pathway</p>
        <p
          aria-hidden="true"
          className="font-editorial text-[7rem] sm:text-[9.5rem] leading-none text-linen select-none"
        >
          404
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-forest -mt-6 relative z-10">
          This page could not be found.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-stone">
          The pathway you followed may have moved or does not exist in this edition of Invincible
          Brain. Return to the main editorial index to continue exploring.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="group inline-flex items-center gap-2.5 bg-forest px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory hover:bg-evergreen transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/insights"
            className="inline-flex items-center border border-hairline px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:border-forest transition-colors"
          >
            Explore Insights
          </Link>
        </div>
      </div>
    </section>
  );
};
