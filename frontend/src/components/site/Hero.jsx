import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Mountain } from "lucide-react";
import { IMAGES, HERO_STATS } from "@/data/content";
import { MaskLines, EASE } from "./Reveal";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative flex min-h-screen flex-col justify-end overflow-hidden" data-testid="hero-section">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="Мөнх цаст Таван Богд нуруу"
          className="h-full w-full object-cover"
          data-testid="hero-background-image"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-abyss/70 via-abyss/20 to-abyss" />
      <div className="absolute inset-0 bg-gradient-to-r from-abyss/60 via-transparent to-transparent" />

      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-10 pt-24 sm:pb-20 sm:pt-32">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          className="mb-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.35em] text-glacier-ice sm:text-xs"
        >
          <Mountain size={14} className="text-gold" />
          Монголын дээвэр · Таван Богд нуруу · Баян-Өлгий
        </motion.p>

        <h1 className="font-display text-[2.6rem] font-semibold leading-[1.06] tracking-tight text-slate-50 sm:text-6xl lg:text-7xl xl:text-8xl">
          <MaskLines
            lines={["Хөх тэнгэрийн мөсөн сүр,", "Монголын дээвэрт мөрөө гарга."]}
            delay={0.35}
            mode="load"
          />
        </h1>

        <div className="mt-6 flex flex-col gap-6 sm:mt-8 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
            className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
            data-testid="hero-description"
          >
            Монгол орны хамгийн өндөр цэг Хүйтэн оргил (4,374 м), 14 км үргэлжлэх Потанины
            мөсөн гол болон эртний Казак бүргэдчдийн өлгий нутаг руу хийх дээд зэрэглэлийн экспедицүүд.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease: EASE }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#packages"
              data-testid="hero-cta-packages"
              className="group inline-flex items-center gap-3 rounded-full bg-glacier px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-abyss transition-all duration-300 hover:bg-glacier-ice"
            >
              Аяллын хөтөлбөр харах
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#booking"
              data-testid="hero-cta-booking"
              className="inline-flex items-center rounded-full border border-white/25 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-100 backdrop-blur-sm transition-all duration-300 hover:border-gold hover:text-gold-light"
            >
              Бүртгүүлэх
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.25, ease: EASE }}
          className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl sm:mt-12 lg:grid-cols-4"
          data-testid="hero-stats-dock"
        >
          {HERO_STATS.map((s, i) => (
            <div key={i} className="bg-abyss/40 px-4 py-3.5 sm:px-5 sm:py-4" data-testid={`hero-stat-${i}`}>
              <p className="font-accent text-base font-semibold text-gold-light sm:text-xl">{s.value}</p>
              <p className="mt-1 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-slate-400">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
