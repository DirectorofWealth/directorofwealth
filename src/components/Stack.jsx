import { Cloud, Code2, Database } from "lucide-react";
import { STACK_GROUPS } from "../data/site";

const ICONS = {
  code: Code2,
  database: Database,
  cloud: Cloud,
};

export default function Stack() {
  return (
    <section
      id="stack"
      className="relative border-y border-hairline bg-surface/25 py-16 sm:py-20"
    >
      <div className="shell">
        <div className="flex items-center gap-3" data-reveal>
          <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-gold-text">
            03
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-gold/45" />
          <span className="mono-label">Stack</span>
        </div>

        <div
          className="mt-5 grid gap-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:gap-10"
          data-reveal
        >
          <h2 className="max-w-2xl text-3xl font-semibold leading-[1.08] text-ink sm:text-4xl">
            Technologies <span className="text-gradient-gold">across the stack.</span>
          </h2>
          <p className="max-w-md text-sm leading-6 text-muted md:justify-self-end">
            The technologies I use to design, develop, and deploy web
            applications.
          </p>
        </div>

        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline md:grid-cols-3">
          {STACK_GROUPS.map((group, index) => {
            const Icon = ICONS[group.icon] || Code2;

            return (
              <article
                key={group.title}
                className="bg-card p-5"
                data-reveal
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold/30 bg-gold/[0.07] text-gold-text">
                      <Icon size={15} strokeWidth={1.9} />
                    </span>
                    <span className="mono-label gold-label text-[9px]">
                      {group.label}
                    </span>
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.14em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-semibold tracking-[-0.03em] text-ink">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {group.description}
                </p>
                {group.note && (
                  <p className="mt-3 text-xs leading-5 text-muted">
                    {group.note}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
