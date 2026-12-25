import React, { useState } from 'react';
import { cn } from '../utils/cn';

export type MetallicFinish =
  | 'champagne'
  | 'iridescent-warm'
  | 'iridescent-cool'
  | 'silver'
  | 'obsidian';

const finishClassMap: Record<MetallicFinish, string> = {
  champagne: 'lp-metal-champagne',
  'iridescent-warm': 'lp-metal-iridescent-warm',
  'iridescent-cool': 'lp-metal-iridescent-cool',
  silver: 'lp-metal-silver',
  obsidian: 'lp-metal-obsidian',
};

export interface MetallicSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  finish: MetallicFinish;
  /** Renders subtle organic silk-drape specular waves seen on cards & offer pills */
  withSilkWave?: boolean;
  /** Optional subtle pointer-reactive highlight for production interactive states */
  interactiveSheen?: boolean;
  children?: React.ReactNode;
}

/**
 * Reusable 4-finish satin metallic / holographic pearl surface primitive.
 * Matches the video's silk-drape curved specular highlights and 1px light edge.
 */
export const MetallicSurface: React.FC<MetallicSurfaceProps> = ({
  finish,
  withSilkWave = true,
  interactiveSheen = false,
  className,
  children,
  onMouseMove,
  onMouseLeave,
  ...rest
}) => {
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (interactiveSheen) {
      const rect = e.currentTarget.getBoundingClientRect();
      setSpot({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (interactiveSheen) setSpot(null);
    onMouseLeave?.(e);
  };

  const isDarkFinish = finish === 'obsidian';

  return (
    <div
      className={cn('relative overflow-hidden', finishClassMap[finish], className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {/* Subtle organic satin silk drape wave */}
      {withSilkWave && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 320 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-20 155 C 65 95, 160 190, 340 72 L 340 220 L -20 220 Z"
            fill={isDarkFinish ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.28)'}
          />
          <path
            d="M-20 65 C 85 110, 195 10, 340 95 L 340 0 L -20 0 Z"
            fill={isDarkFinish ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.22)'}
          />
        </svg>
      )}

      {/* Optional pointer-tracking sheen on hover */}
      {interactiveSheen && spot && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(circle 160px at ${spot.x}% ${spot.y}%, ${
              isDarkFinish ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.45)'
            }, transparent 72%)`,
          }}
        />
      )}

      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
};
