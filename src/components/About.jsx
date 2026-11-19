import { NOW } from "../data/site";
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
              Who&apos;s <span className="text-gradient-gold">building this.</span>
            </>
          }
          description="A computer science foundation, a working stack, and a bias toward the parts of a product that only show up under load."
        />

        <div className="mt-10 max-w-3xl" data-reveal>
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
            match the screen, indexing a query that makes a page drag, catching a
            state bug before it becomes a support ticket. I&apos;d rather explain
            a decision than hide behind a framework.
          </p>

          <div className="mt-10 border-t border-hairline pt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="mono-label gold-label text-[9px]">{NOW.label}</p>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                {NOW.date}
              </span>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink">{NOW.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
