export function SectionHeading({
  kicker,
  title,
  description,
  align = "center",
}: {
  kicker: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignClass = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      <p className="font-mono text-xs tracking-[0.3em] text-cyan-400 uppercase">
        {"//"} {kicker}
      </p>
      <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-lg leading-relaxed text-slate-400">
          {description}
        </p>
      ) : null}
    </div>
  );
}
