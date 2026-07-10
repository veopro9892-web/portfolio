"use client";

import { Reveal } from "./reveal";
import { Palette, Code2, Megaphone, Sprout } from "lucide-react";

const SERVICES = [
  {
    n: "01.",
    title: "Design",
    desc: "Visual direction, page layouts and interfaces built around one job: converting your visitors.",
    tags: ["UX/UI", "Branding", "Prototypes"],
    Icon: Palette,
    style: "bg-accent text-foreground",
    glow: "rgba(23,25,27,0.10)",
    hover: "group-hover:shadow-[0_30px_80px_-20px_rgba(205,244,99,0.55)]",
    ring: "border-black/10",
  },
  {
    n: "02.",
    title: "Development",
    desc: "Hand-coded, fast, SEO-ready builds — from marketing sites to platforms with auth, payments and dashboards.",
    tags: ["Next.js", "TypeScript", "APIs"],
    Icon: Code2,
    style: "bg-foreground text-card",
    glow: "rgba(205,244,99,0.14)",
    hover: "group-hover:shadow-[0_30px_80px_-20px_rgba(23,25,27,0.7)]",
    ring: "border-white/10",
  },
  {
    n: "03.",
    title: "Digital marketing",
    desc: "SEO, social content, ads and email that pull traffic to the site and turn it into leads.",
    tags: ["SEO", "Social", "Ads"],
    Icon: Megaphone,
    style: "bg-teal text-card",
    glow: "rgba(205,244,99,0.14)",
    hover: "group-hover:shadow-[0_30px_80px_-20px_rgba(64,81,78,0.55)]",
    ring: "border-white/10",
  },
  {
    n: "04.",
    title: "Care & growth",
    desc: "Hosting, analytics, content updates and new features after launch, so the site keeps earning.",
    tags: ["Hosting", "Analytics", "Support"],
    Icon: Sprout,
    style: "bg-card text-foreground",
    glow: "rgba(64,81,78,0.10)",
    hover: "group-hover:shadow-[0_30px_80px_-20px_rgba(64,81,78,0.45)]",
    ring: "border-black/10",
  },
];

export function Services() {
  return (
    <section id="services" className="px-4 py-6 md:px-6">
      <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, idx) => (
          <Reveal key={s.n} delay={idx * 0.1}>
            <div
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}
              className={`group relative flex h-full min-h-96 flex-col justify-between overflow-hidden rounded-3xl p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 ${s.hover} ${s.style}`}
            >
              {/* cursor spotlight */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(340px circle at var(--mx,50%) var(--my,50%), ${s.glow}, transparent 60%)`,
                }}
              />
              {/* big ghost number watermark */}
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-8 -right-4 font-display text-[9rem] font-bold leading-none opacity-[0.07]"
              >
                {s.n.replace(".", "")}
              </span>

              <div className="relative flex items-start justify-between">
                <span
                  className={`flex size-12 items-center justify-center rounded-2xl border backdrop-blur-sm transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${s.ring}`}
                >
                  <s.Icon className="size-6" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-sm">{s.n}</span>
              </div>

              <div className="relative">
                <h3 className="font-display text-3xl font-medium tracking-tight md:text-4xl">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-70">{s.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full border px-3 py-1 font-mono text-xs ${s.ring}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
