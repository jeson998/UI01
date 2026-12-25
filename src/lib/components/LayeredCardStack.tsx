import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BrandMark, ContactlessNfcIcon } from '../icons/Icons';
import { lpEase, lpSpring, lpTimings } from '../motion/motionTokens';
import { MetallicSurface, type MetallicFinish } from '../primitives/MetallicSurface';
import { cn } from '../utils/cn';

export interface StackCardItem {
  id: string;
  /** First bold serif word (e.g. 'Credit', 'Debit') */
  titlePrimary: string;
  /** Second faded serif word (e.g. 'Card') */
  titleSecondary: string;
  /** Display name for side gutters & inspector */
  label: string;
  annualFee: string;
  finish: MetallicFinish;
  last4: string;
  limit: number;
  balance: number;
  apr: string;
  tier: string;
  frozen?: boolean;
}

export interface LayeredCardStackProps {
  cards: StackCardItem[];
  onSelectCard?: (card: StackCardItem) => void;
  selectedCardId?: string | null;
  replayKey?: number | string;
  /** Simulates the t=1.4s downward slide into shelf during dissolve */
  isDissolving?: boolean;
  reducedMotion?: boolean;
  className?: string;
}

interface SlotLayout {
  width: number;
  height: number;
  offsetX: number;
  zIndex: number;
  radius: number;
  tierDelay: number;
  entryOffsetX: number;
  showTitle: boolean;
  showBrand: boolean;
  showNfc: boolean;
}

const FIVE_CARD_SLOTS: SlotLayout[] = [
  // Outer Left (Debit Card)
  {
    width: 150,
    height: 132,
    offsetX: -186,
    zIndex: 10,
    radius: 16,
    tierDelay: lpTimings.cardStack.tierStagger * 2,
    entryOffsetX: lpTimings.cardStack.outerOffsetX,
    showTitle: true,
    showBrand: false,
    showNfc: false,
  },
  // Inner Left (Iridescent Warm)
  {
    width: 170,
    height: 164,
    offsetX: -102,
    zIndex: 20,
    radius: 18,
    tierDelay: lpTimings.cardStack.tierStagger,
    entryOffsetX: lpTimings.cardStack.innerOffsetX,
    showTitle: true,
    showBrand: false,
    showNfc: false,
  },
  // Center Hero (Warm Champagne)
  {
    width: 194,
    height: 202,
    offsetX: 0,
    zIndex: 30,
    radius: 20,
    tierDelay: 0,
    entryOffsetX: 0,
    showTitle: true,
    showBrand: true,
    showNfc: true,
  },
  // Inner Right (Iridescent Cool)
  {
    width: 170,
    height: 164,
    offsetX: 102,
    zIndex: 20,
    radius: 18,
    tierDelay: lpTimings.cardStack.tierStagger,
    entryOffsetX: -lpTimings.cardStack.innerOffsetX,
    showTitle: false,
    showBrand: true,
    showNfc: false,
  },
  // Outer Right (Silver Card)
  {
    width: 150,
    height: 132,
    offsetX: 186,
    zIndex: 10,
    radius: 16,
    tierDelay: lpTimings.cardStack.tierStagger * 2,
    entryOffsetX: -lpTimings.cardStack.outerOffsetX,
    showTitle: false,
    showBrand: true,
    showNfc: false,
  },
];

/**
 * 1:1 5-Card Upright Symmetric Pyramid inside a clipped shelf slot (`overflow-hidden`):
 * - Exact center-outward 2-axis reveal: Center straight up (`0ms`) -> Inner pair up + outward (`160ms`) -> Outer pair up + outward (`320ms`)
 * - Strictly 0deg upright throughout
 * - Production interactive hover lift + pointer-reactive silk sheen + click-to-inspect
 */
export const LayeredCardStack: React.FC<LayeredCardStackProps> = ({
  cards,
  onSelectCard,
  selectedCardId,
  replayKey = 0,
  isDissolving = false,
  reducedMotion = false,
  className,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visibleCards = cards.slice(0, 5);
  const leftCard = visibleCards[0];
  const rightCard = visibleCards[visibleCards.length - 1];

  return (
    <div className={cn('relative w-full pt-2', className)}>
      {/* Side Gutter Annual Fee Captions (fading in cleanly right after card fan settles) */}
      {leftCard && (
        <motion.button
          key={`left-cap-${replayKey}`}
          type="button"
          onClick={() => onSelectCard?.(leftCard)}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: isDissolving ? 0 : 1 }}
          transition={{
            duration: 0.35,
            delay: reducedMotion || isDissolving ? 0 : 0.56,
            ease: lpEase.fluidOut,
          }}
          className="hidden sm:flex flex-col items-start text-left absolute left-4 bottom-3 z-10 cursor-pointer group"
        >
          <span className="text-[11px] font-medium text-[var(--lp-ink-secondary)] group-hover:text-[var(--lp-ink-primary)] transition-colors">
            {leftCard.label}
          </span>
          <span className="lp-tabular text-[10px] text-[var(--lp-ink-subtle)]">
            {leftCard.annualFee}
          </span>
        </motion.button>
      )}

      {rightCard && (
        <motion.button
          key={`right-cap-${replayKey}`}
          type="button"
          onClick={() => onSelectCard?.(rightCard)}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: isDissolving ? 0 : 1 }}
          transition={{
            duration: 0.35,
            delay: reducedMotion || isDissolving ? 0 : 0.56,
            ease: lpEase.fluidOut,
          }}
          className="hidden sm:flex flex-col items-end text-right absolute right-4 bottom-3 z-10 cursor-pointer group"
        >
          <span className="text-[11px] font-medium text-[var(--lp-ink-secondary)] group-hover:text-[var(--lp-ink-primary)] transition-colors">
            {rightCard.label}
          </span>
          <span className="lp-tabular text-[10px] text-[var(--lp-ink-subtle)]">
            {rightCard.annualFee}
          </span>
        </motion.button>
      )}

      {/* Clipped Shelf Slot (`overflow-hidden` at bottom rim) */}
      <div className="relative mx-auto h-[220px] w-full max-w-[580px] overflow-hidden">
        {visibleCards.map((card, idx) => {
          const slot = FIVE_CARD_SLOTS[idx] ?? FIVE_CARD_SLOTS[2];
          const isHovered = hoveredId === card.id;
          const isSelected = selectedCardId === card.id;
          const isCenter = idx === 2;

          return (
            <motion.button
              key={`${replayKey}-${card.id}`}
              type="button"
              onClick={() => onSelectCard?.(card)}
              onMouseEnter={() => setHoveredId(card.id)}
              onMouseLeave={() => setHoveredId(null)}
              aria-label={`${card.label} ending in ${card.last4}, ${card.annualFee}`}
              initial={
                reducedMotion
                  ? { y: 0, x: slot.offsetX, opacity: 1 }
                  : {
                      y: slot.height + 24,
                      x: slot.offsetX + slot.entryOffsetX,
                      opacity: 0.96,
                    }
              }
              animate={
                isDissolving
                  ? {
                      y: isCenter ? 52 : 12,
                      x: slot.offsetX,
                      opacity: 0,
                      transition: { duration: 0.32, ease: lpEase.dissolve },
                    }
                  : {
                      y: isHovered ? -14 : isSelected ? -8 : 0,
                      x: slot.offsetX,
                      opacity: 1,
                      transition: isHovered
                        ? lpSpring.orbHover
                        : {
                            duration: reducedMotion ? 0 : lpTimings.cardStack.duration,
                            delay: reducedMotion ? 0 : 0.14 + slot.tierDelay,
                            ease: lpEase.snappyOut,
                          },
                    }
              }
              style={{
                width: slot.width,
                height: slot.height,
                marginLeft: -slot.width / 2,
                zIndex: isHovered ? 45 : slot.zIndex,
              }}
              className="absolute bottom-0 left-1/2 cursor-pointer text-left focus:outline-none group"
            >
              <MetallicSurface
                finish={card.finish}
                withSilkWave
                interactiveSheen
                style={{
                  borderTopLeftRadius: slot.radius,
                  borderTopRightRadius: slot.radius,
                }}
                className={cn(
                  'h-full w-full px-3.5 py-3.5 transition-shadow duration-200',
                  isCenter
                    ? 'p-4 shadow-[var(--lp-shadow-hero-card)]'
                    : 'shadow-[0_12px_28px_-8px_rgba(32,34,42,0.14)]',
                  (isHovered || isSelected) && 'ring-1 ring-white/95'
                )}
              >
                <div className="flex h-full flex-col justify-between">
                  {/* Top Row: Two-tone Editorial Serif Title + Brand Mark */}
                  <div className="flex items-start justify-between gap-1.5">
                    {slot.showTitle ? (
                      <div className={cn(
                        'lp-card-serif leading-none tracking-[0.01em] whitespace-nowrap',
                        isCenter ? 'text-[15.5px]' : 'text-[13px]'
                      )}>
                        <span className="text-[#2E2D2B]">{card.titlePrimary} </span>
                        <span className="text-[#2E2D2B]/45">{card.titleSecondary}</span>
                      </div>
                    ) : (
                      <span />
                    )}

                    {slot.showBrand && (
                      <span className="text-[#1F2024] opacity-90">
                        <BrandMark size={isCenter ? 15 : 13} />
                      </span>
                    )}
                  </div>

                  {/* Bottom Row: Frozen status pill or NFC Contactless glyph */}
                  <div className="flex items-end justify-between pb-1">
                    {card.frozen ? (
                      <span className="rounded-full bg-black/70 px-2 py-0.5 text-[9.5px] font-medium text-white">
                        Frozen
                      </span>
                    ) : (
                      <span
                        className={cn(
                          'lp-tabular text-[10px] font-medium text-[#2E2D2B]/55 transition-opacity duration-200',
                          isHovered ? 'opacity-100' : 'opacity-0'
                        )}
                      >
                        •••• {card.last4}
                      </span>
                    )}

                    {slot.showNfc && (
                      <span className="text-[#2B2A28]/85">
                        <ContactlessNfcIcon size={19} />
                      </span>
                    )}
                  </div>
                </div>
              </MetallicSurface>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
