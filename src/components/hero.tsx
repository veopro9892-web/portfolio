"use client";

import { motion } from "framer-motion";
import { WHATSAPP_LINK } from "@/lib/site";

const VIDEO_BG =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_171521_25968ba2-b594-4b32-aab7-f6b69398a6fa.mp4";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.25 } },
};
const line = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] as const } },
};

function Masked({ children }: { children: React.ReactNode }) {
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span variants={line} className="block">
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden px-6 pb-10 pt-32 text-[#f4f2ec] md:px-12">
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
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70"
      />

      <div className="relative" />
      <motion.h1
        variants={container}
        initial="hidden"
        animate="show"
        className="relative max-w-6xl font-display text-[clamp(2.8rem,7.5vw,6.5rem)] font-medium leading-[1.04] tracking-tight"
      >
        <Masked>Built by hand.</Masked>
        <Masked>
          Made to <span className="text-accent">grow.</span>
        </Masked>
      </motion.h1>

      <div className="relative flex flex-wrap items-end justify-between gap-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="max-w-md text-lg leading-relaxed text-[#f4f2ec]/90"
        >
          Every Elevate Studios site is custom-coded around one goal — turning
          your visitors into paying clients. No templates, no page-builders.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8 }}
          className="flex items-center gap-2"
        >
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-btn rounded-full px-7 py-4 font-mono text-xs uppercase tracking-widest text-white"
          >
            Any project in mind?
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="glass-btn flex size-12 items-center justify-center rounded-full text-white"
          >
            →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
