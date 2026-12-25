import type { SkillGroup } from './types';

/**
 * Skill groups for the Skills section. Add, remove or reorder freely;
 * the grid adapts to any number of groups.
 */
export const skillGroups: SkillGroup[] = [
  {
    name: 'Languages',
    icon: 'code',
    skills: ['Python', 'Java', 'TypeScript', 'C'],
  },
  {
    name: 'AI / ML',
    icon: 'cpu',
    skills: [
      'LLMs',
      'RAG',
      'AI Agents',
      'Token Optimization',
      'Prompt Engineering',
      'Embeddings',
      'Model Evaluation',
      'NLP',
    ],
  },
  {
    name: 'Frameworks & libraries',
    icon: 'layers',
    skills: [
      'FastAPI',
      'LangChain',
      'Hugging Face Transformers',
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'Next.js',
      'Astro',
    ],
  },
  {
    name: 'Data & infrastructure',
    icon: 'database',
    skills: ['Docker', 'AWS Bedrock', 'AWS Amplify', 'Redis', 'PostgreSQL', 'Qdrant', 'Composio'],
  },
  {
    name: 'Tools',
    icon: 'wrench',
    skills: ['Linux & Command Line', 'Git', 'GitHub', 'Postman', 'Jupyter Notebook', 'VS Code'],
  },
];
