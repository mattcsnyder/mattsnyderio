import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaEgg, FaTimes } from "react-icons/fa";
import { useEggContext } from "../context/EggContext";

const EggToast = () => {
  const { toast, dismissToast } = useEggContext();

  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-3 z-[1000] max-w-xl sm:bottom-5 sm:left-5 sm:right-auto sm:w-[calc(100vw-2.5rem)]">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
            transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="pointer-events-auto relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 overflow-hidden rounded-2xl border border-yellow-300/60 bg-[linear-gradient(135deg,rgba(92,68,4,0.98),rgba(39,31,5,0.98)_52%,rgba(20,18,8,0.98))] p-4 shadow-[0_0_32px_rgba(250,204,21,0.5),0_20px_70px_rgba(0,0,0,0.5)] backdrop-blur-sm sm:flex sm:gap-5 sm:p-6"
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: 'radial-gradient(circle at 18% 20%, rgba(253, 224, 71, 0.42), transparent 44%), radial-gradient(circle at 88% 82%, rgba(245, 158, 11, 0.2), transparent 48%)',
              }}
            />

            <div className="pointer-events-none absolute inset-[1px] rounded-2xl ring-1 ring-inset ring-yellow-100/20" />

            <span
              aria-hidden="true"
              className="relative col-start-1 row-start-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-yellow-200/70 bg-yellow-300/20 shadow-[0_0_28px_rgba(253,224,71,0.48)] sm:size-24"
            >
              <FaEgg style={{ color: toast.color }} className="text-xl drop-shadow-[0_0_18px_rgba(0,0,0,0.4)] sm:text-6xl" />
            </span>

            <div className="contents sm:relative sm:block sm:flex-1">
              <p
                className="relative col-start-2 row-start-1 text-sm font-semibold sm:text-xs sm:uppercase sm:tracking-[0.3em]"
                style={{ color: toast.color }}
              >
                {toast.eyebrow}
              </p>
              <h4 className="relative col-span-full row-start-2 text-lg font-bold leading-tight text-white sm:mt-1.5 sm:text-2xl">
                {toast.title}
              </h4>
              <p className="relative col-span-full row-start-3 text-sm leading-5 text-slate-300 sm:mt-2 sm:text-base sm:leading-6">
                {toast.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss"
              className="relative col-start-3 row-start-1 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/50 transition-all hover:border-white/20 hover:bg-white/[0.08] hover:text-white sm:size-12"
            >
              <FaTimes className="text-lg" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EggToast;
