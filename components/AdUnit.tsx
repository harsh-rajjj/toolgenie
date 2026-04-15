'use client';

interface AdUnitProps {
  slot: string;
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
  className?: string;
}

/**
 * Google AdSense ad unit component.
 * Replace PUBLISHER_ID in layout.tsx and pass your ad slot IDs here.
 * 
 * Usage: <AdUnit slot="1234567890" format="auto" />
 * 
 * This component renders a placeholder in development and real ads in production.
 */
export default function AdUnit({ slot, format = 'auto', className = '' }: AdUnitProps) {
  const isDev = process.env.NODE_ENV === 'development';

  if (isDev) {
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
          minHeight: '90px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        Ad Unit (Slot: {slot})
      </div>
    );
  }

  return (
    <div className={`ad-container ${className}`} style={{ margin: '24px 0', textAlign: 'center' }}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_ID || 'ca-pub-XXXX'}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
