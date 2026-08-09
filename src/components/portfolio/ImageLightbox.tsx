import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, X } from "lucide-react";
import type { PortfolioWork } from "../../data/portfolio";

interface ImageLightboxProps {
  work: PortfolioWork | null;
  accent: string;
  onClose: () => void;
}

export function ImageLightbox({ work, accent, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!work) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [work, onClose]);

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-900/80 p-4 backdrop-blur-md sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-cream-50 shadow-2xl dark:bg-ink-800"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-ink-900/60 text-cream-50 backdrop-blur-sm transition-colors hover:bg-ink-900"
            >
              <X size={20} />
            </button>

            <div className="flex flex-1 flex-col overflow-hidden sm:flex-row">
              <div className="flex max-h-[55vh] items-center justify-center bg-ink-100/50 dark:bg-ink-900/50 sm:max-h-none sm:flex-1">
                {work.image ? (
                  <img
                    src={work.image}
                    alt={work.name}
                    className="max-h-[55vh] w-full object-contain sm:max-h-[70vh]"
                  />
                ) : (
                  <div className="flex aspect-[3/4] w-full max-w-sm flex-col items-center justify-center gap-4 p-10">
                    <div
                      className="flex h-24 w-24 items-center justify-center rounded-3xl border-2 border-dashed"
                      style={{ borderColor: accent }}
                    >
                      <span
                        className="font-display text-4xl font-bold"
                        style={{ color: accent }}
                      >
                        {work.name.charAt(0)}
                      </span>
                    </div>
                    <p className="font-body text-sm text-ink-300 dark:text-ink-200">
                      Image will be added soon
                    </p>
                  </div>
                )}
              </div>

              <div className="flex w-full flex-col justify-center border-t border-ink-100/10 p-6 dark:border-white/5 sm:w-72 sm:border-l sm:border-t-0 sm:p-8">
                <span
                  className="mb-3 inline-block w-fit rounded-full px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-widest"
                  style={{ backgroundColor: `${accent}22`, color: accent }}
                >
                  Project Details
                </span>
                <h3 className="font-display text-xl font-bold text-ink-500 dark:text-cream-50">
                  {work.name}
                </h3>
                <div className="mt-3 flex items-center gap-2">
                  <Building2 size={15} className="text-accent" />
                  <span className="font-body text-sm font-semibold text-accent">
                    {work.company}
                  </span>
                </div>
                {work.year && (
                  <p className="mt-2 font-body text-xs text-ink-300 dark:text-ink-200">
                    Year: {work.year}
                  </p>
                )}
                {work.description && (
                  <p className="mt-4 font-body text-sm leading-relaxed text-ink-300 dark:text-ink-200">
                    {work.description}
                  </p>
                )}
                {work.processNote && (
                  <p className="mt-4 rounded-xl border border-ink-100/20 bg-cream-100/40 p-3 font-body text-xs leading-relaxed text-ink-400 dark:border-white/10 dark:bg-ink-700/40 dark:text-ink-100">
                    {work.processNote}
                  </p>
                )}
              </div>
            </div>
            {work.rawElements && work.rawElements.length > 0 && (
              <div className="border-t border-ink-100/10 p-5 dark:border-white/5">
                <h4 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-ink-400 dark:text-ink-100">
                  Raw Elements Used
                </h4>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {work.rawElements.map((element, idx) => (
                    <a
                      key={`${element}-${idx}`}
                      href={element}
                      target="_blank"
                      rel="noreferrer"
                      className="group overflow-hidden rounded-lg border border-ink-100/10 dark:border-white/5"
                    >
                      <img
                        src={element}
                        alt={`Raw element ${idx + 1}`}
                        className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
