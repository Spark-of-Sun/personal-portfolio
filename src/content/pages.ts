import type { HeadingCopy, PageCopy } from './types';
import { about } from './profile';

/**
 * Copy for each page header (<h1>, lead) and its SEO title/description.
 * The Home page header is the hero, whose text lives in `profile` (profile.ts).
 */
export const pages = {
  projects: {
    path: '/projects/',
    metaTitle: 'Projects',
    metaDescription:
      'Cyte, a cited-answer RAG system for legal and medical documents; CPAA, a WhatsApp assistant that works across email, calendar and 500+ apps; and ShelterTonight, a shelter-bed finder on AWS Amplify.',
    title: 'Three products, all live',
    lead: 'Two LLM products with multi-service Python backends, and a social-good app on AWS Amplify. Each has a frontend and a live site you can try.',
  },
  about: {
    path: '/about/',
    metaTitle: 'About',
    metaDescription:
      'About Ganpati Kumar Sah: full-stack AI/ML Engineer in Bengaluru building LLM-backed products. Skills, education and training.',
    // Edit the wording in `about.statement` / `about.statementMuted` (profile.ts).
    title: about.statement,
    lead: about.statementMuted,
  },
  contact: {
    path: '/contact/',
    metaTitle: 'Contact',
    metaDescription: 'Contact Ganpati Kumar Sah by email, phone, GitHub or LinkedIn.',
    title: 'Let’s talk',
    lead: 'I’m looking for full-stack AI/ML engineering roles, and I’m happy to talk about LLM systems, RAG or inference. Email is the fastest way to reach me.',
  },
} satisfies Record<string, PageCopy>;

/** Headings for sections that appear inside pages. */
export const sectionCopy = {
  /** Home: project rows. */
  homeProjects: {
    title: 'What I’ve built',
    lead: 'Two LLM products and a social-good app. All three are live.',
  },
  /** Home: short about block, links to /about/. */
  homeAbout: {
    title: 'Full-stack engineering for LLM products',
  },
  /** Home: closing call to action, links to /contact/. */
  homeContact: {
    title: 'Open to full-stack AI/ML roles',
    lead: 'Email is the fastest way to reach me.',
  },
  /** About page. */
  background: {
    title: 'Background',
  },
  skills: {
    title: 'Skills',
    lead: 'Python and FastAPI on the backend, Next.js and TypeScript on the frontend, and LLM tooling in the middle.',
  },
} satisfies Record<string, HeadingCopy>;
