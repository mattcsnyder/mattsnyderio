import React from 'react';
import { FiBriefcase, FiDownload, FiLayers, FiMail } from 'react-icons/fi';
import JiggleSpinComponent from '../JiggleSpinComponent';

const heroActionClass = 'flex min-h-12 min-w-0 items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold leading-snug transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current sm:gap-3 sm:px-4 sm:text-sm';
const heroActionIconClass = 'size-4 shrink-0';

const TAGLINE = [
  {
    text: (
      <>
        I build software that runs{' '}
        <strong className="text-slate-200 font-semibold">real businesses</strong>{' '}
        <strong className="font-semibold text-yellow-300">end-to-end</strong>.
      </>
    ),
  },
  {
    text: (
      <>
        From{' '}
        <strong className="text-blue-400 font-semibold">dashboards, apps, and web design</strong>{' '}
        to{' '}
        <strong className="text-slate-200 font-semibold">LLMs and cloud infrastructure</strong>.
      </>
    ),
  },
  {
    text: (
      <>
        Bringing <strong className="font-semibold text-cyan-300">data clarity</strong>{' '}
        <strong className="text-emerald-400 font-semibold">
          to the next level <span className="text-slate-400">of</span>{' '}
          <span className="text-violet-300">21st century technology</span>
        </strong>.
      </>
    ),
  },
];

const PhoneHeaderText = ({ onScrollTo, onContactOpen }) => (
  <div className="flex flex-col gap-4 sm:gap-5 relative z-10 w-full max-w-md">
    <p className="text-xs font-semibold tracking-[3px] uppercase text-blue-500">
      Full Stack Engineer &amp; Data Architect
    </p>

    <JiggleSpinComponent shadowColor="rgba(255, 255, 255, 0.8)" eggColor="white">
      <h1 className="whitespace-nowrap text-[clamp(32px,5vw,56px)] font-extrabold leading-[1.05] tracking-tight text-white">
        Matt <span aria-hidden="true">👋</span> Snyder <span aria-hidden="true">🥨</span>
      </h1>
    </JiggleSpinComponent>

    <ul className="flex flex-col gap-2 sm:gap-3 max-w-md">
      {TAGLINE.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-base sm:text-xl text-slate-400 leading-relaxed">
          <span className="mt-2 h-2 w-2 rounded-full bg-blue-600 flex-shrink-0 sm:mt-[12px]" />
          <span>{item.text}</span>
        </li>
      ))}
    </ul>

    <div className="mt-2 grid w-full max-w-md grid-cols-2 gap-2 sm:gap-3">
      <button
        type="button"
        onClick={() => onScrollTo('designs')}
        className={`${heroActionClass} border-blue-400/40 bg-blue-500/15 text-blue-100 hover:bg-blue-500/25`}
      >
        <FiLayers aria-hidden="true" className={`${heroActionIconClass} text-blue-300`} />
        <span>View My Work</span>
      </button>
      <button
        type="button"
        onClick={() => onScrollTo('experience')}
        className={`${heroActionClass} border-emerald-400/40 bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/25`}
      >
        <FiBriefcase aria-hidden="true" className={`${heroActionIconClass} text-emerald-300`} />
        <span>My Experience</span>
      </button>
      <button
        type="button"
        onClick={onContactOpen}
        className={`${heroActionClass} border-sky-400/35 bg-sky-500/10 text-sky-100 hover:bg-sky-500/20`}
      >
        <FiMail aria-hidden="true" className={`${heroActionIconClass} text-sky-300`} />
        <span>Get In Touch</span>
      </button>
      <a
        href="/matthew-snyder-resume-swe-2027.pdf"
        download
        className={`${heroActionClass} border-violet-400/35 bg-violet-500/10 text-violet-100 hover:bg-violet-500/20`}
      >
        <FiDownload aria-hidden="true" className={`${heroActionIconClass} text-violet-300`} />
        <span>Request a Resume</span>
      </a>
    </div>
  </div>
);

export default PhoneHeaderText;
