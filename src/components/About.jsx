import { EDUCATION, FOCUS, NOW, SITE } from "../data/site";
import Portrait from "./Portrait";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="shell">
        <SectionHeader
          number="02"
          label="About me"
          title={
            <>
              Hello, I&apos;m{" "}
              <span className="text-gradient-gold">Reverence.</span>
            </>
          }
          description="My background combines a foundation in computer science, independent product work, and practical experience across the full stack."
        />

        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] md:items-start md:gap-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.55fr)] lg:gap-16">
          <div data-reveal>
            <p className="max-w-2xl text-2xl leading-[1.35] text-ink sm:text-[1.7rem] sm:leading-[1.4]">
              I&apos;m Reverence Anietie Etuk, a full-stack software engineer
              based in Uyo, Nigeria. I build software that remains reliable,
              responsive, and easy to use in real-world conditions — not just
              in a demo.
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-muted">
              I studied computer science at the University of Uyo and completed
              a software engineering internship at Rad5 Tech Hub. Since then, I
              have worked independently, taking products from a local repository
              to a live deployment.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
              My favourite part of the work is the practical middle ground:
              shaping an API around a screen, optimising a slow query, and
              fixing state bugs before they become support tickets. I would
              rather explain a technical decision clearly than hide behind a
              framework.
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
                Portrait of Reverence Anietie Etuk · {SITE.shortLocation}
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
