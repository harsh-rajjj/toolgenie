import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Free Online Tools - Calculators, Developer Utilities & More | ToolGenie',
  description: 'Browse all 25+ free online tools. Financial calculators, developer utilities, text tools, image compressors, and more. 100% free, private, no sign-up.',
  keywords: 'free online tools, online calculator, developer tools, text tools, image tools, utility tools',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "All Free Online Tools",
            "url": "https://toolgenie.vercel.app/tools",
            "description": "Browse all 25+ free online tools on ToolGenie.",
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
              { "@type": "ListItem", "position": 2, "name": "All Tools", "item": "https://toolgenie.vercel.app/tools" }
            ]
          }),
        }}
      />
      {children}
    </>
  );
}
