import { useEffect, useRef, useState } from 'react';
import { lpTimings, powerOutCurve } from '../motion/motionTokens';

export interface UseAnimatedNumberOptions {
  from: number;
  to: number;
  durationMs?: number;
  delayMs?: number;
  power?: number;
  /** Increment to force a clean replay from `from` -> `to` */
  replayKey?: number | string;
  reducedMotion?: boolean;
}

export interface AnimatedNumberState {
  value: number;
  /** Normalized progress within [0, 1] of this animation */
  progress: number;
  isComplete: boolean;
}

/**
 * Single-clock rAF driver powering synchronized numeric readout + arc stroke + radial ticks
 * with the exact video-verified Power(2.7) ease-out curve.
 */
export function useAnimatedNumber({
  from,
  to,
  durationMs = lpTimings.radialGauge.durationMs,
  delayMs = 0,
  power = lpTimings.radialGauge.powerOut,
  replayKey = 0,
  reducedMotion = false,
}: UseAnimatedNumberOptions): AnimatedNumberState {
  const currentValueRef = useRef<number>(reducedMotion ? to : from);
  const prevReplayRef = useRef<number | string>(replayKey);

  const [state, setState] = useState<AnimatedNumberState>(() => ({
    value: reducedMotion ? to : from,
    progress: reducedMotion ? 1 : 0,
    isComplete: reducedMotion,
  }));

  useEffect(() => {
    const isReplay = prevReplayRef.current !== replayKey;
    const startVal = isReplay ? from : currentValueRef.current;
    prevReplayRef.current = replayKey;

    if (reducedMotion) {
      currentValueRef.current = to;
      setState({ value: to, progress: 1, isComplete: true });
      return;
    }

    let rafId = 0;
    let startTime: number | null = null;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    currentValueRef.current = startVal;
    setState({ value: startVal, progress: 0, isComplete: false });

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const u = Math.min(1, elapsed / Math.max(1, durationMs));
      const eased = powerOutCurve(u, power);
      const current = startVal + (to - startVal) * eased;
      currentValueRef.current = current;

      if (u < 1) {
        setState({ value: current, progress: eased, isComplete: false });
        rafId = requestAnimationFrame(tick);
      } else {
        currentValueRef.current = to;
        setState({ value: to, progress: 1, isComplete: true });
      }
    };

    const effectiveDelay = isReplay ? delayMs : 0;
    if (effectiveDelay > 0) {
      timeoutId = setTimeout(() => {
        rafId = requestAnimationFrame(tick);
      }, effectiveDelay);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (timeoutId !== null) clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [from, to, durationMs, delayMs, power, replayKey, reducedMotion]);

  return state;
}
