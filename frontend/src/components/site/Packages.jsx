import { Clock, Gauge, ArrowRight } from "lucide-react";
import { PACKAGES } from "@/data/content";
import { Reveal } from "./Reveal";

function selectPackage(label) {
  window.dispatchEvent(new CustomEvent("tb:select-package", { detail: label }));
  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
}

export default function Packages() {
  return (
    <section id="packages" className="relative bg-surface/40 py-24 sm:py-32" data-testid="packages-section">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-glacier">02 — Аяллын багцууд</p>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold leading-tight tracking-tight text-slate-100 sm:text-4xl lg:text-5xl">
              Таньд зориулсан гурван зам
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
              Хамгийн хүнд техникийн авиралтаас эхлээд гэр бүлийн соёлын аялал хүртэл —
              хүсэл эрмэлзэл, бэлтгэлд тохирсон хөтөлбөрийг сонгоорой.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 0.1} className="h-full">
              <article
                data-testid={`package-card-${pkg.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-card transition-all duration-500 hover:-translate-y-2 hover:border-glacier/40"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-gold/40 bg-abyss/70 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-gold-light backdrop-blur-md">
                    {pkg.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-glacier-ice">{pkg.category}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-slate-100">{pkg.title}</h3>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-body text-xs text-slate-400">
                    <span className="inline-flex items-center gap-2">
                      <Clock size={13} className="text-gold" /> {pkg.duration}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Gauge size={13} className="text-gold" /> {pkg.difficulty}
                    </span>
                  </div>

                  <ul className="mt-5 flex-1 space-y-2.5">
                    {pkg.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                        <svg width="9" height="9" viewBox="0 0 10 10" className="mt-1.5 shrink-0 text-glacier">
                          <path d="M5 0 L10 5 L5 10 L0 5 Z" fill="currentColor" />
                        </svg>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-white/8 pt-5">
                    <div className="flex items-baseline justify-between">
                      <p className="font-mono text-[9px] uppercase tracking-[0.25em] text-slate-500">Хүн тус бүрд</p>
                      <p className="font-accent text-xl font-semibold text-gold-light" data-testid={`package-price-${pkg.id}`}>
                        {pkg.price}
                      </p>
                    </div>
                    <button
                      onClick={() => selectPackage(`${pkg.title} (${pkg.duration})`)}
                      data-testid={`package-book-${pkg.id}`}
                      className="group/btn mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-glacier/40 bg-glacier/10 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-glacier-ice transition-all duration-300 hover:bg-glacier hover:text-abyss"
                    >
                      Энэ аяллыг захиалах
                      <ArrowRight size={14} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
