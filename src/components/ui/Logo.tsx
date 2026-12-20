import { cn } from '@/lib/utils';

/**
 * Site mark: a serif "G" with a brush-red dot on an ink tile.
 * The same mark is exported to public/icon.svg, favicon.ico, apple-icon.png
 * and og.png by scripts/generate-brand-assets.py. If you change the design
 * here, update that script too so the favicon matches.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-ink-900 dark:bg-ink-100 dark:ring-1 dark:ring-ink-300',
        className,
      )}
    >
      <span className="font-serif text-[21px] font-medium leading-none text-page dark:text-ink-950 -translate-x-[3px] translate-y-[1px]">
        G
      </span>
      <span className="absolute bottom-[8px] right-[5px] size-[5px] rounded-full bg-[#e5544a]" />
    </span>
  );
}
