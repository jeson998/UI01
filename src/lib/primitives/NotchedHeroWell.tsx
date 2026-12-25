import React, { useId } from 'react';
import { useElementSize } from '../hooks/useElementSize';
import { cn } from '../utils/cn';

/**
 * Builds the signature center Financial Strength organic well contour:
 * - Rounded top-left & top-right shoulders
 * - Symmetrical concave downward search notch in the top-center
 * - Sweeping bottom-left cubic Bezier S-curve carving smoothly around the Credit Use island
 */
export function buildHeroWellPath(
  w: number,
  h: number,
  options: {
    outerRadius?: number;
    notchWidth?: number;
    notchDepth?: number;
    notchShoulder?: number;
    enableBottomLeftBay?: boolean;
    bayWidth?: number;
    bayHeight?: number;
    sCurveSpan?: number;
  } = {}
): string {
  const {
    outerRadius = 36,
    notchWidth = 236,
    notchDepth = 64,
    notchShoulder = 30,
    enableBottomLeftBay = true,
    bayWidth = 256,
    bayHeight = 236,
    sCurveSpan = 96,
  } = options;

  const r = Math.min(outerRadius, w / 4, h / 4);
  const cx = w / 2;
  const halfNotch = Math.min(notchWidth / 2, w / 2 - r - notchShoulder - 12);
  const nxL = cx - halfNotch;
  const nxR = cx + halfNotch;
  const nf = Math.min(notchShoulder, notchDepth * 0.48);
  const nc = Math.min(34, notchDepth - nf + 4);

  const parts: string[] = [
    // Start top-left rounded corner
    `M 0 ${r}`,
    `A ${r} ${r} 0 0 1 ${r} 0`,
    // Top-left shoulder into center concave notch
    `L ${nxL - nf} 0`,
    `A ${nf} ${nf} 0 0 1 ${nxL} ${nf}`,
    `L ${nxL} ${Math.max(nf, notchDepth - nc)}`,
    `A ${nc} ${nc} 0 0 0 ${nxL + nc} ${notchDepth}`,
    `L ${nxR - nc} ${notchDepth}`,
    `A ${nc} ${nc} 0 0 0 ${nxR} ${Math.max(nf, notchDepth - nc)}`,
    `L ${nxR} ${nf}`,
    `A ${nf} ${nf} 0 0 1 ${nxR + nf} 0`,
    // Top-right shoulder & corner
    `L ${w - r} 0`,
    `A ${r} ${r} 0 0 1 ${w} ${r}`,
    // Right edge & bottom-right corner
    `L ${w} ${h - r}`,
    `A ${r} ${r} 0 0 1 ${w - r} ${h}`,
  ];

  if (enableBottomLeftBay && w >= 620 && h >= 580) {
    const cutX = Math.min(bayWidth, w * 0.36);
    const cutTopY = Math.max(r + 120, h - bayHeight - sCurveSpan);
    const cutJoinY = Math.max(cutTopY + 74, h - bayHeight + 28);
    const lowerR = 32;

    parts.push(
      // Bottom edge stops at carved bay gutter
      `L ${cutX + lowerR} ${h}`,
      `A ${lowerR} ${lowerR} 0 0 1 ${cutX} ${h - lowerR}`,
      // Rise up along Credit Score left gutter
      `L ${cutX} ${cutJoinY}`,
      // Lush double-inflection organic S-curve departing horizontally from Payment History and arcing concentrically around Credit Use orb
      `C ${cutX} ${cutJoinY - 84}, ${cutX * 0.16} ${cutTopY + 86}, 0 ${cutTopY}`
    );
  } else {
    parts.push(`L ${r} ${h}`, `A ${r} ${r} 0 0 1 0 ${h - r}`);
  }

  parts.push('Z');
  return parts.join(' ');
}

export interface NotchedHeroWellProps {
  /** Top-left slot (e.g. Overview / Credits pills) */
  topLeft?: React.ReactNode;
  /** Embedded pill seated inside the top-center porcelain notch (e.g. Search accounts) */
  topCenterNotch?: React.ReactNode;
  /** Top-right slot (e.g. Money pill) */
  topRight?: React.ReactNode;
  /** Optional carved-out bottom-left island slot (e.g. Credit Use CutoutCard) */
  bottomLeftIsland?: React.ReactNode;
  /** Controls whether the bottom-left organic S-curve bay is active */
  enableBottomLeftBay?: boolean;
  bayWidth?: number;
  bayHeight?: number;
  isDark?: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * Center sculpted workspace well featuring:
 * 1. Continuous 4-layer directional studio lighting (`.lp-hero-ambient`) clipped to a single SVG path
 * 2. Symmetrical top-center concave porcelain notch for search/command input
 * 3. Sweeping bottom-left organic S-curve bay nesting an independent island card
 */
export const NotchedHeroWell: React.FC<NotchedHeroWellProps> = ({
  topLeft,
  topCenterNotch,
  topRight,
  bottomLeftIsland,
  enableBottomLeftBay = true,
  bayWidth = 258,
  bayHeight = 230,
  isDark = false,
  children,
  className,
}) => {
  const { ref, size } = useElementSize<HTMLDivElement>();
  const clipId = useId().replace(/:/g, '');

  const w = Math.max(1, size.width);
  const h = Math.max(1, size.height);
  const hasSize = size.width > 40 && size.height > 40;
  const bayActive = enableBottomLeftBay && w >= 620 && h >= 580;

  const pathD = hasSize
    ? buildHeroWellPath(w, h, {
        outerRadius: 36,
        notchWidth: Math.min(246, Math.max(198, w * 0.315)),
        notchDepth: 66,
        notchShoulder: 30,
        enableBottomLeftBay: bayActive,
        bayWidth,
        bayHeight,
        sCurveSpan: 96,
      })
    : '';

  return (
    <div ref={ref} className={cn('relative w-full min-h-[780px]', className)}>
      {/* Clipped 4-layer ambient studio surface */}
      {hasSize ? (
        <>
          <svg
            width={0}
            height={0}
            className="pointer-events-none absolute"
            aria-hidden="true"
          >
            <defs>
              <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
                <path d={pathD} />
              </clipPath>
            </defs>
          </svg>
          <div
            className="lp-hero-ambient pointer-events-none absolute inset-0"
            style={{ clipPath: `url(#${clipId})` }}
          />
          <svg
            width={w}
            height={h}
            viewBox={`0 0 ${w} ${h}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <path
              d={pathD}
              fill="none"
              stroke={isDark ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.75)'}
              strokeWidth="1"
            />
          </svg>
        </>
      ) : (
        <div className="lp-hero-ambient pointer-events-none absolute inset-0 rounded-[36px]" />
      )}

      {/* Top Navigation Row + Embedded Porcelain Search Notch */}
      <div className="relative z-20 flex items-start justify-between px-5 pt-4">
        <div className="flex items-center gap-2.5 pt-0.5">{topLeft}</div>

        {/* Center notch sits cleanly inside the carved porcelain pocket */}
        <div className="absolute left-1/2 top-[4px] -translate-x-1/2 z-30">
          {topCenterNotch}
        </div>

        <div className="flex items-center gap-2 pt-0.5">{topRight}</div>
      </div>

      {/* Main Content Layer */}
      <div className="relative z-10 flex flex-col">{children}</div>

      {/* Carved Bottom-Left Island Bay (Desktop Absolute / Mobile Flow) */}
      {bottomLeftIsland && (
        <div
          className={cn(
            bayActive ? 'absolute bottom-0 left-0 z-20' : 'relative z-20 mt-4 px-4 pb-4'
          )}
          style={
            bayActive
              ? {
                  width: bayWidth - 14,
                  height: bayHeight - 10,
                }
              : undefined
          }
        >
          {bottomLeftIsland}
        </div>
      )}
    </div>
  );
};
