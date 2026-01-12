export default function SectionHeading({
  kicker,
  title,
  subtitle,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12">
      {kicker && (
        <div className="mb-4 inline-flex items-center gap-2 text-xs tracking-widest text-fg1 uppercase">
          <span className="h-[1px] w-10 bg-gold/40" />
          <span>{kicker}</span>
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight">{title}</h2>
      {subtitle && <p className="mt-3 sm:mt-4 max-w-3xl text-base sm:text-lg text-fg1 leading-relaxed">{subtitle}</p>}
    </div>
  );
}
