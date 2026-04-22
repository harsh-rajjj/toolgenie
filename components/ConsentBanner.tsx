'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { useConsent } from '@/lib/consent';

/**
 * DPDP Act 2023 consent banner.
 *
 * Rendered once in the root layout. Hidden whenever the user has already made
 * a choice (status === 'accepted' | 'rejected'). Until then it gates AdSense,
 * GA4, and localStorage-backed calculator inputs.
 */
export default function ConsentBanner() {
  const { status, accept, reject } = useConsent();
  const acceptRef = useRef<HTMLButtonElement | null>(null);

  // Focus the primary button when the banner first appears, so keyboard users
  // can Tab directly to Reject / link without hunting for it.
  useEffect(() => {
    if (status === 'unset') {
      acceptRef.current?.focus();
    }
  }, [status]);

  if (status !== 'unset') return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      style={{
        position: 'fixed',
        left: '16px',
        right: '16px',
        bottom: '16px',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          pointerEvents: 'auto',
          maxWidth: '720px',
          width: '100%',
          background: 'var(--glass-thick)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px 20px',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.32)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '12px 16px',
        }}
      >
        <p
          style={{
            margin: 0,
            flex: '1 1 280px',
            color: 'var(--text-primary)',
            fontSize: '0.875rem',
            lineHeight: 1.5,
          }}
        >
          We use cookies and local storage for analytics, ads, and to remember
          your calculator inputs. Read our{' '}
          <Link
            href="/privacy-policy"
            style={{ color: 'var(--text-primary)', textDecoration: 'underline' }}
          >
            privacy policy
          </Link>
          .
        </p>
        <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
          <button
            type="button"
            onClick={reject}
            style={{
              background: 'transparent',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-muted)',
              padding: '8px 16px',
              borderRadius: '10px',
              fontSize: '0.875rem',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            Reject
          </button>
          <button
            ref={acceptRef}
            type="button"
            onClick={accept}
            style={{
              background: 'var(--text-primary)',
              border: '1px solid var(--text-primary)',
              color: '#0a0a0f',
              padding: '8px 16px',
              borderRadius: '10px',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
