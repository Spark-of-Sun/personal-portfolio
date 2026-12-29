import { projects, sectionCopy } from '@/content';
import { H2, Section, textLink } from '@/components/ui/primitives';
import { ProjectLinks, ProjectShot, RoleNote } from '@/components/ui/ProjectParts';

/**
 * Home page: one wide row per project (screenshot, what it does, links).
 * Full details are on /projects/ (ProjectList).
 */
export function ProjectRows() {
  return (
    <Section>
      <H2>{sectionCopy.homeProjects.title}</H2>
      <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted-foreground">{sectionCopy.homeProjects.lead}</p>

      <div className="mt-12 space-y-16 sm:space-y-24">
        {projects.map((p) => (
          <article key={p.id} className="grid items-center gap-x-14 gap-y-7 lg:grid-cols-[1.35fr_1fr]">
            <ProjectShot project={p} />
            <div>
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{p.name}</h3>
              <p className="mt-1 font-medium text-primary">{p.title}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{p.summary}</p>
              {p.role && (
                <div className="mt-5">
                  <RoleNote>{p.role}</RoleNote>
                </div>
              )}
              <p className="mt-5 text-sm font-medium">{p.stack.join(', ')}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <ProjectLinks project={{ ...p, repoUrl: '' }} />
                <a href={`/projects/#${p.id}`} className={textLink}>
                  How it’s built<span className="sr-only">: {p.name}</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
