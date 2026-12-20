# Ganpati Kumar Sah — Personal Portfolio

Source for [ganpatikrsah.site](https://ganpatikrsah.site): the portfolio of Ganpati Kumar Sah, Full-Stack AI/ML Engineer, Bengaluru.

Static multi-page Next.js 14 site (App Router, `output: 'export'`), TypeScript, Tailwind CSS 3. Hosted on Cloudflare Pages; every push to `main` deploys.

The visual theme follows [onekami.site](https://onekami.site): warm paper background, an "ink" grey scale, one brush-red accent, Source Serif 4 headings, Inter body text and JetBrains Mono labels, with a light and a dark mode.

```bash
npm ci
npm run dev       # http://localhost:3000
npm run build     # static site in ./out
npm run lint
```

---

## Pages

| URL | Route file | Header copy | Sections |
| --- | --- | --- | --- |
| `/` | `src/app/page.tsx` | Hero (text in `profile`) | `pageSections.home` |
| `/projects/` | `src/app/projects/page.tsx` | `pages.projects` | `pageSections.projects` |
| `/about/` | `src/app/about/page.tsx` | `pages.about` | `pageSections.about` |
| `/contact/` | `src/app/contact/page.tsx` | `pages.contact` | `pageSections.contact` |

`pages` lives in `src/content/pages.ts`, `pageSections` in `src/components/sections/index.tsx`.

---

## Where things live

```
src/
├── content/                 ← ALL text, links and data. Edit these to change the site.
│   ├── types.ts             Shared types (what fields each entry needs)
│   ├── profile.ts           Name, role, hero copy, emails, phone, socials, highlights, about
│   ├── projects.ts          Projects (Home cards + Projects page)
│   ├── skills.ts            Skill groups (About page)
│   ├── experience.ts        Education & training timelines (About page)
│   ├── pages.ts             Page headers + SEO per page, and section headings
│   ├── site.ts              Site-wide SEO metadata and navbar links
│   └── index.ts             Re-exports everything: import { profile } from '@/content'
│
├── components/
│   ├── sections/            One file per page section
│   │   ├── index.tsx        ← Which sections each page shows, in order
│   │   ├── Hero.tsx         Home: heading, intro, buttons, links
│   │   ├── Highlights.tsx   Home: four-up fact strip
│   │   ├── ProjectGrid.tsx  Home: plain project cards
│   │   ├── AboutTeaser.tsx  Home: first about paragraph + link to /about/
│   │   ├── ContactCta.tsx   Home: dark closing strip + link to /contact/
│   │   ├── ProjectList.tsx  Projects page: full details per project
│   │   ├── AboutBody.tsx    About page: paragraphs + facts card
│   │   ├── Skills.tsx       About page: skills grid + currently learning
│   │   ├── Education.tsx    About page: education & training timelines
│   │   └── ContactDetails.tsx Contact page: both emails, phone, socials
│   ├── layout/
│   │   ├── Navbar.tsx       Highlights the current page
│   │   ├── Footer.tsx
│   │   └── ThemeToggle.tsx
│   └── ui/                  Reusable building blocks
│       ├── PageHeader.tsx   Header (eyebrow + h1 + lead) of every inner page
│       ├── primitives.tsx   Container, Section, Eyebrow, SectionHeader
│       ├── Button.tsx       ButtonLink (primary / secondary / ghost)
│       ├── Icon.tsx         ← Icon name → Lucide icon map used by content files
│       ├── SocialIcon.tsx   Icons for social links
│       ├── Logo.tsx         The "G." mark in the navbar and footer
│       └── Reveal.tsx       Scroll-in animation wrapper
│
├── app/                     One folder per page (see "Pages")
│   ├── layout.tsx           Fonts, site metadata, JSON-LD, theme script, Navbar/Footer
│   ├── globals.css          ← Colour tokens (light + dark) and global styles
│   └── robots.ts / sitemap.ts (sitemap lists every page in `pages`)
└── lib/
    ├── utils.ts             cn() class helper, hostOf()
    └── seo.ts               pageMetadata() for inner pages

public/                      Static files copied as-is
├── icon.svg, favicon.ico, apple-icon.png, og.png   (generated, see "Brand assets")
├── Ganpati_Kumar_Sah_Resume.pdf
├── _headers                 Cloudflare security headers / caching
└── _redirects
scripts/
└── generate-brand-assets.py Regenerates the logo, favicons and social card
```

Rule of thumb: **content changes go in `src/content/`, layout changes go in `src/components/`, colour changes go in `src/app/globals.css`.** Content files are typed, so `npm run build` (or `npx tsc --noEmit`) tells you if an entry is missing a field.

---

## Editing content

### Personal details — `src/content/profile.ts`

`profile`

| Field | Used in | Notes |
| --- | --- | --- |
| `name` | Navbar, footer, metadata | |
| `headline` | Footer, metadata | e.g. "Full-Stack AI/ML Engineer \| …" |
| `eyebrow` | Small mono label above the Home heading | |
| `heading`, `headingMuted` | Home `<h1>`; `headingMuted` is the lighter italic line | `headingMuted` optional |
| `intro` | Home paragraph under the heading | |
| `location`, `languages` | About facts card, Contact, footer | |
| `email` | Contact (first), About, Home "Email me", socials, JSON-LD | Main address |
| `altEmail` | Contact (second, same format with its own buttons), About | `''` hides it |
| `phone` | About, Contact, JSON-LD | `''` hides it everywhere |
| `availability` | Green "Open to…" badge on Home | `''` hides it |
| `resumeUrl` | Navbar and Home résumé buttons | URL or `/Ganpati_Kumar_Sah_Resume.pdf`; `''` hides both |

`socials` — `{ label, href, display, icon }` entries. Shown as icons on Home, rows on Contact (all except `mail`) and a footer column. `icon`: `github | linkedin | mail | phone | globe`.

`highlights` — the Home fact strip. 2–4 entries of `{ title, detail, icon }`; `[]` hides it.

`about`

| Field | Used in |
| --- | --- |
| `statement`, `statementMuted` | About page `<h1>` and lead |
| `paragraphs` | About page body; the first one is also shown on Home |
| `learning`, `learningNote` | "Currently learning" cell at the end of the Skills grid; `[]` hides it |

### Projects — `src/content/projects.ts`

Each entry is a card on Home (`ProjectGrid`) and a full entry on `/projects/` (`ProjectList`). Projects with a `liveUrl` also appear in the footer and JSON-LD.

| Field | Notes |
| --- | --- |
| `id` | Unique slug; `/projects/#<id>` jumps to it (Home "Details" links use this) |
| `name` | Big serif title (e.g. "Cyte") |
| `title` | Mono caption (e.g. résumé title) |
| `period`, `summary`, `stack` | Shown on Home and Projects |
| `bullets` | Projects page only |
| `icon` | Any name from `IconName` (see "Icons") |
| `liveUrl`, `repoUrl` | `''` hides the link / button |

Add a project by copying an entry and giving it a new `id`; remove one by deleting it.

### Skills — `src/content/skills.ts`

`{ name, icon, skills[] }` groups, one grid cell each (1 column on phones, 2 on tablets, 3 on desktop).

### Education & training — `src/content/experience.ts`

`timeline` groups (`Education`, `Training`), one column each on desktop. Items: `{ title, organization, location, period?, badge?, bullets? }`; leave out `period` to show no date. Add work experience as a new group, e.g. `{ name: 'Experience', icon: 'server', items: [...] }`.

### Page headers, section headings and SEO — `src/content/pages.ts`

- `pages.projects / about / contact` — `eyebrow`, `title` (the page `<h1>`), `lead`, `metaTitle` (browser tab, "| Ganpati Kumar Sah" is appended), `metaDescription`, `path`.
- `sectionCopy` — eyebrow / title / lead of `homeProjects`, `homeAbout`, `homeContact`, `skills`, `education`.

### Site-wide — `src/content/site.ts`

- `metadata` — default title, description, site URL, OG image, keywords.
- `navLinks` — navbar and footer links, starting with Home. The logo also goes to Home.

---

## Adding, removing or moving pages and sections

**Sections** — open `src/components/sections/index.tsx`:

```ts
export const pageSections = {
  home: [Hero, Highlights, ProjectGrid, AboutTeaser, ContactCta],   // shown simplified
  projects: [ProjectList],
  about: [AboutBody, Skills, Education],
  contact: [ContactDetails],
};
```

- Reorder or remove: edit the page's array.
- Move a section to another page: cut it from one array, paste into another.
- New section: create `src/components/sections/MySection.tsx` that returns `<Section>…</Section>` (from `@/components/ui/primitives`), register it in an array, and keep its text in `src/content/`.

**Pages** — to add e.g. `/blog/`:

1. Add `blog: { path: '/blog/', metaTitle, metaDescription, eyebrow, title, lead }` to `pages` in `src/content/pages.ts`.
2. Add `blog: [ ... ]` to `pageSections`.
3. Create `src/app/blog/page.tsx` by copying `src/app/about/page.tsx` and replacing `about` with `blog`.
4. Add `{ label: 'Blog', href: '/blog/' }` to `navLinks`.

The sitemap picks the page up automatically. To remove a page, do the reverse and delete its folder in `src/app/`.

---

## Components reference

### Sections (`src/components/sections/`)

| Component | Page | What it shows | Content source |
| --- | --- | --- | --- |
| `Hero` | Home | Eyebrow, heading, intro, buttons, availability, social icons | `profile`, `socials` |
| `Highlights` | Home | 4-up fact strip | `highlights` |
| `ProjectGrid` | Home | Plain project cards with Details + live links | `projects`, `sectionCopy.homeProjects` |
| `AboutTeaser` | Home | Heading + first about paragraph + link | `about`, `sectionCopy.homeAbout` |
| `ContactCta` | Home | Dark strip with Contact / Email buttons | `profile`, `sectionCopy.homeContact` |
| `ProjectList` | Projects | Period, stack, links on the left; name, summary, bullets on the right | `projects` |
| `AboutBody` | About | Paragraphs + facts card (location, languages, emails, phone) | `about`, `profile` |
| `Skills` | About | Numbered skill grid + "Currently learning" | `skillGroups`, `about.learning`, `sectionCopy.skills` |
| `Education` | About | Timelines | `timeline`, `sectionCopy.education` |
| `ContactDetails` | Contact | Every email in the same format (address, Write, Copy), phone, socials, location | `profile`, `socials` |

### Layout (`src/components/layout/`)

- `Navbar` — logo + name, `navLinks` (current page in bold), theme toggle, résumé button, menu button below 1024 px.
- `Footer` — mark and headline, then "Pages", "Live projects" and "Elsewhere" columns.
- `ThemeToggle` — stores `'light' | 'dark'` in `localStorage.theme`; first visit follows the system setting.

### UI primitives (`src/components/ui/`)

- `PageHeader` — `<PageHeader copy={pages.about} />`, top of every inner page.
- `Container` — max-width 72 rem with side padding.
- `Section` — `<section>` with bottom border and vertical padding. `tone`: `page`, `muted`, `surface`, `band` (dark; pair with `SectionHeader onBand`). Pass `id` for an anchor or `label` for screen readers.
- `Eyebrow`, `SectionHeader` — mono label with red dot; eyebrow + `<h2>` + lead + optional `aside`.
- `ButtonLink` — `variant`: `primary | secondary | ghost`, `size`: `sm | md`; external links open in a new tab.
- `Icon` — `<Icon name="gauge" />`. To add one, add the name to `IconName` in `src/content/types.ts` and map it to a [Lucide](https://lucide.dev/icons) icon in `Icon.tsx`.
- `Reveal` — fade-up on scroll, off with `prefers-reduced-motion`. Page headers use CSS classes `rise d-1 … d-5`.
- `LogoMark` — the "G." mark.

---

## Theme and colours — `src/app/globals.css`

Colours are CSS variables holding RGB channels, defined twice: `:root` (light) and `.dark`. Tailwind maps them in `tailwind.config.ts`, so classes like `bg-page`, `text-ink-600`, `border-ink-200`, `bg-brush`, `bg-band` work and switch with the theme automatically.

| Token | Role |
| --- | --- |
| `page`, `page-muted`, `surface`, `surface-hover`, `raised` | Backgrounds, from page to card |
| `ink-50 … ink-950` | Text and border greys (inverted in dark mode) |
| `brush`, `brand-*` | Red accent (dots, citation markers, learning chips) |
| `inverse`, `on-inverse` | Primary button |
| `band`, `on-band*` | Dark Contact strip |
| `ok-bg`, `ok-fg` | Green status pills |
| `highlight` | `mark.cite` and text selection |

To re-colour the site, change values in both blocks. Fonts are set in `src/app/layout.tsx` (`next/font/google`).

---

## Brand assets (logo, favicon, social card)

`public/icon.svg`, `favicon.ico`, `apple-icon.png` and `og.png` are generated by `scripts/generate-brand-assets.py` (Pillow + fontTools). The SVG letter is converted to a path, so it looks the same on every device.

```bash
# one-time: put Source Serif 4 (500 + 500 italic), Inter (400/500/600) and
# JetBrains Mono (500) TTFs in a folder, named as the script header describes
python3 scripts/generate-brand-assets.py /path/to/fonts
```

Change the social-card text with the `OG_*` constants at the top of the script. If you change the mark in `src/components/ui/Logo.tsx`, update the script too so the favicon matches.

---

## Phones and accessibility

- Layout is mobile-first and every page is checked at 375 px (no horizontal scrolling); grids collapse to one column and the navbar switches to a menu button below 1024 px.
- Phone number and email are `tel:` / `mailto:` links, so they open the dialler or mail app on phones.
- Skip-to-content link, visible focus rings, `aria-label`s on icon-only links, and reduced-motion support.

---

## Deployment

Cloudflare Pages builds with `npm run build` and serves `out/`. `public/_headers` sets the security headers (CSP allows only same-origin scripts, styles, images and fonts; fonts are self-hosted by `next/font`, so nothing external is loaded). No environment variables are needed.
