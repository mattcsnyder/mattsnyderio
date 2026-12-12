import React, { useEffect, useState } from 'react';
import PhoneHeaderPhone from './PhoneHeaderPhone';

const PhoneIntroOverlay = ({ onClose }) => {
  const getIntroScale = () => {
    if (typeof window === 'undefined') return 1.7;

    const heightScale = (window.innerHeight - 150) / 520;
    const widthScale = (window.innerWidth - 24) / 240;
    return Math.max(0.45, Math.min(1.7, heightScale, widthScale));
  };

  const [introScale, setIntroScale] = useState(getIntroScale);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    const handleResize = () => setIntroScale(getIntroScale());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
      <div
        className="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-slate-950/95 px-3 py-3 sm:px-6"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Welcome message"
      >
        <div
          onMouseDown={(event) => event.stopPropagation()}
          className="relative flex flex-col items-center"
        >
          <PhoneHeaderPhone
            revealDelayMs={1800}
            intro
            scale={introScale}
            startExploring={false}
            onNavigate={(sectionId) => {
              onClose();
              window.requestAnimationFrame(() => {
                document.getElementById(sectionId)?.scrollIntoView({
                  behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                  block: 'start',
                });
              });
            }}
          />

          <div className="relative z-50 mt-4 flex w-full isolate flex-col items-center justify-center gap-2 px-2 sm:mt-6 sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              className="relative z-50 w-[min(320px,calc(100vw-32px))] rounded-2xl border-2 border-white bg-gradient-to-r from-blue-800 via-blue-600 to-sky-500 px-4 py-3.5 text-sm sm:py-5 font-black uppercase tracking-[0.08em] text-white ring-4 ring-sky-300/25 transition duration-200 hover:scale-[1.035] hover:bg-blue-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
              style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff', opacity: 1 }}
            >
              <span className="relative z-[60]" style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff', opacity: 1, textShadow: 'none' }}>
                Start exploring the portfolio
              </span>
            </button>
            <p className="text-center font-sans text-[13px] font-normal leading-5 tracking-wide text-slate-400">
              Click anywhere outside to close.
            </p>
          </div>
        </div>
      </div>
  );
};

export default PhoneIntroOverlay;
