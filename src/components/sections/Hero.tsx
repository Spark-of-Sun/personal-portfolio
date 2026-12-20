import { ArrowRight } from 'lucide-react';
import { profile, socials } from '@/content';
import { Container, Eyebrow } from '@/components/ui/primitives';
import { ButtonLink } from '@/components/ui/Button';
import { SocialIcon } from '@/components/ui/SocialIcon';

/**
 * First screen. Text comes from `profile` (eyebrow, heading, headingMuted,
 * intro, availability, resumeUrl) and icons from `socials`.
 */
export function Hero() {
  return (
    <section id="top" className="site-grid border-b border-ink-200">
      <Container className="pb-20 pt-16 md:pt-24 lg:pb-28">
        <div className="max-w-4xl">
          <div className="rise">
            <Eyebrow>{profile.eyebrow}</Eyebrow>
          </div>

          <h1 className="rise d-1 mt-7 text-balance text-[2.5rem] font-medium sm:text-5xl leading-[1.02] text-ink-950 md:text-[4rem] md:leading-[1]">
            {profile.heading}
            {profile.headingMuted && (
              <span className="mt-2 block text-[0.62em] leading-[1.1] italic text-ink-400">
                {profile.headingMuted}
              </span>
            )}
          </h1>

          <p className="rise d-2 mt-7 max-w-xl text-base leading-7 sm:text-lg sm:leading-8 text-ink-600">{profile.intro}</p>

          <div className="rise d-3 mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/projects/">
              See the projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </ButtonLink>
            {profile.resumeUrl && (
              <ButtonLink href={profile.resumeUrl} variant="secondary">
                Download résumé
              </ButtonLink>
            )}
          </div>

          <div className="rise d-4 mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-ink-500">
            {profile.availability && (
              <span className="inline-flex items-center gap-2">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok-fg/60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-ok-fg" />
                </span>
                {profile.availability}
              </span>
            )}
            <span className="flex items-center gap-1">
              {socials.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={s.label}
                  className="inline-flex size-8 items-center justify-center rounded-md text-ink-600 transition-colors hover:bg-surface-hover hover:text-ink-950"
                >
                  <SocialIcon name={s.icon} className="size-4" />
                </a>
              ))}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
