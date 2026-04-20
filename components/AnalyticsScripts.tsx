'use client';

import { useConsent } from '@/lib/consent';

/**
 * Loads AdSense + GA4 scripts ONLY after the user has accepted consent.
 * Rendered inside <body> (not <head>) so the server-rendered <head> stays
 * pure and we avoid hydration mismatches. Async scripts from <body> execute
 * identically to ones from <head> for our purposes.
 *
 * Env vars stay the same:
 *   NEXT_PUBLIC_ADSENSE_ID  — e.g. ca-pub-1234567890123456
 *   NEXT_PUBLIC_GA_ID       — e.g. G-XXXXXXXXXX
 */
export default function AnalyticsScripts() {
  const { status } = useConsent();
  if (status !== 'accepted') return null;

  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <>
      {adsenseId && (
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
          crossOrigin="anonymous"
        />
      )}

      {gaId && (
        <>
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`,
            }}
          />
        </>
      )}
    </>
  );
}
