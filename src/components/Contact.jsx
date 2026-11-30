import { useState } from "react";
import { Check, Clock, Copy, MapPin } from "lucide-react";
import { SITE } from "../data/site";
import { copyText } from "../lib/clipboard";
import LocalClock from "./LocalClock";
import SectionHeader from "./SectionHeader";
import SocialLinks from "./SocialLinks";

export default function Contact() {
  const [copyState, setCopyState] = useState("idle");
  const copied = copyState === "copied";

  const handleCopy = async () => {
    const ok = await copyText(SITE.email);
    setCopyState(ok ? "copied" : "error");
    if (ok) window.setTimeout(() => setCopyState("idle"), 2200);
  };

  return (
    <section id="contact" className="relative border-t border-hairline py-20 sm:py-24">
      <div className="shell relative">
        <SectionHeader
          number="06"
          label="Contact"
          title={
            <>
              Have a product to build or a{" "}
              <span className="text-gradient-gold">team to join?</span>
            </>
          }
          description="I'm available for full-time software engineering roles and freelance/client projects. Tell me what you're working on."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="card p-5" data-reveal>
            <p className="mono-label text-[9px] gold-label">Email</p>
            <div className="mt-2.5 flex items-center justify-between gap-3">
              <a
                href={`mailto:${SITE.email}`}
                className="min-w-0 truncate text-sm font-semibold text-ink transition-colors hover:text-gold-text"
              >
                {SITE.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="icon-btn h-8 w-8 shrink-0"
                aria-label={copied ? "Email copied" : "Copy email address"}
                title={copied ? "Copied" : "Copy email address"}
              >
                {copied ? <Check size={14} className="text-emerald" /> : <Copy size={14} />}
              </button>
            </div>
            <span role="status" aria-live="polite" className="sr-only">
              {copyState === "copied"
                ? "Email address copied to clipboard."
                : copyState === "error"
                  ? `Could not copy automatically. The email address is ${SITE.email}.`
                  : ""}
            </span>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                <MapPin size={12} className="text-gold-text" />
                {SITE.shortLocation}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                <Clock size={12} className="text-gold-text" />
                <LocalClock />
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-emerald-text">
                <span className="status-dot" />
                Available
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-hairline bg-surface/40 p-5" data-reveal>
            <p className="mono-label text-[9px] gold-label">Elsewhere</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Or reach me on GitHub, X, or Facebook.
            </p>
            <SocialLinks variant="rows" className="mt-3.5" />
          </div>
        </div>
      </div>
    </section>
  );
}
