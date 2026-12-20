import { Github, Globe, Linkedin, Mail, Phone, type LucideProps } from 'lucide-react';
import type { SocialLink } from '@/content/types';

/** Icon for a SocialLink.icon value (see src/content/profile.ts). */
const map: Record<SocialLink['icon'], React.ComponentType<LucideProps>> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
  globe: Globe,
};

export function SocialIcon({ name, ...props }: { name: SocialLink['icon'] } & LucideProps) {
  const Cmp = map[name];
  return <Cmp strokeWidth={1.75} aria-hidden="true" {...props} />;
}
