import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Unit Converter - Length, Weight, Temperature & More | ToolGenie',
  description: 'Convert between 50+ units across length, weight, temperature, area, volume, speed, time, and data storage. Free, instant, and private.',
  keywords: 'unit converter, convert units, length converter, weight converter, temperature converter, km to miles, kg to lbs, celsius to fahrenheit',
  openGraph: {
    title: 'Free Unit Converter - 50+ Units | ToolGenie',
    description: 'Convert length, weight, temperature, area, volume, speed, time, and data units instantly.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "Unit Converter",
            "url": "https://toolgenie.vercel.app/tools/unit-converter",
            "applicationCategory": "UtilityApplication",
            "operatingSystem": "Any",
            "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://toolgenie.vercel.app" },
              { "@type": "ListItem", "position": 2, "name": "Unit Converter", "item": "https://toolgenie.vercel.app/tools/unit-converter" }
            ]
          }),
        }}
      />
      {children}
    </>
  );
}
