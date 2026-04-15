import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free SIP Calculator - Mutual Fund Returns Calculator | ToolGenie',
  description: 'Calculate SIP returns on mutual fund investments. See how monthly investments grow over time with compound interest. Free SIP calculator for India & USA.',
  keywords: 'sip calculator, mutual fund calculator, sip return calculator, sip calculator india, systematic investment plan calculator',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "WebApplication",
        "name": "SIP Calculator", "url": "https://toolgenie.vercel.app/tools/sip-calculator",
        "description": "Calculate returns on SIP mutual fund investments with interactive charts.",
        "applicationCategory": "FinanceApplication", "operatingSystem": "All",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      })}} />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"SIP Calculator","item":"https://toolgenie.vercel.app/tools/sip-calculator"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"SIP Calculator","url":"https://toolgenie.vercel.app/tools/sip-calculator","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}
    </>
  );
}
