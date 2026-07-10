"use client";

import Image from "next/image";
import { Reveal } from "./reveal";
import { WHATSAPP_LINK } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="px-4 py-6 md:px-6">
      <div className="mx-auto max-w-7xl rounded-3xl bg-card p-6 shadow-sm md:p-12">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-foreground/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-muted">
            <span className="size-2 rounded-full bg-accent" /> About me
          </span>
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-[360px_1fr] md:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-2xl bg-background-2">
              <Image
                src="/vinayak.jpg"
                alt="Vinayak — founder of Elevate Studios"
                width={417}
                height={1254}
                className="aspect-[3/4] w-full object-cover object-[center_28%]"
                priority={false}
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="text-balance font-display text-3xl font-medium leading-snug tracking-tight md:text-4xl">
              Design, code and launch —{" "}
              <span className="text-muted">one person, full accountability.</span>
            </h2>
            <div className="mt-6 max-w-xl space-y-4 leading-relaxed text-muted">
              <p>
                I&apos;m Vinayak, founder of Elevate Studios. I build websites
                and web platforms end-to-end: the strategy, the visual design,
                every line of code, the hosting and the launch.
              </p>
              <p>
                No agencies, no hand-offs, no telephone game. You talk to the
                person actually building your product — from a one-page site to
                a full platform with payments, dashboards and video calls.
              </p>
              <p>
                Beyond the build, I run the digital marketing too — SEO, social
                content, ads and email — so the site doesn&apos;t just look good,
                it pulls in traffic and turns visitors into clients.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn glass-btn-dark rounded-full px-7 py-3.5 font-mono text-xs uppercase tracking-widest text-white"
              >
                More about me
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="glass-btn glass-btn-accent flex size-11 items-center justify-center rounded-full text-foreground"
              >
                →
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
