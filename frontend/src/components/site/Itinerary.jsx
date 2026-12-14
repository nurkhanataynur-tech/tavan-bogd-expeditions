import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ITINERARIES } from "@/data/content";
import { Reveal, EASE } from "./Reveal";

export default function Itinerary() {
  const [active, setActive] = useState(0);
  const current = ITINERARIES[active];

  return (
    <section id="itinerary" className="relative bg-surface/40 py-24 sm:py-32" data-testid="itinerary-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-glacier">04 — Хөтөлбөр</p>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold leading-tight tracking-tight text-slate-100 sm:text-4xl lg:text-5xl">
              Өдрөөр өдөр төлөвлөгөө
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2" data-testid="itinerary-tabs">
              {ITINERARIES.map((it, i) => (
                <button
                  key={it.id}
                  onClick={() => setActive(i)}
                  data-testid={`itinerary-tab-${it.id}`}
                  className={`rounded-full border px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-all duration-300 ${
                    active === i
                      ? "border-glacier bg-glacier text-abyss"
                      : "border-white/15 text-slate-400 hover:border-glacier/50 hover:text-glacier-ice"
                  }`}
                >
                  {it.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="grid gap-0 md:grid-cols-2 lg:gap-x-16"
              data-testid={`itinerary-panel-${current.id}`}
            >
              {current.days.map((d, i) => (
                <div key={i} className="relative border-l border-white/10 py-5 pl-8" data-testid={`itinerary-day-${i}`}>
                  <span className="absolute -left-[5px] top-7 h-2.5 w-2.5 rounded-full border-2 border-abyss bg-gold" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-glacier-ice">{d.day}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-slate-100 sm:text-2xl">{d.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">{d.detail}</p>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
