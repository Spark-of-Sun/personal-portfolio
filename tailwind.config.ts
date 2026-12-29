import type { Config } from 'tailwindcss';

/**
 * Colours are CSS variables (RGB channels) defined in src/app/globals.css for
 * the light and the dark theme. Change a colour there, not here. Names and
 * values match newcpaa.ganpatikrsah.site.
 */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;
const pair = (name: string) => ({ DEFAULT: token(name), foreground: token(`${name}-foreground`) });

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        background: token('background'),
        foreground: token('foreground'),
        card: pair('card'),
        primary: pair('primary'),
        secondary: pair('secondary'),
        muted: pair('muted'),
        accent: pair('accent'),
        highlight: pair('highlight'),
        attention: { ...pair('attention'), border: token('attention-border') },
        border: token('border'),
        input: token('input'),
        ring: token('ring'),
        tint: token('tint'),
      },
    },
  },
  plugins: [],
};

export default config;
