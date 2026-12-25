import React from 'react';
import { motion } from 'framer-motion';
import {
  BentoGridIcon,
  BrandMark,
  DocumentPageIcon,
  FilterFunnelIcon,
  SettingsGearIcon,
  SyncCycleIcon,
} from '../icons/Icons';
import { lpEase, lpSpring } from '../motion/motionTokens';
import { cn } from '../utils/cn';

export type RailNavId = 'dashboard' | 'transfers' | 'statements';

export interface RailUserProfile {
  name: string;
  role: string;
  avatarUrl?: string;
}

export interface RailSidebarProps {
  activeNav: RailNavId;
  onSelectNav: (id: RailNavId) => void;
  user: RailUserProfile;
  onProfileClick?: () => void;
  onBrandClick?: () => void;
  onFilterClick?: () => void;
  onSettingsClick?: () => void;
  filterActive?: boolean;
  /** Controls entrance stagger animation */
  animateIn?: boolean;
  className?: string;
}

const navItems: { id: RailNavId; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Overview Grid', icon: <BentoGridIcon size={21} /> },
  { id: 'transfers', label: 'Sync & Activity', icon: <SyncCycleIcon size={21} /> },
  { id: 'statements', label: 'Reports & Statements', icon: <DocumentPageIcon size={20} /> },
];

/** Clean warm vector portrait fallback so Mitchell John's avatar looks crisp offline */
const DefaultPortraitAvatar: React.FC = () => (
  <svg viewBox="0 0 100 100" className="h-full w-full object-cover" aria-hidden="true">
    <defs>
      <linearGradient id="avatarSky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#8CA492" />
        <stop offset="55%" stopColor="#C8BCA8" />
        <stop offset="100%" stopColor="#6D7A6E" />
      </linearGradient>
      <linearGradient id="avatarSkin" x1="0.3" y1="0" x2="0.7" y2="1">
        <stop offset="0%" stopColor="#F2C8A8" />
        <stop offset="100%" stopColor="#D79F7D" />
      </linearGradient>
    </defs>
    <rect width="100" height="100" fill="url(#avatarSky)" />
    {/* Soft foliage bokeh */}
    <circle cx="18" cy="22" r="14" fill="#5D725F" opacity="0.45" />
    <circle cx="84" cy="28" r="18" fill="#E3C89D" opacity="0.5" />
    {/* Shoulders / sweater */}
    <path d="M16 100 C20 74, 34 66, 50 66 C66 66, 80 74, 84 100 Z" fill="#D9D7D2" />
    <path d="M40 66 L50 78 L60 66 Z" fill="#FFFFFF" opacity="0.85" />
    {/* Neck & head */}
    <rect x="43" y="54" width="14" height="16" rx="6" fill="#CFA080" />
    <ellipse cx="50" cy="41" rx="16.5" ry="20" fill="url(#avatarSkin)" />
    {/* Hair */}
    <path
      d="M33 38 C32 22, 42 15, 52 16 C63 17, 68 25, 67 37 C64 28, 57 25, 49 25 C41 25, 36 30, 33 38 Z"
      fill="#49372B"
    />
    {/* Glasses */}
    <circle cx="43.5" cy="40.5" r="5" fill="rgba(255,255,255,0.22)" stroke="#382B23" strokeWidth="1.4" />
    <circle cx="56.5" cy="40.5" r="5" fill="rgba(255,255,255,0.22)" stroke="#382B23" strokeWidth="1.4" />
    <line x1="48.5" y1="40.5" x2="51.5" y2="40.5" stroke="#382B23" strokeWidth="1.4" />
    {/* Warm smile */}
    <path d="M45 50.5 Q50 54.5 55 50.5" stroke="#9D644B" strokeWidth="1.6" strokeLinecap="round" fill="none" />
  </svg>
);

/**
 * 3-segment sculpted left navigation rail verified across the video:
 * 1. Capsule 1 (Primary Nav Stadium: 3 circular buttons)
 * 2. Capsule 2 (Avatar with 4px white ring + Name/Role + Horizontal hairline + BrandMark orb)
 * 3. Bottom Utility Bay (Filter circle + vertical white Settings pill with vertical hairline & gear disc)
 */
export const RailSidebar: React.FC<RailSidebarProps> = ({
  activeNav,
  onSelectNav,
  user,
  onProfileClick,
  onBrandClick,
  onFilterClick,
  onSettingsClick,
  filterActive = false,
  animateIn = true,
  className,
}) => {
  return (
    <aside
      aria-label="Primary navigation"
      className={cn(
        'flex shrink-0 flex-row items-center justify-between gap-3 lg:w-[98px] lg:flex-col lg:justify-start lg:gap-3',
        className
      )}
    >
      {/* Capsule 1: Primary Navigation Stadium */}
      <div className="lp-well-rail flex flex-row items-center gap-2 rounded-full p-[6px] lg:w-[92px] lg:flex-col lg:gap-[9px]">
        {navItems.map((item, idx) => {
          const isActive = item.id === activeNav;
          return (
            <motion.button
              key={item.id}
              type="button"
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              title={item.label}
              onClick={() => onSelectNav(item.id)}
              initial={animateIn ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.34, delay: idx * 0.04, ease: lpEase.fluidOut }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex h-[52px] w-[52px] items-center justify-center rounded-full cursor-pointer lg:h-[80px] lg:w-[80px]"
            >
              {isActive ? (
                <motion.span
                  layoutId="lp-rail-active-orb"
                  transition={lpSpring.pillTab}
                  className="lp-graphite absolute inset-0 rounded-full shadow-[var(--lp-shadow-orb-dark)]"
                />
              ) : (
                <span className="lp-surface-white absolute inset-0 rounded-full transition-opacity hover:opacity-95" />
              )}
              <span
                className={cn(
                  'relative z-10 transition-colors duration-150',
                  isActive ? 'text-[var(--lp-graphite-text)]' : 'text-[var(--lp-ink-primary)]'
                )}
              >
                {item.icon}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Capsule 2: Profile & Brand Stadium */}
      <div className="lp-well-rail hidden w-[92px] flex-col items-center rounded-full p-[6px] lg:flex">
        <motion.button
          type="button"
          onClick={onProfileClick}
          initial={animateIn ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.36, delay: 0.12, ease: lpEase.fluidOut }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          title={`${user.name} — ${user.role}`}
          className="h-[80px] w-[80px] overflow-hidden rounded-full border-[4px] border-white bg-neutral-200 shadow-sm cursor-pointer"
        >
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
          ) : (
            <DefaultPortraitAvatar />
          )}
        </motion.button>

        <motion.div
          initial={animateIn ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.36, delay: 0.16, ease: lpEase.fluidOut }}
          className="mt-2.5 flex flex-col items-center px-1 text-center"
        >
          <span className="whitespace-nowrap text-[11px] font-semibold leading-tight tracking-[-0.02em] text-[var(--lp-ink-primary)]">
            {user.name}
          </span>
          <span className="mt-0.5 whitespace-nowrap text-[9.5px] font-normal leading-tight text-[var(--lp-ink-subtle)]">
            {user.role}
          </span>
        </motion.div>

        {/* Centered horizontal hairline divider */}
        <div className="my-3.5 h-[1px] w-[22px] bg-[var(--lp-well-divider)]" />

        {/* Bottom Brand Mark White Orb */}
        <motion.button
          type="button"
          aria-label="Liquid Porcelain Brand"
          title="About Liquid Porcelain UI"
          onClick={onBrandClick}
          initial={animateIn ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.36, delay: 0.2, ease: lpEase.fluidOut }}
          whileHover={{ scale: 1.04, rotate: 6 }}
          whileTap={{ scale: 0.95 }}
          className="lp-surface-white flex h-[80px] w-[80px] items-center justify-center rounded-full text-[var(--lp-ink-primary)] cursor-pointer"
        >
          <BrandMark size={30} />
        </motion.button>
      </div>

      {/* Segment 3: Bottom-Left Recessed Utility Bay */}
      <div className="lp-well-rail-util flex flex-row items-center justify-center gap-2.5 rounded-[28px] px-2.5 py-2 lg:mt-auto lg:w-[96px] lg:flex-1 lg:min-h-[218px] lg:flex-col lg:gap-3 lg:rounded-[30px] lg:py-4">
        <motion.button
          type="button"
          aria-label="Filter dashboard"
          title="Filter cards & offers"
          onClick={onFilterClick}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className={cn(
            'relative flex h-[44px] w-[44px] items-center justify-center rounded-full cursor-pointer transition-colors lg:h-[46px] lg:w-[46px]',
            filterActive ? 'lp-graphite shadow-[var(--lp-shadow-orb-dark)]' : 'lp-surface-white'
          )}
        >
          <FilterFunnelIcon size={17} />
          {filterActive && (
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-amber-300 ring-2 ring-[#2c2d31]" />
          )}
        </motion.button>

        {/* Vertical White Settings Capsule (label + vertical hairline + recessed gear disc) */}
        <motion.button
          type="button"
          onClick={onSettingsClick}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Open Settings"
          title="Preferences & Theme Settings"
          className="lp-surface-white flex items-center gap-2 rounded-full px-3 py-2 cursor-pointer lg:h-[124px] lg:w-[46px] lg:flex-col lg:justify-between lg:gap-0 lg:px-0 lg:py-2.5"
        >
          <span className="text-[10px] font-medium tracking-[-0.01em] text-[var(--lp-ink-muted)] lg:mt-1">
            Settings
          </span>
          <span className="hidden h-[20px] w-[1px] bg-[var(--lp-well-divider)] lg:block" />
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[var(--lp-white-surface-muted)] text-[var(--lp-ink-primary)] transition-transform duration-300 hover:rotate-45">
            <SettingsGearIcon size={17} />
          </span>
        </motion.button>
      </div>
    </aside>
  );
};
