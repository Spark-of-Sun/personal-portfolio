'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

/**
 * Light/dark switch. Writes 'light' | 'dark' to localStorage('theme') and
 * toggles the `dark` class on <html>. The initial theme is set before paint
 * by the inline script in src/app/layout.tsx (system preference by default).
 */
export function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="relative inline-flex h-7 w-[52px] shrink-0 items-center rounded-full border border-ink-200 bg-surface transition-colors hover:border-ink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
    >
      <span
        aria-hidden="true"
        className={`absolute left-[3px] flex size-5 items-center justify-center rounded-full bg-inverse text-on-inverse transition-transform duration-200 ${
          dark ? 'translate-x-[24px]' : ''
        }`}
      >
        {dark === null ? null : dark ? <Moon className="size-3" /> : <Sun className="size-3" />}
      </span>
    </button>
  );
}
