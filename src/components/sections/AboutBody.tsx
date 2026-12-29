import { about, profile, sectionCopy } from '@/content';
import { SplitSection } from '@/components/ui/primitives';

/** About page: every paragraph of `about.paragraphs`, then location and languages. */
export function AboutBody() {
  return (
    <SplitSection {...sectionCopy.background}>
      <div className="max-w-prose space-y-5 text-lg leading-relaxed">
        {about.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <dl className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <dt className="font-semibold">Based in</dt>
          <dd className="mt-1 text-muted-foreground">{profile.location}</dd>
        </div>
        <div>
          <dt className="font-semibold">Languages</dt>
          <dd className="mt-1 text-muted-foreground">{profile.languages.join(', ')}</dd>
        </div>
      </dl>
    </SplitSection>
  );
}
