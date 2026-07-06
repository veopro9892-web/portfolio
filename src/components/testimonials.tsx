"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// TODO: replace with real client quotes before launch — placeholders only
const QUOTES = [
  {
    quote:
      "The whole platform — booking, payments, dashboards — delivered exactly as promised. Patients actually use it.",
    name: "Hospital client",
    role: "Ayushman Maternity & Surgical Hospital",
  },
  {
    quote:
      "Clear communication, fast turnarounds, and a site that finally looks like the business we run.",
    name: "Your client here",
    role: "Replace with a real quote",
  },
  {
    quote: "One person handled everything we would have hired three people for.",
    name: "Your client here",
    role: "Replace with a real quote",
  },
];

const INTERVAL = 6000;

export function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % QUOTES.length), INTERVAL);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="px-4 py-6 md:px-6">
      <div className="mx-auto max-w-7xl rounded-3xl bg-teal p-8 text-[#f4f2ec] md:p-16">
        <div className="flex items-center justify-between gap-6">
          <div className="flex gap-1.5">
            {QUOTES.map((_, idx) => (
              <button
                key={idx}
                aria-label={`Show quote ${idx + 1}`}
                onClick={() => setI(idx)}
                className={`h-1.5 w-10 rounded-full transition-colors ${
                  idx === i ? "bg-accent" : "bg-white/25 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-white/60">
            What clients say
          </span>
        </div>

        <div className="mt-12 min-h-44 md:min-h-36">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <blockquote className="max-w-3xl text-balance font-display text-xl font-medium leading-relaxed md:text-2xl">
                “{QUOTES[i].quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="flex size-11 items-center justify-center rounded-full bg-card font-display font-bold text-foreground">
                  {QUOTES[i].name[0]}
                </span>
                <span>
                  <span className="block font-display font-medium">{QUOTES[i].name}</span>
                  <span className="block text-sm text-white/60">{QUOTES[i].role}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
