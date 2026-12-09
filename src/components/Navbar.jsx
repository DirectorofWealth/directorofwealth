import { ArrowUpRight, Search } from "lucide-react";
import { SITE } from "../data/site";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ theme, onToggleTheme, onOpenPalette }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 nav-blur border-b border-hairline">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="nav-link text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded-lg border border-hairline bg-surface/55 px-2.5 py-2 text-muted transition-colors hover:border-gold/40 hover:bg-surface hover:text-ink sm:inline-flex"
            aria-label="Open quick section jump"
          >
            <Search size={14} />
            <span className="font-mono text-[10px] uppercase tracking-[0.1em]">
              Jump
            </span>
          </button>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <a
            href={SITE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary hidden sm:inline-flex"
          >
            Resume
            <ArrowUpRight size={14} strokeWidth={2} />
          </a>
        </div>
      </div>
    </header>
  );
}
