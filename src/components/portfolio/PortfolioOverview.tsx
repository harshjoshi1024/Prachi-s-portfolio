import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { PortfolioDomain } from "../../data/portfolio";
import { Reveal, SectionHeading } from "../ui";

interface PortfolioOverviewProps {
  domains: PortfolioDomain[];
}

export function PortfolioOverview({ domains }: PortfolioOverviewProps) {
  return (
    <div className="mb-4">
      <SectionHeading
        label="Portfolio"
        title="Browse by category"
        description="Each design domain has its own section — explore reel covers, book covers, social media, branding, and more. Every project shows the name and company clearly."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {domains.map((domain, i) => (
          <Reveal key={domain.id} delay={i}>
            <motion.a
              href={`#${domain.id}`}
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="group flex flex-col rounded-2xl border border-ink-100/10 bg-white p-6 transition-shadow hover:shadow-lg dark:border-white/5 dark:bg-ink-800/50"
            >
              <div className="mb-4 flex items-center justify-between">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl font-display text-sm font-bold"
                  style={{
                    backgroundColor: `${domain.accent}18`,
                    color: domain.accent,
                  }}
                >
                  {domain.items.length}
                </span>
                <ArrowRight
                  size={18}
                  className="text-ink-300 transition-all group-hover:translate-x-1 group-hover:text-accent dark:text-ink-200"
                />
              </div>
              <h3 className="font-display text-xl font-bold text-ink-500 dark:text-cream-50">
                {domain.title}
              </h3>
              <p className="mt-1 font-body text-xs font-medium uppercase tracking-wider text-ink-300 dark:text-ink-200">
                {domain.subtitle}
              </p>
              <p className="mt-3 line-clamp-2 font-body text-sm text-ink-300 dark:text-ink-200">
                {domain.description}
              </p>
              <div
                className="mt-4 h-1 w-0 rounded-full transition-all duration-500 group-hover:w-full"
                style={{ backgroundColor: domain.accent }}
              />
            </motion.a>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
