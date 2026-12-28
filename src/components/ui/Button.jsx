import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-brand text-white hover:bg-brand-hover border border-transparent shadow-sm',
  navy:
    'bg-navy text-white hover:bg-slate-800 border border-transparent',
  secondary:
    'bg-white text-navy border border-line hover:border-navy/30 hover:bg-surface',
  ghost:
    'bg-transparent text-navy border border-transparent hover:bg-surface',
  outlineLight:
    'bg-transparent text-white border border-white/25 hover:bg-white/10',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-sm sm:text-base',
};

export function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  children,
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
