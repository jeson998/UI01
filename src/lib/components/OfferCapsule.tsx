import React from 'react';
import { motion } from 'framer-motion';
import { BankEmblem, type BankEmblemName } from '../icons/Icons';
import { lpEase, lpTimings } from '../motion/motionTokens';
import { ActionOrb } from '../primitives/ActionOrb';
import { MetallicSurface, type MetallicFinish } from '../primitives/MetallicSurface';
import { cn } from '../utils/cn';

export interface CreditOfferItem {
  id: string;
  bankLine1: string;
  bankLine2: string;
  emblem: BankEmblemName;
  rate: string;
  rateValue: number;
  period: string;
  periodMonths: number;
  maxAmount: number;
  finish: Extract<MetallicFinish, 'champagne' | 'silver' | 'obsidian'>;
  highlights: string[];
}

export interface OfferCapsuleProps {
  offer: CreditOfferItem;
  index: number;
  onSelect?: (offer: CreditOfferItem) => void;
  startDelay?: number;
  replayKey?: number | string;
  reducedMotion?: boolean;
  className?: string;
}

/**
 * 1:1 Satin Metallic Bank Offer Pill (`Solvane`, `Tidora`, `Archwell`):
 * - Forensically matched right-to-left horizontal glide (`translateX(+48 -> 0)`, `opacity: 0 -> 1`)
 * - 110ms top-to-bottom stagger, zero scale, zero Y-travel during entrance
 * - Production hover lift, pointer-reactive silk sheen, and diagonal arrow orb response
 */
export const OfferCapsule: React.FC<OfferCapsuleProps> = ({
  offer,
  index,
  onSelect,
  startDelay = 0.72,
  replayKey = 0,
  reducedMotion = false,
  className,
}) => {
  const isObsidian = offer.finish === 'obsidian';

  return (
    <motion.div
      key={`${replayKey}-${offer.id}`}
      initial={
        reducedMotion
          ? { opacity: 1, x: 0 }
          : { opacity: 0, x: lpTimings.offerSlideRow.offsetX }
      }
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: reducedMotion ? 0 : lpTimings.offerSlideRow.duration,
        delay: reducedMotion ? 0 : startDelay + index * lpTimings.offerSlideRow.rowStagger,
        ease: lpEase.snappyOut,
      }}
      whileHover={{ y: -2 }}
      className={cn('w-full', className)}
    >
      <MetallicSurface
        finish={offer.finish}
        withSilkWave
        interactiveSheen
        onClick={() => onSelect?.(offer)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect?.(offer);
          }
        }}
        className="w-full rounded-[999px] px-3 py-3.5 pr-3.5 shadow-[var(--lp-shadow-offer-pill)] cursor-pointer transition-shadow duration-200 hover:shadow-[0_14px_30px_-10px_rgba(24,26,34,0.18)]"
      >
        <div className="flex items-center justify-between gap-2.5">
          {/* Left: Bank Medallion + 2-Line Bank Name */}
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={cn(
                'flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full shadow-sm',
                isObsidian
                  ? 'bg-[#F0F1F4] text-[#1A1B1F]'
                  : 'bg-white/65 text-[#1F2024] backdrop-blur-sm'
              )}
            >
              <BankEmblem name={offer.emblem} size={21} />
            </div>

            <div className="min-w-0 leading-[1.2]">
              <div
                className={cn(
                  'truncate text-[13px] font-semibold tracking-[-0.015em]',
                  isObsidian ? 'text-white' : 'text-[#18181B]'
                )}
              >
                {offer.bankLine1}
              </div>
              <div
                className={cn(
                  'truncate text-[13px] font-semibold tracking-[-0.015em]',
                  isObsidian ? 'text-white/90' : 'text-[#18181B]'
                )}
              >
                {offer.bankLine2}
              </div>
            </div>
          </div>

          {/* Middle: Rate + Period Metrics */}
          <div className="flex items-center gap-5 sm:gap-6">
            <div>
              <div
                className={cn(
                  'text-[10.5px] font-normal leading-tight',
                  isObsidian ? 'text-white/60' : 'text-[#6E7078]'
                )}
              >
                Rate
              </div>
              <div
                className={cn(
                  'lp-tabular mt-0.5 text-[18.5px] font-semibold leading-none tracking-[-0.02em]',
                  isObsidian ? 'text-white' : 'text-[#161619]'
                )}
              >
                {offer.rate}
              </div>
            </div>

            <div>
              <div
                className={cn(
                  'text-[10.5px] font-normal leading-tight',
                  isObsidian ? 'text-white/60' : 'text-[#6E7078]'
                )}
              >
                Period
              </div>
              <div
                className={cn(
                  'lp-tabular mt-0.5 text-[18.5px] font-semibold leading-none tracking-[-0.02em] whitespace-nowrap',
                  isObsidian ? 'text-white' : 'text-[#161619]'
                )}
              >
                {offer.period}
              </div>
            </div>
          </div>

          {/* Right: Crisp White Circular Action Orb */}
          <ActionOrb
            variant="light"
            size="sm"
            ariaLabel={`Inspect ${offer.bankLine1} ${offer.bankLine2} offer`}
            onClick={(e) => {
              e.stopPropagation();
              onSelect?.(offer);
            }}
            className={isObsidian ? '!bg-[#F7F8FA] !text-[#161619]' : undefined}
          />
        </div>
      </MetallicSurface>
    </motion.div>
  );
};
