import React, { useId } from 'react';
import { useElementSize } from '../hooks/useElementSize';
import { cn } from '../utils/cn';

export type CutoutCorner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

/**
 * Generates an exact mathematically continuous SVG path with a smooth circular
 * concave cutout pocket in the chosen corner (shoulder fillets + inner inverted arc).
 */
export function buildCutoutCardPath(
  w: number,
  h: number,
  corner: CutoutCorner,
  r = 28,
  s = 74,
  f = 22
): string {
  const safeR = Math.min(r, w / 2, h / 2);
  const safeS = Math.min(s, w - safeR - 8, h - safeR - 8);
  const safeF = Math.min(f, safeS * 0.45);
  const c = Math.max(8, safeS - safeF);

  if (corner === 'top-left') {
    return [
      `M 0 ${safeS + safeF}`,
      `A ${safeF} ${safeF} 0 0 1 ${safeF} ${safeS}`,
      `L ${safeS - c} ${safeS}`,
      `A ${c} ${c} 0 0 0 ${safeS} ${safeS - c}`,
      `L ${safeS} ${safeF}`,
      `A ${safeF} ${safeF} 0 0 1 ${safeS + safeF} 0`,
      `L ${w - safeR} 0`,
      `A ${safeR} ${safeR} 0 0 1 ${w} ${safeR}`,
      `L ${w} ${h - safeR}`,
      `A ${safeR} ${safeR} 0 0 1 ${w - safeR} ${h}`,
      `L ${safeR} ${h}`,
      `A ${safeR} ${safeR} 0 0 1 0 ${h - safeR}`,
      'Z',
    ].join(' ');
  }

  if (corner === 'top-right') {
    return [
      `M ${safeR} 0`,
      `L ${w - safeS - safeF} 0`,
      `A ${safeF} ${safeF} 0 0 1 ${w - safeS} ${safeF}`,
      `L ${w - safeS} ${safeS - c}`,
      `A ${c} ${c} 0 0 0 ${w - safeS + c} ${safeS}`,
      `L ${w - safeF} ${safeS}`,
      `A ${safeF} ${safeF} 0 0 1 ${w} ${safeS + safeF}`,
      `L ${w} ${h - safeR}`,
      `A ${safeR} ${safeR} 0 0 1 ${w - safeR} ${h}`,
      `L ${safeR} ${h}`,
      `A ${safeR} ${safeR} 0 0 1 0 ${h - safeR}`,
      `L 0 ${safeR}`,
      `A ${safeR} ${safeR} 0 0 1 ${safeR} 0`,
      'Z',
    ].join(' ');
  }

  if (corner === 'bottom-right') {
    return [
      `M ${safeR} 0`,
      `L ${w - safeR} 0`,
      `A ${safeR} ${safeR} 0 0 1 ${w} ${safeR}`,
      `L ${w} ${h - safeS - safeF}`,
      `A ${safeF} ${safeF} 0 0 1 ${w - safeF} ${h - safeS}`,
      `L ${w - safeS + c} ${h - safeS}`,
      `A ${c} ${c} 0 0 0 ${w - safeS} ${h - safeS + c}`,
      `L ${w - safeS} ${h - safeF}`,
      `A ${safeF} ${safeF} 0 0 1 ${w - safeS - safeF} ${h}`,
      `L ${safeR} ${h}`,
      `A ${safeR} ${safeR} 0 0 1 0 ${h - safeR}`,
      `L 0 ${safeR}`,
      `A ${safeR} ${safeR} 0 0 1 ${safeR} 0`,
      'Z',
    ].join(' ');
  }

  // bottom-left
  return [
    `M ${safeR} 0`,
    `L ${w - safeR} 0`,
    `A ${safeR} ${safeR} 0 0 1 ${w} ${safeR}`,
    `L ${w} ${h - safeR}`,
    `A ${safeR} ${safeR} 0 0 1 ${w - safeR} ${h}`,
    `L ${safeS + safeF} ${h}`,
    `A ${safeF} ${safeF} 0 0 1 ${safeS} ${h - safeF}`,
    `L ${safeS} ${h - safeS + c}`,
    `A ${c} ${c} 0 0 0 ${safeS - c} ${h - safeS}`,
    `L ${safeF} ${h - safeS}`,
    `A ${safeF} ${safeF} 0 0 1 0 ${h - safeS - safeF}`,
    `L 0 ${safeR}`,
    `A ${safeR} ${safeR} 0 0 1 ${safeR} 0`,
    'Z',
  ].join(' ');
}

export interface CutoutCardProps {
  corner?: CutoutCorner;
  /** Outer rounded corner radius */
  radius?: number;
  /** Concave pocket width/height */
  notchSize?: number;
  /** Convex shoulder fillet radius leading into the concave arc */
  shoulderRadius?: number;
  /** Floating orb button or badge seated inside the carved pocket */
  orb?: React.ReactNode;
  /** Surface tone */
  tone?: 'panel' | 'island' | 'glass';
  /** Dark mode flag for gradient stops (optional, defaults to CSS vars) */
  isDark?: boolean;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}

const orbPositionClass: Record<CutoutCorner, string> = {
  'top-left': 'top-0 left-0',
  'top-right': 'top-0 right-0',
  'bottom-left': 'bottom-0 left-0',
  'bottom-right': 'bottom-0 right-0',
};

/**
 * Parametric Liquid Bento card with a responsive ResizeObserver SVG concave cutout
 * and continuous 1px specular border wrapping cleanly into the inverted arc.
 */
export const CutoutCard: React.FC<CutoutCardProps> = ({
  corner = 'top-left',
  radius = 30,
  notchSize = 76,
  shoulderRadius = 24,
  orb,
  tone = 'panel',
  isDark = false,
  children,
  className,
  contentClassName,
}) => {
  const { ref, size } = useElementSize<HTMLDivElement>();
  const gradId = useId();

  const w = Math.max(1, size.width);
  const h = Math.max(1, size.height);
  const hasSize = size.width > 20 && size.height > 20;
  const pathD = hasSize ? buildCutoutCardPath(w, h, corner, radius, notchSize, shoulderRadius) : '';

  const fillStops =
    tone === 'glass'
      ? isDark
        ? ['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.04)']
        : ['rgba(255,255,255,0.52)', 'rgba(244,245,248,0.36)']
      : tone === 'island'
        ? isDark
          ? ['#252730', '#1c1d24']
          : ['#E8E9ED', '#DFE0E6']
        : isDark
          ? ['#24252D', '#1D1E25']
          : ['#E8E9EE', '#E1E2E8'];

  const strokeColor = isDark ? 'rgba(255, 255, 255, 0.11)' : 'rgba(255, 255, 255, 0.78)';

  return (
    <div ref={ref} className={cn('relative select-none', className)}>
      {/* Responsive SVG sculpted surface with concave corner */}
      {hasSize ? (
        <svg
          width={w}
          height={h}
          viewBox={`0 0 ${w} ${h}`}
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="15%" y2="100%">
              <stop offset="0%" stopColor={fillStops[0]} />
              <stop offset="100%" stopColor={fillStops[1]} />
            </linearGradient>
          </defs>
          <path d={pathD} fill={`url(#${gradId})`} stroke={strokeColor} strokeWidth="1" />
        </svg>
      ) : (
        <div
          className={cn(
            'pointer-events-none absolute inset-0',
            tone === 'island' ? 'lp-well-island' : tone === 'glass' ? 'lp-glass' : 'lp-well-panel'
          )}
          style={{ borderRadius: radius }}
        />
      )}

      {/* Carved pocket orb slot */}
      {orb && (
        <div
          className={cn('absolute z-20 flex items-center justify-center', orbPositionClass[corner])}
          style={{ width: notchSize - 10, height: notchSize - 10 }}
        >
          {orb}
        </div>
      )}

      {/* Foreground content */}
      <div className={cn('relative z-10 h-full w-full', contentClassName)}>{children}</div>
    </div>
  );
};
