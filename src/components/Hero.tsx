import { motion } from "framer-motion";
import { ArrowDown, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/content";
import { fadeUp } from "./ui";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24 lg:px-8">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-48 -left-48 h-[600px] w-[600px] rounded-full bg-accent/5 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16">
        <div>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-100/20 px-4 py-1.5 dark:border-white/10"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            <span className="font-body text-xs font-medium uppercase tracking-widest text-ink-300 dark:text-ink-200">
              Available for Projects
            </span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
            className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-ink-500 dark:text-cream-50 sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {profile.name.split(" ")[0]}
            <br />
            <span className="bg-gradient-to-r from-accent via-accent-light to-accent bg-clip-text text-transparent">
              {profile.name.split(" ")[1]}
            </span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={2}
            className="mt-4 font-display text-xl font-medium uppercase tracking-[0.3em] text-ink-300 dark:text-ink-200 sm:text-2xl"
          >
            {profile.title}
          </motion.p>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={3}
            className="mt-8 max-w-xl font-body text-lg leading-relaxed text-ink-300 dark:text-ink-200"
          >
            {profile.tagline}. Specializing in book covers, branding, and
            publication visuals that captivate and communicate.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={4}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2 rounded-full bg-ink-500 px-7 py-3.5 font-body text-sm font-semibold text-cream-50 transition-all hover:bg-accent hover:text-ink-900 dark:bg-cream-50 dark:text-ink-800 dark:hover:bg-accent"
            >
              View My Work
              <ArrowDown
                size={16}
                className="transition-transform group-hover:translate-y-0.5"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-ink-200/30 px-7 py-3.5 font-body text-sm font-semibold text-ink-400 transition-all hover:border-accent hover:text-accent dark:border-white/15 dark:text-ink-200"
            >
              Contact Me
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-ink-100/10 bg-gradient-to-br from-ink-600 via-ink-700 to-ink-800 shadow-2xl dark:border-white/5">
            <div className="absolute inset-0 flex flex-col items-center justify-center p-10">
              <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full border-2 border-accent/40 bg-accent/10">
                <span className="font-display text-5xl font-bold text-accent">P</span>
              </div>
              <p className="text-center font-display text-2xl font-bold uppercase tracking-[0.2em] text-cream-50">
                Graphic
                <br />
                Designer
              </p>
              <div className="mt-8 h-px w-16 bg-accent/50" />
              <p className="mt-6 text-center font-body text-sm text-ink-200">
                Book Covers · Branding · Social Media
              </p>
            </div>
            <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full border border-accent/20" />
            <div className="absolute -left-4 -top-4 h-20 w-20 rounded-full border border-accent/10" />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-ink-300 transition-colors hover:text-accent dark:text-ink-200"
        >
          <span className="font-body text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowDown size={18} />
          </motion.div>
        </a>
      </motion.div>

      <div className="absolute bottom-8 right-6 hidden flex-col gap-3 lg:flex">
        {[
          { icon: Mail, href: `mailto:${profile.email}`, label: profile.email },
          { icon: Phone, href: `tel:${profile.phone}`, label: profile.phone },
          { icon: MapPin, href: "#", label: profile.location },
        ].map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            className="group flex items-center gap-3 font-body text-xs text-ink-300 transition-colors hover:text-accent dark:text-ink-200"
          >
            <Icon size={14} className="text-accent" />
            <span className="opacity-0 transition-opacity group-hover:opacity-100">
              {label}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
