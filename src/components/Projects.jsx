import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/site";
import { GitHubIcon } from "./SocialIcons";

export default function Projects() {
  return (
    <section id="projects" className="relative border-t border-hairline py-20 sm:py-24">
      <div className="shell">
        <div className="flex items-center gap-3" data-reveal>
          <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-gold-text">
            05
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-gold/45" />
          <span className="mono-label">Selected work</span>
        </div>

        <div
          className="mt-5 grid gap-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:gap-10"
          data-reveal
        >
          <h2 className="max-w-2xl text-3xl font-semibold leading-[1.08] text-ink sm:text-4xl lg:text-[2.7rem]">
            Three builds,{" "}
            <span className="text-gradient-gold">live and linked.</span>
          </h2>
          <p className="max-w-md text-sm leading-6 text-muted md:justify-self-end">
            Beacon, Nspire, and Haze. Open the deployed app, or read the source
            behind it.
          </p>
        </div>

        <div className="mt-7 h-px w-full bg-hairline" />

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {PROJECTS.map((project, index) => {
            const domain = new URL(project.liveUrl).hostname;

            return (
              <article
                key={project.name}
                className="group card card-hover relative flex flex-col overflow-hidden"
                data-reveal
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <div className="border-b border-hairline">
                  <div className="flex items-center gap-2 border-b border-hairline bg-surface/60 px-3.5 py-2">
                    <span aria-hidden="true" className="flex gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-hairline-strong" />
                      <span className="h-1.5 w-1.5 rounded-full bg-hairline-strong" />
                      <span className="h-1.5 w-1.5 rounded-full bg-hairline-strong" />
                    </span>
                    <span className="ml-1 truncate font-mono text-[9px] text-muted">
                      {domain}
                    </span>
                    <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                      {project.id}
                    </span>
                  </div>

                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={project.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
                    />
                    <img
                      src={project.image}
                      alt={`${project.name} — ${project.kicker} interface`}
                      width="1600"
                      height="1000"
                      loading="lazy"
                      decoding="async"
                      className="relative h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="mono-label text-[8px]">{project.kicker}</p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.03em] text-ink">
                    {project.name}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="chip px-2 py-1 text-[9px]">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex-1" />

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-hairline pt-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-gold-text"
                    >
                      View live
                      <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
                    >
                      <GitHubIcon size={14} />
                      Source
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
