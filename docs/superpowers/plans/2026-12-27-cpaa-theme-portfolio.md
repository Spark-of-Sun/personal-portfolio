# CPAA-theme Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Execution: native, in session (user delegated the choices).

**Goal:** Restyle ganpatikrsah.site in the CPAA theme with real project screenshots.
**Architecture:** Keep Next 14 static export and `src/content`; replace tokens, primitives and sections. No scroll-triggered hiding, so framer-motion is removed.
**Tech Stack:** Next 14.2, Tailwind 3.4, next/font/local.
**Spec:** docs/superpowers/specs/2026-12-27-cpaa-theme-portfolio-design.md

## Global Constraints
- Token values copied from CPAA `frontend/app/globals.css` (`--primary #c74300 / #ff8a4a`, `--highlight #f0641e`, `--tint #faf6f3 / #111111`, ...).
- Font: Schibsted Grotesk 400-800, self-hosted, OFL text included.
- CSP `default-src 'self'`: no external assets.
- No new claims. CPAA role text comes from CPAA's About page.
- No push, no merge to `main`.

## Review Focus
- JavaScript off: every section visible.
- 375 px wide: no horizontal scroll, long email addresses wrap.
- Reduced motion: sun and hero appear without movement.
- Light mode: text on dark bands keeps contrast; buttons on the hero stay readable.
- `/projects/#cpaa` lands with the title below the sticky header.

### Task 1: Assets
- [x] `src/app/fonts/` woff2 x2 + OFL.txt; `public/projects/{cyte,cpaa,sheltertonight}.webp` 1440x900, each under 150 KB.
- [x] Rewrite `scripts/generate-brand-assets.py`: G on an orange sun; icon.svg, favicon.ico, apple-icon.png, og.png 1200x630.

### Task 2: Theme and shared UI
- [x] `globals.css`, `tailwind.config.ts`, `layout.tsx` font; `Button` variants `primary | highlight | outline | onDark | ghost`; `Container`, `Section(tone: page|tint|band)`, `SplitSection(title, lead, children, id)`; `PageHeader`, `Logo`, `Navbar`, `Footer`, `ThemeToggle`.
- [x] Types: drop `eyebrow` from `HeadingCopy`; `Project` gains `image: {src, alt}`, `role?: string`.

### Task 3: Pages
- [x] Home: Hero, Highlights, ProjectRows, AboutTeaser (skills summary), ContactCta. Projects: ProjectList. About: AboutBody, Skills, Education. Contact: ContactDetails.
- [x] Remove Reveal, ProjectGrid and framer-motion. Update README.

### Task 4: Verify
- [x] `npm run build`, `npm run lint`, `npx tsc --noEmit` clean.
- [x] Browser check of 4 pages x light/dark x 1280/375: overflow, contrast, broken images, console errors, JS off, anchors; look at the screenshots.
