import type { HeadingCopy, PageCopy } from './types';
import { about } from './profile';

/**
 * Copy for each page header (eyebrow, <h1>, lead) and its SEO title/description.
 * The Home page header is the hero, whose text lives in `profile` (profile.ts).
 */
export const pages = {
  projects: {
    path: '/projects/',
    metaTitle: 'Projects',
    metaDescription:
      'Cyte, a cited-answer RAG system for legal and medical documents; CPAA, a WhatsApp assistant that works across email, calendar and 500+ apps; and ShelterTonight, a shelter-bed finder on AWS Amplify.',
    eyebrow: 'Projects',
    title: 'Three products, all live.',
    lead: 'Two LLM products with multi-service Python backends, and a social-good app on AWS Amplify. Each has a frontend and a live site you can try.',
  },
  about: {
    path: '/about/',
    metaTitle: 'About',
    metaDescription:
      'About Ganpati Kumar Sah: full-stack AI/ML Engineer in Bengaluru building LLM-backed products. Skills, education and training.',
    eyebrow: 'About',
    // Edit the wording in `about.statement` / `about.statementMuted` (profile.ts).
    title: about.statement,
    lead: about.statementMuted,
  },
  contact: {
    path: '/contact/',
    metaTitle: 'Contact',
    metaDescription: 'Contact Ganpati Kumar Sah by email, phone, GitHub or LinkedIn.',
    eyebrow: 'Contact',
    title: 'Let’s talk.',
    lead: 'I’m looking for full-stack AI/ML engineering roles, and I’m happy to talk about LLM systems, RAG or inference. Email is the fastest way to reach me.',
  },
} satisfies Record<string, PageCopy>;

/** Headings for sections that appear inside pages. */
export const sectionCopy = {
  /** Home: project overview grid. */
  homeProjects: {
    eyebrow: 'Projects',
    title: 'What I’ve built.',
    lead: 'Two LLM products and a social-good app, all deployed.',
  },
  /** Home: short about block, links to /about/. */
  homeAbout: {
    eyebrow: 'About',
    title: 'Full-stack engineering for LLM products.',
  },
  /** Home: closing call to action, links to /contact/. */
  homeContact: {
    eyebrow: 'Contact',
    title: 'Open to full-stack AI/ML roles.',
    lead: 'Email is the fastest way to reach me.',
  },
  /** About page. */
  skills: {
    eyebrow: 'Skills',
    title: 'The stack I work in.',
    lead: 'Python and FastAPI on the backend, Next.js and TypeScript on the frontend, LLM tooling in the middle, and the data stores that keep requests fast.',
  },
  education: {
    eyebrow: 'Education & training',
    title: 'Where I learned it.',
  },
} satisfies Record<string, HeadingCopy>;
