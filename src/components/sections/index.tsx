/**
 * Which sections each page shows, in order. The route files in src/app/
 * render `pageSections.<page>`; inner pages also render a <PageHeader> first.
 *
 *  - Reorder: move entries within a page's array.
 *  - Remove:  delete the entry.
 *  - Move a section to another page: cut it from one array, paste into another.
 *  - Add:     create a component in this folder (wrap it in <Section> or <SplitSection> from
 *             '@/components/ui/primitives'), import it here and add it to a page.
 *             Put its text in src/content/ so it stays editable without JSX.
 */
import { AboutBody } from './AboutBody';
import { AboutTeaser } from './AboutTeaser';
import { ContactCta } from './ContactCta';
import { ContactDetails } from './ContactDetails';
import { Education } from './Education';
import { Hero } from './Hero';
import { Highlights } from './Highlights';
import { ProjectRows } from './ProjectRows';
import { ProjectList } from './ProjectList';
import { Skills } from './Skills';

type SectionEntry = { key: string; Component: React.ComponentType };

export const pageSections = {
  /** / */
  home: [
    { key: 'hero', Component: Hero },
    { key: 'highlights', Component: Highlights },
    { key: 'projects', Component: ProjectRows },
    { key: 'about', Component: AboutTeaser },
    { key: 'contact', Component: ContactCta },
  ],
  /** /projects/ */
  projects: [{ key: 'list', Component: ProjectList }],
  /** /about/ */
  about: [
    { key: 'body', Component: AboutBody },
    { key: 'skills', Component: Skills },
    { key: 'education', Component: Education },
  ],
  /** /contact/ */
  contact: [{ key: 'details', Component: ContactDetails }],
} satisfies Record<string, SectionEntry[]>;

/** Renders a page's sections in order. */
export function Sections({ entries }: { entries: SectionEntry[] }) {
  return entries.map(({ key, Component }) => <Component key={key} />);
}
