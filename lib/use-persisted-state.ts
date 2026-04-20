'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { getConsent, CONSENT_EVENT } from './consent';

const NAMESPACE = 'tg_values_';

/**
 * usePersistedState — Drop-in replacement for useState that persists to localStorage.
 *
 * - Saves under `tg_values_{key}` namespace
 * - Debounces writes (500ms after last change — doesn't write on every keystroke)
 * - SSR-safe: returns defaultValue on server, hydrates on client
 * - Handles localStorage quota exceeded gracefully
 * - Handles corrupted JSON gracefully (falls back to default)
 * - DPDP-gated: falls back to plain useState until the user has granted
 *   consent. When consent flips to 'accepted', we start writing; we do NOT
 *   read anything written before consent existed (there shouldn't be any).
 *
 * Usage: Replace `useState(5000)` with `usePersistedState('sip-monthly', 5000)`
 */
export function usePersistedState<T>(
  key: string,
  defaultValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  const storageKey = `${NAMESPACE}${key}`;

  // Initialize from localStorage (client only, and only if consent granted)
  const [value, setValue] = useState<T>(() => {
    if (typeof window === 'undefined') return defaultValue;
    if (getConsent() !== 'accepted') return defaultValue;
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored === null) return defaultValue;
      const parsed = JSON.parse(stored);
      // Type-check: if stored type doesn't match default type, use default
      if (typeof parsed !== typeof defaultValue && defaultValue !== null) {
        return defaultValue;
      }
      return parsed as T;
    } catch {
      // Corrupted JSON or localStorage unavailable
      return defaultValue;
    }
  });

  // Debounce timer ref
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const valueRef = useRef(value);
  valueRef.current = value;

  // Debounced write to localStorage (guarded by consent)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (getConsent() !== 'accepted') return;

    // Clear any existing timer
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // Write after 500ms of no changes
    timerRef.current = setTimeout(() => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(valueRef.current));
      } catch {
        // localStorage quota exceeded — silently fail
        // Could clear old entries here in the future
      }
    }, 500);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [value, storageKey]);

  // When consent flips from 'unset'/'rejected' to 'accepted', flush the
  // current in-memory value so it's remembered on the next reload. We
  // deliberately don't re-read from storage — the in-memory value is the
  // newer source of truth.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onConsentChange = () => {
      if (getConsent() !== 'accepted') return;
      try {
        localStorage.setItem(storageKey, JSON.stringify(valueRef.current));
      } catch {
        // swallow
      }
    };
    window.addEventListener(CONSENT_EVENT, onConsentChange);
    return () => window.removeEventListener(CONSENT_EVENT, onConsentChange);
  }, [storageKey]);

  // Setter that supports both direct value and updater function
  const setPersistedValue = useCallback(
    (newValue: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved =
          typeof newValue === 'function'
            ? (newValue as (prev: T) => T)(prev)
            : newValue;
        return resolved;
      });
    },
    []
  );

  return [value, setPersistedValue];
}

/**
 * Clear all saved values for a specific tool.
 * Used by a "Reset to defaults" button.
 */
export function clearToolValues(slug: string): void {
  if (typeof window === 'undefined') return;
  try {
    const prefix = `${NAMESPACE}${slug}`;
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(prefix)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  } catch {
    // Silently fail
  }
}
