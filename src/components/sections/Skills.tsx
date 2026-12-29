import { about, sectionCopy, skillGroups } from '@/content';
import { SplitSection } from '@/components/ui/primitives';

/**
 * About page: one row per skill group, then "Currently learning" when
 * about.learning is non-empty. Content: src/content/skills.ts and profile.ts.
 */
export function Skills() {
  const rows = [
    ...skillGroups.map((g) => ({ ...g, now: false })),
    ...(about.learning.length > 0 ? [{ name: 'Currently learning', skills: about.learning, now: true }] : []),
  ];
  return (
    <SplitSection id="skills" {...sectionCopy.skills}>
      <dl className="space-y-7">
        {rows.map((g) => (
          <div key={g.name} className="grid gap-x-8 gap-y-3 sm:grid-cols-[11rem_1fr]">
            <dt className="pt-1 font-semibold">{g.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li
                    key={s}
                    className={
                      'rounded-md px-3 py-1 text-[0.9375rem] font-medium ' +
                      (g.now ? 'bg-attention text-attention-foreground' : 'bg-secondary text-secondary-foreground')
                    }
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </SplitSection>
  );
}
