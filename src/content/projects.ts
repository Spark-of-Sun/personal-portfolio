import type { Project } from './types';

/**
 * Projects, shown in this order on the Home and Projects pages.
 * To add one, copy an entry and change it.
 */
export const projects: Project[] = [
  {
    id: 'cyte',
    name: 'Cyte',
    title: 'Legal/Medical RAG Q&A System',
    period: 'Jun 2026 – Present',
    summary:
      'Answers questions over legal and medical documents. Every sentence carries a citation to the page and clause it came from, which lowers hallucination risk in compliance-sensitive settings.',
    bullets: [
      'Built a RAG system that answers questions over legal and medical documents with citations tied to source passages.',
      'Designed a compression and caching layer that fits 200+ page documents inside a fixed token budget, cutting LLM cost and latency.',
      'Split retrieval, generation and citation validation into independent FastAPI services, with hybrid search and tenant-level access isolation.',
    ],
    stack: ['Python', 'FastAPI', 'Next.js', 'LLMs', 'Qdrant', 'PostgreSQL'],
    image: {
      src: '/projects/cyte.webp',
      alt: 'Cyte home page, with a sample answer whose sentences link to the clause they came from',
    },
    liveUrl: 'https://onekami.site',
    repoUrl: 'https://github.com/Spark-of-Sun/MLQA-RAG',
  },
  {
    id: 'cpaa',
    name: 'CPAA',
    title: 'Configurable Personal AI Agent',
    period: 'Dec 2025 – Present',
    summary:
      'Kai, a personal assistant on WhatsApp. You write in plain language and it works with your email, calendar, chat and hundreds of other apps, keeps your tasks, alerts you when something urgent arrives, and asks before it sends anything.',
    // Team and role as credited on newcpaa.ganpatikrsah.site/about
    role: 'One of a team of four engineers. I worked on the backend architecture and the agent loop.',
    bulletsTitle: 'What the team built',
    bullets: [
      'Built a coordinator agent with email, calendar, conflict, task-extraction and workspace specialists: simple requests stay on one agent for speed, multi-area ones go to the specialists.',
      'Connected Gmail, Calendar, Meet, Slack and 500+ other apps through Composio (MCP), with approval enforced in code before anything is sent, shared, invited or deleted.',
      'Ranked new emails and messages in batches with the LLM so only urgent ones alert you, with VIP senders, task extraction, WhatsApp reminders and calendar clash checks.',
      'Ran a FastAPI backend on AWS Bedrock (Gemini, Claude and OpenAI also supported) with PostgreSQL, Redis and Mem0 memory, AES-256-GCM encryption, signed webhooks and a Next.js dashboard.',
      'Wrote an evaluation suite on synthetic data covering task extraction, monitoring, scheduling, writing, multi-turn chat, cross-user isolation and load.',
    ],
    stack: ['Python', 'FastAPI', 'AWS Bedrock', 'Composio (MCP)', 'Next.js', 'PostgreSQL', 'Redis', 'Mem0'],
    image: {
      src: '/projects/cpaa.webp',
      alt: 'CPAA home page, with a sample WhatsApp chat where Kai waits for a yes before sending an email',
    },
    liveUrl: 'https://newcpaa.ganpatikrsah.site',
    repoUrl: 'https://github.com/Spark-of-Sun/CPAA/tree/alpha',
  },
  {
    id: 'sheltertonight',
    name: 'ShelterTonight',
    title: 'Shelter bed finder on AWS Amplify',
    period: 'Dec 2026 · AWS Amplify hackathon',
    summary:
      'Shows free shelter beds you can trust: one manager stands behind each shelter’s count, visitors see how old every count is, and a count nobody has confirmed for 24 hours disappears. Built for the AWS “Amplify Your Ideas” competition (social good); it runs on sample data until real shelters join.',
    bullets: [
      'Built with Astro server rendering on AWS Amplify Gen 3, with Amplify serverless PostgreSQL and Amplify sign-in.',
      'Enforced one manager per shelter with row level security: bed counts change only through database functions that check the caller, verified by 57 access-rule checks.',
      'Kept the home page under 5 KB gzipped and working without JavaScript, with English and Spanish, live National Weather Service alerts and no WCAG A/AA violations found by axe-core.',
      'Added a free read-only JSON API with hashed, revocable API keys and rate limiting.',
    ],
    stack: ['Astro', 'TypeScript', 'React', 'AWS Amplify', 'PostgreSQL', 'Leaflet'],
    image: {
      src: '/projects/sheltertonight.webp',
      alt: 'ShelterTonight home page in demo mode, asking who needs a bed and where',
    },
    liveUrl: 'https://sheltertonight.ganpatikrsah.site',
    repoUrl: 'https://github.com/Spark-of-Sun/ShelterTonight',
  },
];
