import { EDUCATION, EXPERIENCE } from "../data/site";
import SectionHeader from "./SectionHeader";

const ENTRIES = [
  ...EXPERIENCE,
  {
    id: "03",
    role: EDUCATION.degree,
    org: EDUCATION.school,
    period: "Completed",
    type: "Education",
    summary:
      "A computer science foundation — data structures, algorithms, databases, and the system design behind the products on this page.",
    bullets: [],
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

        <div className="mt-10 space-y-8">
          {ENTRIES.map((entry) => (
            <article key={entry.id} className="border-b border-hairline pb-8">
              <div className="flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                <span className="text-gold-text">E/ {entry.id}</span>
                <span>{entry.period}</span>
                <span>{entry.type}</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold text-ink sm:text-2xl">
                {entry.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-gold-text">{entry.org}</p>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                {entry.summary}
              </p>
              {entry.bullets.length > 0 && (
                <ul className="mt-3 max-w-2xl space-y-2">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet} className="text-sm leading-6 text-muted">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
