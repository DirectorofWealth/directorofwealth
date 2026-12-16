import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  MapPin,
  Menu,
  Search,
  X,
} from "lucide-react";
import { BACKGROUND_LINKS, NAV, SITE } from "../data/site";
import LocalClock from "./LocalClock";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onOpenPalette,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [backgroundOpen, setBackgroundOpen] = useState(false);
  const backgroundRef = useRef(null);
  const backgroundButtonRef = useRef(null);
  const backgroundMenuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (!backgroundOpen) return undefined;

    const onPointerDown = (event) => {
      if (!backgroundRef.current?.contains(event.target)) setBackgroundOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setBackgroundOpen(false);
        backgroundButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [backgroundOpen]);

  const closeMobile = () => setMobileOpen(false);
  const backgroundActive = BACKGROUND_LINKS.some(
    (item) => item.id === activeSection,
  );

  const openBackgroundMenu = () => {
    setBackgroundOpen(true);
    window.requestAnimationFrame(() => {
      backgroundMenuRef.current?.querySelector("a")?.focus();
    });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 nav-blur transition-colors duration-300 ${
        scrolled || mobileOpen ? "border-b border-hairline" : "border-b border-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex xl:gap-6">
          {NAV.map((item) => {
            if (item.children) {
              return (
                <div
                  key={item.id}
                  ref={backgroundRef}
                  className="relative"
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setBackgroundOpen(true);
                  }}
                  onPointerLeave={(event) => {
                    if (
                      event.pointerType === "mouse" &&
                      !backgroundRef.current?.contains(document.activeElement)
                    ) {
                      setBackgroundOpen(false);
                    }
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setBackgroundOpen(false);
                    }
                  }}
                >
                  <button
                    ref={backgroundButtonRef}
                    type="button"
                    id="background-menu-button"
                    aria-expanded={backgroundOpen}
                    aria-controls="background-menu"
                    onClick={() => setBackgroundOpen((open) => !open)}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                        event.preventDefault();
                        openBackgroundMenu();
                      }
                    }}
                    className={`nav-link inline-flex items-center gap-1.5 text-sm font-medium ${
                      backgroundActive ? "is-active" : ""
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      size={12}
                      strokeWidth={2.2}
                      aria-hidden="true"
                      className={`transition-transform duration-200 ${
                        backgroundOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    ref={backgroundMenuRef}
                    id="background-menu"
                    className={`absolute left-0 top-full mt-2 w-52 origin-top-left rounded-xl border border-hairline bg-surface p-1.5 shadow-[0_28px_70px_-32px_rgba(0,0,0,0.6)] transition-all duration-150 ${
                      backgroundOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    {BACKGROUND_LINKS.map((child) => (
                      <a
                        key={child.id}
                        href={`#${child.id}`}
                        onClick={() => setBackgroundOpen(false)}
                        aria-current={activeSection === child.id ? "page" : undefined}
                        className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                          activeSection === child.id
                            ? "bg-gold/[0.08] text-ink"
                            : "text-muted hover:bg-surface-muted hover:text-ink"
                        }`}
                      >
                        <span>{child.label}</span>
                        <span className="font-mono text-[9px] tracking-[0.14em] text-muted">
                          {child.number}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link text-sm font-medium ${
                  activeSection === item.id ? "is-active" : ""
                }`}
                aria-current={activeSection === item.id ? "page" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-full border border-emerald/25 bg-emerald/[0.06] px-2.5 py-1.5 xl:inline-flex">
            <span className="status-dot" />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-emerald-text">
              Open to work
            </span>
          </span>

          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden items-center gap-2 rounded-lg border border-hairline bg-surface/55 px-2.5 py-2 text-muted transition-colors hover:border-gold/40 hover:bg-surface hover:text-ink sm:inline-flex"
            aria-label="Open quick section jump"
            aria-keyshortcuts="Control+K Meta+K"
            title="Quick jump (Ctrl/⌘ K)"
          >
            <Search size={14} />
            <span className="font-mono text-[10px] uppercase tracking-[0.1em]">
              Jump
            </span>
            <kbd className="rounded border border-hairline bg-canvas/60 px-1.5 py-0.5 font-mono text-[9px] text-muted">
              ⌘K
            </kbd>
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

          <button
            type="button"
            className="icon-btn lg:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-hairline bg-canvas lg:hidden"
        >
          <div className="shell py-4">
            <nav aria-label="Mobile" className="grid gap-1">
              {NAV.map((item) => {
                if (item.children) {
                  return (
                    <div key={item.id} className="rounded-lg border border-hairline p-1.5">
                      <p className="flex items-center gap-3 px-2 py-1.5">
                        <span className="font-mono text-[9px] tracking-[0.16em] text-gold-text">
                          {item.number}
                        </span>
                        <span className="text-sm font-semibold text-ink">
                          {item.label}
                        </span>
                      </p>
                      <div className="grid gap-0.5">
                        {item.children.map((child) => (
                          <a
                            key={child.id}
                            href={`#${child.id}`}
                            onClick={closeMobile}
                            aria-current={
                              activeSection === child.id ? "page" : undefined
                            }
                            className={`flex items-center justify-between rounded-md px-2 py-2 text-sm transition-colors ${
                              activeSection === child.id
                                ? "bg-gold/[0.07] text-ink"
                                : "text-muted hover:bg-surface hover:text-ink"
                            }`}
                          >
                            <span>{child.label}</span>
                            <span className="font-mono text-[9px] tracking-[0.14em] text-muted">
                              {child.number}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  );
                }

                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={closeMobile}
                    aria-current={activeSection === item.id ? "page" : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      activeSection === item.id
                        ? "bg-gold/[0.07] text-ink"
                        : "text-muted hover:bg-surface hover:text-ink"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`font-mono text-[9px] tracking-[0.16em] ${
                          activeSection === item.id ? "text-gold-text" : "text-muted"
                        }`}
                      >
                        {item.number}
                      </span>
                      <span className="font-medium">{item.label}</span>
                    </span>
                    <ArrowUpRight size={14} className="text-muted" />
                  </a>
                );
              })}
            </nav>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-hairline pt-3">
              <a
                href={SITE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={closeMobile}
                className="btn btn-primary"
              >
                Resume
                <ArrowUpRight size={14} />
              </a>
              <button
                type="button"
                onClick={() => {
                  closeMobile();
                  onOpenPalette();
                }}
                className="btn btn-outline"
              >
                <Search size={14} />
                Quick jump
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                <MapPin size={12} className="text-gold-text" />
                {SITE.shortLocation}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                <Clock size={12} className="text-gold-text" />
                <LocalClock />
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em]">
                <span className="status-dot" />
                <span className="text-emerald-text">Available</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
