import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { education, experiences } from "../data";
import { logEvent } from "../analytics";
import ExperienceDetailPanel from "./ExperienceDetailPanel";
import ExperienceBubbles from "./ExperienceBubbles";

const cardStyles = {
  Versant: {
    gradient: "bg-gradient-to-br from-slate-800 to-slate-600",
    border: "border-slate-300",
    shadow: "shadow-[0_20px_70px_rgba(148,163,184,0.18)]",
    accent: "#a7b8d2",
  },
  "Snydex Platforms": {
    gradient: "bg-gradient-to-br from-sky-600 to-cyan-400",
    border: "border-sky-300",
    shadow: "shadow-[0_20px_70px_rgba(14,165,233,0.2)]",
    accent: "#38bdf8",
  },
  "Flatiron Health": {
    gradient: "bg-gradient-to-br from-indigo-700 to-violet-500",
    border: "border-violet-300",
    shadow: "shadow-[0_20px_70px_rgba(139,92,246,0.2)]",
    accent: "#a78bfa",
  },
  Arizent: {
    gradient: "bg-gradient-to-br from-amber-700 via-amber-500 to-yellow-400",
    border: "border-amber-300",
    shadow: "shadow-[0_20px_70px_rgba(245,158,11,0.24)]",
    accent: "#fbbf24",
  },
  Freelance: {
    gradient: "bg-gradient-to-br from-emerald-700 to-teal-500",
    border: "border-emerald-300",
    shadow: "shadow-[0_20px_70px_rgba(16,185,129,0.2)]",
    accent: "#34d399",
  },
  "Rutgers University": {
    gradient: "bg-gradient-to-br from-red-800 to-rose-600",
    border: "border-red-300",
    shadow: "shadow-[0_20px_70px_rgba(239,68,68,0.2)]",
    accent: "#f87171",
  },
};

const defaultDetailTheme = {
  gradient: "bg-gradient-to-br from-slate-700 to-slate-500",
  border: "border-white/20",
  shadow: "shadow-2xl",
  accent: "#94a3b8",
};

const transitionPhrases = [
  "Building and governing enterprise platforms",
  "Building products from the ground up",
  "Turning research into reliable systems",
  "Shipping software at editorial scale",
  "Learning through independent work",
];

const educationIndex = experiences.length;

const Experience = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const hoverTimerRef = useRef(null);
  const detailPanelRef = useRef(null);
  const educationSelected = selectedIndex === educationIndex;
  const selectedExperience = educationSelected ? education : experiences[selectedIndex];
  const selectedTheme =
    cardStyles[selectedExperience.company_name] || defaultDetailTheme;
  const [ref] = useInView({ threshold: 0.1 });

  const handleSelectExperience = (experience, index, shouldLog = false) => {
    window.clearTimeout(hoverTimerRef.current);
    setSelectedIndex(index);

    if (shouldLog) {
      logEvent("Experience", "Select", experience.title);
    }
  };

  const handleHoverExperience = (experience, index) => {
    window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      handleSelectExperience(experience, index);
    }, 300);
  };

  const handleExperienceClick = (experience, index) => {
    handleSelectExperience(experience, index, true);

    if (!window.matchMedia("(min-width: 1024px)").matches) {
      detailPanelRef.current?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  };

  const cancelHoverSelection = () => {
    window.clearTimeout(hoverTimerRef.current);
  };

  useEffect(() => () => window.clearTimeout(hoverTimerRef.current), []);

  return (
    <div className="relative isolate overflow-hidden">
      <ExperienceBubbles />

      <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl flex-col px-4 py-10 sm:px-8 sm:py-16 lg:px-12">
      <motion.div ref={ref}>
        <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.35em] text-sky-300/80">
          The path so far
        </p>
        <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Experience
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-6 text-slate-400 sm:text-base">
          Select a role to explore the work and the systems I’ve built.
        </p>
      </motion.div>

      <div className="mt-7 grid items-start gap-5 sm:mt-12 sm:gap-8 lg:grid-cols-[minmax(290px,0.8fr)_minmax(0,1.65fr)] lg:gap-12">
        <div className="min-w-0">
          <div className="pointer-events-auto relative grid grid-cols-2 gap-2 sm:gap-3 lg:block" aria-label="Career timeline">
            <div className="absolute bottom-5 left-[7px] top-5 hidden w-px bg-gradient-to-b from-sky-400/70 via-white/15 to-red-400/60 lg:block" />

            {experiences.map((experience, index) => {
              const isSelected = selectedIndex === index;
              const theme = cardStyles[experience.company_name] || defaultDetailTheme;

              return (
                <React.Fragment key={`${experience.company_name}-${experience.title}`}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-controls="experience-details"
                    onMouseEnter={() => handleHoverExperience(experience, index)}
                    onMouseLeave={cancelHoverSelection}
                    onFocus={() => handleSelectExperience(experience, index)}
                    onClick={() => handleExperienceClick(experience, index)}
                    className={`group relative flex min-w-0 flex-col items-start rounded-xl border p-3 text-left transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/80 lg:block lg:w-full lg:rounded-2xl lg:px-5 lg:py-4 ${
                      isSelected
                        ? "border-white/15 bg-white/[0.08] shadow-xl"
                        : "border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] lg:border-transparent lg:bg-transparent lg:hover:border-white/[0.08] lg:hover:bg-white/[0.04]"
                    }`}
                  >
                    <span
                      className={`absolute right-3 top-3 h-2 w-2 rounded-full transition-opacity duration-200 lg:-left-[1px] lg:right-auto lg:top-6 lg:h-4 lg:w-4 lg:-translate-x-1/2 lg:border-[3px] lg:border-[#050816] ${
                        isSelected ? "opacity-100" : "opacity-60 group-hover:opacity-100"
                      }`}
                      style={{ backgroundColor: theme.accent }}
                    />
                    <span className="block pr-3 text-[10px] font-semibold uppercase tracking-wide text-slate-400 transition-colors group-hover:text-slate-300 lg:pr-0 lg:text-[11px] lg:tracking-[0.2em] lg:text-slate-500">
                      {experience.date}
                    </span>
                    <span className={`mt-1 block text-sm font-semibold leading-snug transition-colors sm:text-base lg:text-lg ${isSelected ? "text-white" : "text-slate-300"}`}>
                      {experience.title}
                    </span>
                    <span className="mt-1 block text-xs text-slate-400 sm:text-sm">
                      {experience.company_name}
                    </span>
                  </button>

                  {index < transitionPhrases.length && (
                    <div className="relative hidden min-h-14 items-center pl-7 lg:flex">
                      <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-600 sm:text-[11px]">
                        {transitionPhrases[index]}
                      </span>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <section aria-labelledby="education-heading" className="pointer-events-auto mt-6">
            <h3 id="education-heading" className="mb-2 text-sm font-semibold text-sky-300 lg:text-base">
              Education
            </h3>
            <ul>
              <li>
                <button
                  type="button"
                  aria-pressed={educationSelected}
                  aria-controls="experience-details"
                  onClick={() => handleExperienceClick(education, educationIndex)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300 ${
                    educationSelected ? "border-rose-300/45 bg-rose-300/10" : "border-white/10 bg-white/[0.025] hover:border-rose-300/35 hover:bg-rose-300/5"
                  }`}
                >
                  <span>
                    <span className="block text-sm font-semibold text-slate-100">{education.title}</span>
                    <span className="mt-1 block text-xs text-slate-400">{education.company_name} · {education.date}</span>
                  </span>
                  <svg aria-hidden="true" className="h-4 w-4 shrink-0 text-rose-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </button>
              </li>
            </ul>
          </section>
        </div>

        <div id="experience-details" ref={detailPanelRef} className="pointer-events-auto scroll-mt-20 lg:sticky lg:top-24">
          <ExperienceDetailPanel
            selectedExperience={selectedExperience}
            selectedTheme={selectedTheme}
          />
        </div>
      </div>
      </div>
    </div>
  );
};

export default Experience;
