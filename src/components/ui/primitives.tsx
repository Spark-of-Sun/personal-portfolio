import { cn } from '@/lib/utils';

/**
 * Small layout and typography building blocks shared by every section.
 * Change spacing or type scale here to restyle the whole site at once.
 */

/** Centred page-width wrapper. */
export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-6 lg:px-8', className)}>{children}</div>;
}

/**
 * Full-width section with a bottom hairline.
 * `tone` picks the background: page (default), muted, surface, or band (dark strip).
 */
export function Section({
  id,
  tone = 'page',
  className,
  innerClassName,
  label,
  children,
}: {
  id?: string;
  tone?: 'page' | 'muted' | 'surface' | 'band';
  className?: string;
  innerClassName?: string;
  /** Accessible name when the section has no visible heading. */
  label?: string;
  children: React.ReactNode;
}) {
  const tones = {
    page: '',
    muted: 'bg-page-muted',
    surface: 'bg-surface',
    band: 'bg-band text-on-band dark:border-t dark:border-white/10',
  };
  return (
    <section id={id} aria-label={label} className={cn('border-b border-ink-200', tones[tone], className)}>
      <Container className={cn('py-16 sm:py-20 md:py-28', innerClassName)}>{children}</Container>
    </section>
  );
}

/** Mono, uppercase label with a brush-red dot. */
export function Eyebrow({ children, onBand = false }: { children: React.ReactNode; onBand?: boolean }) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-eyebrow',
        onBand ? 'text-on-band-subtle' : 'text-ink-500',
      )}
    >
      <span className="size-1.5 rounded-full bg-brush" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Eyebrow + serif H2 + optional lead paragraph, with an optional right-side slot. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  aside,
  onBand = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  aside?: React.ReactNode;
  onBand?: boolean;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-3xl">
        <div className="mb-5">
          <Eyebrow onBand={onBand}>{eyebrow}</Eyebrow>
        </div>
        <h2
          className={cn(
            'text-balance text-3xl font-medium leading-tight md:text-[2.75rem] md:leading-[1.08]',
            onBand ? 'text-on-band' : 'text-ink-950',
          )}
        >
          {title}
        </h2>
        {lead && (
          <p
            className={cn(
              'mt-5 max-w-2xl text-pretty text-base leading-7 md:text-lg md:leading-8',
              onBand ? 'text-on-band-muted' : 'text-ink-600',
            )}
          >
            {lead}
          </p>
        )}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}
