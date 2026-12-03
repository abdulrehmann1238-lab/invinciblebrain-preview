import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';

interface NewsletterFormProps {
  compact?: boolean;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const NewsletterForm: React.FC<NewsletterFormProps> = ({ compact = false }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setStatus('error');
      setErrorMessage('Please enter your email address to preview the newsletter signup.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address (for example, name@domain.com).');
      return;
    }

    setErrorMessage('');
    setStatus('loading');

    window.setTimeout(() => {
      setStatus('success');
    }, 650);
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-bronze/40 bg-white/80 p-6 sm:p-8 text-left transition-all duration-500"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="h-5 w-5 text-forest shrink-0 mt-0.5" strokeWidth={1.7} />
          <div>
            <p className="font-editorial text-2xl text-forest">
              Thank you for your interest.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-stone">
              Your entry (<span className="text-charcoal font-medium">{email}</span>) has been
              validated in this frontend demonstration. No real subscription has been created or
              transmitted to an external mailing service.
            </p>
            <button
              type="button"
              onClick={() => {
                setEmail('');
                setStatus('idle');
              }}
              className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-bronze hover:text-forest transition-colors"
            >
              Reset demonstration form
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className={`flex flex-col ${compact ? 'sm:flex-row' : 'sm:flex-row'} gap-3`}>
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === 'error') {
              setStatus('idle');
              setErrorMessage('');
            }
          }}
          placeholder="Enter your email address"
          autoComplete="email"
          aria-invalid={status === 'error'}
          aria-describedby={status === 'error' ? 'newsletter-error' : undefined}
          className={`flex-1 bg-white border px-5 py-4 text-sm text-charcoal placeholder:text-stone/70 focus:outline-none focus:border-forest transition-colors ${
            status === 'error' ? 'border-[#A34B3E]' : 'border-hairline'
          }`}
        />

        <button
          type="submit"
          disabled={status === 'loading'}
          className="group inline-flex items-center justify-center gap-2.5 bg-forest px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-all duration-300 ease-editorial hover:bg-evergreen disabled:opacity-70 active:scale-[0.99] shrink-0"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Validating</span>
            </>
          ) : (
            <>
              <span>Subscribe</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </>
          )}
        </button>
      </div>

      {status === 'error' && errorMessage && (
        <p id="newsletter-error" role="alert" className="mt-2.5 text-xs text-[#9C3F33] text-left">
          {errorMessage}
        </p>
      )}

      <p className="mt-3 text-xs text-stone/85 text-left">
        Thoughtful editorial cadence. Interactive prototype preview — no email is stored.
      </p>
    </form>
  );
};
