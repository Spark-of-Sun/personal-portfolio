import type { Config } from 'tailwindcss';

/**
 * Design tokens.
 *
 * Colours are CSS variables (RGB channels) defined in src/app/globals.css for
 * both the light and the dark theme. Change a colour there, not here.
 * The palette follows the onekami.site theme: warm paper, an "ink" grey
 * scale and a single brush-red accent.
 */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Iowan Old Style', 'Charter', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        page: { DEFAULT: token('page'), muted: token('page-muted') },
        surface: { DEFAULT: token('surface'), hover: token('surface-hover') },
        raised: token('raised'),
        inverse: { DEFAULT: token('inverse'), hover: token('inverse-hover') },
        'on-inverse': token('on-inverse'),
        band: token('band'),
        'on-band': {
          DEFAULT: token('on-band'),
          muted: token('on-band-muted'),
          subtle: token('on-band-subtle'),
          accent: token('on-band-accent'),
        },
        brush: token('brush'),
        ink: {
          50: token('ink-50'),
          100: token('ink-100'),
          200: token('ink-200'),
          300: token('ink-300'),
          400: token('ink-400'),
          500: token('ink-500'),
          600: token('ink-600'),
          700: token('ink-700'),
          800: token('ink-800'),
          900: token('ink-900'),
          950: token('ink-950'),
        },
        brand: {
          50: token('brand-50'),
          100: token('brand-100'),
          200: token('brand-200'),
          500: token('brand-500'),
          600: token('brand-600'),
          700: token('brand-700'),
        },
        ok: { bg: token('ok-bg'), fg: token('ok-fg') },
        highlight: { DEFAULT: 'rgb(var(--highlight))', fg: token('on-highlight') },
      },
      letterSpacing: {
        eyebrow: '0.14em',
      },
      keyframes: {
        rise: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        rise: 'rise .7s cubic-bezier(.2,.7,.2,1) both',
      },
    },
  },
  plugins: [],
};

export default config;
