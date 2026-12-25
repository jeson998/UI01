import React from 'react';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Exact 2x2 sliced circular quadrant brand mark verified on the metallic cards
 * and left navigation rail: Top-Left wedge + Bottom-Right wedge + Top-Right dot + empty Bottom-Left.
 */
export const BrandMark: React.FC<IconProps> = ({ size = 24, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
    <path d="M14.6 14.6H2A12.6 12.6 0 0 1 14.6 2v12.6Z" fill="currentColor" />
    <path d="M17.4 17.4H30A12.6 12.6 0 0 1 17.4 30V17.4Z" fill="currentColor" />
    <circle cx="22.8" cy="9.2" r="4.6" fill="currentColor" />
  </svg>
);

/** Solvane Bank: rising half-dome sun over two progressively narrower horizontal reflection lines */
export const SolvaneEmblem: React.FC<IconProps> = ({ size = 22, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path d="M5.5 13.5a6.5 6.5 0 0 1 13 0h-13Z" fill="currentColor" />
    <rect x="6.5" y="15.5" width="11" height="1.8" rx="0.9" fill="currentColor" />
    <rect x="8.8" y="18.6" width="6.4" height="1.6" rx="0.8" fill="currentColor" />
  </svg>
);

/** Tidora Bank: dual stacked rounded wave / tilde curves */
export const TidoraEmblem: React.FC<IconProps> = ({ size = 22, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path
      d="M5 10.2c1.7-2.2 3.8-2.2 5.5 0s3.8 2.2 5.5 0c.8-.9 1.6-1.4 3-1.4"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M5 14.8c1.7-2.2 3.8-2.2 5.5 0s3.8 2.2 5.5 0c.8-.9 1.6-1.4 3-1.4"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

/** Archwell Bank: concentric double architectural inverted-U arch */
export const ArchwellEmblem: React.FC<IconProps> = ({ size = 22, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path
      d="M6.2 19v-7.2a5.8 5.8 0 0 1 11.6 0V19"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M9.6 19v-6.6a2.4 2.4 0 0 1 4.8 0V19"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

export const BentoGridIcon: React.FC<IconProps> = ({ size = 22, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" fill="currentColor" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" fill="currentColor" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" fill="currentColor" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" fill="currentColor" />
  </svg>
);

export const SyncCycleIcon: React.FC<IconProps> = ({ size = 22, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path
      d="M17.8 8.4A6.8 6.8 0 0 0 6.2 7.2M6.2 15.6a6.8 6.8 0 0 0 11.6 1.2"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <path
      d="M18.2 5.4v3.4h-3.4M5.8 18.6v-3.4h3.4"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DocumentPageIcon: React.FC<IconProps> = ({ size = 22, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path
      d="M7 4.2h6.6l3.9 3.9v10.7a1.5 1.5 0 0 1-1.5 1.5H7a1.5 1.5 0 0 1-1.5-1.5V5.7A1.5 1.5 0 0 1 7 4.2Z"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
    <path d="M13.5 4.4v3.8h3.8" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
    <path d="M8.8 12.2h6.4M8.8 15.6h4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const SearchGlassIcon: React.FC<IconProps> = ({ size = 18, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.75" />
    <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

export const FilterFunnelIcon: React.FC<IconProps> = ({ size = 18, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path
      d="M4.5 6.2h15l-5.7 6.5v5.1l-3.6 1.6v-6.7L4.5 6.2Z"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinejoin="round"
    />
  </svg>
);

export const SettingsGearIcon: React.FC<IconProps> = ({ size = 18, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.65" />
    <path
      d="M19.2 15a1.6 1.6 0 0 0 .32 1.76l.06.06a1.9 1.9 0 0 1-2.68 2.68l-.06-.06a1.6 1.6 0 0 0-1.76-.32 1.6 1.6 0 0 0-.96 1.46v.18a1.9 1.9 0 0 1-3.8 0v-.1a1.6 1.6 0 0 0-1.04-1.46 1.6 1.6 0 0 0-1.76.32l-.06.06a1.9 1.9 0 0 1-2.68-2.68l.06-.06a1.6 1.6 0 0 0 .32-1.76 1.6 1.6 0 0 0-1.46-.96h-.18a1.9 1.9 0 0 1 0-3.8h.1a1.6 1.6 0 0 0 1.46-1.04 1.6 1.6 0 0 0-.32-1.76l-.06-.06a1.9 1.9 0 0 1 2.68-2.68l.06.06a1.6 1.6 0 0 0 1.76.32h.08a1.6 1.6 0 0 0 .96-1.46v-.18a1.9 1.9 0 0 1 3.8 0v.1a1.6 1.6 0 0 0 .96 1.46 1.6 1.6 0 0 0 1.76-.32l.06-.06a1.9 1.9 0 0 1 2.68 2.68l-.06.06a1.6 1.6 0 0 0-.32 1.76v.08a1.6 1.6 0 0 0 1.46.96h.18a1.9 1.9 0 0 1 0 3.8h-.1a1.6 1.6 0 0 0-1.46.96Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ArrowUpRightIcon: React.FC<IconProps> = ({ size = 18, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path
      d="M7.5 16.5 16.5 7.5M9.5 7.5h7v7"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Upward-facing contactless NFC wave icon verified at bottom-right of center champagne card */
export const ContactlessNfcIcon: React.FC<IconProps> = ({ size = 20, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path d="M5.5 11.2a9.2 9.2 0 0 1 13 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M8.1 14a5.6 5.6 0 0 1 7.8 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M10.5 16.8a2.3 2.3 0 0 1 3 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const MiniCardGlyph: React.FC<IconProps> = ({ size = 14, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
    <rect x="1.5" y="3.2" width="13" height="9.6" rx="2.2" fill="currentColor" />
    <rect x="1.5" y="5.8" width="13" height="1.5" fill="#FFFFFF" fillOpacity="0.82" />
    <rect x="3.4" y="9.4" width="3.2" height="1.2" rx="0.5" fill="#FFFFFF" fillOpacity="0.9" />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ size = 14, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
    <path d="M10 4.5v11M4.5 10h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ size = 16, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
    <path d="m5.5 5.5 9 9m0-9-9 9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ size = 14, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
    <path
      d="m4.5 10.5 3.6 3.6 7.4-8.2"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ReplayIcon: React.FC<IconProps> = ({ size = 14, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
    <path
      d="M4.2 10a5.8 5.8 0 1 0 1.7-4.1L4 7.8"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M4 4.2v3.6h3.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SunIcon: React.FC<IconProps> = ({ size = 15, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
    <circle cx="10" cy="10" r="3.4" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export const MoonIcon: React.FC<IconProps> = ({ size = 15, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
    <path
      d="M16.2 12.2A6.5 6.5 0 0 1 7.8 3.8a6.7 6.7 0 1 0 8.4 8.4Z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const LayersIcon: React.FC<IconProps> = ({ size = 15, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
    <path d="m10 3.2 7 3.8-7 3.8-7-3.8 7-3.8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="m3 10.3 7 3.8 7-3.8M3 13.7l7 3.8 7-3.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export type BankEmblemName = 'solvane' | 'tidora' | 'archwell';

export const BankEmblem: React.FC<{ name: BankEmblemName; size?: number; className?: string }> = ({
  name,
  size = 22,
  className,
}) => {
  switch (name) {
    case 'solvane':
      return <SolvaneEmblem size={size} className={className} />;
    case 'tidora':
      return <TidoraEmblem size={size} className={className} />;
    case 'archwell':
      return <ArchwellEmblem size={size} className={className} />;
  }
};
