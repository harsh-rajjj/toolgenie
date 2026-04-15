import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Free Income Tax Calculator India FY 2025-26 - Old vs New Regime | ToolGenie',
  description: 'Calculate income tax for FY 2025-26. Compare Old vs New Tax Regime side by side. See 80C, 80D deductions, HRA exemption, and which regime saves you more.',
  keywords: 'income tax calculator, income tax calculator india, tax calculator 2025-26, old vs new regime, income tax slab, 80c deduction, tax calculator online',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "WebApplication", "name": "Income Tax Calculator India",
    "url": "https://toolgenie.vercel.app/tools/income-tax-calculator",
    "description": "Calculate income tax FY 2025-26. Compare Old vs New Regime with deductions.",
    "applicationCategory": "FinanceApplication", "operatingSystem": "All",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  })}} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"Income Tax Calculator India FY 2025","item":"https://toolgenie.vercel.app/tools/income-tax-calculator"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"Income Tax Calculator India FY 2025","url":"https://toolgenie.vercel.app/tools/income-tax-calculator","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}</>);
}
