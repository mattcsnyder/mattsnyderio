import React, { useState } from "react";
import { FaEgg } from "react-icons/fa";
import { HashLink as Link } from "react-router-hash-link";
import EggProgress from "./EggProgress";
import EggAnimation from "./EggAnimation";
import { useEggContext } from "../context/EggContext";
import { logEvent } from "../analytics";

import { navLinks } from "./navLinks";

const Navbar = ({ active, setActive }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [huntInfoOpen, setHuntInfoOpen] = useState(false);
  const { eggAnimation } = useEggContext();

  const handleNavClick = (id, title) => {
    setActive(id);
    setMenuOpen(false);
    logEvent("Navigation", "Click", title);
  };

  return (
    <div className="relative">
      <nav className="w-full fixed top-0 z-50 flex items-center justify-between px-6 py-3 bg-gray-900/60">

        {/* Left: Logo */}
        <Link
          to="/#hero"
          className="text-white text-2xl font-bold tracking-widest z-20"
          onClick={() => handleNavClick("hero", "Home")}
          scroll={(el) => { const wrapper = document.querySelector('.wrapper'); if (wrapper) { wrapper.scrollTo({ top: wrapper.scrollTop + el.getBoundingClientRect().top - 60, behavior: "smooth" }); } }}
        >
          MS
        </Link>

        {/* Center: Nav links (desktop) */}
        <ul className="hidden md:flex items-center gap-8 z-20">
          {navLinks.map((nav) => (
            <li key={nav.id}>
              <Link
                to={`/#${nav.id}`}
                scroll={(el) => { const wrapper = document.querySelector('.wrapper'); if (wrapper) { wrapper.scrollTo({ top: wrapper.scrollTop + el.getBoundingClientRect().top - 60, behavior: "smooth" }); } }}
                onClick={() => handleNavClick(nav.id, nav.title)}
                className={`text-sm font-semibold tracking-wider uppercase transition-colors duration-200 ${
                  active === nav.id
                    ? "text-yellow-400"
                    : "text-white hover:text-yellow-300"
                }`}
              >
                {nav.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Egg hunt + mobile hamburger */}
        <div className="flex items-center gap-3 z-20">
          <EggAnimation
            color={eggAnimation?.color || "yellow"}
            triggerEgg={eggAnimation}
          />

          <div className="group relative">
            <Link
              smooth
              to="/#eggHunt"
              scroll={(el) => { const wrapper = document.querySelector('.wrapper'); if (wrapper) { wrapper.scrollTo({ top: wrapper.scrollTop + el.getBoundingClientRect().top - 60, behavior: "smooth" }); } }}
              onClick={() => logEvent("Navigation", "Click", "Egg Hunt")}
              aria-label="Go to the egg hunt footer"
              className="grid h-10 w-10 place-items-center rounded-full border border-yellow-200/60 bg-yellow-300/15 text-yellow-300 shadow-[0_0_20px_rgba(250,204,21,0.45)] transition-all duration-300 hover:scale-110 hover:border-yellow-100 hover:bg-yellow-300/25 hover:text-yellow-100 hover:shadow-[0_0_30px_rgba(250,204,21,0.7)] focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-200"
            >
              <FaEgg className="text-xl drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
            </Link>
            <div className="pointer-events-none absolute right-0 top-12 w-max translate-y-1 rounded-lg border border-white/10 bg-black/90 px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-xl transition-all group-hover:translate-y-0 group-hover:opacity-100">
              View the egg hunt
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "mobile-navigation" : undefined}
            className="grid h-11 w-11 place-items-center rounded-lg text-xl text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300 md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div id="mobile-navigation" className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-4.25rem)] flex-col gap-2 overflow-y-auto bg-gray-950 px-4 py-4 shadow-xl md:hidden">
            <section aria-labelledby="mobile-egg-hunt-title" className="rounded-lg border border-yellow-300/15 bg-yellow-300/5 px-3 pb-3">
              <div className="flex items-center justify-between gap-2">
                <h2 id="mobile-egg-hunt-title" className="text-sm font-semibold text-yellow-100">
                  Easter Egg Hunt
                </h2>
                <button
                  type="button"
                  aria-label="About the Easter Egg Hunt"
                  aria-controls="mobile-egg-hunt-info"
                  aria-expanded={huntInfoOpen}
                  onClick={() => setHuntInfoOpen((open) => !open)}
                  className="grid h-10 w-10 place-items-center rounded-lg text-yellow-200 hover:bg-yellow-300/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-200"
                >
                  <span aria-hidden="true" className="grid h-5 w-5 place-items-center rounded-full border border-current text-xs font-semibold">i</span>
                </button>
              </div>
              <p id="mobile-egg-hunt-info" hidden={!huntInfoOpen} className="mb-2 text-sm leading-5 text-slate-300">
                I hid something fun for anyone up for a short challenge. Use any tools you like to solve it. Good luck!
              </p>
              <EggProgress />
            </section>
            <div className="mt-2 overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60">
              <p className="border-b border-slate-800 px-4 py-2.5 text-xs font-semibold text-slate-400">Sections:</p>
              <ul className="divide-y divide-slate-800">
                {navLinks.map((nav) => (
                  <li key={nav.id}>
                    <Link
                      to={`/#${nav.id}`}
                      scroll={(el) => { const wrapper = document.querySelector('.wrapper'); if (wrapper) { wrapper.scrollTo({ top: wrapper.scrollTop + el.getBoundingClientRect().top - 60, behavior: "smooth" }); } }}
                      onClick={() => handleNavClick(nav.id, nav.title)}
                      aria-current={active === nav.id ? "location" : undefined}
                      style={{ "--section-accent": nav.accent }}
                      className={`flex min-h-11 items-center justify-between gap-3 px-4 text-sm font-medium text-[color:rgb(var(--section-accent))] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current ${
                        active === nav.id
                          ? "bg-[rgb(var(--section-accent)/0.18)]"
                          : "bg-[rgb(var(--section-accent)/0.05)] hover:bg-[rgb(var(--section-accent)/0.13)]"
                      }`}
                    >
                      {nav.title}
                      <svg aria-hidden="true" className="h-3.5 w-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m9 6 6 6-6 6" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
