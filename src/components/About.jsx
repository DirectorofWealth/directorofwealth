import { EDUCATION, FOCUS, NOW, SITE } from "../data/site";
import Portrait from "./Portrait";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="shell">
        <SectionHeader
          number="02"
          label="Background"
          title={
            <>
              Who&apos;s{" "}
              <span className="text-gradient-gold">building this.</span>
            </>
          }
          description="A computer science foundation, a working stack, and a bias toward the parts of a product that only show up under load."
        />

        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] md:items-start md:gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.55fr)] lg:gap-16">
          <div data-reveal>
            <p className="max-w-2xl text-2xl leading-[1.35] text-ink sm:text-[1.7rem] sm:leading-[1.4]">
              I&apos;m Reverence — a full-stack engineer in Uyo, Nigeria. I care
              about software that survives contact with real users, not just the
              demo.
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted">
              I studied Computer Science at the University of Uyo and interned at
              Rad5 Tech Hub. Since then I&apos;ve worked independently, taking
              products from a local repo to a live URL.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
              The work I enjoy most is the unglamorous middle: shaping an API to
              match the screen, indexing a query that makes a page drag, catching
              a state bug before it becomes a support ticket. I&apos;d rather
              explain a decision than hide behind a framework.
            </p>

            <div className="mt-10 border-t border-hairline pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="mono-label gold-label text-[9px]">Education</p>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {EDUCATION.location}
                </span>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-ink">
                {EDUCATION.degree} ·{" "}
                <span className="text-muted">{EDUCATION.school}</span>
              </p>
            </div>

            <div className="mt-6 border-t border-hairline pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="mono-label gold-label text-[9px]">{NOW.label}</p>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  {NOW.date}
                </span>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-ink">
                {NOW.detail}
              </p>
            </div>
          </div>

          <div
            className="space-y-4 md:sticky md:top-24 md:self-start"
            data-reveal
            style={{ transitionDelay: "80ms" }}
          >
            <figure>
              <div className="aspect-[4/5] overflow-hidden rounded-xl border border-hairline bg-surface-muted">
                <Portrait />
              </div>
              <figcaption className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                Fig. 01 — Reverence Anietie Etuk · {SITE.shortLocation}
              </figcaption>
            </figure>

            <dl className="divide-y divide-hairline rounded-xl border border-hairline bg-surface/40 px-5">
              <div className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 py-3.5">
                <dt className="mono-label text-[8px]">Based in</dt>
                <dd className="text-xs leading-5 text-ink">{SITE.location}</dd>
              </div>
              <div className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 py-3.5">
                <dt className="mono-label text-[8px]">Focus</dt>
                <dd className="text-xs leading-5 text-ink">{FOCUS.join(" · ")}</dd>
              </div>
              <div className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 py-3.5">
                <dt className="mono-label text-[8px]">Status</dt>
                <dd className="inline-flex items-start gap-1.5 text-xs leading-5 text-emerald-text">
                  <span className="status-dot mt-1.5" />
                  {SITE.availability}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
