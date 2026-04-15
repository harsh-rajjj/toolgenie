'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * useCountUp — Animates a number from its previous value to a new target.
 *
 * Returns a locale-formatted string (e.g., "87,543" or "87,543.25").
 * Uses requestAnimationFrame for smooth 60fps animation.
 * Handles: NaN, Infinity, negative numbers, rapid target changes (cancels previous).
 * SSR-safe: returns formatted target immediately on server.
 *
 * @param target   - The number to animate towards
 * @param duration - Animation duration in ms (default 600)
 * @param decimals - Number of decimal places in output (default 0)
 * @returns Formatted string of the current animated value
 */
export function useCountUp(target: number, duration = 600, decimals = 0): string {
  // SSR guard: return formatted target immediately
  const isClient = typeof window !== 'undefined';

  const [displayValue, setDisplayValue] = useState<number>(target);
  const prevTargetRef = useRef<number>(target);
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const startValueRef = useRef<number>(0);

  const formatValue = useCallback(
    (n: number): string => {
      if (isNaN(n) || !isFinite(n)) return '0';
      return n.toLocaleString('en-IN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
    },
    [decimals]
  );

  useEffect(() => {
    if (!isClient) {
      setDisplayValue(target);
      return;
    }

    // Handle invalid targets immediately
    if (isNaN(target) || !isFinite(target)) {
      setDisplayValue(0);
      prevTargetRef.current = 0;
      return;
    }

    // Cancel any running animation
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }

    // If this is the first render or duration is 0, snap immediately
    if (duration <= 0) {
      setDisplayValue(target);
      prevTargetRef.current = target;
      return;
    }

    const startValue = prevTargetRef.current;
    prevTargetRef.current = target;

    // If target hasn't changed, don't animate
    if (startValue === target) {
      setDisplayValue(target);
      return;
    }

    const diff = target - startValue;
    startValueRef.current = startValue;
    startTimeRef.current = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic: fast start, smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);

      const current = startValueRef.current + diff * eased;
      setDisplayValue(current);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayValue(target);
        rafRef.current = 0;
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [target, duration, isClient]);

  return formatValue(displayValue);
}
