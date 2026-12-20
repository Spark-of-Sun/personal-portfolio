'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { navLinks, profile } from '@/content';
import { Container } from '@/components/ui/primitives';
import { ButtonLink } from '@/components/ui/Button';
import { LogoMark } from '@/components/ui/Logo';
import { ThemeToggle } from './ThemeToggle';

/**
 * Sticky top bar. Links come from `navLinks` in src/content/site.ts; the
 * current page's link is highlighted. The "Résumé" button is hidden when
 * profile.resumeUrl is empty.
 */
const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = norm(usePathname() || '/');
  // '/' only matches the home page itself; other links match their sub-paths too.
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(norm(href)));

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200 bg-page/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="/" className="flex items-center gap-2.5 rounded-md" aria-label={`${profile.name}, home`}>
          <LogoMark />
          <span className="text-[15px] font-semibold tracking-tight text-ink-950">{profile.name}</span>
        </a>

        <nav className="hidden items-center lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={
                'rounded-md px-3 py-2 text-sm transition-colors hover:text-ink-950 ' +
                (isActive(l.href) ? 'font-medium text-ink-950' : 'text-ink-700')
              }
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {profile.resumeUrl && (
            <ButtonLink href={profile.resumeUrl} size="sm" className="hidden sm:inline-flex">
              Résumé
            </ButtonLink>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex size-9 items-center justify-center rounded-md border border-ink-200 text-ink-800 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-ink-200 bg-page lg:hidden">
          <Container className="grid gap-1 py-3">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={
                  'rounded-md px-3 py-2.5 text-[15px] hover:bg-surface-hover ' +
                  (isActive(l.href) ? 'bg-surface-hover font-medium text-ink-950' : 'text-ink-800')
                }
              >
                {l.label}
              </a>
            ))}
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md px-3 py-2.5 text-[15px] font-medium text-ink-950 hover:bg-surface-hover sm:hidden"
              >
                Résumé
              </a>
            )}
          </Container>
        </nav>
      )}
    </header>
  );
}
