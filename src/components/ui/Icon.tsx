import {
  Award,
  BedDouble,
  BookOpen,
  Bot,
  Code2,
  Cpu,
  Database,
  Gauge,
  GraduationCap,
  Layers,
  Scale,
  Server,
  ShieldCheck,
  Wrench,
  Zap,
  type LucideProps,
} from 'lucide-react';
import type { IconName } from '@/content/types';

/**
 * Maps the icon names used in src/content/* to Lucide icons.
 * To use a new icon in content: add its name to `IconName` in
 * src/content/types.ts, then add it to this map.
 */
const icons: Record<IconName, React.ComponentType<LucideProps>> = {
  scale: Scale,
  bot: Bot,
  code: Code2,
  cpu: Cpu,
  layers: Layers,
  database: Database,
  wrench: Wrench,
  gauge: Gauge,
  server: Server,
  shield: ShieldCheck,
  zap: Zap,
  graduation: GraduationCap,
  award: Award,
  book: BookOpen,
  bed: BedDouble,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = icons[name];
  return <Cmp strokeWidth={1.75} aria-hidden="true" {...props} />;
}
