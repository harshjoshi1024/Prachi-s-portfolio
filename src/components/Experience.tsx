import { Briefcase } from "lucide-react";
import { experience } from "../data/content";
import { Reveal, SectionHeading } from "./ui";

export function Experience() {
  return (
    <section id="experience" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Experience"
          title="Professional journey"
          description="Building creative expertise across publishing, media, and design agencies."
        />

        <div className="relative">
          <div className="absolute bottom-0 left-[19px] top-0 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent md:left-1/2 md:-translate-x-px" />

          <div className="space-y-16">
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={i}>
                <div
                  className={`relative grid gap-8 md:grid-cols-2 md:gap-16 ${
                    i % 2 === 0 ? "" : "md:[&>div:first-child]:order-2"
                  }`}
                >
                  <div className={`${i % 2 === 0 ? "md:text-right" : ""}`}>
                    <div
                      className={`flex items-center gap-3 ${
                        i % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-cream-50 dark:bg-ink-800 md:absolute md:left-1/2 md:-translate-x-1/2">
                        <Briefcase size={16} className="text-accent" />
                      </div>
                      <div className="md:hidden">
                        <span className="font-body text-xs font-semibold uppercase tracking-wider text-accent">
                          {job.period}
                        </span>
                      </div>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-ink-500 dark:text-cream-50">
                      {job.role}
                    </h3>
                    <p className="mt-1 font-body text-base font-medium text-accent">
                      {job.company}
                    </p>
                    <p className="mt-1 hidden font-body text-sm text-ink-300 dark:text-ink-200 md:block">
                      {job.period}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-ink-100/10 bg-white p-6 dark:border-white/5 dark:bg-ink-700/30">
                    <ul className="space-y-3">
                      {job.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 font-body text-sm leading-relaxed text-ink-300 dark:text-ink-200"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
