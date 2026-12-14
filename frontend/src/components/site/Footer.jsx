import { LogoMark } from "./Logo";
import { Reveal } from "./Reveal";

const SOCIALS = ["Instagram", "Facebook", "YouTube", "Telegram"];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-surface" data-testid="site-footer">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <Reveal>
          <p className="max-w-3xl font-display text-3xl leading-tight text-slate-100 sm:text-4xl lg:text-5xl">
            Монголын дээвэрт алхсан мөр{" "}
            <em className="text-glacier-ice">бүхэн дурсгал болон үлдэнэ.</em>
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 border-t border-white/5 pt-10 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <LogoMark className="mt-1 h-10 w-10" />
            <div>
              <p className="font-accent text-sm font-semibold tracking-[0.18em] text-slate-100">
                ТАВАН БОГД
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-glacier">
                Altai Expeditions
              </p>
            </div>
          </div>

          <div className="space-y-2 font-body text-sm text-slate-400">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">Холбоо барих</p>
            <a href="tel:+97699110000" data-testid="footer-phone" className="block transition-colors hover:text-glacier-ice">
              +976 9911-0000, +976 9942-0000
            </a>
            <a href="mailto:expeditions@tavanbogd-altai.mn" data-testid="footer-email" className="block transition-colors hover:text-glacier-ice">
              expeditions@tavanbogd-altai.mn
            </a>
            <p>Монгол улс, Баян-Өлгий аймаг, Өлгий сум</p>
          </div>

          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">Дагах</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {SOCIALS.map((s) => (
                <a
                  key={s}
                  href="#top"
                  data-testid={`footer-social-${s.toLowerCase()}`}
                  className="font-body text-sm text-slate-300 transition-colors hover:text-gold-light"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/5 pt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Таван Богд Экспедиц</span>
          <span>46°58′N 89°40′E — Баян-Өлгий, Монгол</span>
        </div>
      </div>
    </footer>
  );
}
