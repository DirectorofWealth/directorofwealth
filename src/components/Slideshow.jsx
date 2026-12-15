import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";
import { PROJECTS } from "../data/site";

const AUTO_MS = 6000;

export default function Slideshow() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(
    () =>
      typeof window === "undefined" ||
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [inView, setInView] = useState(true);
  const frameRef = useRef(null);
  const project = PROJECTS[active];
  const domain = new URL(project.liveUrl).hostname;
  const paused = !playing || hovered || focused || !inView;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event) => {
      if (event.matches) setPlaying(false);
    };
    query.addEventListener?.("change", onChange);
    return () => query.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    const element = frameRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % PROJECTS.length);
    }, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [paused, active]);

  const goTo = (index) => {
    const next = (index + PROJECTS.length) % PROJECTS.length;
    setActive(next);
    setAnnouncement(
      `Showing ${PROJECTS[next].name}, ${next + 1} of ${PROJECTS.length}.`,
    );
  };

  return (
    <section
      aria-labelledby="slideshow-heading"
      className="relative border-y border-hairline bg-surface/25 py-10 sm:py-12"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
          <div>
            <p className="mono-label gold-label text-[9px]">Slideshow — featured work</p>
            <h2
              id="slideshow-heading"
              className="mt-2 text-xl font-semibold tracking-[-0.03em] text-ink sm:text-2xl"
            >
              A closer look at the three builds.
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              className="icon-btn h-8 w-8"
              aria-label="Previous project"
            >
              <ArrowLeft size={14} />
            </button>

            <span
              className="min-w-[4.5rem] text-center font-mono text-[10px] tracking-[0.14em] text-muted"
              aria-hidden="true"
            >
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(PROJECTS.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => goTo(active + 1)}
              className="icon-btn h-8 w-8"
              aria-label="Next project"
            >
              <ArrowRight size={14} />
            </button>

            <button
              type="button"
              onClick={() => setPlaying((value) => !value)}
              className="icon-btn h-8 w-8"
              aria-label={playing ? "Pause the slideshow" : "Play the slideshow"}
            >
              {playing ? <Pause size={13} /> : <Play size={13} />}
            </button>
          </div>
        </div>

        <div
          ref={frameRef}
          className="mt-5 overflow-hidden rounded-xl border border-hairline bg-card"
          role="group"
          aria-roledescription="carousel"
          aria-label="Featured work"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              goTo(active - 1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              goTo(active + 1);
            }
          }}
          data-reveal
          style={{ transitionDelay: "80ms" }}
        >
          <div className="flex items-center gap-2 border-b border-hairline bg-surface/60 px-3.5 py-2">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-hairline-strong" />
              <span className="h-1.5 w-1.5 rounded-full bg-hairline-strong" />
              <span className="h-1.5 w-1.5 rounded-full bg-hairline-strong" />
            </span>
            <span className="ml-1 truncate font-mono text-[9px] text-muted">
              {domain}
            </span>
            <span className="ml-auto shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
              Slide / {project.id}
            </span>
          </div>

          <div className="relative aspect-[16/11] overflow-hidden bg-black sm:aspect-[2/1]">
            {PROJECTS.map((item, index) => {
              const isActive = index === active;
              return (
                <figure
                  key={item.name}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${PROJECTS.length}: ${item.name}`}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <img
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
                  />
                  <img
                    src={item.image}
                    alt={`${item.name} — ${item.kicker} interface`}
                    width="1600"
                    height="840"
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="relative h-full w-full object-contain"
                  />
                </figure>
              );
            })}

            {!paused && (
              <span
                key={active}
                aria-hidden="true"
                className="slideshow-progress absolute inset-x-0 bottom-0 z-10 h-0.5 origin-left bg-gold"
              />
            )}
          </div>

          <div className="flex flex-col gap-4 border-t border-hairline p-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:p-5">
            <div className="min-w-0">
              <p className="mono-label gold-label text-[9px]">{project.kicker}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-ink">
                {project.name}
              </h3>
              <p className="mt-1.5 hidden max-w-xl text-sm leading-6 text-muted sm:block">
                {project.summary}
              </p>
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-hairline bg-surface/60 px-3 py-2 text-sm font-semibold text-ink transition-colors hover:border-gold/40 hover:text-gold-text sm:self-auto"
            >
              View live
              <ArrowUpRight size={14} />
            </a>
          </div>

          <p className="sr-only" aria-live="polite">
            {announcement}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1">
            {PROJECTS.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show ${item.name}`}
                aria-current={index === active ? "true" : undefined}
                className={`rounded-md px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  index === active
                    ? "bg-gold text-gold-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                {String(index + 1).padStart(2, "0")} {item.name}
              </button>
            ))}
          </div>

          <span className="mono-label text-[9px]">
            {playing ? "Auto-playing · pauses on hover" : "Paused"}
          </span>
        </div>
      </div>
    </section>
  );
}
