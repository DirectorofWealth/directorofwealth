import { Download } from "lucide-react";
import { EXPERIENCE, SITE } from "../data/site";
import SectionHeader from "./SectionHeader";

const ENTRIES = EXPERIENCE;

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="shell">
        <SectionHeader
          number="04"
          label="Experience"
          title={
            <>
              Professional{" "}
              <span className="text-gradient-gold">experience.</span>
            </>
          }
          description="My experience includes independent software development and a software engineering internship at Rad5 Tech Hub, where I developed practical skills through collaborative projects and hands-on engineering work."
        />

        <div className="mt-6 flex justify-end" data-reveal>
          <a
            href={SITE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            <Download size={15} strokeWidth={2} />
            Download résumé
          </a>
        </div>

        <ol className="mt-10">
          {ENTRIES.map((entry, index) => {
            const isLast = index === ENTRIES.length - 1;
            const isCurrent = entry.status === "Current";

            return (
              <li
                key={entry.id}
                className="grid gap-x-5 gap-y-4 border-b border-hairline py-7 md:grid-cols-[168px_28px_minmax(0,1fr)] md:gap-x-7 md:py-9"
                data-reveal
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted md:flex-col md:items-end md:gap-1.5 md:pt-1 md:text-right">
                  <span className="text-gold-text">E/ {entry.id}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        isCurrent ? "bg-emerald" : "bg-muted/50"
                      }`}
                    />
                    {entry.period}
                  </span>
                  <span>{entry.type}</span>
                  <span className="normal-case tracking-[0.06em]">
                    {entry.location}
                  </span>
                </div>

                <div className="relative hidden md:block" aria-hidden="true">
                  <span
                    className={`absolute left-1/2 w-px -translate-x-1/2 bg-hairline ${
                      isLast ? "top-0 h-4" : "inset-y-0"
                    }`}
                  />
                  <span
                    className={`absolute left-1/2 top-1.5 h-2 w-2 -translate-x-1/2 rounded-full ${
                      isCurrent ? "bg-emerald" : "bg-hairline-strong"
                    }`}
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-ink sm:text-2xl">
                    {entry.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-gold-text">
                    at {entry.org}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                    {entry.summary}
                  </p>

                  {entry.bullets.length > 0 && (
                    <ul className="mt-3 max-w-2xl space-y-2">
                      {entry.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="grid grid-cols-[14px_minmax(0,1fr)] gap-x-2 text-sm leading-6 text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.65rem] h-1 w-1 rounded-full bg-gold/80"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {entry.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <span key={tag} className="chip px-2 py-1 text-[9px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
