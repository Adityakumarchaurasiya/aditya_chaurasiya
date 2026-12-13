/**
 * Standardized editorial section header pairing JetBrains Mono eyebrows with Instrument Serif headings.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  as = 'h2',
  className = '',
}) {
  const HeadingTag = as;

  return (
    <header className={`mb-10 max-w-2xl ${className}`.trim()}>
      {eyebrow && (
        <p className="mb-2 font-mono text-xs font-medium uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
      )}
      <HeadingTag className="font-display text-3xl tracking-tight text-ink sm:text-4xl">
        {title}
      </HeadingTag>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-muted">{subtitle}</p>
      )}
    </header>
  );
}
