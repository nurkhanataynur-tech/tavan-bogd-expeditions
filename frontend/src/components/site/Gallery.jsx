import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { GALLERY } from "@/data/content";
import { Reveal } from "./Reveal";

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-6 py-24 sm:py-32" data-testid="gallery-section">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-glacier">05 — Зургийн цомог</p>
          <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold leading-tight tracking-tight text-slate-100 sm:text-4xl lg:text-5xl">
            Дүрсэлсэн нутаг
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            Мөнх цаст сүмбэр, цэнхэр мөсөн гол, бүргэдийн сүүдэр — Алтайн аяллын
            нэг л агшин бүр нь дурсгал болно.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-14">
        <div className="grid auto-rows-[170px] grid-cols-2 gap-3 sm:auto-rows-[210px] md:grid-cols-4 md:gap-4" data-testid="gallery-grid">
          {GALLERY.map((g, i) => (
            <button
              key={i}
              onClick={() => setSelected(g)}
              data-testid={`gallery-item-${i}`}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 ${g.span}`}
            >
              <img
                src={g.src}
                alt={g.caption}
                className="h-full w-full object-cover transition-all duration-[1200ms] group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-abyss/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <p className="text-left font-body text-xs text-slate-200 sm:text-sm">{g.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </Reveal>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-abyss/90 p-6 backdrop-blur-xl"
            onClick={() => setSelected(null)}
            data-testid="gallery-modal"
          >
            <motion.figure
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selected.src} alt={selected.caption} className="max-h-[78vh] w-auto rounded-2xl border border-white/10 object-contain" />
              <figcaption className="mt-4 text-center font-body text-sm text-slate-300">{selected.caption}</figcaption>
              <button
                onClick={() => setSelected(null)}
                data-testid="gallery-close"
                aria-label="Хаах"
                className="absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-abyss/80 text-slate-200 backdrop-blur-md transition-colors hover:bg-gold hover:text-abyss"
              >
                <X size={17} />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
