'use client';

import { useSyncExternalStore } from 'react';

/**
 * DPDP Act 2023 consent management.
 *
 * Stores a single JSON record under `tg-consent-v1` in localStorage:
 *   { status: 'accepted' | 'rejected', timestamp: ISO string, version: 1 }
 *
 * Until the user explicitly accepts, we treat consent as 'unset' and must:
 *   - NOT load AdSense / GA4 scripts
 *   - NOT read or write calculator inputs to localStorage (usePersistedState)
 *
 * All reads are SSR-safe: `getConsent()` returns 'unset' on the server.
 *
 * Cross-tab + same-tab updates are broadcast via a custom event
 * `tg-consent-change`, so `useConsent` re-renders without a full page reload.
 */

export const CONSENT_KEY = 'tg-consent-v1';
export const CONSENT_EVENT = 'tg-consent-change';
export const CONSENT_VERSION = 1;

export type ConsentStatus = 'unset' | 'accepted' | 'rejected';

interface StoredConsent {
  status: 'accepted' | 'rejected';
  timestamp: string;
  version: number;
}

/**
 * SSR-safe read. Returns 'unset' on the server and whenever the stored value
 * is missing, corrupt, or from a future version we don't know how to read.
 */
export function getConsent(): ConsentStatus {
  if (typeof window === 'undefined') return 'unset';
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return 'unset';
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    if (parsed.version !== CONSENT_VERSION) return 'unset';
    if (parsed.status === 'accepted' || parsed.status === 'rejected') {
      return parsed.status;
    }
    return 'unset';
  } catch {
    return 'unset';
  }
}

/**
 * Persist the user's decision and notify every `useConsent` subscriber in the
 * current tab. Cross-tab updates arrive via the native `storage` event.
 */
export function setConsent(status: 'accepted' | 'rejected'): void {
  if (typeof window === 'undefined') return;
  const record: StoredConsent = {
    status,
    timestamp: new Date().toISOString(),
    version: CONSENT_VERSION,
  };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
  } catch {
    // Quota or privacy mode — we still emit the event so the banner
    // dismisses for this session even if we can't remember across reloads.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT));
}

// --- React hook via useSyncExternalStore --------------------------------

function subscribe(callback: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === CONSENT_KEY) callback();
  };
  const onLocal = () => callback();
  window.addEventListener('storage', onStorage);
  window.addEventListener(CONSENT_EVENT, onLocal);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CONSENT_EVENT, onLocal);
  };
}

function getServerSnapshot(): ConsentStatus {
  return 'unset';
}

export interface UseConsentResult {
  status: ConsentStatus;
  accept: () => void;
  reject: () => void;
}

export function useConsent(): UseConsentResult {
  const status = useSyncExternalStore(subscribe, getConsent, getServerSnapshot);
  return {
    status,
    accept: () => setConsent('accepted'),
    reject: () => setConsent('rejected'),
  };
}
