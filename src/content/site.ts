import type { NavLink, SiteMetadata } from './types';
import { profile } from './profile';

/** SEO metadata, Open Graph and canonical URL. */
export const metadata: SiteMetadata = {
  title: `${profile.name} | Full-Stack AI/ML Engineer`,
  description:
    'Full-stack AI/ML Engineer building LLM-backed products with Python, FastAPI and Next.js, focused on latency, cost and token efficiency. Builder of Cyte (cited RAG for legal and medical documents), CPAA (a personal AI agent) and ShelterTonight (a shelter-bed finder on AWS Amplify).',
  siteUrl: 'https://ganpatikrsah.site',
  ogImage: '/og.png',
  keywords: [
    'Ganpati Kumar Sah',
    'Full-Stack AI/ML Engineer',
    'AI/ML Engineer',
    'LLM',
    'RAG',
    'FastAPI',
    'Python',
    'AI Agents',
    'AWS Amplify',
    'Bengaluru',
  ],
};

/**
 * Navbar and footer links, in order. The logo also links to Home.
 * Each `href` must be an existing page (see src/app/). Remove a link here
 * when you remove its page.
 */
export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];
