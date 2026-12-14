const ITEMS = [
  "ХҮЙТЭН ОРГИЛ 4374M",
  "НАЙРАМДАЛ 4180M",
  "БУРГЭД ОРГИЛ 4068M",
  "МАЛЧИН ОРГИЛ 4050M",
  "ӨЛГИЙ ОРГИЛ 4050M",
  "ПОТАНИНЫ МӨСӨН ГОЛ",
  "ХОТОН & ХУРГАН НУУР",
  "КАЗАК БҮРГЭДЧДИЙН ӨЛГИЙ",
  "ЦАГААН САЛАА ХАДНЫ ЗУРАГ",
];

function Row({ ariaHidden = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={ariaHidden}>
      {ITEMS.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-mono text-xs tracking-[0.3em] text-slate-400 sm:px-10 sm:text-sm">
            {item}
          </span>
          <svg width="10" height="10" viewBox="0 0 10 10" className="shrink-0 text-gold">
            <path d="M5 0 L10 5 L5 10 L0 5 Z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section
      className="marquee-mask relative overflow-hidden border-y border-white/5 bg-surface/60 py-5"
      data-testid="editorial-marquee"
    >
      <div className="flex w-max animate-marquee">
        <Row />
        <Row ariaHidden />
      </div>
    </section>
  );
}
