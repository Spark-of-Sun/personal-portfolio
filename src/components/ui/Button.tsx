import { cn } from '@/lib/utils';

/**
 * Link styled as a button.
 *  - variant 'primary'  solid ink (inverts in dark mode)
 *  - variant 'secondary' outlined surface
 *  - variant 'ghost'     text link with underline on hover
 * External links (http…) open in a new tab automatically.
 */
type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md';

const variants: Record<Variant, string> = {
  primary: 'bg-inverse text-on-inverse hover:bg-inverse-hover',
  secondary: 'border border-ink-300 bg-surface text-ink-900 hover:border-ink-950',
  ghost: 'text-ink-950 underline-offset-4 hover:underline',
};

const sizes: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-[13px]',
  md: 'px-5 py-2.5 text-sm',
};

export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-page',
        variant !== 'ghost' && sizes[size],
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
