import { motion } from 'framer-motion';
import { lpSpring } from '../motion/motionTokens';
import { cn } from '../utils/cn';

export interface PillTabOption<T extends string = string> {
  value: T;
  label: string;
}

export interface SegmentedPillTabsProps<T extends string = string> {
  options: PillTabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Unique layoutId prefix for spring shared-element highlight */
  layoutGroupId: string;
  size?: 'default' | 'compact';
  className?: string;
}

/**
 * Tactile pill switcher (`Overview / Credits`, `3 months / 6 months / 1 year`)
 * with smooth Framer Motion shared-layout dark graphite spring indicator.
 */
export function SegmentedPillTabs<T extends string = string>({
  options,
  value,
  onChange,
  layoutGroupId,
  size = 'default',
  className,
}: SegmentedPillTabsProps<T>) {
  const isCompact = size === 'compact';

  return (
    <div
      role="tablist"
      className={cn('inline-flex items-center', isCompact ? 'gap-1.5' : 'gap-2.5', className)}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              'relative inline-flex items-center justify-center rounded-full font-medium tracking-[-0.005em] transition-colors duration-200 cursor-pointer select-none',
              isCompact
                ? 'h-[28px] px-3 text-[11px]'
                : 'h-[40px] px-5 text-[12.5px]',
              !active &&
                'bg-[var(--lp-white-surface)] text-[var(--lp-ink-primary)] shadow-[var(--lp-shadow-orb-light)] hover:opacity-90'
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutGroupId}
                transition={lpSpring.pillTab}
                className="lp-graphite absolute inset-0 rounded-full shadow-[var(--lp-shadow-orb-dark)]"
              />
            )}
            <span
              className={cn(
                'relative z-10 leading-none transition-colors duration-150',
                active ? 'text-[var(--lp-graphite-text)]' : 'text-[var(--lp-ink-primary)]'
              )}
            >
              {opt.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
