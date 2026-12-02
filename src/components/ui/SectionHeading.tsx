interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = "light",
  align = "left",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const alignClasses = align === "center" ? "mx-auto text-center items-center" : "items-start";

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignClasses}`}>
      <span
        className={`inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] ${
          isDark ? "text-amber-400" : "text-amber-600"
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2
        className={`font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl ${
          isDark ? "text-white" : "text-[#111315]"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`text-base leading-relaxed sm:text-lg ${isDark ? "text-slate-300" : "text-slate-600"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
