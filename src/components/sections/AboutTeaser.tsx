import { ArrowRight } from 'lucide-react';
import { about, sectionCopy } from '@/content';
import { Section, SectionHeader } from '@/components/ui/primitives';
import { Reveal } from '@/components/ui/Reveal';

/**
 * Home page: short About block (first paragraph of `about.paragraphs`)
 * with a link to /about/. Heading: sectionCopy.homeAbout.
 */
export function AboutTeaser() {
  return (
    <Section tone="muted">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <SectionHeader {...sectionCopy.homeAbout} />
        <Reveal className="lg:pt-12">
          <p className="text-pretty text-lg leading-8 text-ink-700">{about.paragraphs[0]}</p>
          <a
            href="/about/"
            className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-950 underline-offset-4 hover:underline"
          >
            More about me, skills and education
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
