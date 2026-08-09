import { profile } from "../data/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-100/10 px-6 py-10 dark:border-white/5 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-display text-lg font-bold text-ink-500 dark:text-cream-50">
          Purva<span className="text-accent">.</span>
        </p>
        <p className="font-body text-sm text-ink-300 dark:text-ink-200">
          &copy; {year} {profile.name}. All rights reserved.
        </p>
        <p className="font-body text-xs text-ink-300 dark:text-ink-200">
          Designed with passion in {profile.location.split(",")[0]}
        </p>
      </div>
    </footer>
  );
}
