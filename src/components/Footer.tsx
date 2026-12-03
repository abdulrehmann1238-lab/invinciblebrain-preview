import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, X } from 'lucide-react';

type LegalDoc = 'privacy' | 'terms' | null;

export const Footer: React.FC = () => {
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="relative bg-forest text-ivory surface-grain overflow-hidden border-t border-ivory/10">
        {/* Subtle decorative neural contour watermark */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 420"
          className="absolute right-0 bottom-0 w-full max-w-4xl opacity-[0.06] pointer-events-none select-none"
          fill="none"
        >
          <path
            d="M120 380 C 340 280, 560 120, 880 180 C 1120 225, 1280 90, 1430 40"
            stroke="#F7F5EF"
            strokeWidth="1.2"
          />
          <path
            d="M260 410 C 480 260, 740 240, 990 130 C 1180 48, 1340 160, 1430 220"
            stroke="#B18B65"
            strokeWidth="1"
          />
          <circle cx="880" cy="180" r="4" fill="#B18B65" />
          <circle cx="990" cy="130" r="3" fill="#F7F5EF" />
        </svg>

        <div className="container-editorial relative z-10 pt-20 pb-12">
          {/* Top Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-ivory/12">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-6">
              <Link to="/" className="inline-flex items-center gap-3 group">
                <svg
                  aria-hidden="true"
                  width="28"
                  height="28"
                  viewBox="0 0 64 64"
                  fill="none"
                >
                  <circle cx="32" cy="32" r="28" stroke="#B18B65" strokeWidth="1.3" strokeOpacity="0.8" />
                  <path
                    d="M21 33c0-7.2 4.6-12.5 11-12.5S43 25.8 43 33c0 5.3-3.2 9.4-7.6 10.7V48h-6.8v-4.3C24.2 42.4 21 38.3 21 33Z"
                    stroke="#F7F5EF"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M32 20.5V43.5M26 29.5c2 1.2 4 1.2 6 0M32 34.5c2-1 4-1 6 0"
                    stroke="#B18B65"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="font-editorial text-xl tracking-[0.22em] uppercase text-ivory">
                  Invincible Brain
                </span>
              </Link>

              <p className="text-sm sm:text-[0.94rem] leading-relaxed text-ivory/70 max-w-sm">
                Exploring the science of the brain and the extraordinary potential of the human mind.
              </p>

              <div className="pt-2 space-y-3">
                <a
                  href="mailto:editorial@invinciblebrain.example"
                  className="inline-flex items-center gap-2.5 text-sm text-ivory/80 hover:text-bronze transition-colors"
                >
                  <Mail className="h-4 w-4 text-bronze" strokeWidth={1.6} />
                  <span>editorial@invinciblebrain.example</span>
                </a>

                {/* Social Icons */}
                <div className="flex items-center gap-3 pt-2">
                  {[
                    {
                      label: 'LinkedIn (Editorial Placeholder)',
                      path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z'
                    },
                    {
                      label: 'X / Twitter (Editorial Placeholder)',
                      path: 'M4 4l11.733 16h4.267l-11.733-16zM4 20l6.768-6.768m2.46-2.46L20 4'
                    },
                    {
                      label: 'Instagram (Editorial Placeholder)',
                      path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z'
                    }
                  ].map((social) => (
                    <Link
                      key={social.label}
                      to="/contact"
                      aria-label={social.label}
                      title="Connect via our Contact page"
                      className="flex h-9 w-9 items-center justify-center border border-ivory/20 text-ivory/70 hover:border-bronze hover:text-bronze transition-colors"
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d={social.path} />
                      </svg>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Explore Column */}
            <div className="lg:col-span-2 lg:col-start-6">
              <p className="eyebrow text-bronze mb-5">Explore</p>
              <ul className="space-y-3 text-sm text-ivory/75">
                <li>
                  <Link to="/brain-health" className="hover:text-ivory transition-colors">
                    Brain Health
                  </Link>
                </li>
                <li>
                  <Link to="/#brain-explorer" className="hover:text-ivory transition-colors">
                    Neuroscience
                  </Link>
                </li>
                <li>
                  <Link to="/research" className="hover:text-ivory transition-colors">
                    Research
                  </Link>
                </li>
                <li>
                  <Link to="/insights" className="hover:text-ivory transition-colors">
                    Insights
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company Column */}
            <div className="lg:col-span-2">
              <p className="eyebrow text-bronze mb-5">Company</p>
              <ul className="space-y-3 text-sm text-ivory/75">
                <li>
                  <Link to="/about" className="hover:text-ivory transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/about#philosophy" className="hover:text-ivory transition-colors">
                    Our Philosophy
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-ivory transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources Column */}
            <div className="lg:col-span-3">
              <p className="eyebrow text-bronze mb-5">Resources</p>
              <ul className="space-y-3 text-sm text-ivory/75">
                <li>
                  <Link to="/insights" className="hover:text-ivory transition-colors">
                    Articles &amp; Monographs
                  </Link>
                </li>
                <li>
                  <Link to="/resources" className="hover:text-ivory transition-colors">
                    Educational Resources
                  </Link>
                </li>
                <li>
                  <Link to="/#newsletter" className="hover:text-ivory transition-colors">
                    Editorial Newsletter
                  </Link>
                </li>
              </ul>

              <div className="mt-8 pt-6 border-t border-ivory/10">
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-ivory/75 hover:text-bronze transition-colors"
                >
                  <span>Back to Top</span>
                  <span className="flex h-7 w-7 items-center justify-center border border-ivory/25 group-hover:border-bronze transition-colors">
                    <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" strokeWidth={1.6} />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ivory/50">
            <div className="space-y-1">
              <p>&copy; {new Date().getFullYear()} Invincible Brain. Concept Demonstration Prototype.</p>
              <p className="text-[11px] text-ivory/40">
                Educational content only — not medical advice, diagnosis, or clinical treatment.
              </p>
            </div>

            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="hover:text-ivory transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('terms')}
                className="hover:text-ivory transition-colors"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Policy Modal (No Dead Links) */}
      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
          className="fixed inset-0 z-[85] bg-forest/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="w-full max-w-xl bg-ivory border border-hairline p-8 sm:p-10 text-charcoal shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
              <div>
                <p className="eyebrow text-bronze">Editorial Notice</p>
                <h3 className="font-editorial text-3xl text-forest mt-1">
                  {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close legal notice"
                className="p-1.5 text-stone hover:text-forest"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-charcoal/80">
              {legalDoc === 'privacy' ? (
                <>
                  <p>
                    This website is a frontend demonstration prototype for Invincible Brain. No personal
                    information, email addresses, or contact inquiries entered into demonstration forms
                    are transmitted to an external server or stored in a remote database.
                  </p>
                  <p>
                    Before production launch, this placeholder notice should be replaced with a
                    counsel-reviewed Privacy Policy reflecting Invincible Brain&rsquo;s live data practices.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All articles, interactive visuals, and educational explainers on Invincible Brain are
                    provided strictly for general informational and educational purposes. They do not
                    constitute medical advice, clinical diagnosis, or personalized treatment recommendations.
                  </p>
                  <p>
                    Always consult a qualified physician or healthcare professional regarding neurological
                    symptoms, sleep disorders, mental health concerns, or lifestyle changes.
                  </p>
                </>
              )}
            </div>

            <div className="mt-7 pt-4 border-t border-hairline flex justify-end">
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="px-5 py-2.5 bg-forest text-ivory text-xs uppercase tracking-[0.16em] hover:bg-evergreen transition-colors"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
