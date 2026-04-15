import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Loan EMI Calculator Online - Calculate Monthly Payments | ToolGenie',
  description: 'Calculate your loan EMI, total interest, and view amortization schedule. Free online EMI calculator for home loans, car loans & personal loans. Supports INR & USD.',
  keywords: 'loan emi calculator, mortgage calculator, home loan calculator, emi calculator india, loan payment calculator, car loan emi',
  openGraph: {
    title: 'Free Loan EMI Calculator - Instant Results | ToolGenie',
    description: 'Calculate monthly EMI, total interest, and view amortization schedule for any loan. Free, private, and accurate.',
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
            "name": "Loan EMI Calculator",
            "url": "https://toolgenie.vercel.app/tools/loan-emi-calculator",
            "description": "Calculate your loan EMI, total interest, and view amortization schedule for home loans, car loans, and personal loans.",
            "applicationCategory": "FinanceApplication",
            "operatingSystem": "All",
            "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
            "browserRequirements": "Requires JavaScript",
          }),
        }}
      />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"Loan EMI Calculator","item":"https://toolgenie.vercel.app/tools/loan-emi-calculator"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"Loan EMI Calculator","url":"https://toolgenie.vercel.app/tools/loan-emi-calculator","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}
    </>
  );
}
