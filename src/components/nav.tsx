"use client";

import { motion } from "framer-motion";
import { WHATSAPP_LINK } from "@/lib/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#case-studies", label: "Case studies" },
  { href: "#work", label: "Work" },
];

export function Nav() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="fixed inset-x-0 top-0 z-50 flex items-start justify-between p-4 md:p-6"
    >
      <a
        href="#"
        className="glass-btn rounded-full px-5 py-3 font-display text-lg font-bold tracking-tight text-foreground"
      >
        Vinayak
      </a>

      <nav className="glass-btn flex items-center gap-1 rounded-full p-1.5">
        <div className="hidden items-center md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 font-mono text-xs uppercase tracking-widest text-foreground/80 transition-colors hover:bg-white/25 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-btn glass-btn-dark rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-white"
        >
          Contact
        </a>
      </nav>
    </motion.header>
  );
}
