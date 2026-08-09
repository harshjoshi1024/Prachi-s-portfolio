import { motion } from "framer-motion";
import { Building2, ZoomIn } from "lucide-react";
import type { PortfolioWork } from "../../data/portfolio";

interface WorkCardProps {
  work: PortfolioWork;
  accent: string;
  index: number;
  onView: (work: PortfolioWork) => void;
}

export function WorkCard({ work, accent, index, onView }: WorkCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group overflow-hidden rounded-2xl border border-ink-100/10 bg-white dark:border-white/5 dark:bg-ink-800/50"
    >
      <button
        type="button"
        onClick={() => onView(work)}
        className="block w-full text-left"
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-ink-100/30 dark:bg-ink-700/40">
          {work.image ? (
            <img
              src={work.image}
              alt={work.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 p-6">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-dashed opacity-50"
                style={{ borderColor: accent }}
              >
                <span
                  className="font-display text-2xl font-bold"
                  style={{ color: accent }}
                >
                  {work.name.charAt(0)}
                </span>
              </div>
              <span className="font-body text-xs text-ink-300 dark:text-ink-200">
                Image coming soon
              </span>
            </div>
          )}

          <div className="absolute inset-0 bg-ink-900/0 transition-all duration-300 group-hover:bg-ink-900/30" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <span
              className="flex items-center gap-2 rounded-full px-4 py-2 font-body text-xs font-semibold text-ink-900"
              style={{ backgroundColor: accent }}
            >
              <ZoomIn size={14} />
              View
            </span>
          </div>

          {work.year && (
            <span className="absolute right-3 top-3 rounded-full bg-ink-900/70 px-2.5 py-1 font-body text-[10px] font-medium uppercase tracking-wider text-cream-50 backdrop-blur-sm">
              {work.year}
            </span>
          )}
        </div>

        <div className="border-t border-ink-100/10 p-4 dark:border-white/5">
          <h4 className="font-display text-base font-semibold leading-snug text-ink-500 dark:text-cream-50">
            {work.name}
          </h4>
          <div className="mt-2 flex items-center gap-1.5">
            <Building2 size={13} className="shrink-0 text-accent" />
            <span className="font-body text-sm font-medium text-accent">
              {work.company}
            </span>
          </div>
          {work.description && (
            <p className="mt-2 line-clamp-2 font-body text-xs leading-relaxed text-ink-300 dark:text-ink-200">
              {work.description}
            </p>
          )}
        </div>
      </button>
    </motion.article>
  );
}
