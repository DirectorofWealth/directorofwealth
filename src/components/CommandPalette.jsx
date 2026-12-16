import { useEffect, useRef, useState } from "react";
import { CornerDownLeft, FileText, Hash, Search } from "lucide-react";
import { BACKGROUND_LINKS, SITE } from "../data/site";
import { scrollToSection } from "../lib/scroll";

export default function CommandPalette({ onClose }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const previousActiveElement = useRef(null);

  const listboxId = "command-list";
  const optionId = (index) => `command-option-${index}`;

  useEffect(() => {
    previousActiveElement.current = document.activeElement;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    const onEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onEscape);
      if (previousActiveElement.current) {
        previousActiveElement.current.focus();
      }
      previousActiveElement.current = null;
    };
  }, [onClose]);

  const items = [
    {
      id: "nav-home",
      group: "Navigate",
      label: "Home",
      hint: "Section 01",
      icon: Hash,
      run: () => scrollToSection("home"),
    },
    ...BACKGROUND_LINKS.map((item) => ({
      id: `nav-${item.id}`,
      group: "Background",
      label: item.label,
      hint: `Section ${item.number}`,
      icon: Hash,
      run: () => scrollToSection(item.id),
    })),
    {
      id: "nav-projects",
      group: "Navigate",
      label: "Projects",
      hint: "Section 05",
      icon: Hash,
      run: () => scrollToSection("projects"),
    },
    {
      id: "nav-contact",
      group: "Navigate",
      label: "Contact",
      hint: "Section 06",
      icon: Hash,
      run: () => scrollToSection("contact"),
    },
    {
      id: "resume",
      group: "Actions",
      label: "Open résumé or CV",
      hint: "PDF",
      icon: FileText,
      run: () => window.open(SITE.resumeUrl, "_blank", "noopener,noreferrer"),
    },
  ];

  const term = query.trim().toLowerCase();
  const filtered = term
    ? items.filter((item) =>
        `${item.label} ${item.group} ${item.hint}`.toLowerCase().includes(term),
      )
    : items;

  const choose = (item) => {
    if (!item) return;
    document.body.style.removeProperty("overflow");
    item.run();
    onClose();
  };

  const onKeyDown = (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      inputRef.current?.focus();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) => Math.min(current + 1, filtered.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => Math.max(current - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(filtered[active]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  };

  return (
    <div
      className="command-backdrop fixed inset-0 z-[70] flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Quick section jump"
        onKeyDown={onKeyDown}
        className="command-panel w-full max-w-lg overflow-hidden rounded-xl border border-hairline bg-surface shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]"
      >
        <div className="flex items-center gap-3 border-b border-hairline px-4 py-3">
          <Search size={16} className="shrink-0 text-gold-text" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Jump to a section or action…"
            aria-label="Search sections and actions"
            role="combobox"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={
              filtered.length > 0 ? optionId(active) : undefined
            }
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
          />
          <kbd className="shrink-0 rounded border border-hairline bg-canvas/60 px-1.5 py-0.5 font-mono text-[9px] text-muted">
            ESC
          </kbd>
        </div>

        <div
          id={listboxId}
          role="listbox"
          aria-label="Sections and actions"
          className="max-h-[56vh] overflow-y-auto p-2"
        >
          {filtered.length === 0 && (
            <p role="presentation" className="px-3 py-8 text-center text-sm text-muted">
              No matches for “{query}”.
            </p>
          )}

          {filtered.map((item, index) => {
            const Icon = item.icon;
            const isActive = index === active;
            const showHeading = index === 0 || filtered[index - 1].group !== item.group;

            return (
              <div key={item.id} role="presentation">
                {showHeading && (
                  <p role="presentation" className="px-3 pb-1 pt-3 mono-label text-[8px]">
                    {item.group}
                  </p>
                )}
                <button
                  type="button"
                  id={optionId(index)}
                  role="option"
                  aria-selected={isActive}
                  tabIndex={-1}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => choose(item)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                    isActive
                      ? "bg-gold/[0.09] text-ink"
                      : "text-muted hover:bg-surface-muted hover:text-ink"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${
                      isActive
                        ? "border-gold/35 bg-gold/[0.08] text-gold-text"
                        : "border-hairline bg-card text-muted"
                    }`}
                  >
                    <Icon size={14} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block truncate font-mono text-[9px] text-muted">
                      {item.hint}
                    </span>
                  </span>
                  {isActive && (
                    <CornerDownLeft size={13} className="shrink-0 text-gold-text" />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-hairline px-4 py-2.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
            ↑↓ navigate · ↵ select
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
            Ctrl / ⌘ K
          </span>
        </div>
      </div>
    </div>
  );
}
