export default function SectionHeader({
  number,
  label,
  title,
  description,
  className = "",
}) {
  return (
    <div className={`flex flex-col gap-5 ${className}`} data-reveal>
      <div className="flex items-center gap-3">
        <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-gold-text">
          {number}
        </span>
        <span aria-hidden="true" className="h-px w-8 bg-gold/45" />
        <span className="mono-label">{label}</span>
      </div>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-end md:gap-10">
        <h2 className="max-w-2xl text-3xl font-semibold leading-[1.08] text-ink sm:text-4xl lg:text-[2.7rem]">
          {title}
        </h2>
        {description && (
          <p className="max-w-md text-sm leading-6 text-muted md:justify-self-end">
            {description}
          </p>
        )}
      </div>

      <div className="mt-2 h-px w-full bg-hairline" />
    </div>
  );
}
