import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Free Percentage Calculator Online - X% of Y, Increase/Decrease | ToolGenie',
  description: 'Calculate percentages instantly. Find X% of Y, what percentage X is of Y, and percentage increase/decrease. Free online percentage calculator.',
  keywords: 'percentage calculator, percent calculator, percentage increase calculator, percentage of, how to calculate percentage',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "WebApplication", "name": "Percentage Calculator",
    "url": "https://toolgenie.vercel.app/tools/percentage-calculator",
    "description": "Calculate percentages: X% of Y, what % X is of Y, and percentage change.",
    "applicationCategory": "UtilitiesApplication", "operatingSystem": "All",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  })}} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"Percentage Calculator","item":"https://toolgenie.vercel.app/tools/percentage-calculator"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"Percentage Calculator","url":"https://toolgenie.vercel.app/tools/percentage-calculator","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}</>);
}
