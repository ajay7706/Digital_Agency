export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  dark = false,
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-5 ${
        isCentered
          ? 'mx-auto max-w-2xl items-center text-center'
          : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={isCentered ? 'space-y-3' : 'max-w-2xl space-y-3'}>
        {eyebrow && (
          <p
            className={`text-xs font-semibold uppercase tracking-[0.14em] ${
              dark ? 'text-blue-400' : 'text-brand'
            }`}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`text-3xl font-bold leading-[1.15] sm:text-4xl ${
            dark ? 'text-white' : 'text-navy'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`text-base leading-relaxed sm:text-lg ${
              dark ? 'text-slate-300' : 'text-body-slate'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && !isCentered && <div className="shrink-0">{action}</div>}
      {action && isCentered && <div className="pt-1">{action}</div>}
    </div>
  );
}
