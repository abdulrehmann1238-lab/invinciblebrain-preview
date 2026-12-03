import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
  className = ''
}) => {
  const isDark = theme === 'dark';
  return (
    <div
      className={`${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'} ${className}`}
    >
      <div
        className={`flex items-center gap-3 mb-4 ${
          align === 'center' ? 'justify-center' : 'justify-start'
        }`}
      >
        <span className="h-[1px] w-7 bg-bronze inline-block" aria-hidden="true" />
        <span
          className={`eyebrow ${
            isDark ? 'text-bronze' : 'text-bronze'
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`display-section ${
          isDark ? 'text-ivory' : 'text-forest'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-base sm:text-[1.05rem] leading-relaxed ${
            isDark ? 'text-ivory/75' : 'text-stone'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
