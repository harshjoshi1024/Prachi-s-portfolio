import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle } from "lucide-react";
import { profile } from "../data/content";
import { Reveal, SectionHeading } from "./ui";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Contact"
          title="Let's create something beautiful"
          description="Have a project in mind? I'd love to hear from you."
        />

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-2">
            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: profile.email,
                  href: `mailto:${profile.email}`,
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: profile.phone,
                  href: `tel:${profile.phone}`,
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: profile.location,
                  href: "#",
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="group flex items-center gap-4 rounded-xl border border-ink-100/10 p-4 transition-all hover:border-accent/30 hover:bg-cream-100/50 dark:border-white/5 dark:hover:bg-ink-700/30"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 transition-colors group-hover:bg-accent/20">
                    <Icon size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-body text-xs font-medium uppercase tracking-wider text-ink-300 dark:text-ink-200">
                      {label}
                    </p>
                    <p className="font-body text-sm font-medium text-ink-500 dark:text-cream-50">
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={2} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-ink-100/10 bg-white p-8 dark:border-white/5 dark:bg-ink-800/50 md:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block font-body text-xs font-medium uppercase tracking-wider text-ink-300 dark:text-ink-200">
                    Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-ink-100/20 bg-cream-50 px-4 py-3 font-body text-sm text-ink-500 outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20 dark:border-white/10 dark:bg-ink-700 dark:text-cream-50"
                  />
                </div>
                <div>
                  <label className="mb-2 block font-body text-xs font-medium uppercase tracking-wider text-ink-300 dark:text-ink-200">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="your@email.com"
                    className="w-full rounded-xl border border-ink-100/20 bg-cream-50 px-4 py-3 font-body text-sm text-ink-500 outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20 dark:border-white/10 dark:bg-ink-700 dark:text-cream-50"
                  />
                </div>
              </div>
              <div className="mt-6">
                <label className="mb-2 block font-body text-xs font-medium uppercase tracking-wider text-ink-300 dark:text-ink-200">
                  Subject
                </label>
                <input
                  required
                  type="text"
                  placeholder="Project inquiry"
                  className="w-full rounded-xl border border-ink-100/20 bg-cream-50 px-4 py-3 font-body text-sm text-ink-500 outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20 dark:border-white/10 dark:bg-ink-700 dark:text-cream-50"
                />
              </div>
              <div className="mt-6">
                <label className="mb-2 block font-body text-xs font-medium uppercase tracking-wider text-ink-300 dark:text-ink-200">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full resize-none rounded-xl border border-ink-100/20 bg-cream-50 px-4 py-3 font-body text-sm text-ink-500 outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20 dark:border-white/10 dark:bg-ink-700 dark:text-cream-50"
                />
              </div>

              <button
                type="submit"
                className="group relative mt-8 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-ink-500 py-4 font-body text-sm font-semibold text-cream-50 transition-all hover:bg-accent hover:text-ink-900 dark:bg-cream-50 dark:text-ink-800 dark:hover:bg-accent sm:w-auto sm:px-10"
              >
                {submitted ? (
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle size={18} />
                    Message Sent!
                  </motion.span>
                ) : (
                  <>
                    Send Message
                    <Send
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
