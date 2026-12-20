import { ArrowRight } from 'lucide-react';
import { profile, sectionCopy } from '@/content';
import { Section, SectionHeader } from '@/components/ui/primitives';

/**
 * Home page: dark closing strip with a link to /contact/ and a mailto button.
 * Heading: sectionCopy.homeContact.
 */
export function ContactCta() {
  return (
    <Section tone="band">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeader onBand {...sectionCopy.homeContact} />
        <div className="flex shrink-0 flex-wrap gap-3">
          <a
            href="/contact/"
            className="inline-flex items-center gap-2 rounded-md bg-on-band px-5 py-2.5 text-sm font-medium text-band transition-opacity hover:opacity-90"
          >
            Contact details
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-2.5 text-sm font-medium text-on-band transition-colors hover:border-white/50"
          >
            Email me
          </a>
        </div>
      </div>
    </Section>
  );
}
