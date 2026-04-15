import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Free GST Calculator India - Add & Remove GST Online | ToolGenie',
  description: 'Calculate GST instantly. Add or remove GST from any amount. See CGST, SGST & IGST breakdown. Supports all GST rates: 3%, 5%, 12%, 18%, 28%.',
  keywords: 'gst calculator, gst calculator india, gst calculator online, add gst, remove gst, cgst sgst calculator',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "WebApplication", "name": "GST Calculator India",
    "url": "https://toolgenie.vercel.app/tools/gst-calculator",
    "description": "Add or remove GST from any amount with CGST, SGST, IGST breakdown.",
    "applicationCategory": "FinanceApplication", "operatingSystem": "All",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  })}} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://toolgenie.vercel.app"},{"@type":"ListItem","position":2,"name":"GST Calculator India","item":"https://toolgenie.vercel.app/tools/gst-calculator"}]}',
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: '{"@context":"https://schema.org","@type":"WebApplication","name":"GST Calculator India","url":"https://toolgenie.vercel.app/tools/gst-calculator","applicationCategory":"UtilityApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}}',
        }}
      />
      {children}</>);
}
