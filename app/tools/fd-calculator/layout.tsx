import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Free FD Calculator - Fixed Deposit Maturity & Interest Calculator | ToolGenie',
  description: 'Calculate Fixed Deposit maturity amount and interest earned. Compare FD rates across banks. Supports quarterly, monthly & annual compounding. Free FD calculator India.',
  keywords: 'fd calculator, fixed deposit calculator, fd interest calculator, fd maturity calculator, fd calculator india, bank fd rates',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "WebApplication", "name": "FD Calculator",
    "url": "https://toolgenie.vercel.app/tools/fd-calculator",
    "description": "Calculate Fixed Deposit maturity amount and interest with multiple compounding options.",
    "applicationCategory": "FinanceApplication", "operatingSystem": "All",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  })}} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"FD Calculator","item":"https://toolgenie.vercel.app/tools/fd-calculator"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"FD Calculator","url":"https://toolgenie.vercel.app/tools/fd-calculator","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}</>);
}
