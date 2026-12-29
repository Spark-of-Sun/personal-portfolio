import type { Metadata } from 'next';
import { pages } from '@/content';
import { pageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { Container } from '@/components/ui/primitives';
import { pageSections, Sections } from '@/components/sections';

/** /about/. Header: pages.about (src/content/pages.ts). Sections: pageSections.about. */
export const metadata: Metadata = pageMetadata(pages.about);

export default function AboutPage() {
  return (
    <>
      <PageHeader copy={pages.about} />
      <Container className="py-4">
        <Sections entries={pageSections.about} />
      </Container>
    </>
  );
}
