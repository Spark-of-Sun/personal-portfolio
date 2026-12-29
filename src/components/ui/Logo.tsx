import { cn } from '@/lib/utils';

/**
 * Site mark: a "G" on the orange sun. The same mark is exported to
 * public/icon.svg, favicon.ico, apple-icon.png and og.png by
 * scripts/generate-brand-assets.py, which also prints the path below.
 */
const G =
  'M16.62 24.5Q13.9 24.5 12.03 23.45Q10.17 22.41 9.21 20.52Q8.25 18.63 8.25 16.09Q8.25 13.54 9.2 11.61Q10.16 9.67 11.97 8.59Q13.79 7.5 16.37 7.5Q18.11 7.5 19.6 8.03Q21.08 8.57 22.16 9.67Q23.24 10.78 23.75 12.48L19.62 13.49Q19.28 12.2 18.45 11.6Q17.62 10.99 16.4 10.99Q15.15 10.99 14.28 11.61Q13.41 12.22 12.97 13.37Q12.54 14.52 12.54 16.15Q12.54 17.55 12.92 18.65Q13.3 19.76 14.2 20.38Q15.1 21.01 16.65 21.01Q17.39 21.01 18.28 20.79Q19.17 20.57 19.82 19.93V17.32L21.41 18.32H15.41V15.02H23.75V21.75Q22.67 22.92 21.38 23.52Q20.08 24.11 18.83 24.31Q17.58 24.5 16.62 24.5Z';

export function LogoMark({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn('sun inline-block size-8 shrink-0', className)}>
      <svg viewBox="0 0 32 32" className="size-full">
        <path fill="#150a04" d={G} />
      </svg>
    </span>
  );
}
