import { EDUCATION, EXPERIENCE } from "../data/site";
import SectionHeader from "./SectionHeader";

const ENTRIES = [
  ...EXPERIENCE.map((entry) => ({ ...entry, kind: "role" })),
  {
    id: "03",
    role: EDUCATION.degree,
    org: EDUCATION.school,
    period: "Completed",
    status: "Completed",
    type: "Education",
    location: EDUCATION.location,
    summary:
      "A computer science foundation — data structures, algorithms, databases, and the system design behind the products on this page.",
    bullets: [],
    tags: [],
    kind: "education",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="shell">
        <SectionHeader
          number="04"
          label="Experience"
          title={
            <>
              A short <span className="text-gradient-gold">timeline.</span>
            </>
          }
          description="Two roles and a degree, in the order they happened. The projects on this page came out of the first one."
        />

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
                    {entry.kind === "education" ? entry.org : `at ${entry.org}`}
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
