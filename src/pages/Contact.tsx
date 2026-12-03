import React from 'react';
import { Briefcase, Mail, MessageSquare, Sparkles } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { Reveal } from '../components/Reveal';

export const Contact: React.FC = () => {
  return (
    <div className="pt-20 bg-ivory">
      {/* HERO */}
      <section className="py-20 sm:py-28 border-b border-hairline">
        <div className="container-editorial max-w-4xl">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-[1px] w-8 bg-bronze" aria-hidden="true" />
            <span className="eyebrow text-bronze">Correspondence</span>
          </div>
          <h1 className="display-hero text-forest">Let&rsquo;s start a conversation.</h1>
          <p className="mt-6 text-lg leading-relaxed text-stone max-w-2xl">
            Have a question, collaboration idea, or professional inquiry? We&rsquo;d love to hear
            from you.
          </p>
        </div>
      </section>

      {/* TWO-COLUMN CONTACT LAYOUT */}
      <section className="py-20 sm:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Info Column */}
            <Reveal className="lg:col-span-5 space-y-8">
              <div>
                <p className="eyebrow text-bronze mb-3">Direct Channels</p>
                <h2 className="font-editorial text-3xl sm:text-4xl text-forest leading-tight">
                  Thoughtful dialogue across science, education, and design.
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-stone">
                  We welcome inquiries from educators, researchers, media editors, and
                  organizations aligned with credible, human-centered brain health communication.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="border border-hairline bg-white/70 p-6 flex items-start gap-4">
                  <span className="flex h-10 w-10 items-center justify-center border border-hairline bg-ivory text-bronze shrink-0">
                    <Mail className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                      General &amp; Editorial Desk
                    </p>
                    <p className="mt-1 text-sm text-charcoal font-medium">
                      editorial@invinciblebrain.example
                    </p>
                    <p className="mt-1 text-xs text-stone">
                      Placeholder contact address for brand demonstration.
                    </p>
                  </div>
                </div>

                <div className="border border-hairline bg-white/70 p-6 flex items-start gap-4">
                  <span className="flex h-10 w-10 items-center justify-center border border-hairline bg-ivory text-bronze shrink-0">
                    <Briefcase className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                      Professional Inquiries
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-stone">
                      Speaking engagements, institutional initiatives, and brand advisory inquiries.
                    </p>
                  </div>
                </div>

                <div className="border border-hairline bg-white/70 p-6 flex items-start gap-4">
                  <span className="flex h-10 w-10 items-center justify-center border border-hairline bg-ivory text-bronze shrink-0">
                    <Sparkles className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
                      Collaboration Inquiries
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-stone">
                      Editorial essays, scientific illustrations, educational partnerships, and
                      research literacy projects.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-l-2 border-bronze bg-linen/60 p-5 flex items-start gap-3">
                <MessageSquare className="h-4 w-4 text-bronze shrink-0 mt-0.5" strokeWidth={1.6} />
                <p className="text-xs leading-relaxed text-stone">
                  Please note: Invincible Brain does not provide personal medical advice, clinical
                  consultations, or diagnostic interpretation via contact correspondence.
                </p>
              </div>
            </Reveal>

            {/* Right Interactive Form Column */}
            <Reveal delay={100} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
