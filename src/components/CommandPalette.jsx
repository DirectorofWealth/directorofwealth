import { useEffect } from "react";
import { Hash } from "lucide-react";
import { BACKGROUND_LINKS } from "../data/site";
import { scrollToSection } from "../lib/scroll";

export default function CommandPalette({ onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const items = [
    { id: "home", label: "Home" },
    ...BACKGROUND_LINKS,
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div
      className="command-backdrop fixed inset-0 z-[70] flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick section jump"
        className="command-panel w-full max-w-lg overflow-hidden rounded-xl border border-hairline bg-surface shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]"
      >
        <p className="border-b border-hairline px-4 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
          Jump to a section
        </p>
        <div className="p-2">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                scrollToSection(item.id);
                onClose();
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-muted transition-colors hover:bg-surface-muted hover:text-ink"
            >
              <Hash size={14} />
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-hairline px-4 py-2.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
            Escape to close
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-gold-text hover:underline"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
