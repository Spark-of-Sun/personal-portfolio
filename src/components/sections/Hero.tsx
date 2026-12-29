import { profile, projects, socials } from '@/content';
import { Container } from '@/components/ui/primitives';
import { ButtonLink } from '@/components/ui/Button';
import { SocialIcon } from '@/components/ui/SocialIcon';

/** Position of each screenshot in the stack, front first. The front one sizes the box. */
const STACK = [
  'relative z-30 mt-[17%]',
  'absolute inset-x-[5%] top-[8.5%] z-20',
  'absolute inset-x-[10%] top-0 z-10',
];

/**
 * First screen: who, what and where to go next, beside the project
 * screenshots in front of the sun. Text comes from `profile`; the first three
 * `projects` supply the pictures.
 */
export function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-black bg-field text-white">
      <div
        aria-hidden="true"
        className="anim-sunrise sun absolute -bottom-40 -right-24 -z-10 size-[26rem] sm:-bottom-44 sm:right-[2%] sm:size-[38rem]"
      />
      <Container className="grid items-center gap-12 py-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-24">
        <div>
          <p className="text-lg font-semibold">
            {profile.name}
            <span className="block font-medium text-[#ff8a4a]">{profile.role}</span>
          </p>
          <h1 className="mt-6 text-[2.75rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
            {profile.heading}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/projects/" variant="highlight" size="lg">
              View projects
            </ButtonLink>
            {profile.resumeUrl && (
              <ButtonLink href={profile.resumeUrl} download variant="onDark" size="lg">
                Résumé
              </ButtonLink>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.9375rem] text-white/80">
            {profile.availability && <p>{profile.availability}</p>}
            <ul className="-ml-2.5 flex sm:ml-0">
              {socials.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    aria-label={s.label}
                    className="inline-flex size-10 items-center justify-center rounded-md transition-colors hover:bg-white/15 hover:text-white"
                  >
                    <SocialIcon name={s.icon} className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative">
          {projects.slice(0, STACK.length).map((p, i) => (
            <a
              key={p.id}
              href={`/projects/#${p.id}`}
              aria-label={`${p.name}: ${p.title}`}
              style={{ '--from': `${(i + 1) * 28}px` } as React.CSSProperties}
              className={`anim-settle block overflow-hidden rounded-xl border border-white/20 bg-black shadow-2xl shadow-black/50 ${STACK[i]}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image.src} alt="" width={1440} height={900} className="block h-auto w-full" />
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
