import React from 'react';
import { motion } from 'framer-motion';
import { lpSpring } from '../motion/motionTokens';
import { cn } from '../utils/cn';

export interface StatusBadgeProps {
  children: React.ReactNode;
  variant?: 'dark' | 'light' | 'subtle';
  size?: 'xs' | 'sm' | 'md';
  icon?: React.ReactNode;
  animatedPop?: boolean;
  className?: string;
}

const sizeMap = {
  xs: 'h-[22px] px-2.5 text-[10.5px]',
  sm: 'h-[26px] px-3 text-[11px]',
  md: 'h-[30px] px-3.5 text-[11.5px]',
};

/**
 * Pill status indicator (`Good`, `680+`, `16%`) with crisp matte graphite
 * or luminous white porcelain surface.
 */
export const StatusBadge: React.FC<StatusBadgeProps> = ({
  children,
  variant = 'dark',
  size = 'sm',
  icon,
  animatedPop = false,
  className,
}) => {
  const classes = cn(
    'lp-tabular inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-semibold leading-none tracking-[-0.01em] select-none',
    sizeMap[size],
    variant === 'dark' && 'lp-graphite shadow-sm',
    variant === 'light' &&
      'lp-surface-white border border-[var(--lp-white-border)] text-[var(--lp-ink-primary)]',
    variant === 'subtle' && 'bg-black/[0.06] text-[var(--lp-ink-secondary)]',
    className
  );

  if (animatedPop) {
    return (
      <motion.span
        initial={{ opacity: 0, scale: 0.88, y: 4 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={lpSpring.badgePop}
        className={classes}
      >
        {icon}
        {children}
      </motion.span>
    );
  }

  return (
    <span className={classes}>
      {icon}
      {children}
    </span>
  );
};
