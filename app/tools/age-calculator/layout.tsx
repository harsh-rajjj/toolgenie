import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Free Age Calculator - Calculate Exact Age in Years, Months, Days | ToolGenie',
  description: 'Calculate your exact age in years, months, days, hours and minutes. See zodiac sign, birth day, and countdown to next birthday. Free online age calculator.',
  keywords: 'age calculator, how old am i, age calculator online, calculate age, date of birth calculator, age in days',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "WebApplication", "name": "Age Calculator",
    "url": "https://toolgenie.vercel.app/tools/age-calculator",
    "description": "Calculate exact age in years, months, days with zodiac sign and birthday countdown.",
    "applicationCategory": "UtilitiesApplication", "operatingSystem": "All",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  })}} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"Age Calculator","item":"https://toolgenie.vercel.app/tools/age-calculator"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"Age Calculator","url":"https://toolgenie.vercel.app/tools/age-calculator","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}</>);
}
