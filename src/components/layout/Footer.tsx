import { navLinks, profile, projects, socials } from '@/content';
import { Container } from '@/components/ui/primitives';
import { LogoMark } from '@/components/ui/Logo';
import { SocialIcon } from '@/components/ui/SocialIcon';

/**
 * Site footer: mark + one-line bio, then three link columns
 * (pages from navLinks, live projects, socials).
 */
export function Footer() {
  const year = new Date().getFullYear();
  const live = projects.filter((p) => p.liveUrl);

  return (
    <footer className="bg-page">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark />
            <span className="text-[15px] font-semibold tracking-tight text-ink-950">{profile.name}</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-ink-500">{profile.headline}</p>
          <p className="mt-1 text-sm text-ink-500">{profile.location}</p>
        </div>

        <FooterColumn title="Pages">
          {navLinks.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </FooterColumn>

        {live.length > 0 && (
          <FooterColumn title="Live projects">
            {live.map((p) => (
              <FooterLink key={p.id} href={p.liveUrl} external>
                {p.name}
              </FooterLink>
            ))}
          </FooterColumn>
        )}

        <FooterColumn title="Elsewhere">
          {socials.map((s) => (
            <FooterLink key={s.href} href={s.href} external={s.href.startsWith('http')}>
              <SocialIcon name={s.icon} className="size-3.5" />
              {s.label}
            </FooterLink>
          ))}
        </FooterColumn>
      </Container>

      <div className="border-t border-ink-200">
        <Container className="flex flex-col gap-2 py-6 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}
          </p>
          <p className="font-mono">Next.js · Tailwind CSS · Cloudflare Pages</p>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="font-mono text-[11px] font-medium uppercase tracking-eyebrow text-ink-400">{title}</p>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="inline-flex items-center gap-2 text-sm text-ink-700 transition-colors hover:text-ink-950"
      >
        {children}
      </a>
    </li>
  );
}
