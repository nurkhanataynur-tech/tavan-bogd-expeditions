import { HIGHLIGHTS } from "@/data/content";
import { Reveal } from "./Reveal";

export default function Highlights() {
  return (
    <section id="highlights" className="mx-auto max-w-7xl px-6 py-24 sm:py-32" data-testid="highlights-section">
      <Reveal>
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-glacier">03 — Онцлох зүйлс</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-slate-100 sm:text-4xl lg:text-5xl">
          Алтайн гайхамшиг
        </h2>
      </Reveal>

      <div className="mt-16 space-y-20 sm:space-y-28">
        {HIGHLIGHTS.map((h, i) => (
          <div
            key={h.title}
            className={`grid items-center gap-10 lg:grid-cols-12 ${i % 2 === 1 ? "" : ""}`}
            data-testid={`highlight-${i}`}
          >
            <Reveal className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <div className="group relative overflow-hidden rounded-3xl border border-white/10">
                <img
                  src={h.image}
                  alt={h.title}
                  className="h-[300px] w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105 sm:h-[420px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-abyss/50 to-transparent opacity-60" />
                <span className="absolute bottom-4 left-5 rounded-full border border-white/15 bg-abyss/60 px-4 py-1.5 font-mono text-[9px] uppercase tracking-[0.22em] text-glacier-ice backdrop-blur-md">
                  {h.tag}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.12} className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              <p className="font-accent text-5xl text-outline leading-none sm:text-6xl">0{i + 1}</p>
              <h3 className="mt-5 font-display text-2xl font-semibold leading-snug text-slate-100 sm:text-3xl lg:text-4xl">
                {h.title}
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-slate-400 sm:text-base">{h.desc}</p>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
