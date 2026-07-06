const ROW_A = ["Next.js", "React", "TypeScript", "Tailwind", "PostgreSQL", "Prisma"];
const ROW_B = ["UX/UI", "SEO", "E-commerce", "Dashboards", "Payments", "Animations"];

function Row({ words, reverse = false }: { words: string[]; reverse?: boolean }) {
  const row = [...words, ...words];
  return (
    <div className="marquee-mask overflow-hidden">
      <div className={`flex w-max items-center gap-10 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {row.map((w, idx) => (
          <span
            key={idx}
            className="flex items-center gap-10 whitespace-nowrap font-display text-6xl font-medium uppercase tracking-tight md:text-8xl"
          >
            {w}
            <span className="size-3 rounded-full bg-accent md:size-4" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  return (
    <section className="overflow-hidden px-4 py-20 md:px-6">
      <div className="mx-auto mb-12 max-w-7xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-card px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-muted">
          <span className="size-2 rounded-full bg-accent" /> Toolbox
        </span>
      </div>
      <div className="space-y-6">
        <Row words={ROW_A} />
        <Row words={ROW_B} reverse />
      </div>
    </section>
  );
}
