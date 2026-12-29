'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { navLinks, profile } from '@/content';
import { Container } from '@/components/ui/primitives';
import { ButtonLink } from '@/components/ui/Button';
import { LogoMark } from '@/components/ui/Logo';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './ThemeToggle';

const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);

/**
 * Sticky top bar. Links come from `navLinks` in src/content/site.ts; the
 * current page's link is highlighted. The "Résumé" button is hidden when
 * profile.resumeUrl is empty.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = norm(usePathname() || '/');
  // '/' only matches the home page itself; other links match their sub-paths too.
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(norm(href)));

  useEffect(() => setOpen(false), [pathname]);

  const links = (className: string) =>
    navLinks.map((l) => (
      <a
        key={l.href}
        href={l.href}
        onClick={() => setOpen(false)}
        aria-current={isActive(l.href) ? 'page' : undefined}
        className={cn(
          'rounded-md font-medium transition-colors hover:text-foreground',
          isActive(l.href) ? 'text-foreground' : 'text-muted-foreground',
          className,
        )}
      >
        {l.label}
      </a>
    ));

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <Container className="flex h-16 items-center gap-8">
        <a
          href="/"
          className="flex min-w-0 items-center gap-2.5 rounded-md text-base font-bold tracking-tight sm:text-lg"
          aria-label={`${profile.name}, home`}
        >
          <LogoMark />
          <span className="truncate">{profile.name}</span>
        </a>

        <nav aria-label="Main" className="hidden gap-6 text-[0.9375rem] md:flex">
          {links('py-2')}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <ThemeToggle />
          {profile.resumeUrl && (
            <ButtonLink href={profile.resumeUrl} className="hidden sm:inline-flex">
              Résumé
            </ButtonLink>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex size-10 items-center justify-center rounded-md transition-colors hover:bg-accent md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="flex flex-col border-t px-5 py-3 sm:px-8 md:hidden">
          {links('py-3')}
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md py-3 font-medium text-primary sm:hidden"
            >
              Résumé
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </nav>
      )}
    </header>
  );
}
