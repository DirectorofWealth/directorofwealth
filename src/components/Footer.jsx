import { Clock, MapPin } from "lucide-react";
import { NAV } from "../data/site";
import LocalClock from "./LocalClock";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";

const FOOTER_COLUMNS = [
  NAV.slice(0, Math.ceil(NAV.length / 2)),
  NAV.slice(Math.ceil(NAV.length / 2)),
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-surface/25">
      <div className="shell relative py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_0.9fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              Full-Stack Software Engineer based in Uyo, Akwa Ibom State,
              Nigeria, building web applications for teams and clients
              worldwide.
            </p>
          </div>

          <div>
            <p className="mono-label gold-label text-[9px]">Navigate</p>
            <nav
              aria-label="Footer"
              className="mt-3 grid grid-cols-2 gap-x-4"
            >
              {FOOTER_COLUMNS.map((column, columnIndex) => (
                <div key={columnIndex} className="flex flex-col gap-2">
                  {column.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id === "background" ? "about" : item.id}`}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              ))}
            </nav>
          </div>

          <div>
            <p className="mono-label gold-label text-[9px]">Elsewhere</p>
            <SocialLinks variant="footer" className="mt-3" />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-muted">
            © {new Date().getFullYear()} Reverence Anietie Etuk. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={11} className="text-gold-text" />
              Uyo, NG
            </span>
            <span aria-hidden="true" className="text-hairline-strong">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={11} className="text-gold-text" />
              <LocalClock />
            </span>
            <span aria-hidden="true" className="text-hairline-strong">
              ·
            </span>
            <a href="#home" className="transition-colors hover:text-ink">
              Back to top ↑
            </a>
          </div>
        </div>

        <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
          Built with React, Tailwind CSS, and Vite
        </p>
      </div>

      <span
        aria-hidden="true"
        className="footer-wordmark pointer-events-none absolute -bottom-5 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[10.5vw] font-semibold leading-none tracking-[-0.06em] text-ink/[0.025]"
      />
    </footer>
  );
}
