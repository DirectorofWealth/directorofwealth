import { ArrowUpRight } from "lucide-react";
import { SOCIALS } from "../data/site";
import { FacebookIcon, GitHubIcon, XIcon } from "./SocialIcons";

const ICONS = {
  github: GitHubIcon,
  x: XIcon,
  facebook: FacebookIcon,
};

export default function SocialLinks({ variant = "icons", className = "" }) {
  if (variant === "footer") {
    return (
      <div className={`flex flex-col gap-2.5 ${className}`}>
        {SOCIALS.map((social) => {
          const Icon = ICONS[social.icon];
          return (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${social.label} — ${social.handle}`}
              className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
            >
              <Icon
                size={14}
                className="shrink-0 text-muted transition-colors group-hover:text-gold-text"
              />
              <span>{social.label}</span>
            </a>
          );
        })}
      </div>
    );
  }

  if (variant === "rows") {
    return (
      <div className={`grid gap-2.5 ${className}`}>
        {SOCIALS.map((social) => {
          const Icon = ICONS[social.icon];
          return (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 rounded-lg border border-hairline bg-surface/40 px-4 py-3 transition-colors hover:border-gold/40 hover:bg-surface"
            >
              <span className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-md border border-hairline bg-card text-muted transition-colors group-hover:text-gold-text">
                  <Icon size={15} />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-semibold text-ink">
                    {social.label}
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {social.handle}
                  </span>
                </span>
              </span>
              <ArrowUpRight
                size={15}
                className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-text"
              />
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {SOCIALS.map((social) => {
        const Icon = ICONS[social.icon];
        return (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${social.label} — ${social.handle}`}
            title={`${social.label} — ${social.handle}`}
            className="icon-btn"
          >
            <Icon size={16} />
          </a>
        );
      })}
    </div>
  );
}
