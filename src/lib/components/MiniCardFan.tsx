import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BrandMark, ContactlessNfcIcon } from '../icons/Icons';
import { lpSpring, lpTimings } from '../motion/motionTokens';
import { MetallicSurface } from '../primitives/MetallicSurface';
import { cn } from '../utils/cn';

export interface MiniCardFanProps {
  replayKey?: number | string;
  reducedMotion?: boolean;
  /** External hover trigger (e.g. when hovering the parent Credit Use card) */
  spread?: boolean;
  className?: string;
}

/**
 * 1:1 Credit Use Mini 2-Card Fan:
 * Replicates the forensic t=5.0s -> 5.5s fan-split choreography:
 * Starts stacked (`front -5deg`, `rear 0deg` tucked behind) then fans open
 * (`front -> -8deg`, `rear -> +12deg, x: +22px`) exposing the rear clover & NFC mark.
 */
export const MiniCardFan: React.FC<MiniCardFanProps> = ({
  replayKey = 0,
  reducedMotion = false,
  spread = false,
  className,
}) => {
  const [selfHover, setSelfHover] = useState(false);
  const isSpread = spread || selfHover;

  return (
    <div
      onMouseEnter={() => setSelfHover(true)}
      onMouseLeave={() => setSelfHover(false)}
      className={cn('relative h-[94px] w-[112px] select-none', className)}
    >
      {/* Rear Cool Silver Mini Card */}
      <motion.div
        key={`rear-${replayKey}`}
        initial={
          reducedMotion
            ? { x: lpTimings.miniCardFan.rearOffsetXTo, rotate: lpTimings.miniCardFan.rearRotateTo }
            : { x: 0, rotate: lpTimings.miniCardFan.rearRotateFrom }
        }
        animate={{
          x: isSpread ? lpTimings.miniCardFan.rearOffsetXTo + 6 : lpTimings.miniCardFan.rearOffsetXTo,
          y: isSpread ? -2 : 2,
          rotate: isSpread ? lpTimings.miniCardFan.rearRotateTo + 5 : lpTimings.miniCardFan.rearRotateTo,
        }}
        transition={
          isSpread
            ? lpSpring.orbHover
            : {
                ...lpSpring.miniFan,
                delay: reducedMotion ? 0 : lpTimings.miniCardFan.delay,
              }
        }
        style={{ transformOrigin: 'bottom center' }}
        className="absolute left-3 top-2 z-10 h-[84px] w-[66px]"
      >
        <MetallicSurface
          finish="silver"
          withSilkWave
          className="h-full w-full rounded-[10px] p-2 shadow-[0_8px_18px_-4px_rgba(24,26,34,0.16)]"
        >
          <div className="flex h-full flex-col justify-between">
            <div className="flex justify-end text-[#202124]">
              <BrandMark size={8} />
            </div>
            <div className="flex flex-col items-end gap-1">
              <ContactlessNfcIcon size={10} className="text-[#2B2A28]/70" />
              <span className="text-[5.5px] font-semibold tracking-[0.08em] text-[#2E2D2B]/65">
                PLATINUM
              </span>
            </div>
          </div>
        </MetallicSurface>
      </motion.div>

      {/* Front Warm Champagne Mini Card */}
      <motion.div
        key={`front-${replayKey}`}
        initial={
          reducedMotion
            ? { rotate: lpTimings.miniCardFan.frontRotateTo }
            : { rotate: lpTimings.miniCardFan.frontRotateFrom }
        }
        animate={{
          rotate: isSpread
            ? lpTimings.miniCardFan.frontRotateTo - 3
            : lpTimings.miniCardFan.frontRotateTo,
          y: isSpread ? -3 : 0,
        }}
        transition={
          isSpread
            ? lpSpring.orbHover
            : {
                ...lpSpring.miniFan,
                delay: reducedMotion ? 0 : lpTimings.miniCardFan.delay,
              }
        }
        style={{ transformOrigin: 'bottom center' }}
        className="absolute left-1 top-1 z-20 h-[88px] w-[70px]"
      >
        <MetallicSurface
          finish="champagne"
          withSilkWave
          className="h-full w-full rounded-[11px] p-2 shadow-[0_12px_24px_-6px_rgba(42,38,30,0.22)]"
        >
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-start justify-between">
              <span className="lp-card-serif text-[7px] leading-none text-[#2E2D2B]">
                Credit <span className="opacity-45">Card</span>
              </span>
              <BrandMark size={8} className="text-[#202124]" />
            </div>
            <div className="flex items-end justify-between">
              <span className="lp-tabular text-[5.5px] text-[#2E2D2B]/60">•••• 4836</span>
              <span className="text-[5.5px] font-semibold tracking-[0.06em] text-[#2E2D2B]/70">
                PLATINUM
              </span>
            </div>
          </div>
        </MetallicSurface>
      </motion.div>
    </div>
  );
};
