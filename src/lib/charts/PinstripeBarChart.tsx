import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { lpEase, lpSpring, lpTimings } from '../motion/motionTokens';
import { cn } from '../utils/cn';

export interface PinstripeDatum {
  label: string;
  value: number;
  badgeText?: string;
}

export interface PinstripeBarChartProps {
  data: PinstripeDatum[];
  /** Default highlighted bar group index (e.g. last month `Dec`) */
  defaultActiveIndex?: number;
  /** Exact ultra-thin vertical pinstripe bars per group (verified = 5) */
  barsPerGroup?: number;
  min?: number;
  max?: number;
  yTicks?: number[];
  /** Delay in seconds before the L->R individual bar wave starts */
  startDelay?: number;
  /** Change key to replay the 60-hairline bar-by-bar wave (e.g. timeframe switch or replay) */
  waveKey?: string | number;
  reducedMotion?: boolean;
  onSelectPoint?: (datum: PinstripeDatum, index: number) => void;
  className?: string;
}

/**
 * 1:1 Pinstripe Micro-Bar Chart (`Score Growth`):
 * - Exactly 5 ultra-thin vertical hairlines per month (60 bars across Jan-Dec)
 * - Individual per-bar L->R stagger (`16ms`/bar) producing the exact diagonal sloping crest mid-wave
 * - Active group styled dark charcoal from birth; floating callout pill (`680+`) triggers strictly after final bar settles
 * - Production interactive hover/click smoothly shifts the dark charcoal highlight and callout badge to any month
 */
export const PinstripeBarChart: React.FC<PinstripeBarChartProps> = ({
  data,
  defaultActiveIndex,
  barsPerGroup = 5,
  min = 300,
  max = 700,
  yTicks = [700, 600, 500, 400, 300],
  startDelay = 0.45,
  waveKey = 'default',
  reducedMotion = false,
  onSelectPoint,
  className,
}) => {
  const resolvedDefault = defaultActiveIndex ?? Math.max(0, data.length - 1);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const activeIdx =
    hoveredIdx !== null
      ? hoveredIdx
      : selectedIdx !== null && selectedIdx < data.length
        ? selectedIdx
        : resolvedDefault;

  const totalBars = data.length * barsPerGroup;
  const calloutPayoffDelay = reducedMotion
    ? 0
    : startDelay + totalBars * lpTimings.pinstripeWave.barStagger + 0.24;

  const span = Math.max(1, max - min);

  return (
    <div className={cn('relative w-full select-none', className)}>
      <div className="flex gap-2.5">
        {/* Y-Axis Labels */}
        <div className="lp-tabular flex h-[156px] w-[26px] shrink-0 flex-col justify-between pb-[2px] text-right text-[10px] font-normal text-[var(--lp-ink-subtle)]">
          {yTicks.map((tick) => (
            <span key={tick} className="leading-none">
              {tick}
            </span>
          ))}
        </div>

        {/* Plot Area */}
        <div className="relative flex-1">
          {/* Dotted Horizontal Reference Gridlines */}
          <div
            className="pointer-events-none absolute inset-x-0 top-[4px] bottom-[2px] flex flex-col justify-between"
            aria-hidden="true"
          >
            {yTicks.map((tick) => (
              <div
                key={tick}
                className="w-full border-t border-dotted"
                style={{ borderColor: 'var(--lp-viz-grid)' }}
              />
            ))}
          </div>

          {/* Monthly Bar Bundles */}
          <div
            key={waveKey}
            className="relative z-10 flex h-[156px] items-end justify-between gap-1 pt-6"
          >
            {data.map((datum, groupIdx) => {
              const clamped = Math.max(min, Math.min(max, datum.value));
              // Minimum 12% visual bar height for clean grounding at 300 baseline
              const heightPct = Math.max(10, ((clamped - min) / span) * 100);
              const isActive = groupIdx === activeIdx;
              const badgeLabel =
                datum.badgeText ?? (groupIdx === resolvedDefault ? `${datum.value}+` : `${datum.value}`);

              return (
                <button
                  key={`${waveKey}-${datum.label}`}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(groupIdx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => {
                    setSelectedIdx(groupIdx);
                    onSelectPoint?.(datum, groupIdx);
                  }}
                  aria-label={`${datum.label}: ${datum.value}`}
                  className="group relative flex h-full flex-1 flex-col items-center justify-end cursor-pointer focus:outline-none"
                >
                  {/* Floating Active Callout Pill */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        key={`pill-${waveKey}-${groupIdx}`}
                        initial={
                          hoveredIdx !== null
                            ? { opacity: 0, y: 4, scale: 0.92 }
                            : { opacity: 0, y: 6, scale: 0.9 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 3, scale: 0.92 }}
                        transition={
                          hoveredIdx !== null
                            ? { duration: 0.16, ease: lpEase.snappyOut }
                            : {
                                ...lpSpring.badgePop,
                                delay: calloutPayoffDelay,
                              }
                        }
                        style={{ bottom: `calc(${heightPct}% + 7px)` }}
                        className={cn(
                          'lp-graphite lp-tabular pointer-events-none absolute z-20 whitespace-nowrap rounded-full px-2.5 py-[3.5px] text-[10px] font-semibold leading-none shadow-md',
                          groupIdx === data.length - 1
                            ? 'right-0'
                            : groupIdx === 0
                              ? 'left-0'
                              : 'left-1/2 -translate-x-1/2'
                        )}
                      >
                        {badgeLabel}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* 5 Ultra-Thin Pinstripe Bars per Month */}
                  <div
                    className="flex w-full items-end justify-center gap-[1.8px]"
                    style={{ height: `${heightPct}%` }}
                  >
                    {Array.from({ length: barsPerGroup }).map((_, subIdx) => {
                      const globalBarIndex = groupIdx * barsPerGroup + subIdx;
                      return (
                        <motion.span
                          key={subIdx}
                          initial={reducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{
                            duration: reducedMotion ? 0 : lpTimings.pinstripeWave.barDuration,
                            delay: reducedMotion
                              ? 0
                              : startDelay + globalBarIndex * lpTimings.pinstripeWave.barStagger,
                            ease: lpEase.fluidOut,
                          }}
                          style={{
                            transformOrigin: 'bottom',
                            backgroundColor: isActive
                              ? 'var(--lp-viz-active)'
                              : 'var(--lp-viz-bar-muted)',
                          }}
                          className="block h-full w-[1.8px] rounded-t-[0.75px] transition-colors duration-150 group-hover:opacity-90"
                        />
                      );
                    })}
                  </div>
                </button>
              );
            })}
          </div>

          {/* X-Axis Month Labels */}
          <div className="mt-2.5 flex items-center justify-between gap-1">
            {data.map((datum, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={datum.label}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => {
                    setSelectedIdx(idx);
                    onSelectPoint?.(datum, idx);
                  }}
                  className={cn(
                    'flex-1 text-center text-[10px] leading-none transition-colors duration-150 cursor-pointer',
                    isActive
                      ? 'font-semibold text-[var(--lp-ink-primary)]'
                      : 'font-normal text-[var(--lp-ink-subtle)] hover:text-[var(--lp-ink-secondary)]'
                  )}
                >
                  {datum.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
