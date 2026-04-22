'use client';

import { useEffect, useRef } from 'react';
import { useConsent } from '@/lib/consent';

/**
 * Google AdSense ad unit.
 *
 * Three things this component is careful about:
 *
 *  1. CLS — Reserves vertical space via `minHeight` matching the ad format,
 *     so when the real ad paints it doesn't push content down.
 *  2. Consent — Honours the DPDP consent gate. Renders a placeholder until
 *     the user has accepted cookies; never calls `adsbygoogle.push({})`
 *     before that.
 *  3. Invalid / missing publisher ID — Silently falls back to the placeholder
 *     instead of injecting `<ins>` with `ca-pub-XXXX`, which AdSense counts
 *     as a malformed ad request and can count against site quality.
 *
 * Usage: <AdUnit slot="1234567890" format="rectangle" />
 */

export type AdFormat = 'auto' | 'rectangle' | 'horizontal' | 'vertical';

interface AdUnitProps {
  slot: string;
  format?: AdFormat;
  className?: string;
}

// Minimum reserved height per format, in CSS pixels. Values include ~20px of
// label / margin headroom above the ad unit's rendered size so that the ad
// label AdSense injects doesn't trigger a late CLS shift.
const MIN_HEIGHT: Record<AdFormat, number> = {
  rectangle: 280, // 300x250 medium rectangle
  horizontal: 110, // 728x90 leaderboard
  vertical: 620, // 160x600 wide skyscraper
  auto: 280, // treat responsive as rectangle for reservation
};

// A valid AdSense publisher ID looks like `ca-pub-1234567890123456`.
// Reject the legacy `ca-pub-XXXX` sentinel and any malformed value.
function isValidAdsenseId(id: string | undefined): id is string {
  return !!id && /^ca-pub-\d+$/.test(id);
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdUnit({
  slot,
  format = 'rectangle',
  className = '',
}: AdUnitProps) {
  const { status } = useConsent();
  const insRef = useRef<HTMLModElement | null>(null);
  // Track which <ins> element we've already pushed for, so React 19 strict
  // mode double-invokes and consent-toggle remounts don't result in
  // `adsbygoogle.push({})` being called twice for the same slot.
  const pushedForElementRef = useRef<Element | null>(null);

  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;
  const isDev = process.env.NODE_ENV === 'development';
  const canRenderRealAd =
    !isDev && status === 'accepted' && isValidAdsenseId(adsenseId);

  const minHeight = MIN_HEIGHT[format];

  useEffect(() => {
    if (!canRenderRealAd) return;
    const el = insRef.current;
    if (!el) return;
    if (pushedForElementRef.current === el) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedForElementRef.current = el;
    } catch {
      // AdSense script may not have finished loading yet, or an ad blocker
      // nuked it. Either way, silently skip — AdSense's queue recovers on
      // its own when the script eventually arrives.
    }
  }, [canRenderRealAd]);

  if (!canRenderRealAd) {
    return (
      <div
        className={`ad-unit-placeholder ${className}`}
        style={{
          background: 'var(--glass-thin)',
          border: '1px dashed var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.75rem',
          margin: '24px 0',
          minHeight: `${minHeight}px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        aria-hidden="true"
      >
        Ad slot ({format})
      </div>
    );
  }

  return (
    <div
      className={`ad-container ${className}`}
      style={{
        margin: '24px 0',
        textAlign: 'center',
        minHeight: `${minHeight}px`,
      }}
    >
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block', minHeight: `${minHeight}px` }}
        data-ad-client={adsenseId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
