import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PEAKS, IMAGES } from "@/data/content";
import { Reveal, EASE } from "./Reveal";

const MIN = 3900;
const MAX = 4400;

export default function ElevationStory() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32" data-testid="about-section">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-glacier">01 — Бидний тухай</p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-slate-100 sm:text-4xl lg:text-5xl">
                Тэнгэрийн таван сүмбэр, нэг дурсгалт зам
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
                Алтай Таван Богд — Баян-Өлгий аймагт, Монгол, Орос, Хятадын гурван улсын зааг дээр
                сүндэрлэх таван мөнх цаст оргил. Тусгай хамгаалалттай газар нь 6,362 км² нутгийг
                эзэлдэг бөгөөд мөсөн гол, тунгалаг нуур, эртний хадны зургуудыг агуулдаг.
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
                Бид мэргэжлийн уулын хөтөч, орон нутгийн Казак гарын авлага болон олон улсын
                стандартын тоног төхөөрөмжтэйгөөр аюулгүй, амьдралдаа мартагдах аяллуудыг
                зохион байгуулдаг.
              </p>
              <a
                href="#packages"
                data-testid="about-explore-link"
                className="group mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-gold-light transition-colors hover:text-glacier-ice"
              >
                Аяллуудыг үзэх
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <div className="mb-8 flex items-baseline justify-between">
              <h3 className="font-display text-xl text-slate-200 sm:text-2xl">Таван оргилын өндөрлөг</h3>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500">Метр · д.т.д</p>
            </div>
          </Reveal>
          <div className="space-y-7" data-testid="peaks-list">
            {PEAKS.map((p, i) => {
              const pct = ((p.elevation - MIN) / (MAX - MIN)) * 100;
              return (
                <Reveal key={p.name} delay={i * 0.07}>
                  <div className="group" data-testid={`peak-row-${i}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <p className="font-display text-xl text-slate-100 sm:text-2xl">
                          {p.name}
                          <span className="ml-3 align-middle font-mono text-[9px] uppercase tracking-[0.2em] text-gold-light/80">{p.tag}</span>
                        </p>
                        <p className="mt-1 font-body text-xs text-slate-500 sm:text-sm">{p.note}</p>
                      </div>
                      <p className="font-accent text-base font-medium text-glacier-ice sm:text-lg">{p.elevLabel}</p>
                    </div>
                    <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${Math.max(pct, 8)}%` }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: EASE }}
                        className="h-full rounded-full bg-gradient-to-r from-glacier/40 via-glacier to-glacier-ice"
                      />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.15} className="mt-12">
            <div className="relative overflow-hidden rounded-3xl border border-white/10">
              <img
                src={IMAGES.dawnMist}
                alt="Үүлсийн дээгүүр Таван Богд"
                className="h-64 w-full object-cover transition-transform duration-[1400ms] hover:scale-105 sm:h-80"
                data-testid="about-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-abyss/70 to-transparent" />
              <p className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-300">
                Үүлсийн дээгүүрх мөнх цаст ертөнц
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
