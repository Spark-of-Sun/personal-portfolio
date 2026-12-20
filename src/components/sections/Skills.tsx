import { about, sectionCopy, skillGroups } from '@/content';
import { Section, SectionHeader } from '@/components/ui/primitives';
import { Icon } from '@/components/ui/Icon';

/**
 * Skill groups in a hairline grid (one cell per group), followed by a
 * highlighted "Currently learning" cell when about.learning is non-empty.
 * Content: src/content/skills.ts and `about.learning` in src/content/profile.ts.
 * Heading: sectionCopy.skills (src/content/pages.ts).
 */
export function Skills() {
  return (
    <Section id="skills" tone="muted">
      <SectionHeader {...sectionCopy.skills} />

      <ol className="mt-14 grid gap-px overflow-hidden rounded-xl border border-ink-200 bg-ink-200 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <li key={g.name} className="flex flex-col bg-surface p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-ink-400">{String(i + 1).padStart(2, '0')}</span>
              <span className="h-px flex-1 bg-ink-200" aria-hidden="true" />
              <Icon name={g.icon} className="size-4 text-ink-500" />
            </div>
            <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink-950">{g.name}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <li key={s} className="rounded-md border border-ink-200 bg-page px-2.5 py-1 text-xs text-ink-700">
                  {s}
                </li>
              ))}
            </ul>
          </li>
        ))}
        {about.learning.length > 0 && (
          <li className="flex flex-col bg-brand-50 p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-brand-700">Now</span>
              <span className="h-px flex-1 bg-brand-200" aria-hidden="true" />
              <Icon name="book" className="size-4 text-brand-700" />
            </div>
            <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink-950">Currently learning</h3>
            {about.learningNote && <p className="mt-1 text-sm text-ink-600">{about.learningNote}</p>}
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.learning.map((t) => (
                <li key={t} className="rounded-md border border-brand-200 bg-surface px-2.5 py-1 text-xs text-brand-700">
                  {t}
                </li>
              ))}
            </ul>
          </li>
        )}
      </ol>
    </Section>
  );
}
