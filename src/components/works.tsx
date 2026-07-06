"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Reveal } from "./reveal";

const VIDEO_BG =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260302_085844_21a8f4b3-dea5-4ede-be16-d53f6973bb14.mp4";

const PROJECTS = [
  {
    year: "2026",
    title: "Ayushman Hospital",
    desc: "Full healthcare platform — appointments, telemedicine, home care, ambulance dispatch, five role dashboards.",
    tags: ["Platform", "Next.js", "PostgreSQL", "Razorpay"],
    img: "/work/ayushman/home.png",
  },
  {
    year: "2026",
    title: "Elevate Studios",
    desc: "This site — designed, built and launched in-house, like every client project.",
    tags: ["Website", "Next.js", "Framer Motion"],
    img: "/work/elevate.png",
  },
];

export function Works() {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });

  return (
    <section id="work" className="px-4 py-6 md:px-6">
      <div
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          x.set(e.clientX - r.left);
          y.set(e.clientY - r.top);
        }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl px-6 py-16 text-[#f4f2ec] md:px-12 md:py-20"
      >
        {/* video backdrop */}
        <video
          src={VIDEO_BG}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* legibility scrim */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/70"
        />

        {/* cursor-following project preview */}
        <AnimatePresence>
          {active !== null && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
              className="pointer-events-none absolute left-0 top-0 z-20 hidden w-[440px] md:block"
            >
              {/* blue glow halo behind the frame */}
              <div
                aria-hidden
                className="absolute -inset-10 rounded-[2rem] bg-[radial-gradient(closest-side,rgba(59,130,246,0.55),rgba(37,99,235,0.25),transparent)] blur-2xl"
              />
              <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/5 shadow-[0_40px_120px_-20px_rgba(37,99,235,0.6)] backdrop-blur-md">
                <Image
                  src={PROJECTS[active].img}
                  alt={PROJECTS[active].title}
                  width={1440}
                  height={900}
                  className="w-full"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative">
          <Reveal>
            <span className="glass-btn inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-white">
              <span className="size-2 rounded-full bg-accent" /> Selected work
            </span>
            <h2 className="mt-6 font-serif text-5xl italic md:text-6xl">Projects</h2>
          </Reveal>

          <div className="mt-14">
            {PROJECTS.map((p, idx) => (
              <Reveal key={p.title} delay={idx * 0.08}>
                <article
                  onMouseEnter={() => setActive(idx)}
                  onMouseLeave={() => setActive(null)}
                  className="group grid cursor-pointer gap-4 border-t border-white/20 py-10 transition-all duration-500 md:grid-cols-[80px_1fr_auto] md:gap-10"
                >
                  <span className="pt-2 font-mono text-sm text-accent">{p.year}</span>
                  <div>
                    <h3 className="font-display text-4xl font-medium tracking-tight transition-all duration-500 group-hover:translate-x-3 md:text-5xl">
                      {p.title}
                    </h3>
                    <p className="mt-3 max-w-xl font-mono text-sm leading-relaxed text-white/75 transition-opacity duration-500 group-hover:opacity-60">
                      {p.desc}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-start gap-2 md:justify-end">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="glass-btn rounded-full px-3 py-1 font-mono text-xs text-white/90"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
            <div className="border-t border-white/20" />
          </div>
        </div>
      </div>
    </section>
  );
}
