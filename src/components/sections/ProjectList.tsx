import { projects } from '@/content';
import { Container } from '@/components/ui/primitives';
import { ProjectLinks, ProjectShot, RoleNote } from '@/components/ui/ProjectParts';

/**
 * Projects page: each project in full. Left: name, period, stack and links.
 * Right: screenshot, summary, role and bullets. The anchor id is project.id,
 * so /projects/#cyte jumps to it. Content: src/content/projects.ts.
 */
export function ProjectList() {
  return (
    <Container className="py-6">
      {projects.map((p, i) => (
        <article
          key={p.id}
          id={p.id}
          className="grid gap-x-12 gap-y-8 border-t py-12 first:border-t-0 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
        >
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{p.name}</h2>
            <p className="mt-1 font-medium text-primary">{p.title}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ProjectLinks project={p} />
            </div>
            <dl className="mt-8 space-y-5">
              <div>
                <dt className="font-semibold">Period</dt>
                <dd className="mt-1 text-muted-foreground">
                  {p.period.split(' · ').map((part) => (
                    <span key={part} className="block">
                      {part}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Stack</dt>
                <dd className="mt-1 leading-relaxed text-muted-foreground">{p.stack.join(', ')}</dd>
              </div>
            </dl>
          </div>

          <div className="min-w-0">
            <ProjectShot project={p} eager={i === 0} />
            <p className="mt-8 max-w-prose text-lg leading-relaxed">{p.summary}</p>
            {p.role && (
              <div className="mt-6 max-w-prose">
                <RoleNote>{p.role}</RoleNote>
              </div>
            )}
            <h3 className="mt-8 text-lg font-semibold">{p.bulletsTitle ?? 'What I built'}</h3>
            <ul className="mt-3 max-w-prose list-disc space-y-3 pl-5 leading-relaxed text-muted-foreground marker:text-highlight">
              {p.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </Container>
  );
}
