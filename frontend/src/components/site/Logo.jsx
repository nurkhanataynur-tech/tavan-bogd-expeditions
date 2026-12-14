export function LogoMark({ className = "h-9 w-9" }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path
        d="M7 47 L23 21 L31 33 L40 15 L57 47 Z"
        stroke="#38BDF8"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="15" r="4.5" fill="#F59E0B" />
      <path d="M14 47 L23 34 L31 47 Z" fill="rgba(56,189,248,0.18)" />
    </svg>
  );
}

export default function Logo({ onClick = () => {} }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      data-testid="nav-logo"
      className="group flex items-center gap-3"
      aria-label="Таван Богд — нүүр хуудас"
    >
      <LogoMark className="h-10 w-10 transition-transform duration-500 group-hover:rotate-[-4deg]" />
      <span className="leading-none">
        <span className="block font-accent text-sm font-semibold tracking-[0.18em] text-slate-100">
          ТАВАН БОГД
        </span>
        <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.32em] text-glacier">
          Altai Expeditions
        </span>
      </span>
    </a>
  );
}
