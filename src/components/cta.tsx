"use client";

import { Reveal } from "./reveal";
import { WHATSAPP_LINK } from "@/lib/site";

const NAVIGATE = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#case-studies", label: "Case studies" },
  { href: "#work", label: "Work" },
];

// TODO: real profile URLs
const CONNECT = [
  { href: WHATSAPP_LINK, label: "WhatsApp" },
  { href: "#", label: "Instagram" },
  { href: "#", label: "LinkedIn" },
  { href: "#", label: "GitHub" },
];

const FOOTER_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260411_104032_69319010-2458-492b-b04d-b40a5dfa4482.mp4";

export function CTA() {
  return (
    <footer className="relative mt-6 overflow-hidden px-6 pb-6 pt-24 text-[#f4f2ec] md:px-12">
      {/* video backdrop */}
      <video
        src={FOOTER_VIDEO}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* legibility scrim */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/75"
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-16 md:grid-cols-[1fr_auto]">
          <Reveal>
            <p className="max-w-lg text-balance font-display text-3xl font-medium leading-snug tracking-tight md:text-4xl">
              Design. Build. Launch. A website that works as hard as you do.
            </p>
            <div className="mt-8 flex items-center gap-2">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-btn rounded-full px-7 py-4 font-mono text-xs uppercase tracking-widest text-white"
              >
                Let&apos;s chat
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="glass-btn flex size-12 items-center justify-center rounded-full text-white"
              >
                ↗
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex gap-16">
              <nav aria-label="Footer navigation">
                <h3 className="font-mono text-xs uppercase tracking-widest text-white/50">
                  Navigate
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {NAVIGATE.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="transition-colors hover:text-accent">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav aria-label="Social links">
                <h3 className="font-mono text-xs uppercase tracking-widest text-white/50">
                  Connect
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {CONNECT.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-accent"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </Reveal>
        </div>

        {/* giant wordmark */}
        <div aria-hidden className="mt-20 select-none overflow-hidden">
          <p className="text-center font-display text-[clamp(4rem,14.5vw,13.5rem)] font-bold leading-[0.85] tracking-tight text-[#f4f2ec]">
            ELEVATE
          </p>
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-6">
          <p className="font-mono text-xs uppercase tracking-widest text-white/60">
            © {new Date().getFullYear()} Elevate Studios. All rights reserved.
          </p>
          <a
            href="#"
            aria-label="Back to top"
            className="glass-btn flex size-11 items-center justify-center rounded-full text-white"
          >
            ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
