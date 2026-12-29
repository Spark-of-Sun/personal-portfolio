import { cn } from '@/lib/utils';

/**
 * Link styled as a button, same look as the CPAA site.
 *  - 'primary'   orange, for page backgrounds
 *  - 'outline'   bordered, for page backgrounds
 *  - 'highlight' bright orange, for the dark bands
 *  - 'onDark'    white outline, for the dark bands
 * External links (http…) open in a new tab automatically.
 */
type Variant = 'primary' | 'outline' | 'highlight' | 'onDark';
type Size = 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: 'bg-primary fill-sun text-primary-foreground hover:brightness-110 dark:hover:brightness-95',
  outline: 'border border-input bg-card text-foreground hover:bg-accent',
  highlight: 'bg-highlight fill-glow text-highlight-foreground hover:brightness-105',
  onDark: 'border border-white/50 text-white hover:bg-white/15',
};

const sizes: Record<Size, string> = {
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-base',
};

/** Shared classes, for <button> elements that should match ButtonLink. */
export function buttonClass(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(
    'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md font-semibold',
    'transition-[color,background-color,border-color,filter,transform] duration-150 active:scale-[0.97]',
    variants[variant],
    sizes[size],
    className,
  );
}

export function ButtonLink({
  href,
  variant,
  size,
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
      className={buttonClass(variant, size, className)}
      {...rest}
    >
      {children}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
