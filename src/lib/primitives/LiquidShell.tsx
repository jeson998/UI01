import React from 'react';
import { cn } from '../utils/cn';

export type LiquidTheme = 'porcelain' | 'obsidian';

export interface LiquidShellProps {
  children: React.ReactNode;
  theme?: LiquidTheme;
  /** Wrap in the radial studio backdrop canvas */
  withStudioBackdrop?: boolean;
  className?: string;
  shellClassName?: string;
}

/**
 * Layer 0 + Layer 1 outer Liquid Porcelain chassis (`border-radius: 44px`,
 * 1.5px bright specular rim, multi-layer ambient studio shadow).
 */
export const LiquidShell: React.FC<LiquidShellProps> = ({
  children,
  theme = 'porcelain',
  withStudioBackdrop = true,
  className,
  shellClassName,
}) => {
  const shell = (
    <div
      data-lp-theme={theme}
      className={cn(
        'lp-shell relative w-full max-w-[1440px] p-4 sm:p-[18px] transition-colors duration-300',
        shellClassName
      )}
    >
      {children}
    </div>
  );

  if (!withStudioBackdrop) {
    return shell;
  }

  return (
    <div
      data-lp-theme={theme}
      className={cn(
        'lp-studio-canvas min-h-screen w-full flex flex-col items-center justify-center px-3 py-5 sm:px-6 sm:py-8 transition-colors duration-300',
        className
      )}
    >
      {shell}
    </div>
  );
};
