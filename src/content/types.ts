/**
 * Shared content types. Every content file in src/content/ is typed against
 * these, so TypeScript will tell you if a required field is missing.
 */

export interface Profile {
  name: string;
  /** Job title, shown in the hero, footer and metadata. */
  role: string;
  /** Hero heading. */
  heading: string;
  /** One paragraph under the hero heading. */
  intro: string;
  location: string;
  /** Main email: the big address in Contact, the copy button, socials and JSON-LD. */
  email: string;
  /** Optional second email, listed under the main one. Leave empty ('') to hide. */
  altEmail: string;
  /** Optional. Leave empty ('') to hide the phone number everywhere. */
  phone: string;
  /** Shown as "Open to …" badge in the hero. Leave empty to hide. */
  availability: string;
  languages: string[];
  /** Résumé link. A path under /public (e.g. '/resume.pdf') or a full URL. Empty hides the button. */
  resumeUrl: string;
}

export interface SocialLink {
  label: string;
  href: string;
  /** Text shown next to the label, e.g. the handle. */
  display: string;
  icon: 'github' | 'linkedin' | 'mail' | 'phone' | 'globe';
}

export interface Highlight {
  /** Large first line. */
  title: string;
  /** Muted second line. */
  detail: string;
}

export interface AboutContent {
  /** About page <h1>. `statementMuted` is the lead paragraph under it. */
  statement: string;
  statementMuted?: string;
  /** About page body. The first two paragraphs are also shown on Home. */
  paragraphs: string[];
  /** Topics currently being learned, shown as the last row of Skills. Empty array hides it. */
  learning: string[];
}

export interface Project {
  /** Unique, URL-safe. Used as the React key and the anchor id. */
  id: string;
  /** Product / short name shown as the big card title. */
  name: string;
  /** Longer descriptive title (e.g. as on the résumé). */
  title: string;
  period: string;
  summary: string;
  /** Your part in a team project. Omit for projects without a team note. */
  role?: string;
  /** Heading above the bullets on the Projects page. Defaults to "What I built". */
  bulletsTitle?: string;
  bullets: string[];
  stack: string[];
  /** Screenshot in /public/projects, 1440x900. */
  image: { src: string; alt: string };
  /** Live deployment. Empty string hides the button. */
  liveUrl: string;
  /** Source code. Empty string hides the button. */
  repoUrl: string;
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export interface TimelineItem {
  title: string;
  organization: string;
  location: string;
  /** Optional. Omit to show no date for this entry. */
  period?: string;
  /** Short badge such as a grade. Optional. */
  badge?: string;
  bullets?: string[];
}

export interface TimelineGroup {
  name: string;
  items: TimelineItem[];
}

export interface NavLink {
  label: string;
  /** Page path with trailing slash, e.g. '/projects/'. */
  href: string;
}

/** Heading block: heading and optional lead paragraph. */
export interface HeadingCopy {
  title: string;
  lead?: string;
}

/** A top-level page: its header and its <title>/description. */
export interface PageCopy extends HeadingCopy {
  path: string;
  /** Browser tab / search result title (the site name is appended). */
  metaTitle: string;
  metaDescription: string;
}

export interface SiteMetadata {
  title: string;
  description: string;
  siteUrl: string;
  ogImage: string;
  keywords: string[];
}
