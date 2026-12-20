import type { HeadingCopy } from '@/content/types';
import { Container, Eyebrow } from './primitives';

/**
 * Top of every inner page (Projects, About, Contact): grid background,
 * eyebrow, serif <h1> and lead. Text comes from `pages` in src/content/pages.ts.
 */
export function PageHeader({ copy }: { copy: HeadingCopy }) {
  return (
    <section className="site-grid border-b border-ink-200">
      <Container className="pb-14 pt-14 md:pb-20 md:pt-20">
        <div className="rise">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
        </div>
        <h1 className="rise d-1 mt-6 max-w-4xl text-balance text-[2.25rem] font-medium leading-[1.08] text-ink-950 sm:text-5xl md:text-[3.5rem]">
          {copy.title}
        </h1>
        {copy.lead && (
          <p className="rise d-2 mt-6 max-w-2xl text-pretty text-base leading-7 text-ink-600 sm:text-lg sm:leading-8">
            {copy.lead}
          </p>
        )}
      </Container>
    </section>
  );
}
