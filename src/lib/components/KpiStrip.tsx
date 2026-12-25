import React from 'react';
import { motion } from 'framer-motion';
import { MicroSparkline, type MicroSparklineVariant } from '../charts/MicroSparkline';
import { lpEase } from '../motion/motionTokens';
import { FrostedPanel } from '../primitives/FrostedPanel';
import { cn } from '../utils/cn';

export interface KpiMetricItem {
  id: string;
  label: string;
  value: string;
  sparkline: MicroSparklineVariant;
  detail: string;
  impact: 'High' | 'Medium' | 'Low';
}

export interface KpiStripProps {
  items: KpiMetricItem[];
  onSelectItem?: (item: KpiMetricItem) => void;
  replayKey?: number | string;
  reducedMotion?: boolean;
  className?: string;
}

/**
 * Horizontal Frosted Glass KPI Strip seated directly beneath the 5-card shelf.
 * Lets the center warm champagne radiance bleed softly through while framing
 * the 4 distinct metrics (`Payment History`, `Derogatory Marks`, `Credit Age`, `Total Accounts`).
 */
export const KpiStrip: React.FC<KpiStripProps> = ({
  items,
  onSelectItem,
  replayKey = 0,
  reducedMotion = false,
  className,
}) => {
  return (
    <FrostedPanel
      variant="kpi-shelf"
      className={cn(
        'relative z-30 mx-3 rounded-[22px] sm:mx-4 px-2 py-3.5',
        className
      )}
    >
      <div className="grid grid-cols-2 sm:grid-cols-4">
        {items.map((item, idx) => (
          <motion.button
            key={`${replayKey}-${item.id}`}
            type="button"
            onClick={() => onSelectItem?.(item)}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.36,
              delay: reducedMotion ? 0 : 0.56 + idx * 0.045,
              ease: lpEase.fluidOut,
            }}
            className={cn(
              'group relative flex flex-col justify-between px-3 py-1 text-left rounded-[14px] transition-colors duration-200 hover:bg-white/25 cursor-pointer',
              idx > 0 && 'sm:border-l sm:border-[var(--lp-glass-divider)]'
            )}
          >
            <span className="text-[11px] font-normal tracking-[-0.005em] text-[var(--lp-ink-muted)] group-hover:text-[var(--lp-ink-secondary)] transition-colors">
              {item.label}
            </span>

            <div className="mt-2 flex items-end justify-between gap-2">
              <span className="lp-tabular text-[20px] xl:text-[22px] font-semibold leading-none tracking-[-0.02em] text-[var(--lp-ink-primary)] whitespace-nowrap">
                {item.value}
              </span>
              <MicroSparkline
                variant={item.sparkline}
                ariaLabel={`${item.label} trend`}
                className="shrink-0"
              />
            </div>
          </motion.button>
        ))}
      </div>
    </FrostedPanel>
  );
};
