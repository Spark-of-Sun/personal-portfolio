import { pageSections, Sections } from '@/components/sections';

/** Home (/). Sections: pageSections.home in src/components/sections/index.tsx. */
export default function HomePage() {
  return <Sections entries={pageSections.home} />;
}
