import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { toast } from "sonner";
import { PACKAGES, MONTHS } from "@/data/content";
import { Reveal } from "./Reveal";

const PACKAGE_OPTIONS = [...PACKAGES.map((p) => `${p.title} (${p.duration})`), "Захиалгат / тусгай экспедиц"];

const inputCls =
  "w-full rounded-xl border border-white/10 bg-abyss/60 px-4 py-3.5 font-body text-sm text-slate-100 placeholder:text-slate-600 outline-none transition-all duration-300 focus:border-glacier/60 focus:bg-abyss/80";

const initial = { fullname: "", phone: "", email: "", package: "", dates: "", travelers: "2", notes: "" };

export default function Booking() {
  const [form, setForm] = useState(initial);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const onSelect = (e) => setForm((f) => ({ ...f, package: e.detail || f.package }));
    window.addEventListener("tb:select-package", onSelect);
    return () => window.removeEventListener("tb:select-package", onSelect);
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    if (!form.fullname || !form.phone || !form.email || !form.package || !form.dates) {
      toast.error("Талбаруудыг бүрэн бөглөнө үү.");
      return;
    }
    setSending(true);
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, travelers: Number(form.travelers) || 1, notes: form.notes || "" }),
      });
      if (!res.ok) throw new Error();
      toast.success("Захиалга амжилттай илгээгдлээ! Бид 24 цагийн дотор холбогдоно.", {
        description: `${form.fullname} · ${form.package}`,
      });
      setForm(initial);
    } catch {
      toast.error("Илгээхэд алдаа гарлаа. Дахин оролдоно уу.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="booking" className="relative overflow-hidden py-24 sm:py-32" data-testid="booking-section">
      <div className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-glacier/10 blur-[140px]" />
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-glacier">06 — Захиалга</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-slate-100 sm:text-4xl lg:text-5xl">
              Аяллаа эхлүүлээрэй
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
              Захиалга илгээсний дараа мэргэжлийн хөтөч маань тантай холбогдож, маршрут,
              тоног төхөөрөмж болон бэлтгэлийн зөвлөмжийг дэлгэрэнгүй хэлэлцэнэ.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 space-y-5">
              <a href="tel:+97699110000" data-testid="booking-phone" className="flex items-center gap-4 text-slate-300 transition-colors hover:text-glacier-ice">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-card">
                  <Phone size={16} className="text-gold" />
                </span>
                <span className="font-body text-sm sm:text-base">+976 9911-0000, +976 9942-0000</span>
              </a>
              <a href="mailto:expeditions@tavanbogd-altai.mn" data-testid="booking-email" className="flex items-center gap-4 text-slate-300 transition-colors hover:text-glacier-ice">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-card">
                  <Mail size={16} className="text-gold" />
                </span>
                <span className="font-body text-sm sm:text-base">expeditions@tavanbogd-altai.mn</span>
              </a>
              <div className="flex items-center gap-4 text-slate-300">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-card">
                  <MapPin size={16} className="text-gold" />
                </span>
                <span className="font-body text-sm sm:text-base">Баян-Өлгий аймаг, Өлгий сум · Улаанбаатар хот</span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form
            onSubmit={submit}
            data-testid="booking-form"
            className="rounded-3xl border border-white/10 bg-card/90 p-6 shadow-2xl backdrop-blur-sm sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block font-mono text-[9px] uppercase tracking-[0.25em] text-slate-400" htmlFor="bk-name">Овог нэр *</label>
                <input id="bk-name" required value={form.fullname} onChange={set("fullname")} placeholder="Дорж Батаар" data-testid="booking-input-name" className={inputCls} />
              </div>
              <div>
                <label className="mb-2 block font-mono text-[9px] uppercase tracking-[0.25em] text-slate-400" htmlFor="bk-phone">Утасны дугаар *</label>
                <input id="bk-phone" required type="tel" value={form.phone} onChange={set("phone")} placeholder="+976 99XX-XXXX" data-testid="booking-input-phone" className={inputCls} />
              </div>
              <div>
                <label className="mb-2 block font-mono text-[9px] uppercase tracking-[0.25em] text-slate-400" htmlFor="bk-email">И-мэйл хаяг *</label>
                <input id="bk-email" required type="email" value={form.email} onChange={set("email")} placeholder="taanu@example.com" data-testid="booking-input-email" className={inputCls} />
              </div>
              <div>
                <label className="mb-2 block font-mono text-[9px] uppercase tracking-[0.25em] text-slate-400" htmlFor="bk-travelers">Аялагчдын тоо *</label>
                <input id="bk-travelers" required type="number" min="1" max="20" value={form.travelers} onChange={set("travelers")} data-testid="booking-input-travelers" className={inputCls} />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block font-mono text-[9px] uppercase tracking-[0.25em] text-slate-400" htmlFor="bk-package">Сонгох аяллын багц *</label>
                <select id="bk-package" required value={form.package} onChange={set("package")} data-testid="booking-select-package" className={`${inputCls} appearance-none`}>
                  <option value="" disabled className="bg-card">Багц сонгох…</option>
                  {PACKAGE_OPTIONS.map((o) => (
                    <option key={o} value={o} className="bg-card">{o}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block font-mono text-[9px] uppercase tracking-[0.25em] text-slate-400" htmlFor="bk-dates">Хүссэн хугацаа *</label>
                <select id="bk-dates" required value={form.dates} onChange={set("dates")} data-testid="booking-select-dates" className={`${inputCls} appearance-none`}>
                  <option value="" disabled className="bg-card">Хугацаа сонгох…</option>
                  {MONTHS.map((m) => (
                    <option key={m} value={m} className="bg-card">{m}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block font-mono text-[9px] uppercase tracking-[0.25em] text-slate-400" htmlFor="bk-notes">Тусгай хүсэлт / туршлага</label>
                <textarea id="bk-notes" rows="3" value={form.notes} onChange={set("notes")} placeholder="Уулын авиралтын туршлага, хоолны хэрэгцээ, эрүүл мэндийн тэмдэглэл…" data-testid="booking-input-notes" className={`${inputCls} resize-none`} />
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={sending}
              data-testid="booking-submit-button"
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-gold py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-abyss transition-all duration-300 hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? (
                <>
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-abyss/30 border-t-abyss" />
                  Илгээж байна…
                </>
              ) : (
                <>
                  Экспедийн захиалга илгээх
                  <Send size={14} />
                </>
              )}
            </motion.button>
            <p className="mt-4 text-center font-body text-[11px] text-slate-500">
              Захиалга илгээх нь төлбөр төлөх огноо биш — зөвхөн цаг авах хүсэлт юм.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
