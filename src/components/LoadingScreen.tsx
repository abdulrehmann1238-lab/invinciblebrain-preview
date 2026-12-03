import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 1520);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1980);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      aria-label="Loading Invincible Brain"
      role="status"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-forest surface-grain overflow-hidden transition-opacity duration-500 ease-editorial ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle animated neural pathways */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 700"
        className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#B18B65" strokeWidth="0.7" fill="none">
          <path
            d="M 80 540 C 260 440, 380 280, 600 340 C 780 390, 920 220, 1130 160"
            className="animate-neural-dash"
          />
          <path
            d="M 140 180 C 320 260, 440 420, 620 355 C 820 285, 960 430, 1100 520"
            className="animate-neural-dash"
            style={{ animationDelay: '160ms' }}
          />
          <path
            d="M 280 620 C 420 480, 520 410, 600 340 C 690 260, 810 170, 920 90"
            stroke="#A8B1A1"
            className="animate-neural-dash"
            style={{ animationDelay: '280ms' }}
          />
        </g>
        {/* Delicate slow drifting synaptic nodes */}
        <g fill="#B18B65">
          <circle cx="380" cy="316" r="2.2" className="animate-neural-float" />
          <circle cx="600" cy="340" r="2.8" className="animate-neural-float" style={{ animationDelay: '400ms' }} />
          <circle cx="835" cy="272" r="2.1" className="animate-neural-float" style={{ animationDelay: '900ms' }} />
          <circle cx="485" cy="402" r="1.8" fill="#A8B1A1" className="animate-neural-float" style={{ animationDelay: '600ms' }} />
          <circle cx="745" cy="382" r="1.8" fill="#A8B1A1" className="animate-neural-float" style={{ animationDelay: '1100ms' }} />
        </g>
      </svg>

      {/* Atmospheric radial vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(177,139,101,0.08) 0%, rgba(23,37,34,0.45) 52%, rgba(15,24,22,0.88) 100%)'
        }}
      />

      {/* Centered Identity Block */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="mb-6 flex items-center justify-center">
          <svg
            aria-hidden="true"
            width="38"
            height="38"
            viewBox="0 0 64 64"
            fill="none"
            className="opacity-90"
          >
            <circle cx="32" cy="32" r="28" stroke="#B18B65" strokeWidth="1" strokeOpacity="0.55" />
            <path
              d="M21 33c0-7.2 4.6-12.5 11-12.5S43 25.8 43 33c0 5.3-3.2 9.4-7.6 10.7V48h-6.8v-4.3C24.2 42.4 21 38.3 21 33Z"
              stroke="#F7F5EF"
              strokeWidth="1.2"
            />
            <path
              d="M32 20.5V43.5M26 29.5c2 1.2 4 1.2 6 0M32 34.5c2-1 4-1 6 0"
              stroke="#B18B65"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <h1 className="font-editorial text-2xl sm:text-3xl md:text-4xl text-ivory tracking-[0.26em] uppercase animate-wordmark-reveal">
          Invincible Brain
        </h1>

        <p className="mt-4 text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-sage/90">
          Exploring the Science of You
        </p>

        {/* Minimal bronze progress bar */}
        <div className="mt-9 w-44 sm:w-52 h-[1px] bg-ivory/15 overflow-hidden">
          <div className="h-full w-full bg-bronze animate-loader-progress" />
        </div>
      </div>
    </div>
  );
};
