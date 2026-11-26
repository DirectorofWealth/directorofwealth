import { PROJECTS } from "../data/site";

export default function Reel() {
  const project = PROJECTS[0];

  return (
    <section
      aria-labelledby="reel-heading"
      className="relative border-y border-hairline bg-surface/25 py-10 sm:py-12"
    >
      <div className="shell">
        <p className="mono-label gold-label text-[9px]">Reel — featured work</p>
        <h2
          id="reel-heading"
          className="mt-2 text-xl font-semibold tracking-[-0.03em] text-ink sm:text-2xl"
        >
          A closer look at the three builds.
        </h2>

        <div className="mt-5 overflow-hidden rounded-xl border border-hairline bg-card">
          <div className="flex items-center justify-between gap-3 border-b border-hairline bg-surface/60 px-3.5 py-2">
            <span className="font-mono text-[9px] text-muted">
              {new URL(project.liveUrl).hostname}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              Reel / {project.id}
            </span>
          </div>
          <img
            src={project.image}
            alt={`${project.name} — ${project.kicker} interface`}
            className="aspect-[2/1] w-full object-cover object-top"
          />
          <div className="border-t border-hairline p-5">
            <p className="mono-label gold-label text-[9px]">{project.kicker}</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
              {project.name}
            </h3>
            <p className="mt-1.5 text-sm leading-6 text-muted">{project.summary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
