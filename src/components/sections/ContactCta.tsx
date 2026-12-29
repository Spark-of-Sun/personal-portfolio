import { profile, sectionCopy } from '@/content';
import { H2, Section } from '@/components/ui/primitives';
import { ButtonLink } from '@/components/ui/Button';

/** Home page: dark closing strip. Text: sectionCopy.homeContact. */
export function ContactCta() {
  return (
    <Section tone="band" className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <H2>{sectionCopy.homeContact.title}</H2>
        <p className="mt-4 text-lg leading-relaxed text-white/85">{sectionCopy.homeContact.lead}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={`mailto:${profile.email}`} variant="highlight" size="lg">
          Email me
        </ButtonLink>
        <ButtonLink href="/contact/" variant="onDark" size="lg">
          All contact details
        </ButtonLink>
      </div>
    </Section>
  );
}
