import { cn } from '@/lib/utils';

/**
 * Layout and typography building blocks shared by every section.
 * Change spacing or type scale here to restyle the whole site at once.
 */

/** Centred page-width wrapper. */
export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-5 sm:px-8', className)}>{children}</div>;
}

/** Full-width section. `tone`: page (default), tint (soft panel) or band (dark in both themes). */
export function Section({
  id,
  tone = 'page',
  className,
  children,
}: {
  id?: string;
  tone?: 'page' | 'tint' | 'band';
  className?: string;
  children: React.ReactNode;
}) {
  const tones = { page: '', tint: 'bg-tint', band: 'on-dark bg-black bg-field-deep text-white' };
  return (
    <section id={id} className={tones[tone]}>
      <Container className={cn('py-16 sm:py-24', className)}>{children}</Container>
    </section>
  );
}

/** Section heading. */
export function H2({ className, children }: { className?: string; children: React.ReactNode }) {
  return <h2 className={cn('text-3xl font-bold tracking-tight sm:text-4xl', className)}>{children}</h2>;
}

/** Heading on the left, content on the right; stacks on small screens. Used on inner pages. */
export function SplitSection({
  id,
  title,
  lead,
  children,
}: {
  id?: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="grid gap-x-12 gap-y-6 border-t py-12 first:border-t-0 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
    >
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        {lead && <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">{lead}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/** Inline text link in the accent colour's weight. */
export const textLink = 'font-semibold underline decoration-1 underline-offset-4 hover:decoration-2';
