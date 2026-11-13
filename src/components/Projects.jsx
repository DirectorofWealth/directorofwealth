import { PROJECTS } from "../data/site";

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="shell">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-gold-text">
            05
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-gold/45" />
          <span className="mono-label">Selected work</span>
        </div>

        <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-[1.08] text-ink sm:text-4xl">
          Three builds, <span className="text-gradient-gold">live and linked.</span>
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <article key={project.name} className="card overflow-hidden">
              <img
                src={project.image}
                alt={`${project.name} — ${project.kicker} interface`}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top"
              />
              <div className="p-5">
                <p className="mono-label text-[8px]">{project.kicker}</p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-ink">
                  {project.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{project.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
