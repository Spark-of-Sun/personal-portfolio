/**
 * Shared content types. Every content file in src/content/ is typed against
 * these, so TypeScript will tell you if a required field is missing.
 */

/** Icon names a content entry may reference. See src/components/ui/Icon.tsx. */
export type IconName =
  | 'scale'
  | 'bot'
  | 'code'
  | 'cpu'
  | 'layers'
  | 'database'
  | 'wrench'
  | 'gauge'
  | 'server'
  | 'shield'
  | 'zap'
  | 'graduation'
  | 'award'
  | 'book'
  | 'bed';

export interface Profile {
  name: string;
  /** Short role line, shown under the name and in metadata. */
  headline: string;
  /** Small mono label above the hero heading. */
  eyebrow: string;
  /** Hero heading. `headingMuted` is rendered as a second, lighter italic line. */
  heading: string;
  headingMuted?: string;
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
  /** Bold first line. */
  title: string;
  /** Muted second line. */
  detail: string;
  icon: IconName;
}

export interface AboutContent {
  /** About page <h1>. `statementMuted` is the lead paragraph under it. */
  statement: string;
  statementMuted?: string;
  /** About page body. The first paragraph is also shown on Home. */
  paragraphs: string[];
  /** Topics currently being learned, shown as the last cell of Skills. Empty array hides it. */
  learning: string[];
  /** One line under the "Currently learning" heading. */
  learningNote?: string;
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
  bullets: string[];
  stack: string[];
  icon: IconName;
  /** Live deployment. Empty string hides the button. */
  liveUrl: string;
  /** Source code. Empty string hides the button. */
  repoUrl: string;
}

export interface SkillGroup {
  name: string;
  icon: IconName;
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
  icon: IconName;
  items: TimelineItem[];
}

export interface NavLink {
  label: string;
  /** Page path with trailing slash, e.g. '/projects/'. */
  href: string;
}

/** Heading block: mono eyebrow, heading, optional lead paragraph. */
export interface HeadingCopy {
  eyebrow: string;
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
