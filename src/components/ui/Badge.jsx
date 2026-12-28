const tones = {
  blue: 'bg-brand-soft text-brand border-brand/20',
  navy: 'bg-navy text-white border-navy',
  neutral: 'bg-surface text-body-slate border-line',
  concept: 'bg-white text-navy border-line shadow-sm',
};

export function Badge({ tone = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
