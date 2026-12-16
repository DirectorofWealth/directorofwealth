import { useState } from "react";
import { SITE } from "../data/site";

export default function Portrait({ className = "" }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const showImage = loaded && !failed;

  return (
    <div className={`relative h-full w-full overflow-hidden bg-surface-muted ${className}`}>
      <div aria-hidden="true" className="absolute inset-0 bg-grid" />

      {/* Only show the instructions when the photo is genuinely missing. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-500 ${
          failed ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(216,171,9,0.14),transparent_62%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gold/40" />
        <div className="absolute left-5 top-5 h-8 w-8 border-l border-t border-gold/50" />
        <div className="absolute bottom-5 right-5 h-8 w-8 border-b border-r border-gold/50" />

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-8 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-2xl border border-gold/35 bg-card/80 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.8)]">
            <span className="font-display text-4xl font-semibold text-gold-text">
              R
            </span>
          </span>
          <div className="flex flex-col gap-2">
            <span className="font-display text-lg font-semibold text-ink">
              {SITE.name}
            </span>
            <span className="mono-label">{SITE.role}</span>
          </div>
          <span className="max-w-[15rem] text-xs leading-5 text-muted">
            Portrait placeholder. Add your photo at{" "}
            <code className="font-mono text-[10px] text-gold-text">
              public/images/portrait.jpg
            </code>
            .
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 pb-4">
          <span className="mono-label">{SITE.shortLocation}</span>
          <span className="mono-label">Portrait / 01</span>
        </div>
      </div>

      {!failed && (
        <img
          src="/images/portrait.jpg"
          alt={`Portrait of ${SITE.name}`}
          width="800"
          height="1000"
          loading="eager"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`relative h-full w-full object-cover transition-opacity duration-700 ${
            showImage ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
