import { SITE } from "../data/site";

const LOGO_SRC = import.meta.env.VITE_LOGO_SRC || "/images/logo.svg";

export default function Logo({ className = "", compact = false }) {
  return (
    <a
      href="#home"
      aria-label={`${SITE.name} — back to top`}
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-[11px] bg-[#0b0c0e]">
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center font-display text-lg font-semibold text-gold"
        >
          R
        </span>
        <img
          src={LOGO_SRC}
          alt=""
          width="40"
          height="40"
          className="relative z-10 h-full w-full object-contain"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </span>

      {!compact && (
        <span className="flex min-w-0 flex-col leading-none">
          <span className="font-display text-[15px] font-semibold tracking-[-0.03em] text-ink">
            Reverence Anietie Etuk
          </span>
          <span className="mt-1 font-mono text-[8.5px] font-medium uppercase tracking-[0.2em] text-muted">
            DirectorOfWealth
          </span>
        </span>
      )}
    </a>
  );
}
