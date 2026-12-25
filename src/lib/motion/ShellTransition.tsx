import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { lpEase, lpTimings } from './motionTokens';

export interface ShellTransitionProps {
  /** Key that triggers a shell-preserving pure-opacity dissolve swap */
  contentKey: string | number;
  children: React.ReactNode;
  className?: string;
  duration?: number;
}

/**
 * Replicates the video's signature t=1.2s-1.6s Shell-Preserving Dissolve:
 * foreground content cleanly dissolves via pure opacity (zero blur, zero scale distortion)
 * while the surrounding Liquid Porcelain shell, concave wells, and ambient light stay intact.
 */
export const ShellTransition: React.FC<ShellTransitionProps> = ({
  contentKey,
  children,
  className,
  duration = lpTimings.shellDissolve.duration,
}) => {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={contentKey}
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { duration: duration * 0.9, ease: lpEase.fluidOut },
        }}
        exit={{
          opacity: 0,
          transition: { duration: duration * 0.72, ease: lpEase.dissolve },
        }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
