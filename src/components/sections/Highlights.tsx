import { highlights } from '@/content';
import { Container } from '@/components/ui/primitives';
import { Icon } from '@/components/ui/Icon';

/**
 * Strip of short facts under the hero. Content: `highlights` in
 * src/content/profile.ts. Works with 2–4 items.
 */
export function Highlights() {
  if (highlights.length === 0) return null;
  return (
    <section aria-label="Highlights" className="border-b border-ink-200 bg-surface">
      <Container>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h, i) => (
            <li
              key={h.title}
              className={
                'flex items-start gap-3.5 py-6 lg:border-l lg:border-ink-200 lg:px-6 lg:first:border-l-0 lg:first:pl-0 ' +
                (i > 0 ? 'border-t border-ink-200 lg:border-t-0 ' : '') +
                (i === 1 ? 'sm:border-t-0 ' : '')
              }
            >
              <Icon name={h.icon} className="mt-0.5 size-[18px] shrink-0 text-brush" />
              <p className="text-sm leading-6">
                <span className="block font-semibold text-ink-950">{h.title}</span>
                <span className="text-ink-500">{h.detail}</span>
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
