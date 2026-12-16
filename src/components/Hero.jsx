import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SITE } from "../data/site";

const INDEX = [
  { label: "Portfolio", value: "2026" },
  { label: "Name", value: "Reverence Anietie Etuk" },
  { label: "Practice", value: "Full-stack engineer" },
  { label: "Based", value: "Uyo, Nigeria" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
      />
      <div aria-hidden="true" className="hero-glow absolute inset-0" />

      <div className="shell relative">
        <dl
          className="grid grid-cols-2 gap-x-6 gap-y-4 border-b border-hairline pb-5 sm:grid-cols-3 lg:grid-cols-5"
          data-reveal
        >
          {INDEX.map((item) => (
            <div key={item.label}>
              <dt className="mono-label text-[9px]">{item.label}</dt>
              <dd className="mt-1.5 text-sm font-medium text-ink">{item.value}</dd>
            </div>
          ))}
          <div>
            <dt className="mono-label text-[9px]">Status</dt>
            <dd className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-text">
              <span className="status-dot" />
              Available
            </dd>
          </div>
        </dl>

        <h1
          className="mt-12 max-w-[16ch] text-[clamp(2.8rem,8.4vw,6rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-ink"
          data-reveal
          style={{ transitionDelay: "80ms" }}
        >
          <span className="sr-only">{SITE.name} — </span>I build the interface,
          the API, and <span className="text-gradient-gold">the deploy.</span>
        </h1>

        <div
          className="mt-10 grid gap-8 border-t border-hairline pt-8 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] md:items-end md:gap-12"
          data-reveal
          style={{ transitionDelay: "150ms" }}
        >
          <p className="max-w-2xl text-[15px] leading-7 text-muted sm:text-base">
            I&apos;m Reverence, a full-stack engineer in Uyo, Nigeria. I work
            on the parts a product needs to hold up under real use: a React
            interface, a Node.js or Go API, the data model underneath, and the
            deployment that puts it in front of people.
          </p>

          <div className="flex flex-wrap gap-2.5 md:justify-self-end">
            <a href="#projects" className="btn btn-primary">
              See selected work
              <ArrowDownRight size={15} strokeWidth={2} />
            </a>
            <a href="#about" className="btn btn-outline">
              View my background
              <ArrowUpRight size={15} strokeWidth={2} />
            </a>
          </div>
        </div>

        <div
          className="mt-12 flex flex-wrap items-center justify-between gap-3 pt-1"
          data-reveal
          style={{ transitionDelay: "220ms" }}
        >
          <span className="mono-label text-[9px]">Scroll to explore</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Selected projects
          </span>
        </div>
      </div>
    </section>
  );
}
