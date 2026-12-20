'use client';

import { motion, useReducedMotion } from 'framer-motion';

/**
 * Fades and lifts its children into view once, when scrolled to.
 * Respects prefers-reduced-motion. Use for below-the-fold content; the hero
 * uses the CSS `.rise` classes instead so it animates without JS.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  as = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li';
}) {
  const reduce = useReducedMotion();
  const Tag = as;
  if (reduce) return <Tag className={className}>{children}</Tag>;

  const M = as === 'li' ? motion.li : motion.div;
  return (
    <M
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0.7, 0.2, 1] }}
      className={className}
    >
      {children}
    </M>
  );
}
