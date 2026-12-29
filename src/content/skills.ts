import type { SkillGroup } from './types';

/**
 * Skill groups for the Skills section. Add, remove or reorder freely;
 * the grid adapts to any number of groups.
 */
export const skillGroups: SkillGroup[] = [
  {
    name: 'Languages',
    skills: ['Python', 'Java', 'TypeScript', 'C'],
  },
  {
    name: 'AI / ML',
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
    skills: ['Docker', 'AWS Bedrock', 'AWS Amplify', 'Redis', 'PostgreSQL', 'Qdrant', 'Composio'],
  },
  {
    name: 'Tools',
    skills: ['Linux & Command Line', 'Git', 'GitHub', 'Postman', 'Jupyter Notebook', 'VS Code'],
  },
];
