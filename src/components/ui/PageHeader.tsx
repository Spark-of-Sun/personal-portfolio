import type { HeadingCopy } from '@/content/types';
import { Container } from './primitives';

/**
 * Dark top of every inner page (Projects, About, Contact) with the sun rising
 * in the corner. Text comes from `pages` in src/content/pages.ts.
 */
export function PageHeader({ copy }: { copy: HeadingCopy }) {
  return (
    <div className="on-dark relative isolate overflow-hidden bg-black bg-field text-white">
      <div
        aria-hidden="true"
        className="anim-sunrise sun absolute -bottom-44 right-6 -z-10 size-56 lg:-bottom-52 lg:right-[4%] lg:size-[21rem]"
      />
      <Container className="pb-20 pt-14 sm:py-20">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{copy.title}</h1>
        {copy.lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">{copy.lead}</p>}
      </Container>
    </div>
  );
}
