import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { lpEase, lpTimings } from '../motion/motionTokens';
import { cn } from '../utils/cn';

export interface BarcodeRatioBarProps {
  primaryValue: number;
  secondaryValue: number;
  primaryLabel?: string;
  secondaryLabel?: string;
  /** Number of fine vertical hairline ticks inside the primary comb */
  tickCount?: number;
  startDelay?: number;
  replayKey?: number | string;
  reducedMotion?: boolean;
  className?: string;
}

/**
 * 1:1 Asymmetric Barcode Ratio Bar (`Net Worth` vs `Total Debt`):
 * - Left segment: full-height (~30px) high-density vertical hairline comb (`~52` ticks)
 * - Right segment: half-height (~14px), bottom-aligned matte charcoal solid block
 * - Animates left-to-right preserving exact proportional ratio throughout expansion
 */
export const BarcodeRatioBar: React.FC<BarcodeRatioBarProps> = ({
  primaryValue,
  secondaryValue,
  primaryLabel = 'Net Worth',
  secondaryLabel = 'Total Debt',
  tickCount = 52,
  startDelay = 0.65,
  replayKey = 0,
  reducedMotion = false,
  className,
}) => {
  const [hovered, setHovered] = useState<'primary' | 'secondary' | null>(null);

  const total = Math.max(1, primaryValue + secondaryValue);
  const primaryPct = (primaryValue / total) * 100;
  const secondaryPct = 100 - primaryPct;

  return (
    <div className={cn('relative w-full select-none', className)}>
      {/* Hover ratio hint */}
      <div className="mb-1.5 flex h-[14px] items-center justify-between text-[10px] font-medium text-[var(--lp-ink-subtle)]">
        <span
          className={cn(
            'lp-tabular transition-opacity duration-150',
            hovered === 'primary' ? 'opacity-100 text-[var(--lp-ink-primary)]' : 'opacity-0'
          )}
        >
          {primaryLabel}: {primaryPct.toFixed(1)}%
        </span>
        <span
          className={cn(
            'lp-tabular transition-opacity duration-150',
            hovered === 'secondary' ? 'opacity-100 text-[var(--lp-ink-primary)]' : 'opacity-0'
          )}
        >
          {secondaryLabel}: {secondaryPct.toFixed(1)}%
        </span>
      </div>

      {/* Coupled L->R Expanding Track maintaining constant 2.14:1 ratio */}
      <div className="relative h-[30px] w-full overflow-hidden">
        <motion.div
          key={replayKey}
          initial={reducedMotion ? { width: '100%' } : { width: '0%' }}
          animate={{ width: '100%' }}
          transition={{
            duration: reducedMotion ? 0 : lpTimings.splitRatioBar.duration,
            delay: reducedMotion ? 0 : startDelay,
            ease: lpEase.fluidOut,
          }}
          className="flex h-full items-end gap-[3px]"
        >
          {/* Left Segment: Full-Height Vertical Hairline Comb */}
          <div
            onMouseEnter={() => setHovered('primary')}
            onMouseLeave={() => setHovered(null)}
            style={{ width: `${primaryPct}%` }}
            role="img"
            aria-label={`${primaryLabel} ${primaryPct.toFixed(1)}%`}
            className={cn(
              'flex h-full items-end justify-between gap-[1.5px] overflow-hidden transition-opacity duration-200 cursor-pointer',
              hovered === 'secondary' && 'opacity-50'
            )}
          >
            {Array.from({ length: tickCount }).map((_, idx) => (
              <span
                key={idx}
                className="block h-full w-[1.4px] shrink-0 rounded-full transition-colors duration-150"
                style={{
                  backgroundColor:
                    hovered === 'primary' ? 'var(--lp-viz-active-tick)' : 'var(--lp-viz-bar-muted)',
                }}
              />
            ))}
          </div>

          {/* Right Segment: Half-Height (~14px) Bottom-Aligned Solid Graphite Block */}
          <div
            onMouseEnter={() => setHovered('secondary')}
            onMouseLeave={() => setHovered(null)}
            style={{ width: `${secondaryPct}%` }}
            role="img"
            aria-label={`${secondaryLabel} ${secondaryPct.toFixed(1)}%`}
            className={cn(
              'lp-graphite h-[14px] rounded-[2.5px] transition-all duration-200 cursor-pointer',
              hovered === 'primary' && 'opacity-55',
              hovered === 'secondary' && 'h-[16px]'
            )}
          />
        </motion.div>
      </div>
    </div>
  );
};
