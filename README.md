# Ganpati Kumar Sah — Personal Portfolio

Source for [ganpatikrsah.site](https://ganpatikrsah.site): the portfolio of Ganpati Kumar Sah, Full-Stack AI/ML Engineer, Bengaluru.

Static multi-page Next.js 14 site (App Router, `output: 'export'`), TypeScript, Tailwind CSS 3. Hosted on Cloudflare Pages; every push to `main` deploys.

The visual theme matches [newcpaa.ganpatikrsah.site](https://newcpaa.ganpatikrsah.site): black and white with one orange accent, the rising sun, and Schibsted Grotesk throughout, with a light and a dark mode.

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
│   │   ├── Hero.tsx         Home: heading, buttons, project screenshots
│   │   ├── Highlights.tsx   Home: row of short facts
│   │   ├── ProjectRows.tsx  Home: one wide row per project
│   │   ├── AboutTeaser.tsx  Home: short about + skills + link to /about/
│   │   ├── ContactCta.tsx   Home: dark closing strip + link to /contact/
│   │   ├── ProjectList.tsx  Projects page: full details per project
│   │   ├── AboutBody.tsx    About page: paragraphs, location, languages
│   │   ├── Skills.tsx       About page: skill rows + currently learning
│   │   ├── Education.tsx    About page: education and training
│   │   └── ContactDetails.tsx Contact page: both emails, phone, socials
│   ├── layout/
│   │   ├── Navbar.tsx       Highlights the current page
│   │   ├── Footer.tsx
│   │   └── ThemeToggle.tsx
│   └── ui/                  Reusable building blocks
│       ├── PageHeader.tsx   Dark header with the sun (h1 + lead) of every inner page
│       ├── primitives.tsx   Container, Section, SplitSection, H2
│       ├── Button.tsx       ButtonLink (primary / outline / highlight / onDark)
│       ├── ProjectParts.tsx Project screenshot, links and "My part" note
│       ├── SocialIcon.tsx   Icons for social links
│       └── Logo.tsx         The "G" on the sun, navbar and footer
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
├── projects/                 Project screenshots, 1440x900 WebP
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
| `role` | Home, footer, metadata | Job title |
| `heading` | Home `<h1>` | |
| `intro` | Home paragraph under the heading | |
| `location`, `languages` | About, Contact, footer | |
| `email` | Contact (first), Home "Email me", socials, JSON-LD | Main address |
| `altEmail` | Contact (second, same format with its own buttons) | `''` hides it |
| `phone` | Contact, JSON-LD | `''` hides it everywhere |
| `availability` | "Open to…" line on Home | `''` hides it |
| `resumeUrl` | Navbar and Home résumé buttons | URL or `/Ganpati_Kumar_Sah_Resume.pdf`; `''` hides both |

`socials` — `{ label, href, display, icon }` entries. Shown as icons on Home, rows on Contact (all except `mail`) and a footer column. `icon`: `github | linkedin | mail | phone | globe`.

`highlights` — the Home fact row. 2–4 entries of `{ title, detail }`; `[]` hides it.

`about`

| Field | Used in |
| --- | --- |
| `statement`, `statementMuted` | About page `<h1>` and lead |
| `paragraphs` | About page body; all but the first are also shown on Home |
| `learning` | "Currently learning" row at the end of Skills; `[]` hides it |

### Projects — `src/content/projects.ts`

Each entry is a row on Home (`ProjectRows`) and a full entry on `/projects/` (`ProjectList`). Projects with a `liveUrl` also appear in the footer and JSON-LD.

| Field | Notes |
| --- | --- |
| `id` | Unique slug; `/projects/#<id>` jumps to it (Home "How it’s built" links use this) |
| `name` | Product name (e.g. "Cyte") |
| `title` | Orange line under the name |
| `period`, `summary`, `stack` | Shown on Home and Projects |
| `bullets` | Projects page only |
| `role` | Optional. Your part in a team project; shown in an orange note |
| `bulletsTitle` | Optional. Heading above the bullets, default "What I built" |
| `image` | `{ src, alt }`, a 1440x900 screenshot in `public/projects/`. The first three projects' images also form the Home stack |
| `liveUrl`, `repoUrl` | `''` hides the link / button |

Add a project by copying an entry and giving it a new `id`; remove one by deleting it.

### Skills — `src/content/skills.ts`

`{ name, skills[] }` groups, one row each on Home and About.

### Education & training — `src/content/experience.ts`

`timeline` groups (`Education`, `Training`), one block each. Items: `{ title, organization, location, period?, badge?, bullets? }`; leave out `period` to show no date. Add work experience as a new group, e.g. `{ name: 'Experience', items: [...] }`.

### Page headers, section headings and SEO — `src/content/pages.ts`

- `pages.projects / about / contact` — `title` (the page `<h1>`), `lead`, `metaTitle` (browser tab, "| Ganpati Kumar Sah" is appended), `metaDescription`, `path`.
- `sectionCopy` — title / lead of `homeProjects`, `homeAbout`, `homeContact`, `background`, `skills`.

### Site-wide — `src/content/site.ts`

- `metadata` — default title, description, site URL, OG image, keywords.
- `navLinks` — navbar and footer links, starting with Home. The logo also goes to Home.

---

## Adding, removing or moving pages and sections

**Sections** — open `src/components/sections/index.tsx`:

```ts
export const pageSections = {
  home: [Hero, Highlights, ProjectRows, AboutTeaser, ContactCta],   // shown simplified
  projects: [ProjectList],
  about: [AboutBody, Skills, Education],
  contact: [ContactDetails],
};
```

- Reorder or remove: edit the page's array.
- Move a section to another page: cut it from one array, paste into another.
- New section: create `src/components/sections/MySection.tsx` that returns `<Section>…</Section>` (Home) or `<SplitSection>…</SplitSection>` (inner pages) (from `@/components/ui/primitives`), register it in an array, and keep its text in `src/content/`.

**Pages** — to add e.g. `/blog/`:

1. Add `blog: { path: '/blog/', metaTitle, metaDescription, title, lead }` to `pages` in `src/content/pages.ts`.
2. Add `blog: [ ... ]` to `pageSections`.
3. Create `src/app/blog/page.tsx` by copying `src/app/about/page.tsx` and replacing `about` with `blog`.
4. Add `{ label: 'Blog', href: '/blog/' }` to `navLinks`.

The sitemap picks the page up automatically. To remove a page, do the reverse and delete its folder in `src/app/`.

---

## Components reference

### Sections (`src/components/sections/`)

| Component | Page | What it shows | Content source |
| --- | --- | --- | --- |
| `Hero` | Home | Name, role, heading, intro, buttons, social icons, project screenshots | `profile`, `socials`, `projects` |
| `Highlights` | Home | Row of short facts | `highlights` |
| `ProjectRows` | Home | Screenshot, summary, stack and links per project | `projects`, `sectionCopy.homeProjects` |
| `AboutTeaser` | Home | About text beside skill groups | `about`, `skillGroups`, `sectionCopy.homeAbout` |
| `ContactCta` | Home | Dark strip with Email / Contact buttons | `profile`, `sectionCopy.homeContact` |
| `ProjectList` | Projects | Name, links, period, stack on the left; screenshot, summary, role, bullets on the right | `projects` |
| `AboutBody` | About | Paragraphs, location, languages | `about`, `profile` |
| `Skills` | About | Skill rows + "Currently learning" | `skillGroups`, `about.learning`, `sectionCopy.skills` |
| `Education` | About | One block per timeline group | `timeline` |
| `ContactDetails` | Contact | Emails (Write, Copy), phone, profiles, location | `profile`, `socials` |

### Layout (`src/components/layout/`)

- `Navbar` — logo + name, `navLinks` (current page highlighted), theme toggle, résumé button, menu button below 768 px.
- `Footer` — mark and role, then "Pages", "Projects" and "Elsewhere" columns.
- `ThemeToggle` — stores `'light' | 'dark'` in `localStorage.theme`; first visit follows the system setting.

### UI primitives (`src/components/ui/`)

- `PageHeader` — `<PageHeader copy={pages.about} />`, top of every inner page.
- `Container` — max-width 72 rem with side padding.
- `Section` — full-width section. `tone`: `page`, `tint` (soft panel), `band` (dark in both themes). Pass `id` for an anchor.
- `SplitSection` — heading on the left, content on the right; used on inner pages.
- `ButtonLink` — `variant`: `primary | outline` on page backgrounds, `highlight | onDark` on dark bands; `size`: `md | lg`; external links open in a new tab.
- `ProjectShot`, `ProjectLinks`, `RoleNote` — shared by Home and Projects.
- `LogoMark` — the "G" on the sun.

Animations only move things and never hide them, so all content shows without JavaScript. They are off with `prefers-reduced-motion`.

---

## Theme and colours — `src/app/globals.css`

Colours are CSS variables holding RGB channels, defined twice: `:root` (light) and `.dark`. Tailwind maps them in `tailwind.config.ts`, so classes like `bg-background`, `text-muted-foreground`, `bg-primary` and `bg-tint` switch with the theme automatically. Names and values match the CPAA site.

| Token | Role |
| --- | --- |
| `background`, `foreground`, `card`, `muted`, `tint` | Page, text and panel colours |
| `primary` | Orange for buttons and accents on the page |
| `highlight` | Brighter orange for the dark bands and list markers |
| `attention` | Soft orange panel ("My part", "Currently learning") |
| `secondary`, `accent`, `border`, `input`, `ring` | Chips, hover, lines, focus |

Gradients (`.bg-field`, `.bg-field-deep`, `.sun`, `.fill-sun`, `.fill-glow`) are in the same file. The font is self-hosted from `src/app/fonts` (`next/font/local`, SIL Open Font License).

---

## Brand assets (logo, favicon, social card)

`public/icon.svg`, `favicon.ico`, `apple-icon.png` and `og.png` are generated by `scripts/generate-brand-assets.py` from the font in `src/app/fonts`.

```bash
pip install pillow fonttools brotli
python3 scripts/generate-brand-assets.py
```

Change the social-card text with the `OG_*` constants at the top of the script. If you change the mark in `src/components/ui/Logo.tsx`, update the script too so the favicon matches.

---

## Phones and accessibility

- Layout is mobile-first and every page is checked at 375 px (no horizontal scrolling); grids collapse to one column and the navbar switches to a menu button below 768 px.
- Phone number and email are `tel:` / `mailto:` links, so they open the dialler or mail app on phones.
- Skip-to-content link, visible focus rings, `aria-label`s on icon-only links, and reduced-motion support.

---

## Deployment

Cloudflare Pages builds with `npm run build` and serves `out/`. `public/_headers` sets the security headers (CSP allows only same-origin scripts, styles, images and fonts; fonts are self-hosted by `next/font`, so nothing external is loaded). No environment variables are needed.
