'use client';

import { Moon, Sun } from 'lucide-react';

/**
 * Light/dark switch. Writes 'light' | 'dark' to localStorage('theme') and
 * toggles the `dark` class on <html>. The initial theme is set before paint by
 * the inline script in src/app/layout.tsx (system preference by default).
 * Both icons render and CSS picks one, so there is no flash on load.
 */
export function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark mode"
      className="inline-flex size-10 items-center justify-center rounded-md transition-colors hover:bg-accent"
    >
      <Moon className="size-4 dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
    </button>
  );
}
