import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Compound Interest Calculator - See Your Money Grow | ToolGenie',
  description: 'Calculate compound interest on investments with interactive charts. Supports multiple compounding frequencies. Free online tool with INR & USD.',
  keywords: 'compound interest calculator, investment calculator, savings calculator, compound interest formula, money growth calculator, sip calculator',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        "name": "Compound Interest Calculator",
        "url": "https://toolgenie.vercel.app/tools/compound-interest-calculator",
        "description": "See how your money grows with compound interest. Interactive charts and year-by-year breakdown.",
        "applicationCategory": "FinanceApplication",
        "operatingSystem": "All",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      })}} />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"Compound Interest Calculator","item":"https://toolgenie.vercel.app/tools/compound-interest-calculator"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"Compound Interest Calculator","url":"https://toolgenie.vercel.app/tools/compound-interest-calculator","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}
    </>
  );
}
