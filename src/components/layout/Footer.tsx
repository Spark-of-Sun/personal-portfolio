import { navLinks, profile, projects, socials } from '@/content';
import { Container } from '@/components/ui/primitives';
import { LogoMark } from '@/components/ui/Logo';

/** Site footer: mark and role, then pages, live projects and social links. */
export function Footer() {
  const columns = [
    { title: 'Pages', links: navLinks.map((l) => [l.label, l.href]) },
    { title: 'Projects', links: projects.filter((p) => p.liveUrl).map((p) => [p.name, p.liveUrl]) },
    { title: 'Elsewhere', links: socials.map((s) => [s.label, s.href]) },
  ].filter((c) => c.links.length > 0);

  return (
    <footer className="mt-auto border-t bg-muted">
      <Container className="grid gap-10 py-14 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <p className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
            <LogoMark /> {profile.name}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {profile.role} in {profile.location}
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((c) => (
            <div key={c.title}>
              <p className="text-sm font-semibold">{c.title}</p>
              <ul className="mt-2 text-sm">
                {c.links.map(([label, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="inline-block py-1.5 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {label}
                      {href.startsWith('http') && <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
