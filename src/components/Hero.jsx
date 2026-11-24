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
        <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-b border-hairline pb-5 sm:grid-cols-3 lg:grid-cols-5">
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

        <h1 className="mt-12 max-w-[16ch] text-[clamp(2.8rem,8.4vw,6rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-ink">
          <span className="sr-only">{SITE.name} — </span>I build the interface,
          the API, and <span className="text-gradient-gold">the deploy.</span>
        </h1>
      </div>
    </section>
  );
}
