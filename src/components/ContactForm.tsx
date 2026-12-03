import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';

interface ContactFormValues {
  fullName: string;
  email: string;
  inquiryType: string;
  subject: string;
  message: string;
}

const initialValues: ContactFormValues = {
  fullName: '',
  email: '',
  inquiryType: '',
  subject: '',
  message: ''
};

const INQUIRY_TYPES = [
  'General Inquiry',
  'Editorial & Content Collaboration',
  'Scientific & Research Dialogue',
  'Media & Speaking Request',
  'Brand Partnership'
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ContactForm: React.FC = () => {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactFormValues, string>> = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Please provide your full name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.inquiryType) {
      nextErrors.inquiryType = 'Please select an inquiry type.';
    }
    if (!values.subject.trim()) {
      nextErrors.subject = 'Please include a brief subject line.';
    }
    if (!values.message.trim() || values.message.trim().length < 15) {
      nextErrors.message = 'Please enter a message of at least 15 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    window.setTimeout(() => {
      setStatus('success');
    }, 750);
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-bronze/50 bg-white p-8 sm:p-12 space-y-5"
      >
        <div className="flex h-12 w-12 items-center justify-center border border-forest/20 bg-linen text-forest">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.6} />
        </div>
        <p className="eyebrow text-bronze">Demonstration Confirmation</p>
        <h3 className="font-editorial text-3xl sm:text-4xl text-forest">
          Thank you, {values.fullName}.
        </h3>
        <p className="text-sm sm:text-base leading-relaxed text-stone">
          Your <span className="text-charcoal font-medium">{values.inquiryType}</span> inquiry
          regarding &ldquo;{values.subject}&rdquo; passed validation in this frontend demonstration.
          Because this prototype runs without a backend server, no email has been transmitted.
        </p>
        <div className="pt-4 border-t border-hairline">
          <button
            type="button"
            onClick={() => {
              setValues(initialValues);
              setErrors({});
              setStatus('idle');
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-bronze transition-colors"
          >
            <span>Compose another preview message</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-hairline bg-white/80 p-7 sm:p-10 lg:p-12 space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest mb-2"
          >
            Full Name <span className="text-bronze">*</span>
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            value={values.fullName}
            onChange={handleChange}
            placeholder="Your name"
            className={`w-full bg-ivory/60 border px-4 py-3.5 text-sm text-charcoal placeholder:text-stone/65 focus:bg-white focus:border-forest focus:outline-none transition-colors ${
              errors.fullName ? 'border-[#9C3F33]' : 'border-hairline'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-[#9C3F33]" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest mb-2"
          >
            Email Address <span className="text-bronze">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@domain.com"
            className={`w-full bg-ivory/60 border px-4 py-3.5 text-sm text-charcoal placeholder:text-stone/65 focus:bg-white focus:border-forest focus:outline-none transition-colors ${
              errors.email ? 'border-[#9C3F33]' : 'border-hairline'
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[#9C3F33]" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-inquiryType"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest mb-2"
          >
            Inquiry Type <span className="text-bronze">*</span>
          </label>
          <select
            id="contact-inquiryType"
            name="inquiryType"
            value={values.inquiryType}
            onChange={handleChange}
            className={`w-full bg-ivory/60 border px-4 py-3.5 text-sm text-charcoal focus:bg-white focus:border-forest focus:outline-none transition-colors ${
              errors.inquiryType ? 'border-[#9C3F33]' : 'border-hairline'
            }`}
          >
            <option value="">Select an inquiry category</option>
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.inquiryType && (
            <p className="mt-1.5 text-xs text-[#9C3F33]" role="alert">
              {errors.inquiryType}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest mb-2"
          >
            Subject <span className="text-bronze">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={handleChange}
            placeholder="Brief subject line"
            className={`w-full bg-ivory/60 border px-4 py-3.5 text-sm text-charcoal placeholder:text-stone/65 focus:bg-white focus:border-forest focus:outline-none transition-colors ${
              errors.subject ? 'border-[#9C3F33]' : 'border-hairline'
            }`}
          />
          {errors.subject && (
            <p className="mt-1.5 text-xs text-[#9C3F33]" role="alert">
              {errors.subject}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest mb-2"
        >
          Message <span className="text-bronze">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          placeholder="Share details about your question, editorial collaboration, or professional inquiry..."
          className={`w-full bg-ivory/60 border px-4 py-3.5 text-sm text-charcoal placeholder:text-stone/65 focus:bg-white focus:border-forest focus:outline-none transition-colors resize-y ${
            errors.message ? 'border-[#9C3F33]' : 'border-hairline'
          }`}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[#9C3F33]" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-stone">
          Frontend demonstration form — validates locally without sending external email.
        </p>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="group inline-flex items-center justify-center gap-2.5 bg-forest px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-all duration-300 ease-editorial hover:bg-evergreen disabled:opacity-70 active:scale-[0.99]"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Submitting</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.7}
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
