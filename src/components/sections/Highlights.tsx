import { highlights } from '@/content';
import { Container } from '@/components/ui/primitives';

/** Row of short facts under the hero. Content: `highlights` in src/content/profile.ts (2–4 items). */
export function Highlights() {
  if (highlights.length === 0) return null;
  return (
    <section aria-label="Highlights" className="border-b bg-tint">
      <Container>
        <ul className="grid gap-x-10 gap-y-7 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <li key={h.title}>
              <p className="text-lg font-bold leading-snug tracking-tight">{h.title}</p>
              <p className="mt-1 leading-relaxed text-muted-foreground">{h.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
