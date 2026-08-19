'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function FadeUp({ children, delay = 0, className = '', yOffset = 24 }: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      // CRITICAL: Do NOT use position:absolute or overflow:hidden here.
      // The div must stay in normal document flow so it reserves its
      // full layout height even before it has animated into view.
      style={{ position: 'relative', willChange: 'transform, opacity' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
