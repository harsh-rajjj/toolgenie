import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Invoice Generator - Create Professional Invoices Online | ToolGenie',
  description: 'Generate professional invoices instantly. Multi-currency (INR, USD, EUR, GBP), customizable tax rates, clean PDF output. 100% free, no sign-up, private.',
  keywords: 'invoice generator, free invoice maker, create invoice online, invoice template, gst invoice generator, invoice pdf',
  openGraph: {
    title: 'Free Invoice Generator - Create & Print Invoices | ToolGenie',
    description: 'Generate professional invoices in seconds. Print or save as PDF. Multi-currency, tax support, 100% private.',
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
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://toolgenie.vercel.app" },
              { "@type": "ListItem", "position": 2, "name": "Invoice Generator", "item": "https://toolgenie.vercel.app/tools/invoice-generator" }
            ]
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "Invoice Generator",
            "url": "https://toolgenie.vercel.app/tools/invoice-generator",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Any",
            "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
          }),
        }}
      />
      {children}
    </>
  );
}
