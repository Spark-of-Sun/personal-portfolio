import { about, sectionCopy, skillGroups } from '@/content';
import { H2, Section, textLink } from '@/components/ui/primitives';

/** Home page: short about text beside the skill groups, with a link to /about/. */
export function AboutTeaser() {
  return (
    <Section tone="tint" className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <H2>{sectionCopy.homeAbout.title}</H2>
        {about.paragraphs.slice(1).map((p) => (
          <p key={p} className="mt-5 max-w-prose text-lg leading-relaxed text-muted-foreground">
            {p}
          </p>
        ))}
        <p className="mt-6">
          <a href="/about/" className={textLink}>
            More about me
          </a>
        </p>
      </div>
      <dl className="divide-y border-y">
        {skillGroups.map((g) => (
          <div key={g.name} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[11rem_1fr]">
            <dt className="font-semibold">{g.name}</dt>
            <dd className="leading-relaxed text-muted-foreground">{g.skills.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
