import React, { useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAnimatedNumber } from '../hooks/useAnimatedNumber';
import { lpEase, lpSpring, lpTimings } from '../motion/motionTokens';
import { cn } from '../utils/cn';

export interface DualRingArcGaugeProps {
  /** Target credit score (e.g. 680) */
  score: number;
  min?: number;
  max?: number;
  /** Appends `+` strictly on completion payoff (680 -> 680+) */
  showPlusOnComplete?: boolean;
  /** Delta label revealed on completion payoff (e.g. '+12 pts') */
  deltaLabel?: string;
  /** Footer hint text */
  footerText?: string;
  /** Delay before sweeping from min -> score */
  delayMs?: number;
  durationMs?: number;
  /** Increment to replay the 300 -> 680+ synchronized animation */
  replayKey?: number | string;
  reducedMotion?: boolean;
  /** Fires when score finishes landing so sibling badges (`Good`) can sync their payoff pop */
  onPayoffChange?: (ready: boolean) => void;
  className?: string;
}

const TOTAL_TICKS = 58;
const CX = 112;
const CY = 112;
const OUTER_R = 96;
const TICK_OUTER_R = 89;
const TICK_INNER_R = 80;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy - r * Math.sin(rad),
  };
}

function describeArc(cx: number, cy: number, r: number, startAngleDeg: number, endAngleDeg: number) {
  const start = polarToCartesian(cx, cy, r, startAngleDeg);
  const end = polarToCartesian(cx, cy, r, endAngleDeg);
  const sweepSpan = Math.abs(startAngleDeg - endAngleDeg);
  const largeArc = sweepSpan > 180 ? 1 : 0;
  // Clockwise along upper semicircle (from 180° left toward 0° right)
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

/**
 * 1:1 Dual-Ring Semi-Circular Arc Gauge:
 * - 180° upper semicircle with continuous outer active arc + intentional 5-6px split gap before inactive remainder arc
 * - 58 inner radial ticks with subtle 5-tick feathered leading tip during sweep
 * - Single-clock Power(2.7) animation syncing numeric readout, arc stroke, and ticks
 * - Synchronized completion payoff: `+` suffix, `+12 pts` delta, and `onPayoffChange(true)` trigger strictly when `isComplete === true`
 */
export const DualRingArcGauge: React.FC<DualRingArcGaugeProps> = ({
  score,
  min = 300,
  max = 850,
  showPlusOnComplete = true,
  deltaLabel = '+12 pts',
  footerText,
  delayMs = 380,
  durationMs = lpTimings.radialGauge.durationMs,
  replayKey = 0,
  reducedMotion = false,
  onPayoffChange,
  className,
}) => {
  const clampedScore = Math.max(min, Math.min(max, score));
  const { value: animatedScore, isComplete } = useAnimatedNumber({
    from: min,
    to: clampedScore,
    durationMs,
    delayMs,
    power: lpTimings.radialGauge.powerOut,
    replayKey,
    reducedMotion,
  });

  useEffect(() => {
    onPayoffChange?.(isComplete);
  }, [isComplete, onPayoffChange]);

  const span = Math.max(1, max - min);
  const liveRatio = Math.max(0, Math.min(1, (animatedScore - min) / span));
  const targetRatio = Math.max(0, Math.min(1, (clampedScore - min) / span));

  // Angles in standard polar coordinates: 180° (9 o'clock) -> 0° (3 o'clock)
  const liveEndAngle = 180 - liveRatio * 180;
  const targetEndAngle = 180 - targetRatio * 180;

  // Pre-drawn light-gray remainder arc starting ~5.5° clockwise past target end (creating the crisp 5-6px split gap)
  const gapDeg = 5.5;
  const remainderStartAngle = Math.max(0, targetEndAngle - gapDeg);
  const remainderPath =
    remainderStartAngle > 2 ? describeArc(CX, CY, OUTER_R, remainderStartAngle, 0) : '';

  const activePath = liveRatio > 0.008 ? describeArc(CX, CY, OUTER_R, 180, liveEndAngle) : '';

  // Precompute all 58 inner radial tick coordinates
  const ticks = useMemo(() => {
    return Array.from({ length: TOTAL_TICKS }).map((_, idx) => {
      const frac = idx / (TOTAL_TICKS - 1);
      const angle = 180 - frac * 180;
      const p1 = polarToCartesian(CX, CY, TICK_INNER_R, angle);
      const p2 = polarToCartesian(CX, CY, TICK_OUTER_R, angle);
      return { idx, frac, p1, p2 };
    });
  }, []);

  const displayInt = Math.round(animatedScore);
  const pointsToTop = Math.max(0, max - Math.round(clampedScore));
  const resolvedFooter =
    footerText ??
    (clampedScore >= 750
      ? `Excellent range, ${pointsToTop} points to the top`
      : clampedScore >= 650
        ? `Good range, ${pointsToTop} points to the top`
        : `Fair range, ${pointsToTop} points to the top`);

  return (
    <div className={cn('flex flex-col items-center select-none', className)}>
      <div className="relative w-full max-w-[224px]">
        <svg viewBox="0 0 224 134" className="w-full overflow-visible" role="img" aria-label={`Credit score ${clampedScore}`}>
          {/* Pre-drawn inactive right-hand remainder track (visible from t=0) */}
          {remainderPath && (
            <path
              d={remainderPath}
              fill="none"
              stroke="var(--lp-viz-track)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          )}

          {/* Subtle faint baseline under active sweep before it fills */}
          <path
            d={describeArc(CX, CY, OUTER_R, 180, targetEndAngle)}
            fill="none"
            stroke="var(--lp-viz-track)"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.28"
          />

          {/* Animated active dark outer arc */}
          {activePath && (
            <path
              d={activePath}
              fill="none"
              stroke="var(--lp-viz-active)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          )}

          {/* Inner radial tick ring with subtle 5-tick feathered leading tip */}
          {ticks.map((t) => {
            const deltaTicks = (t.frac - liveRatio) * TOTAL_TICKS;
            let stroke = 'var(--lp-viz-bar-soft)';
            let opacity = 0.65;

            if (t.frac <= liveRatio) {
              stroke = 'var(--lp-viz-active-tick)';
              opacity = 0.95;
            } else if (!isComplete && deltaTicks > 0 && deltaTicks <= 5) {
              // Subtle 5-tick feathered leading edge verified at t=5.2s
              stroke = 'var(--lp-viz-active-tick)';
              opacity = Math.max(0.25, 0.78 - deltaTicks * 0.12);
            }

            return (
              <line
                key={t.idx}
                x1={t.p1.x}
                y1={t.p1.y}
                x2={t.p2.x}
                y2={t.p2.y}
                stroke={stroke}
                strokeWidth="1.45"
                strokeLinecap="round"
                opacity={opacity}
              />
            );
          })}
        </svg>

        {/* Centered numeric readout & completion payoff */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[22px] flex flex-col items-center">
          <div className="lp-tabular flex items-baseline justify-center text-[40px] sm:text-[42px] font-semibold leading-none tracking-[-0.03em] text-[var(--lp-ink-primary)]">
            <span>{displayInt}</span>
            <AnimatePresence>
              {isComplete && showPlusOnComplete && (
                <motion.span
                  key="plus-sign"
                  initial={{ opacity: 0, x: -3, scale: 0.85 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={lpSpring.badgePop}
                  className="inline-block"
                >
                  +
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-1.5 h-[16px] flex items-center justify-center">
            <AnimatePresence>
              {isComplete && deltaLabel && (
                <motion.span
                  key="delta-label"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 2 }}
                  transition={{
                    duration: lpTimings.radialGauge.payoffDuration,
                    delay: lpTimings.radialGauge.payoffDelay,
                    ease: lpEase.snappyOut,
                  }}
                  className="lp-tabular text-[12px] font-medium text-[var(--lp-ink-secondary)]"
                >
                  {deltaLabel}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Min (300) and Max (850) endpoint ticks */}
        <div className="lp-tabular -mt-2 flex items-center justify-between px-1.5 text-[10.5px] font-normal text-[var(--lp-ink-subtle)]">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>

      {/* Footer note */}
      <p className="mt-4 text-center text-[10.5px] font-normal tracking-[-0.005em] text-[var(--lp-ink-muted)]">
        {resolvedFooter}
      </p>
    </div>
  );
};
