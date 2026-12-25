import type { AboutContent, Highlight, Profile, SocialLink } from './types';

/**
 * Personal details. Used by the navbar, hero, about, contact, footer and the
 * page metadata / JSON-LD.
 */
export const profile: Profile = {
  name: 'Ganpati Kumar Sah',
  headline: 'Full-Stack AI/ML Engineer | LLMs, Python, Next.js',
  eyebrow: 'Full-Stack AI/ML Engineer · Bengaluru, India',
  heading: 'Full-stack LLM products, built for latency, cost and tokens.',
  headingMuted: 'And a growing interest in the hardware underneath.',
  intro:
    'I build LLM products end to end: Python and FastAPI services for retrieval, caching and orchestration, and Next.js and TypeScript frontends on top. Three of them are live: Cyte, a cited-answer RAG system for legal and medical documents; CPAA, a personal AI agent; and ShelterTonight, a shelter-bed finder on AWS Amplify.',
  location: 'Bengaluru, Karnataka, India',
  email: 'contact@ganpatikrsah.site',
  altEmail: 'kumarganpati.jp@gmail.com',
  phone: '+91 7479965766',
  availability: 'Open to full-stack AI/ML roles',
  languages: ['English', 'Hindi', 'Nepali'],
  resumeUrl: 'https://drive.google.com/file/d/1bwWUAqQLLg2d7mzfP8dYDv484sApT0hJ/view?usp=sharing',
};

/**
 * Social / contact links. Order here is the order on the page.
 * Remove an entry to hide it everywhere.
 */
export const socials: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Spark-of-Sun',
    display: 'Spark-of-Sun',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    href: 'https://in.linkedin.com/in/ganpati-kumar-sah',
    display: 'ganpati-kumar-sah',
    icon: 'linkedin',
  },
  {
    label: 'Email',
    href: `mailto:${profile.email}`,
    display: profile.email,
    icon: 'mail',
  },
];

/** The four-up strip under the hero. Keep it to 2–4 items. */
export const highlights: Highlight[] = [
  {
    title: '200+ page documents',
    detail: 'answered inside a fixed token budget',
    icon: 'gauge',
  },
  {
    title: 'Citations on every answer',
    detail: 'tied to the source passage and checked',
    icon: 'shield',
  },
  {
    title: 'Multi-service FastAPI',
    detail: 'with Redis, PostgreSQL and vector search',
    icon: 'server',
  },
  {
    title: 'Three products live',
    detail: 'Cyte, CPAA and ShelterTonight',
    icon: 'zap',
  },
];

export const about: AboutContent = {
  statement: 'Most of the work in an LLM product happens around the model.',
  statementMuted:
    'Retrieval, caching, orchestration, and keeping each request fast and cheap. That is the part I build.',
  paragraphs: [
    'Full-stack AI/ML Engineer (B.E. CSE, AI & ML) building LLM-backed products: Python and FastAPI on the backend, Next.js and TypeScript on the frontend, with a focus on latency, cost and token efficiency.',
    'I have built multi-service applications with Redis caching, PostgreSQL and vector search, including a RAG system that fits 200+ page documents inside a fixed token budget.',
    'I am curious about how LLMs run on hardware, not just how to prompt them, and I am exploring inference serving (vLLM, batching, KV caching, quantisation) and GPU fundamentals.',
  ],
  learning: ['vLLM', 'KV caching', 'Quantisation', 'Batching', 'CUDA basics'],
  learningNote: 'Inference serving and GPU fundamentals.',
};
