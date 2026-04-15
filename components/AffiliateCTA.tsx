'use client';

interface AffiliateCTAProps {
  text: string;
  ctaText: string;
  href: string;
  icon?: string;
}

/**
 * AffiliateCTA — Subtle, branded callout for affiliate partners.
 * Blends with Glass OS design. Tracks clicks via gtag if available.
 */
export default function AffiliateCTA({ text, ctaText, href, icon }: AffiliateCTAProps) {
  const handleClick = () => {
    // Track affiliate click if GA is available
    if (typeof window !== 'undefined' && 'gtag' in window) {
      (window as Record<string, Function>).gtag('event', 'affiliate_click', {
        affiliate_url: href,
        cta_text: ctaText,
      });
    }
  };

  return (
    <div className="affiliate-cta">
      <div className="affiliate-cta-badge">Recommended</div>
      <div className="affiliate-cta-body">
        {icon && <i className={icon} style={{ fontSize: '1.2rem', color: 'var(--accent-finance)' }} />}
        <span className="affiliate-cta-text">{text}</span>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="affiliate-cta-btn"
          onClick={handleClick}
        >
          {ctaText} <i className="fi fi-rr-arrow-right" style={{ fontSize: '0.75rem' }} />
        </a>
      </div>
    </div>
  );
}
