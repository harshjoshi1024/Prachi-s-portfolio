import { Sparkles } from "lucide-react";
import { profile, skills } from "../data/content";
import { Reveal, SectionHeading } from "./ui";

export function About() {
  return (
    <section id="about" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="About Me"
          title="Designing with purpose & precision"
          description="A passionate creative who transforms ideas into compelling visual narratives."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="font-body text-lg leading-relaxed text-ink-300 dark:text-ink-200">
              {profile.summary}
            </p>
            <div className="mt-8 rounded-2xl border border-ink-100/10 bg-cream-100/50 p-6 dark:border-white/5 dark:bg-ink-700/50">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles size={18} className="text-accent" />
                <span className="font-display text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-cream-50">
                  Tools & Approach
                </span>
              </div>
              <p className="font-body text-base leading-relaxed text-ink-300 dark:text-ink-200">
                {profile.approach}
              </p>
            </div>
          </Reveal>

          <Reveal delay={2}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
              {skills.map((skill, i) => (
                <div
                  key={skill}
                  className="group relative overflow-hidden rounded-xl border border-ink-100/10 bg-white p-4 transition-all duration-300 hover:border-accent/30 hover:shadow-lg dark:border-white/5 dark:bg-ink-700/30 dark:hover:border-accent/30"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/0 to-accent/0 transition-all group-hover:from-accent/5 group-hover:to-transparent" />
                  <span className="relative font-body text-sm font-medium text-ink-400 dark:text-ink-100">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
