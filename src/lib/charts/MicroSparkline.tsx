import React, { useState } from 'react';
import { cn } from '../utils/cn';

export type MicroSparklineVariant =
  | 'histogram'
  | 'zero-ticks'
  | 'dot-matrix'
  | 'step-bars'
  | 'impulse-needles';

export interface MicroSparklineProps {
  variant: MicroSparklineVariant;
  className?: string;
  ariaLabel?: string;
}

const HISTOGRAM_HEIGHTS = [16, 22, 26, 30, 38, 48, 62, 74, 88, 96, 100, 92, 78, 56, 32, 22];
const DOT_MATRIX_COLS = [1, 1, 2, 2, 3, 4, 5, 6, 7, 8];
const STEP_BAR_HEIGHTS = [32, 34, 35, 36, 56, 58, 60, 62, 88, 92, 96, 100, 98];
const IMPULSE_HEIGHTS = [14, 15, 16, 58, 15, 14, 16, 15, 96, 15, 16, 14, 46, 15, 14];

/**
 * Pixel-verified 5-variant micro-sparkline suite matching each KPI card's unique encoding:
 * - `histogram`: Payment History (100%) — 16 fine skewed-right vertical bars with dark peak cluster
 * - `zero-ticks`: Derogatory Marks (0) — 16 uniform low baseline micro-ticks
 * - `dot-matrix`: Credit Age (4 years) — 10-column ascending 2x2 dot staircase
 * - `step-bars`: Total Accounts (12) — 13 bars rising across 3 clean height plateaus
 * - `impulse-needles`: Hard Inquiries (3) — 15 baseline positions with 3 tall dark impulse spikes
 */
export const MicroSparkline: React.FC<MicroSparklineProps> = ({
  variant,
  className,
  ariaLabel,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (variant === 'zero-ticks') {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? 'Zero baseline ticks'}
        className={cn('inline-flex h-[28px] items-end gap-[2px]', className)}
      >
        {Array.from({ length: 16 }).map((_, idx) => (
          <span
            key={idx}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="block w-[1.5px] rounded-full transition-all duration-150"
            style={{
              height: hoveredIdx === idx ? 7 : 4,
              backgroundColor:
                hoveredIdx === idx ? 'var(--lp-viz-active)' : 'rgba(128, 126, 120, 0.36)',
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'dot-matrix') {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? 'Ascending dot matrix staircase'}
        className={cn('inline-flex h-[28px] items-end gap-[2px]', className)}
      >
        {DOT_MATRIX_COLS.map((dots, colIdx) => {
          const isHighlight = colIdx >= 7 || hoveredIdx === colIdx;
          return (
            <div
              key={colIdx}
              onMouseEnter={() => setHoveredIdx(colIdx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="flex flex-col-reverse gap-[1.5px]"
            >
              {Array.from({ length: dots }).map((__, dotIdx) => (
                <span
                  key={dotIdx}
                  className="block h-[2px] w-[2px] rounded-[0.5px] transition-colors duration-150"
                  style={{
                    backgroundColor: isHighlight
                      ? 'var(--lp-viz-active)'
                      : 'var(--lp-viz-bar-muted)',
                  }}
                />
              ))}
            </div>
          );
        })}
      </div>
    );
  }

  if (variant === 'step-bars') {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? 'Stepped plateau bar ramp'}
        className={cn('inline-flex h-[28px] items-end gap-[2px]', className)}
      >
        {STEP_BAR_HEIGHTS.map((pct, idx) => {
          const isDark = idx >= 8 || hoveredIdx === idx;
          const isMid = idx >= 4 && idx < 8;
          return (
            <span
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="block w-[1.75px] rounded-t-[0.75px] transition-all duration-150"
              style={{
                height: `${pct}%`,
                backgroundColor: isDark
                  ? 'var(--lp-viz-active)'
                  : isMid
                    ? '#9698A0'
                    : 'var(--lp-viz-bar-muted)',
              }}
            />
          );
        })}
      </div>
    );
  }

  if (variant === 'impulse-needles') {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? 'Three-impulse needle chart'}
        className={cn('inline-flex h-[34px] items-end gap-[2.5px]', className)}
      >
        {IMPULSE_HEIGHTS.map((pct, idx) => {
          const isImpulse = pct > 30;
          const isHovered = hoveredIdx === idx;
          return (
            <span
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="block rounded-t-[1px] transition-all duration-150"
              style={{
                width: isImpulse ? '2px' : '1.5px',
                height: `${isHovered ? Math.min(100, pct + 12) : pct}%`,
                backgroundColor:
                  isImpulse || isHovered ? 'var(--lp-viz-active)' : 'var(--lp-viz-bar-muted)',
              }}
            />
          );
        })}
      </div>
    );
  }

  // Default: 'histogram' (Payment History)
  return (
    <div
      role="img"
      aria-label={ariaLabel ?? 'Skewed vertical histogram'}
      className={cn('inline-flex h-[28px] items-end gap-[1.5px]', className)}
    >
      {HISTOGRAM_HEIGHTS.map((pct, idx) => {
        const isPeak = (idx >= 6 && idx <= 12) || hoveredIdx === idx;
        return (
          <span
            key={idx}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="block w-[1.5px] rounded-t-[0.75px] transition-all duration-150"
            style={{
              height: `${pct}%`,
              backgroundColor: isPeak ? 'var(--lp-viz-active)' : 'var(--lp-viz-bar-muted)',
            }}
          />
        );
      })}
    </div>
  );
};
