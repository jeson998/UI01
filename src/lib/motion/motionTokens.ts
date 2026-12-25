/* ==========================================================================
   Liquid Porcelain UI — Forensic Video-Verified Motion Tokens
   Every timing, stagger, and curve matches the 13.616s keyframe audit
   ========================================================================== */

export const lpEase = {
  /** Primary silky deceleration (DualRingArcGauge, PinstripeBarChart, BarcodeRatioBar) */
  fluidOut: [0.22, 1, 0.36, 1] as const,
  /** Crisp deceleration for spatial entrances (5-card stack, OfferCapsule slide, Payoff badges) */
  snappyOut: [0.16, 1, 0.3, 1] as const,
  /** Pure opacity shell-preserving content dissolve (t=1.2s-1.6s) */
  dissolve: [0.4, 0, 0.2, 1] as const,
} as const;

export const lpSpring = {
  cardDeck: { type: 'spring' as const, stiffness: 180, damping: 24, mass: 1 },
  miniFan: { type: 'spring' as const, stiffness: 210, damping: 22, mass: 0.95 },
  badgePop: { type: 'spring' as const, stiffness: 320, damping: 26 },
  pillTab: { type: 'spring' as const, stiffness: 420, damping: 34 },
  orbHover: { type: 'spring' as const, stiffness: 380, damping: 24 },
  modal: { type: 'spring' as const, stiffness: 300, damping: 30 },
} as const;

export const lpTimings = {
  shellDissolve: {
    duration: 0.35,
    staggerZone: 0.04,
  },
  chromeFadeIn: {
    duration: 0.36,
    staggerTier: 0.1,
  },
  cardStack: {
    duration: 0.62,
    tierStagger: 0.16,
    innerOffsetX: 24,
    outerOffsetX: 48,
  },
  miniCardFan: {
    duration: 0.52,
    delay: 0.42,
    frontRotateFrom: -5,
    frontRotateTo: -8,
    rearRotateFrom: 0,
    rearRotateTo: 12,
    rearOffsetXTo: 22,
  },
  radialGauge: {
    durationMs: 1080,
    powerOut: 2.7,
    payoffDelay: 0.04,
    payoffDuration: 0.28,
  },
  pinstripeWave: {
    barDuration: 0.4,
    barStagger: 0.016,
    calloutDuration: 0.26,
  },
  splitRatioBar: {
    duration: 0.68,
  },
  offerSlideRow: {
    duration: 0.45,
    rowStagger: 0.11,
    offsetX: 48,
  },
} as const;

/**
 * Forensic power-out curve verified across Credit Score timestamps:
 * t=5.0s (300, p=0.000) -> 5.2s (454, p=0.405) -> 5.5s (601, p=0.792) -> 6.0s (679, p=0.997) -> 680+
 */
export function powerOutCurve(u: number, power: number = lpTimings.radialGauge.powerOut): number {
  const clamped = Math.max(0, Math.min(1, u));
  return 1 - Math.pow(1 - clamped, power);
}
