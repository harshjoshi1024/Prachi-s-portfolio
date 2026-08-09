import { Calendar, GraduationCap } from "lucide-react";
import { education } from "../data/content";
import { Reveal, SectionHeading } from "./ui";

export function Education() {
  return (
    <section className="bg-cream-100/60 px-6 py-28 dark:bg-ink-700/20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading label="Education" title="Academic background" />

        <Reveal>
          <div className="mx-auto max-w-2xl rounded-2xl border border-ink-100/10 bg-white p-8 dark:border-white/5 dark:bg-ink-800/50 md:p-10">
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent/10">
                <GraduationCap size={28} className="text-accent" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-ink-500 dark:text-cream-50">
                  {education.degree}
                </h3>
                <p className="mt-1 font-body text-sm font-medium text-accent">
                  {education.status}
                </p>
                <p className="mt-3 font-body text-base text-ink-300 dark:text-ink-200">
                  {education.institution}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink-100/10 px-4 py-1.5 dark:border-white/10">
                  <Calendar size={14} className="text-accent" />
                  <span className="font-body text-xs font-medium text-ink-300 dark:text-ink-200">
                    {education.graduation}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
