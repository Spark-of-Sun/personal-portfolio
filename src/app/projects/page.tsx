import type { Metadata } from 'next';
import { pages } from '@/content';
import { pageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { pageSections, Sections } from '@/components/sections';

/** /projects/. Header: pages.projects (src/content/pages.ts). Sections: pageSections.projects. */
export const metadata: Metadata = pageMetadata(pages.projects);

export default function ProjectsPage() {
  return (
    <>
      <PageHeader copy={pages.projects} />
      <Sections entries={pageSections.projects} />
    </>
  );
}
