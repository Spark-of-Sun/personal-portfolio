import type { Metadata } from 'next';
import { pages } from '@/content';
import { pageMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { pageSections, Sections } from '@/components/sections';

/** /contact/. Header: pages.contact (src/content/pages.ts). Sections: pageSections.contact. */
export const metadata: Metadata = pageMetadata(pages.contact);

export default function ContactPage() {
  return (
    <>
      <PageHeader copy={pages.contact} />
      <Sections entries={pageSections.contact} />
    </>
  );
}
