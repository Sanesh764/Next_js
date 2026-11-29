interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  index,
  label,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 border-b border-taupe/45 pb-8">
      <div className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.14em] uppercase text-muted-brown">
        <span className="font-mono text-[11px] text-muted-brown">{index}</span>
        <span aria-hidden="true" className="h-px w-5 bg-taupe" />
        <span>{label}</span>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="max-w-2xl font-serif text-3xl leading-[1.15] tracking-tight text-espresso sm:text-4xl lg:text-[2.65rem]">
          {title}
        </h2>
        {description ? (
          <p className="max-w-md text-sm leading-relaxed text-muted-brown sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
