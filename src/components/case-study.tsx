"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./reveal";
import { WHATSAPP_LINK } from "@/lib/site";

const SLIDES = [
  {
    tag: "Healthcare platform",
    date: "2026",
    title: "Ayushman — public site & booking",
    desc: "Hospital marketing site with doctor catalog, live slot computation and pay-to-confirm appointment booking.",
    img: "/work/ayushman/home.png",
    alt: "Ayushman hospital public website homepage",
  },
  {
    tag: "Admin & operations",
    date: "2026",
    title: "Ayushman — admin console",
    desc: "Live revenue, appointments, dispatches, people management, audit log and a full CMS for blogs and gallery.",
    img: "/work/ayushman/dash-admin.png",
    alt: "Ayushman admin dashboard with revenue and operations",
  },
  {
    tag: "Telemedicine",
    date: "2026",
    title: "Ayushman — video consultations",
    desc: "Jitsi rooms provisioned on payment, time-windowed join tokens and in-call prescription upload.",
    img: "/work/ayushman/video-consult.png",
    alt: "Ayushman telemedicine video consultation page",
  },
  {
    tag: "Role dashboards",
    date: "2026",
    title: "Ayushman — doctor workspace",
    desc: "One of five role dashboards — schedule, consults and prescriptions for doctors; separate views for nurses, drivers, patients and admins.",
    img: "/work/ayushman/dash-doctor.png",
    alt: "Ayushman doctor dashboard",
  },
];

export function CaseStudy() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + SLIDES.length) % SLIDES.length);
  const s = SLIDES[i];

  return (
    <section id="case-studies" className="bg-background-2 px-4 py-24 md:px-6">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-5xl font-medium tracking-tight md:text-6xl">
                Case study
              </h2>
              <p className="mt-3 text-muted">
                One project, four jobs done — looks good, performs better.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-sm text-muted">
                0{i + 1} <span className="opacity-50">/ 0{SLIDES.length}</span>
              </span>
              <button
                onClick={() => go(-1)}
                aria-label="Previous slide"
                className="glass-btn flex size-11 items-center justify-center rounded-full text-foreground"
              >
                ←
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next slide"
                className="glass-btn glass-btn-accent flex size-11 items-center justify-center rounded-full text-foreground"
              >
                →
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 overflow-hidden rounded-3xl bg-card shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="grid gap-8 p-6 md:grid-cols-2 md:p-10"
            >
              {/* soft gradient frame, ezefaz-style — blue */}
              <div className="flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-200 via-indigo-100 to-blue-300 p-8 md:p-12">
                <Image
                  src={s.img}
                  alt={s.alt}
                  width={2880}
                  height={1800}
                  className="w-full rounded-xl shadow-[0_30px_80px_-20px_rgba(30,64,175,0.45)] transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-between gap-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-foreground/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-muted">
                      <span className="size-2 rounded-full bg-accent" /> {s.tag}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-widest text-muted">
                      {s.date}
                    </span>
                  </div>
                  <h3 className="mt-8 text-balance font-display text-3xl font-medium tracking-tight md:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-md leading-relaxed text-muted">{s.desc}</p>
                </div>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 self-start font-mono text-xs uppercase tracking-widest"
                >
                  Want one like this?
                  <span className="glass-btn glass-btn-accent flex size-10 items-center justify-center rounded-xl">
                    ↗
                  </span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
