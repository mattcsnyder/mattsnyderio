import React, { useEffect, useRef, useState } from 'react';
import PhoneHeaderText from './PhoneHeaderText';
import PhoneHeaderPhone from './PhoneHeaderPhone';
import ContactPopup from './ContactPopup';
import GithubTerminalBackground from '../GithubTerminalBackground';

const PhoneHeader = ({ onScrollTo, phonePaused = false, onPhoneOpen }) => {
  const [contactOpen, setContactOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [prizeVideoOpen, setPrizeVideoOpen] = useState(false);
  const [pageVisible, setPageVisible] = useState(
    () => typeof document === 'undefined' || document.visibilityState !== 'hidden',
  );
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.02 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleVisibilityChange = () => setPageVisible(document.visibilityState !== 'hidden');
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  useEffect(() => {
    const handlePrizeVideoChange = () => {
      setPrizeVideoOpen(document.body.classList.contains('prize-video-open'));
    };

    handlePrizeVideoChange();
    window.addEventListener('prize-video-change', handlePrizeVideoChange);
    return () => window.removeEventListener('prize-video-change', handlePrizeVideoChange);
  }, []);

  const animationsPaused = phonePaused || contactOpen || prizeVideoOpen || !heroVisible || !pageVisible;

  return (
    <div
      ref={heroRef}
      className="relative isolate flex w-full flex-col items-center justify-center gap-7 overflow-hidden px-5 pb-8 pt-20 md:min-h-screen md:px-24 md:pb-0 md:pt-16"
      style={{
        background: [
          'radial-gradient(circle at 0% 24%, rgba(37, 99, 235, 0.34) 0%, rgba(37, 99, 235, 0.1) 24%, transparent 48%)',
          'radial-gradient(circle at 100% 72%, rgba(16, 185, 129, 0.24) 0%, rgba(14, 116, 144, 0.1) 26%, transparent 50%)',
          'linear-gradient(115deg, #020617 0%, #04132d 48%, #031b2b 100%)',
        ].join(', '),
      }}
    >
      <div
        className="absolute pointer-events-none"
        style={{ top: '-120px', left: '-80px', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(29,78,216,0.12) 0%, transparent 70%)' }}
      />
      <div
        className="absolute pointer-events-none"
        style={{ bottom: '-100px', right: '200px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)' }}
      />

      <div className="flex w-full flex-col items-center justify-center gap-7 md:flex-row md:gap-16">
        <PhoneHeaderText onScrollTo={onScrollTo} onContactOpen={() => setContactOpen(true)} />
        <div aria-hidden="true" className="relative -my-3 h-px w-full max-w-md bg-gradient-to-r from-transparent via-sky-200/30 to-transparent md:hidden" />
        <div className="relative flex w-full justify-center md:static md:w-auto md:shrink-0">
          <GithubTerminalBackground paused={animationsPaused} />
          <PhoneHeaderPhone paused={animationsPaused} inactive onOpen={onPhoneOpen} />
        </div>
      </div>

      {contactOpen && <ContactPopup onClose={() => setContactOpen(false)} />}
    </div>
  );
};

export default PhoneHeader;
