import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon } from '../icons/Icons';
import { lpSpring } from '../motion/motionTokens';
import { cn } from '../utils/cn';

export type ActionOrbVariant = 'dark' | 'light';
export type ActionOrbSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const sizeStyles: Record<ActionOrbSize, { box: string; icon: number }> = {
  xs: { box: 'h-9 w-9', icon: 15 },
  sm: { box: 'h-11 w-11', icon: 16 },
  md: { box: 'h-[52px] w-[52px]', icon: 18 },
  lg: { box: 'h-[60px] w-[60px]', icon: 19 },
  xl: { box: 'h-[66px] w-[66px]', icon: 20 },
};

export interface ActionOrbProps {
  variant?: ActionOrbVariant;
  size?: ActionOrbSize;
  icon?: React.ReactNode;
  ariaLabel: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  title?: string;
}

/**
 * Tactile circular floating action button (`↗`) used inside Concave Cutout pockets,
 * Net Worth/Debt headers, All Factors, and Credit Offer capsules.
 */
export const ActionOrb: React.FC<ActionOrbProps> = ({
  variant = 'dark',
  size = 'md',
  icon,
  ariaLabel,
  onClick,
  className,
  title,
}) => {
  const { box, icon: iconSize } = sizeStyles[size];

  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      title={title ?? ariaLabel}
      onClick={onClick}
      whileHover={{ scale: 1.055 }}
      whileTap={{ scale: 0.94 }}
      transition={lpSpring.orbHover}
      className={cn(
        'group relative inline-flex shrink-0 items-center justify-center rounded-full cursor-pointer transition-shadow duration-200',
        box,
        variant === 'dark'
          ? 'lp-graphite shadow-[var(--lp-shadow-orb-dark)]'
          : 'lp-surface-white border border-[var(--lp-white-border)] shadow-[var(--lp-shadow-orb-light)]',
        className
      )}
    >
      <span className="transition-transform duration-200 ease-out group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px]">
        {icon ?? <ArrowUpRightIcon size={iconSize} />}
      </span>
    </motion.button>
  );
};
