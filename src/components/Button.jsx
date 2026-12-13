import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-accent text-white hover:bg-accent-dark border-transparent shadow-sm',
  secondary:
    'bg-white text-ink border-border hover:bg-surface hover:border-gray-300',
  ghost:
    'bg-transparent text-muted border-transparent hover:text-ink hover:bg-surface',
};

const SIZES = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
};

/**
 * Reusable accessible button and link component using Kesri accent tokens.
 */
export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg border font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60 ${
    VARIANTS[variant] || VARIANTS.primary
  } ${SIZES[size] || SIZES.md} ${className}`.trim();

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
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
