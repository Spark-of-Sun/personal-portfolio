import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { projects, sectionCopy } from '@/content';
import { Section, SectionHeader } from '@/components/ui/primitives';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { hostOf } from '@/lib/utils';

/**
 * Home page: one plain card per project (name, summary, stack, links).
 * Full details are on /projects/ (ProjectList).
 * Content: src/content/projects.ts; heading: sectionCopy.homeProjects.
 */
export function ProjectGrid() {
  return (
    <Section>
      <SectionHeader
        {...sectionCopy.homeProjects}
        aside={
          <a
            href="/projects/"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-950 underline-offset-4 hover:underline"
          >
            All project details
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        }
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.06} className="h-full">
            <article className="flex h-full flex-col rounded-xl border border-ink-200 bg-surface p-6 transition-colors hover:border-ink-400 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="flex size-10 items-center justify-center rounded-lg border border-ink-200 text-ink-950">
                  <Icon name={p.icon} className="size-[18px]" />
                </span>
                <span className="text-right font-mono text-xs leading-5 text-ink-500">
                  {/* "Dec 2026 · AWS Amplify hackathon" shows as two lines on the card */}
                  {p.period.split(' · ').map((part) => (
                    <span key={part} className="block">
                      {part}
                    </span>
                  ))}
                </span>
              </div>

              <h3 className="display mt-6 text-3xl font-medium text-ink-950">{p.name}</h3>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-eyebrow text-ink-500">{p.title}</p>
              <p className="mt-4 leading-7 text-ink-600">{p.summary}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <li key={t} className="rounded-md border border-ink-200 bg-page px-2.5 py-1 text-xs text-ink-600">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="min-h-6 flex-1" aria-hidden="true" />

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink-200 pt-5 text-sm">
                <a
                  href={`/projects/#${p.id}`}
                  className="font-medium text-ink-950 underline-offset-4 hover:underline"
                >
                  Details
                </a>
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-ink-700 underline-offset-4 hover:text-ink-950 hover:underline"
                  >
                    {hostOf(p.liveUrl)}
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
