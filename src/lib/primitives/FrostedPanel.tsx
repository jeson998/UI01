import React from 'react';
import { cn } from '../utils/cn';

export interface FrostedPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'card' | 'kpi-shelf';
  interactive?: boolean;
  children: React.ReactNode;
}

/**
 * Layer 3 Frosted Glass Surface:
 * 22px frosted blur, 44% luminous white alpha, 1px specular perimeter highlight,
 * and subtle top inset bevel.
 */
export const FrostedPanel: React.FC<FrostedPanelProps> = ({
  variant = 'card',
  interactive = false,
  className,
  children,
  ...rest
}) => {
  return (
    <div
      className={cn(
        variant === 'kpi-shelf' ? 'lp-glass-kpi' : 'lp-glass rounded-[26px]',
        interactive &&
          'transition-colors duration-200 hover:bg-[var(--lp-glass-bg-hover)] cursor-pointer',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
};
