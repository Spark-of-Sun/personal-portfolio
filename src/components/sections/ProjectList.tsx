import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '@/content';
import { Container } from '@/components/ui/primitives';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { hostOf } from '@/lib/utils';

/**
 * Projects page: each project as a plain two-column entry. Left: period,
 * links and stack. Right: name, summary and bullets. Anchor id = project.id,
 * so /projects/#cyte jumps to it. Content: src/content/projects.ts.
 */
export function ProjectList() {
  return (
    <section aria-label="Project details" className="border-b border-ink-200">
      <Container>
        {projects.map((p, i) => (
          <Reveal key={p.id}>
            <article
              id={p.id}
              className={'grid scroll-mt-20 gap-8 py-14 md:py-20 lg:grid-cols-[17rem_1fr] lg:gap-16 ' + (i > 0 ? 'border-t border-ink-200' : '')}
            >
              <aside className="order-2 space-y-6 lg:order-1">
                <dl className="space-y-5 text-sm">
                  <div>
                    <dt className="font-mono text-[10px] font-medium uppercase tracking-eyebrow text-ink-400">Period</dt>
                    <dd className="mt-1 text-ink-900">{p.period}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] font-medium uppercase tracking-eyebrow text-ink-400">Stack</dt>
                    <dd>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {p.stack.map((t) => (
                          <li
                            key={t}
                            className="rounded-md border border-ink-200 bg-surface px-2.5 py-1 text-xs text-ink-600"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
                {(p.liveUrl || p.repoUrl) && (
                  <div className="flex flex-wrap gap-3">
                    {p.liveUrl && (
                      <ButtonLink href={p.liveUrl} size="sm">
                        Visit {hostOf(p.liveUrl)}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </ButtonLink>
                    )}
                    {p.repoUrl && (
                      <ButtonLink href={p.repoUrl} size="sm" variant="secondary">
                        <Github className="size-3.5" aria-hidden="true" />
                        Source
                      </ButtonLink>
                    )}
                  </div>
                )}
              </aside>

              <div className="order-1 min-w-0 lg:order-2">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg border border-ink-200 text-ink-950">
                    <Icon name={p.icon} className="size-[18px]" />
                  </span>
                  <p className="font-mono text-[11px] uppercase tracking-eyebrow text-ink-500">{p.title}</p>
                </div>
                <h2 className="mt-6 text-4xl font-medium text-ink-950 md:text-5xl">{p.name}</h2>
                <p className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-ink-700">{p.summary}</p>
                <ul className="mt-8 max-w-2xl space-y-4 text-[15px] leading-7 text-ink-700">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-[13px] h-px w-3 shrink-0 bg-brush" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
