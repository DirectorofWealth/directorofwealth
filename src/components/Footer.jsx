import { NAV } from "../data/site";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative border-t border-hairline bg-surface/25">
      <div className="shell relative py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              Full-stack software engineer building web products from Uyo, Nigeria
              for teams and clients worldwide.
            </p>
          </div>

          <div>
            <p className="mono-label gold-label text-[9px]">Navigate</p>
            <nav aria-label="Footer" className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
              {NAV.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id === "background" ? "about" : item.id}`}
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <p className="mt-10 border-t border-hairline pt-5 text-[11px] text-muted">
          © {new Date().getFullYear()} Reverence Anietie Etuk. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
