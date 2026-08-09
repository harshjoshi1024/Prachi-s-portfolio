import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { PortfolioDomain } from "../../data/portfolio";

interface PortfolioNavProps {
  domains: PortfolioDomain[];
}

export function PortfolioNav({ domains }: PortfolioNavProps) {
  const [activeId, setActiveId] = useState(domains[0]?.id ?? "");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    domains.forEach((domain) => {
      const el = document.getElementById(domain.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(domain.id);
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [domains]);

  return (
    <div className="sticky top-[72px] z-40 border-b border-ink-100/10 bg-cream-50/90 backdrop-blur-xl dark:border-white/5 dark:bg-ink-900/90">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex gap-1 overflow-x-auto py-3 scrollbar-none">
          {domains.map((domain) => {
            const isActive = activeId === domain.id;
            return (
              <a
                key={domain.id}
                href={`#${domain.id}`}
                className={`relative shrink-0 rounded-full px-4 py-2 font-body text-sm font-medium transition-colors ${
                  isActive
                    ? "text-ink-900 dark:text-ink-900"
                    : "text-ink-300 hover:text-ink-500 dark:text-ink-200 dark:hover:text-cream-50"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolioNavPill"
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: domain.accent }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {domain.title}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                      isActive
                        ? "bg-ink-900/15 text-ink-900"
                        : "bg-ink-100/30 text-ink-300 dark:bg-white/5 dark:text-ink-200"
                    }`}
                  >
                    {domain.items.length}
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
