import { useState } from "react";
import type { PortfolioDomain, PortfolioWork } from "../../data/portfolio";
import { Reveal } from "../ui";
import { WorkCard } from "./WorkCard";
import { ImageLightbox } from "./ImageLightbox";

interface CategorySectionProps {
  domain: PortfolioDomain;
  index: number;
}

export function CategorySection({ domain, index }: CategorySectionProps) {
  const [selected, setSelected] = useState<PortfolioWork | null>(null);
  const isEven = index % 2 === 0;

  return (
    <section
      id={domain.id}
      className={`scroll-mt-28 px-6 py-20 lg:px-8 ${
        isEven ? "" : "bg-cream-100/60 dark:bg-ink-700/20"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-10 flex flex-col gap-4 border-b border-ink-100/10 pb-8 dark:border-white/5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-3">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: domain.accent }}
                />
                <span
                  className="font-body text-xs font-semibold uppercase tracking-[0.2em]"
                  style={{ color: domain.accent }}
                >
                  {domain.subtitle}
                </span>
              </div>
              <h3 className="font-display text-3xl font-bold text-ink-500 dark:text-cream-50 md:text-4xl">
                {domain.title}
              </h3>
              <p className="mt-3 max-w-2xl font-body text-base text-ink-300 dark:text-ink-200">
                {domain.description}
              </p>
            </div>
            <div className="shrink-0 rounded-2xl border border-ink-100/10 bg-white px-5 py-3 text-center dark:border-white/5 dark:bg-ink-800/50">
              <span
                className="font-display text-3xl font-bold"
                style={{ color: domain.accent }}
              >
                {domain.items.length}
              </span>
              <p className="font-body text-xs text-ink-300 dark:text-ink-200">
                {domain.items.length === 1 ? "Project" : "Projects"}
              </p>
            </div>
          </div>
        </Reveal>

        {domain.items.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {domain.items.map((work, i) => (
              <WorkCard
                key={work.id}
                work={work}
                accent={domain.accent}
                index={i}
                onView={setSelected}
              />
            ))}
          </div>
        ) : (
          <Reveal delay={1}>
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-ink-100/20 py-20 dark:border-white/10">
              <div
                className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
                style={{ backgroundColor: `${domain.accent}15` }}
              >
                <span
                  className="font-display text-2xl font-bold"
                  style={{ color: domain.accent }}
                >
                  +
                </span>
              </div>
              <p className="font-display text-lg font-semibold text-ink-500 dark:text-cream-50">
                {domain.title} — Coming Soon
              </p>
              <p className="mt-2 max-w-md text-center font-body text-sm text-ink-300 dark:text-ink-200">
                Your {domain.title.toLowerCase()} work will appear here with project
                name and company clearly shown.
              </p>
            </div>
          </Reveal>
        )}
      </div>

      <ImageLightbox
        work={selected}
        accent={domain.accent}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
