import React, { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ExperienceIcons from "./ExperienceIcons";
import ExperienceIconGrid from "./ExperienceIconGrid";

const TechnologyDisclosure = ({ icon }) => {
  const [open, setOpen] = useState(true);
  const descriptionId = useId();

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.025]">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={descriptionId}
        onClick={() => setOpen((previous) => !previous)}
        className="flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
      >
        <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center">
          <ExperienceIcons icons={[icon]} size={23} showDescription={false} />
        </span>
        <span className="min-w-0 flex-1">{icon.label}</span>
        <svg aria-hidden="true" className={`size-4 shrink-0 text-slate-400 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div
        id={descriptionId}
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-in-out motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="px-3 pb-3 pl-14 text-sm leading-6 text-slate-400">
            {icon.description}
          </p>
        </div>
      </div>
    </div>
  );
};

const ExperienceDetailPanel = ({ selectedExperience, selectedTheme }) => (
  <div className="lg:min-h-[560px]" aria-live="polite">
    <AnimatePresence mode="wait">
      <motion.article
        key={`${selectedExperience.company_name}-${selectedExperience.title}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18, ease: "easeInOut" }}
        className={`overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/60 ${selectedTheme.shadow}`}
      >
        <header className={`relative overflow-hidden ${selectedTheme.gradient} p-6 sm:p-8`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_42%)]" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
            {selectedExperience.companyLogo && (
              <div className={`flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/20 shadow-lg sm:h-24 sm:w-24 ${selectedExperience.fullBleedLogo ? "" : "bg-white/95 p-3"}`}>
                <img
                  src={selectedExperience.companyLogo}
                  alt={`${selectedExperience.company_name} logo`}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full ${selectedExperience.fullBleedLogo ? "object-cover" : "object-contain"}`}
                />
              </div>
            )}

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                {selectedExperience.date}
              </p>
              <h3 className="mt-2 text-2xl font-bold leading-tight text-white sm:text-3xl">
                {selectedExperience.title}
              </h3>
              <p className="mt-2 text-sm text-white/80 sm:text-base">
                {selectedExperience.company_name}{selectedExperience.location && ` · ${selectedExperience.location}`}
              </p>
            </div>
          </div>
        </header>

        {(selectedExperience.overview || selectedExperience.icons.length > 0) && (
          <div className="bg-[#0b1020] p-6 sm:p-8">
            {selectedExperience.overview && (
              <section className="mb-5 border-b border-white/10 pb-4 sm:mb-8 sm:pb-6">
                <h4 className="mb-3 text-lg font-semibold text-white">
                  {selectedExperience.overviewTitle}
                </h4>
                <div className="space-y-3">
                  {selectedExperience.overview.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-7 text-slate-300 sm:text-[15px]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            )}
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              {selectedExperience.highlightsTitle || "Selected work & impact"}
            </p>
            <div className="space-y-2 lg:hidden">
              {selectedExperience.icons.map((icon) => (
                <TechnologyDisclosure key={`${icon.name}-${icon.label}`} icon={icon} />
              ))}
            </div>
            <div className="hidden lg:block">
              {selectedExperience.highlightsLayout === "grid" ? (
                <ExperienceIconGrid icons={selectedExperience.icons} />
              ) : (
              <div className="space-y-3">
                {selectedExperience.icons.map((icon) => (
                  <div
                    key={`${icon.name}-${icon.label}`}
                    className="group flex items-start gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4 transition-colors hover:border-white/[0.12] hover:bg-white/[0.05]"
                  >
                    <div className="flex-shrink-0">
                      <ExperienceIcons
                        icons={[icon]}
                        size={selectedExperience.overview ? 48 : 100}
                        showDescription={!selectedExperience.overview}
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="mb-1 text-sm font-semibold text-white">
                        {icon.label}
                      </h4>
                      <p className="text-sm leading-6 text-slate-400 sm:text-[15px]">
                        {icon.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              )}
            </div>
          </div>
        )}
      </motion.article>
    </AnimatePresence>
  </div>
);

export default ExperienceDetailPanel;
