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
    icon: 'scale',
    liveUrl: 'https://onekami.site',
    repoUrl: '',
  },
  {
    id: 'cpaa',
    name: 'CPAA',
    title: 'Configurable Personal AI Agent',
    period: 'Dec 2025 – Present',
    summary:
      'A personal AI agent that carries out tasks from natural-language commands across WhatsApp, Gmail, Google Calendar, Google Meet and Slack.',
    bullets: [
      'Built a personal AI agent that handles tasks through natural-language commands across WhatsApp, Gmail, Google Calendar, Google Meet and Slack.',
      'Developed a modular FastAPI backend with LLM-driven orchestration, Composio integrations, WhatsApp webhooks, authentication and account-linking workflows.',
      'Used Redis session caching, PostgreSQL persistence, memory services and event-driven triggers to keep conversations contextual across platforms.',
    ],
    stack: ['Python', 'FastAPI', 'LLMs', 'Composio', 'Redis', 'PostgreSQL'],
    icon: 'bot',
    liveUrl: 'https://cpaa.ganpatikrsah.site',
    repoUrl: '',
  },
];
