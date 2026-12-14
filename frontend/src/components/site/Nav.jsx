import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const LINKS = [
  { title: "Бидний тухай", href: "#about", id: "nav-link-about" },
  { title: "Аяллын багцууд", href: "#packages", id: "nav-link-packages" },
  { title: "Онцлох зүйлс", href: "#highlights", id: "nav-link-highlights" },
  { title: "Хөтөлбөр", href: "#itinerary", id: "nav-link-itinerary" },
  { title: "Зургийн цомог", href: "#gallery", id: "nav-link-gallery" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-5 py-3 transition-all duration-500 ${
          scrolled
            ? "border-white/10 bg-[#070B0E]/85 shadow-2xl backdrop-blur-xl"
            : "border-white/5 bg-[#070B0E]/40 backdrop-blur-md"
        }`}
        data-testid="site-nav"
      >
        <Logo onClick={() => setOpen(false)} />

        <div className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={l.id}
              className="group relative font-mono text-[11px] uppercase tracking-[0.22em] text-slate-300 transition-colors hover:text-glacier-ice"
            >
              {l.title}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-glacier transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#booking"
            data-testid="nav-book-button"
            className="hidden rounded-full border border-gold/40 bg-gold/10 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-light transition-all duration-300 hover:bg-gold hover:text-abyss sm:block"
          >
            Захиалга өгөх
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            data-testid="nav-mobile-toggle"
            aria-label="Цэс"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="mx-auto mt-2 max-w-7xl rounded-3xl border border-white/10 bg-[#0D131A]/95 p-6 backdrop-blur-xl lg:hidden"
            data-testid="nav-mobile-menu"
          >
            <div className="flex flex-col gap-4">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  data-testid={`${l.id}-mobile`}
                  onClick={() => setOpen(false)}
                  className="border-b border-white/5 pb-3 font-display text-xl text-slate-100"
                >
                  {l.title}
                </a>
              ))}
              <a
                href="#booking"
                data-testid="nav-book-button-mobile"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-gold px-5 py-3 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-abyss"
              >
                Захиалга өгөх
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
