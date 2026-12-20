import { MapPin } from 'lucide-react';
import { sectionCopy, timeline } from '@/content';
import { Section, SectionHeader } from '@/components/ui/primitives';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';

/**
 * Education and training as vertical timelines, one column per group.
 * Content: src/content/experience.ts. Heading: sectionCopy.education.
 */
export function Education() {
  return (
    <Section id="education">
      <SectionHeader {...sectionCopy.education} />

      <div className={'mt-14 grid gap-12 ' + (timeline.length > 1 ? 'lg:grid-cols-[1.6fr_1fr]' : '')}>
        {timeline.map((group) => (
          <div key={group.name}>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-950">
              <Icon name={group.icon} className="size-4 text-brush" />
              {group.name}
            </h3>
            <ol className="mt-6 border-l border-ink-200">
              {group.items.map((item, i) => (
                <Reveal as="li" key={item.title} delay={i * 0.06} className="relative pb-10 pl-7 last:pb-0">
                  <span
                    className="absolute -left-[5px] top-1.5 size-[9px] rounded-full border-2 border-page bg-ink-400"
                    aria-hidden="true"
                  />
                  {item.period && <p className="mb-2 font-mono text-xs text-ink-500">{item.period}</p>}
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                    <h4 className="text-lg font-semibold leading-snug tracking-tight text-ink-950">{item.title}</h4>
                    {item.badge && (
                      <span className="rounded-md border border-ink-200 bg-surface px-2 py-0.5 font-mono text-xs text-ink-800">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[15px] text-ink-700">{item.organization}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-500">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {item.location}
                  </p>
                  {item.bullets && item.bullets.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-sm leading-6 text-ink-600">
                      {item.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  );
}
